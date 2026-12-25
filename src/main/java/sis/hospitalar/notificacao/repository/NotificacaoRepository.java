package sis.hospitalar.notificacao.repository;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import sis.hospitalar.notificacao.domain.Notificacao;
import sis.hospitalar.notificacao.domain.TipoNotificacao;

import org.springframework.data.jpa.repository.Modifying;
import sis.hospitalar.notificacao.domain.EstadoNotificacao;
import sis.hospitalar.notificacao.domain.EstadoNotificacao;

public interface NotificacaoRepository extends JpaRepository<Notificacao, UUID> {

    // Reserva um lote; instancias concorrentes saltam as linhas ja reservadas.
    @Query(value = """
            SELECT n.*
            FROM notificacao n
            WHERE n.estado = 'PENDENTE'
              AND (n.proxima_tentativa IS NULL OR n.proxima_tentativa <= :agora)
            ORDER BY n.criado_em
            LIMIT :limite
            FOR UPDATE SKIP LOCKED
            """, nativeQuery = true)
    List<Notificacao> reclamarPendentes(@Param("agora") Instant agora, @Param("limite") int limite);

    @Query(value = "SELECT email FROM utilizador WHERE id = :id", nativeQuery = true)
    Optional<String> emailDoDestinatario(@Param("id") UUID id);

    @Modifying
    @Query("""
            delete from Notificacao n
            where n.marcacaoId = :marcacaoId and n.tipo = :tipo and n.estado = :estado
            """)
    int apagar(@Param("marcacaoId") UUID marcacaoId,
               @Param("tipo") TipoNotificacao tipo,
               @Param("estado") EstadoNotificacao estado);
}