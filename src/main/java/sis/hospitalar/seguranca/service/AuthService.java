package sis.hospitalar.seguranca.service;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.LockedException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.stereotype.Service;
import sis.hospitalar.comum.excecao.BusinessException;
import sis.hospitalar.seguranca.config.SegurancaProperties;
import sis.hospitalar.seguranca.domain.Utilizador;
import sis.hospitalar.seguranca.repository.UtilizadorRepository;
import sis.hospitalar.seguranca.web.dto.LoginRequest;
import sis.hospitalar.seguranca.web.dto.SessaoResponse;

import java.time.Instant;
import java.util.Locale;

@Service
@RequiredArgsConstructor
public class AuthService {

    private static final String CREDENCIAIS_INVALIDAS = "login ou palavra-passe invalidos";

    private final AuthenticationManager authenticationManager;
    private final UtilizadorRepository utilizadores;
    private final JwtService jwtService;
    private final RefreshTokenService refreshTokens;
    private final TokenRevogadoService tokensRevogados;
    private final SegurancaProperties propriedades;

    //com o transactional daria rolback
    public SessaoIniciada login(LoginRequest pedido) {
        String login = pedido.login().trim().toLowerCase(Locale.ROOT);

        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(login, pedido.password()));
        } catch (LockedException e) {
            throw new BusinessException("conta bloqueada temporariamente", HttpStatus.LOCKED);
        } catch (BadCredentialsException e) {
            registarFalha(login);
            throw credenciaisInvalidas();
        } catch (AuthenticationException e) {
            // conta inactiva ou outro motivo: mesma resposta, sem dizer qual
            throw credenciaisInvalidas();
        }

        Utilizador utilizador = utilizadores.findByLogin(login).orElseThrow(this::credenciaisInvalidas);
        utilizador.registarLoginComSucesso();
        utilizadores.save(utilizador);

        return montar(utilizador, refreshTokens.iniciarSessao(utilizador.getId()));
    }

    //Troca o refresh token por um novo par de tokens. 
    public SessaoIniciada renovar(String refreshToken) {
        RefreshTokenService.Rotacao rotacao = refreshTokens.rodar(refreshToken)
                .orElseThrow(() -> new BusinessException("sessao invalida ou expirada", HttpStatus.UNAUTHORIZED));

        Utilizador utilizador = utilizadores.findById(rotacao.utilizadorId())
                .filter(u -> u.isAtivo() && !u.estaBloqueado(Instant.now()))
                .orElseThrow(() -> {
                    refreshTokens.terminarTodasAsSessoes(rotacao.utilizadorId());
                    return new BusinessException("sessao invalida ou expirada", HttpStatus.UNAUTHORIZED);
                });

        return montar(utilizador, rotacao.novoToken());
    }

    ///Termina a sessao de refresh (se houver cookie) e revoga o access token em uso. 
    public void logout(String refreshToken, JwtService.DadosToken accessToken) {
        if (refreshToken != null) {
            refreshTokens.terminarSessao(refreshToken);
        }
        tokensRevogados.revogar(accessToken.jti(), accessToken.expiraEm());
    }

    private void registarFalha(String login) {
        utilizadores.findByLogin(login).ifPresent(u -> {
            u.registarFalhaDeLogin(
                    propriedades.login().maxTentativas(),
                    propriedades.login().bloqueio(),
                    Instant.now());
            utilizadores.save(u);
        });
    }

    private SessaoIniciada montar(Utilizador utilizador, String refreshToken) {
        JwtService.TokenEmitido acesso = jwtService.emitir(utilizador);
        SessaoResponse resposta = new SessaoResponse(
                acesso.valor(), acesso.expiraEm(), utilizador.getPerfil(), utilizador.isDeveMudarPassword());
        return new SessaoIniciada(resposta, refreshToken);
    }

    private BusinessException credenciaisInvalidas() {
        return new BusinessException(CREDENCIAIS_INVALIDAS, HttpStatus.UNAUTHORIZED);
    }

    ///O corpo vai no JSON, o refresh token vai no cookie (o controller separa os dois).
    public record SessaoIniciada(SessaoResponse resposta, String refreshToken) {
    }
}