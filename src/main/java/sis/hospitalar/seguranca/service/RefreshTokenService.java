package sis.hospitalar.seguranca.service;

import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;
import sis.hospitalar.seguranca.config.SegurancaProperties;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Duration;
import java.util.Base64;
import java.util.HexFormat;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;


@Service
public class RefreshTokenService {

    private static final String TOKEN = "rt:";                 
    private static final String USADO = "rt:usado:";           
    private static final String FAMILIA = "rt:familia:";       
    private static final String UTILIZADOR = "rt:utilizador:"; 

    private final StringRedisTemplate redis;
    private final Duration ttl;
    private final SecureRandom aleatorio = new SecureRandom();

    public RefreshTokenService(StringRedisTemplate redis, SegurancaProperties propriedades) {
        this.redis = redis;
        this.ttl = propriedades.jwt().refreshTtl();
    }

    //abre uma sessao nova e devolve o primeiro refresh token. */
    public String iniciarSessao(UUID utilizadorId) {
        return emitir(utilizadorId, UUID.randomUUID());
    }

    
     //Troca um refresh token por um novo. Vazio se o token for desconhecido,
     //expirado ou ja usado (neste ultimo caso revoga a familia toda).
    public Optional<Rotacao> rodar(String tokenApresentado) {
        String hash = hash(tokenApresentado);

        // GETDEL e atomico: de dois pedidos simultaneos com o mesmo token, so um ganha
        String valor = redis.opsForValue().getAndDelete(TOKEN + hash);

        if (valor == null) {
            String familiaUsada = redis.opsForValue().get(USADO + hash);
            if (familiaUsada != null) {
                revogarFamilia(UUID.fromString(familiaUsada));   // reutilizacao detectada
            }
            return Optional.empty();
        }

        Sessao sessao = Sessao.de(valor);
        redis.opsForValue().set(USADO + hash, sessao.familiaId().toString(), ttl);
        redis.opsForSet().remove(FAMILIA + sessao.familiaId(), hash);

        String novoToken = emitir(sessao.utilizadorId(), sessao.familiaId());
        return Optional.of(new Rotacao(sessao.utilizadorId(), novoToken));
    }

    //termina a sessao a que o token pertence.
    public void terminarSessao(String token) {
        String valor = redis.opsForValue().get(TOKEN + hash(token));
        if (valor != null) {
            revogarFamilia(Sessao.de(valor).familiaId());
        }
    }

    //Para bloquear ou desactivar uma conta: termina todas as sessoes do utilizador. */
    public void terminarTodasAsSessoes(UUID utilizadorId) {
        Set<String> familias = redis.opsForSet().members(UTILIZADOR + utilizadorId);
        if (familias != null) {
            familias.forEach(f -> revogarFamilia(UUID.fromString(f)));
        }
        redis.delete(UTILIZADOR + utilizadorId);
    }

    private String emitir(UUID utilizadorId, UUID familiaId) {
        byte[] bytes = new byte[32];                           // 256 bits
        aleatorio.nextBytes(bytes);
        String token = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
        String hash = hash(token);

        redis.opsForValue().set(TOKEN + hash, utilizadorId + "|" + familiaId, ttl);
        redis.opsForSet().add(FAMILIA + familiaId, hash);
        redis.expire(FAMILIA + familiaId, ttl);
        redis.opsForSet().add(UTILIZADOR + utilizadorId, familiaId.toString());
        redis.expire(UTILIZADOR + utilizadorId, ttl);
        return token;
    }

    private void revogarFamilia(UUID familiaId) {
        Set<String> hashes = redis.opsForSet().members(FAMILIA + familiaId);
        if (hashes != null) {
            hashes.forEach(h -> redis.delete(TOKEN + h));
        }
        redis.delete(FAMILIA + familiaId);
    }

    private static String hash(String token) {
        try {
            byte[] digest = MessageDigest.getInstance("SHA-256")
                    .digest(token.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(digest);
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException("SHA-256 indisponivel", e);
        }
    }

    public record Rotacao(UUID utilizadorId, String novoToken) {
    }

    private record Sessao(UUID utilizadorId, UUID familiaId) {

        static Sessao de(String valor) {
            String[] partes = valor.split("\\|");
            return new Sessao(UUID.fromString(partes[0]), UUID.fromString(partes[1]));
        }
    }
}