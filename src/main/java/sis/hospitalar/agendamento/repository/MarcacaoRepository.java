package sis.hospitalar.agendamento.repository;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import sis.hospitalar.agendamento.domain.EstadoMarcacao;
import sis.hospitalar.agendamento.domain.Marcacao;

public interface MarcacaoRepository extends JpaRepository<Marcacao, UUID> {

    @Query("""
            select m from Marcacao m
            where m.clinicoId = :clinicoId
              and m.estado <> :excluido
              and m.inicio < :fim
              and m.fim > :inicio
            """)
    List<Marcacao> sobrepostas(@Param("clinicoId") UUID clinicoId,
                               @Param("inicio") Instant inicio,
                               @Param("fim") Instant fim,
                               @Param("excluido") EstadoMarcacao excluido);

        List<Marcacao> findByUtenteIdOrderByInicioDesc(UUID utenteId);

        //Marcacoes proximas que ainda nao tiveram lembrete (leitura da tabela notificacao). */
    @Query(value = """
            SELECT m.*
            FROM marcacao m
            WHERE m.estado = 'MARCADA'
              AND m.inicio > :de
              AND m.inicio <= :ate
              AND m.criado_em <= :criadasAte
              AND NOT EXISTS (SELECT 1 FROM notificacao n
                              WHERE n.marcacao_id = m.id AND n.tipo = 'LEMBRETE')
            ORDER BY m.inicio
            LIMIT :limite
            """, nativeQuery = true)
    List<Marcacao> paraLembrar(@Param("de") Instant de,
                               @Param("ate") Instant ate,
                               @Param("criadasAte") Instant criadasAte,
                               @Param("limite") int limite);

    @Query(value = "SELECT pg_try_advisory_xact_lock(:chave)", nativeQuery = true)
    boolean tentarBloqueio(@Param("chave") long chave);
}