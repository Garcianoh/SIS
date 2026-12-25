package sis.hospitalar.clinico.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import sis.hospitalar.clinico.domain.Clinico;

import java.util.Collection;
import java.util.List;
import java.util.UUID;

public interface ClinicoRepository extends JpaRepository<Clinico, UUID> {

    @Query("select distinct c from Clinico c left join fetch c.especialidades")
    List<Clinico> listarComEspecialidades();

    //Filtra pela especialidade, mas carrega todas as especialidades de cada clinico.
    @Query("""
            select distinct c from Clinico c
            left join fetch c.especialidades
            where c.id in (
                select c2.id from Clinico c2 join c2.especialidades e2
                where e2.id = :especialidadeId)
            """)
    List<Clinico> listarPorEspecialidade(@Param("especialidadeId") UUID especialidadeId);

    //Leitura (read model): o nome do clinico vive na tabela utilizador, do modulo de seguranca.
    //Em vez de ligar entidades de modulos diferentes, le-se so o necessario por SQL.
    @Query(value = """
            select c.id as "clinicoId", u.nome as "nome"
            from clinico c join utilizador u on u.id = c.utilizador_id
            where u.ativo = true and c.id in (:ids)
            """, nativeQuery = true)
    List<NomeDoClinico> nomes(@Param("ids") Collection<UUID> ids);

    @Query(value = """
            select distinct h.clinico_id as "clinicoId", h.dia_semana as "diaSemana"
            from horario_atendimento h
            where h.clinico_id in (:ids)
              and h.valido_de <= current_date
              and (h.valido_ate is null or h.valido_ate >= current_date)
            """, nativeQuery = true)
    List<DiaDeAtendimento> diasDeAtendimento(@Param("ids") Collection<UUID> ids);

    interface NomeDoClinico {
        UUID getClinicoId();

        String getNome();
    }

    interface DiaDeAtendimento {
        UUID getClinicoId();

        Integer getDiaSemana();
    }
}