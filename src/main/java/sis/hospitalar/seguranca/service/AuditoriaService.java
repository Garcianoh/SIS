package sis.hospitalar.seguranca.service;

import java.util.UUID;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;
import sis.hospitalar.seguranca.domain.Accao;
import sis.hospitalar.seguranca.domain.Perfil;
import sis.hospitalar.seguranca.domain.Recurso;

@Service
public class AuditoriaService {

    public enum Resultado {
        PERMITIDO,
        NEGADO
    }

    private final JdbcClient jdbc;

    public AuditoriaService(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    // Transacao propria: o registo sobrevive mesmo que o pedido falhe a seguir. */
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void registar(UUID utilizadorId, Perfil perfil, Accao accao, Recurso recurso,
                         UUID recursoId, UUID rcuId, Resultado resultado) {
        jdbc.sql("""
                INSERT INTO audit_log
                    (utilizador_id, perfil, accao, recurso_tipo, recurso_id, rcu_id, resultado, ip)
                VALUES
                    (:utilizador, :perfil, :accao, :recurso, :recursoId, :rcu, :resultado, :ip)
                """)
                .param("utilizador", utilizadorId)
                .param("perfil", perfil.name())
                .param("accao", accao.name())
                .param("recurso", recurso.name())
                .param("recursoId", recursoId)
                .param("rcu", rcuId)
                .param("resultado", resultado.name())
                .param("ip", enderecoDoPedido())
                .update();
    }

    private static String enderecoDoPedido() {
        if (RequestContextHolder.getRequestAttributes() instanceof ServletRequestAttributes pedido) {
            String ip = pedido.getRequest().getRemoteAddr();
            if (ip != null && ip.length() <= 45) {
                return ip;
            }
        }
        return "desconhecido";
    }
}