package sis.hospitalar.seguranca.service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Service;
import sis.hospitalar.seguranca.config.SegurancaProperties;
import sis.hospitalar.seguranca.domain.Perfil;
import sis.hospitalar.seguranca.domain.Utilizador;

import javax.crypto.SecretKey;
import java.time.Duration;
import java.time.Instant;
import java.util.Date;
import java.util.Optional;
import java.util.UUID;

//emite e valida os access tokens
@Service
public class JwtService {

    private static final String CLAIM_PERFIL = "perfil";

    private final SecretKey chave;
    private final Duration accessTtl;

    public JwtService(SegurancaProperties propriedades) {
        // falha no arranque se o segredo tiver menos de 256 bits
        this.chave = Keys.hmacShaKeyFor(Decoders.BASE64.decode(propriedades.jwt().segredo()));
        this.accessTtl = propriedades.jwt().accessTtl();
    }

    public TokenEmitido emitir(Utilizador utilizador) {
        Instant agora = Instant.now();
        Instant expiraEm = agora.plus(accessTtl);

        String token = Jwts.builder()
                .id(UUID.randomUUID().toString())          // jti: permite revogar este token
                .subject(utilizador.getId().toString())
                .claim(CLAIM_PERFIL, utilizador.getPerfil().name())
                .issuedAt(Date.from(agora))
                .expiration(Date.from(expiraEm))
                .signWith(chave)
                .compact();

        return new TokenEmitido(token, expiraEm);
    }

    //Devolve os dados do token, ou vazio se for invalido, adulterado ou expirado. 
    public Optional<DadosToken> validar(String token) {
        try {
            Claims claims = Jwts.parser().verifyWith(chave).build()
                    .parseSignedClaims(token).getPayload();

            return Optional.of(new DadosToken(
                    UUID.fromString(claims.getSubject()),
                    Perfil.valueOf(claims.get(CLAIM_PERFIL, String.class)),
                    claims.getId(),
                    claims.getExpiration().toInstant()));
        } catch (JwtException | IllegalArgumentException e) {
            return Optional.empty();
        }
    }

    public record TokenEmitido(String valor, Instant expiraEm) {
    }

    public record DadosToken(UUID utilizadorId, Perfil perfil, String jti, Instant expiraEm) {
    }
}