package sis.hospitalar.seguranca.service;

import java.time.Duration;
import java.time.Instant;
import java.util.Set;
import java.util.UUID;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Service;
import sis.hospitalar.comum.excecao.BusinessException;
import sis.hospitalar.seguranca.domain.Accao;
import sis.hospitalar.seguranca.domain.Perfil;
import sis.hospitalar.seguranca.domain.Recurso;
import sis.hospitalar.seguranca.service.AuditoriaService.Resultado;

//Le a matriz de acesso (perfil x recurso x accao). Negar por defeito. */
@Service
public class ControloAcessoService {

    private static final Duration VALIDADE_DA_CACHE = Duration.ofMinutes(5);

    private final JdbcClient jdbc;
    private final AuditoriaService auditoria;

    private volatile Set<String> permitidos = Set.of();
    private volatile Instant carregadaEm = Instant.MIN;

    public ControloAcessoService(JdbcClient jdbc, AuditoriaService auditoria) {
        this.jdbc = jdbc;
        this.auditoria = auditoria;
    }

    public boolean permitido(Perfil perfil, Recurso recurso, Accao accao) {
        recarregarSeNecessario();
        return permitidos.contains(chave(perfil.name(), recurso.name(), accao.name()));
    }

    //Verifica a matriz, audita a decisao e lanca 403 se for negada.
    public void exigir(UUID utilizadorId, Perfil perfil, Recurso recurso, Accao accao,
                       UUID recursoId, UUID rcuId) {
        boolean ok = permitido(perfil, recurso, accao);
        auditoria.registar(utilizadorId, perfil, accao, recurso, recursoId, rcuId,
                ok ? Resultado.PERMITIDO : Resultado.NEGADO);
        if (!ok) {
            throw BusinessException.proibido("sem permissao para esta operacao");
        }
    }

    private void recarregarSeNecessario() {
        if (Instant.now().isBefore(carregadaEm.plus(VALIDADE_DA_CACHE))) {
            return;
        }
        synchronized (this) {
            if (Instant.now().isBefore(carregadaEm.plus(VALIDADE_DA_CACHE))) {
                return;
            }
            permitidos = jdbc.sql("SELECT perfil, recurso, accao FROM matriz_acesso WHERE permitido")
                    .query((rs, n) -> chave(rs.getString(1), rs.getString(2), rs.getString(3)))
                    .set();
            carregadaEm = Instant.now();
        }
    }

    private static String chave(String perfil, String recurso, String accao) {
        return perfil + ":" + recurso + ":" + accao;
    }
}