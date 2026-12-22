package sis.hospitalar.seguranca.config;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.web.filter.OncePerRequestFilter;
import sis.hospitalar.seguranca.service.JwtService;
import sis.hospitalar.seguranca.service.TokenRevogadoService;

import java.io.IOException;
import java.util.List;
import java.util.Optional;


//Autentica o pedido a partir do access token (Authorization: Bearer ...).
//Nao e um @Component de proposito: e criado no SecurityConfig, para o Spring Boot
//nao o registar uma segunda vez como filtro do servlet.
@Slf4j
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private static final String PREFIXO = "Bearer ";

    private final JwtService jwtService;
    private final TokenRevogadoService tokensRevogados;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain chain) throws ServletException, IOException {

        String cabecalho = request.getHeader(HttpHeaders.AUTHORIZATION);

        if (cabecalho != null && cabecalho.startsWith(PREFIXO)) {
            Optional<JwtService.DadosToken> dados =
                    jwtService.validar(cabecalho.substring(PREFIXO.length()).trim());

            if (dados.isPresent()) {
                boolean revogado;
                try {
                    revogado = tokensRevogados.estaRevogado(dados.get().jti());
                } catch (RuntimeException e) {
                    // Redis em baixo: fail closed. Sem confirmar a revogacao, nao deixamos passar.
                    log.error("Nao foi possivel verificar a revogacao do token", e);
                    response.setStatus(HttpServletResponse.SC_SERVICE_UNAVAILABLE);
                    return;
                }

                if (!revogado) {
                    autenticar(dados.get(), request);
                }
            }
        }

        chain.doFilter(request, response);
    }

    private void autenticar(JwtService.DadosToken dados, HttpServletRequest request) {
        var autenticacao = UsernamePasswordAuthenticationToken.authenticated(
                dados, null, List.of(new SimpleGrantedAuthority(dados.perfil().autoridade())));
        autenticacao.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));

        SecurityContext contexto = SecurityContextHolder.createEmptyContext();
        contexto.setAuthentication(autenticacao);
        SecurityContextHolder.setContext(contexto);
    }
}