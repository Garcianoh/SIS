package sis.hospitalar.agendamento.repository;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import sis.hospitalar.agendamento.domain.HorarioAtendimento;

public interface HorarioAtendimentoRepository extends JpaRepository<HorarioAtendimento, UUID> {

    @Query(value = """
            SELECT h.*
            FROM horario_atendimento h
            WHERE h.clinico_id = :clinicoId
              AND h.dia_semana = :dia
              AND h.valido_de <= :data
              AND (h.valido_ate IS NULL OR h.valido_ate >= :data)
              AND EXISTS (SELECT 1
                          FROM clinico c
                          JOIN utilizador u ON u.id = c.utilizador_id
                          WHERE c.id = h.clinico_id AND u.ativo = TRUE)
            ORDER BY h.horario_inicio
            """, nativeQuery = true)
    List<HorarioAtendimento> ativosNoDia(@Param("clinicoId") UUID clinicoId,
                                         @Param("dia") int dia,
                                         @Param("data") LocalDate data);
}