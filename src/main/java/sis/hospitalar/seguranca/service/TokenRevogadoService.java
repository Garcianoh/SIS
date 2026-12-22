package sis.hospitalar.seguranca.service;

import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.Instant;

 //Lista de access tokens revogados (logout). Cada entrada vive so ate ao momento
 //em que o token expiraria de qualquer forma, por isso a lista nunca cresce sem limite.
@Service
@RequiredArgsConstructor
public class TokenRevogadoService {

    private static final String PREFIXO = "revogado:";

    private final StringRedisTemplate redis;

    public void revogar(String jti, Instant expiraEm) {
        Duration restante = Duration.between(Instant.now(), expiraEm);
        if (restante.isPositive()) {
            redis.opsForValue().set(PREFIXO + jti, "1", restante);
        }
    }

    public boolean estaRevogado(String jti) {
        return Boolean.TRUE.equals(redis.hasKey(PREFIXO + jti));
    }
}