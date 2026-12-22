package sis.hospitalar.seguranca.web;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.CacheControl;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import sis.hospitalar.comum.excecao.BusinessException;
import sis.hospitalar.seguranca.config.SegurancaProperties;
import sis.hospitalar.seguranca.service.AuthService;
import sis.hospitalar.seguranca.service.JwtService;
import sis.hospitalar.seguranca.web.dto.LoginRequest;
import sis.hospitalar.seguranca.web.dto.SessaoResponse;

import java.time.Duration;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private static final String COOKIE = "refresh_token";
    private static final String CAMINHO_COOKIE = "/api/auth";

    private final AuthService authService;
    private final SegurancaProperties propriedades;
    private final String origemPermitida;
    private final boolean cookieSeguro;

    public AuthController(AuthService authService,
                          SegurancaProperties propriedades,
                          @Value("${sis.seguranca.origem-permitida}") String origemPermitida,
                          @Value("${sis.seguranca.cookie-seguro:true}") boolean cookieSeguro) {
        this.authService = authService;
        this.propriedades = propriedades;
        this.origemPermitida = origemPermitida;
        this.cookieSeguro = cookieSeguro;
    }

    @PostMapping("/login")
    public ResponseEntity<SessaoResponse> login(@Valid @RequestBody LoginRequest pedido) {
        return responder(authService.login(pedido));
    }

    @PostMapping("/refresh")
    public ResponseEntity<SessaoResponse> renovar(
            @CookieValue(name = COOKIE, required = false) String refreshToken,
            @RequestHeader(value = HttpHeaders.ORIGIN, required = false) String origem) {

        // Defesa em profundidade, alem do SameSite=Strict. Pedidos sem Origin (Postman, curl) passam.
        if (origem != null && !origem.equals(origemPermitida)) {
            throw BusinessException.proibido("origem nao permitida");
        }
        if (refreshToken == null) {
            throw new BusinessException("sessao invalida ou expirada", HttpStatus.UNAUTHORIZED);
        }
        return responder(authService.renovar(refreshToken));
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(
            @AuthenticationPrincipal JwtService.DadosToken accessToken,
            @CookieValue(name = COOKIE, required = false) String refreshToken) {

        authService.logout(refreshToken, accessToken);
        return ResponseEntity.noContent()
                .header(HttpHeaders.SET_COOKIE, cookie("", Duration.ZERO).toString())
                .build();
    }

    private ResponseEntity<SessaoResponse> responder(AuthService.SessaoIniciada sessao) {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.noStore())
                .header(HttpHeaders.SET_COOKIE,
                        cookie(sessao.refreshToken(), propriedades.jwt().refreshTtl()).toString())
                .body(sessao.resposta());
    }

    private ResponseCookie cookie(String valor, Duration duracao) {
        return ResponseCookie.from(COOKIE, valor)
                .httpOnly(true)
                .secure(cookieSeguro)
                .sameSite("Strict")
                .path(CAMINHO_COOKIE)
                .maxAge(duracao)
                .build();
    }
}