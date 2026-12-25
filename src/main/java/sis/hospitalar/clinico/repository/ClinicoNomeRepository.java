package sis.hospitalar.clinico.repository;

import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.Repository;
import org.springframework.data.repository.query.Param;
import sis.hospitalar.clinico.domain.Clinico;

public interface ClinicoNomeRepository extends Repository<Clinico, UUID> {

    @Query(value = """
            SELECT u.nome
            FROM clinico c
            JOIN utilizador u ON u.id = c.utilizador_id
            WHERE c.id = :clinicoId
            """, nativeQuery = true)
    Optional<String> nomePorClinico(@Param("clinicoId") UUID clinicoId);
}