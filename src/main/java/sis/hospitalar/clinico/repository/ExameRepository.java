package sis.hospitalar.clinico.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import sis.hospitalar.clinico.domain.Exame;

import java.util.List;
import java.util.UUID;

public interface ExameRepository extends JpaRepository<Exame, UUID> {

    @Query("select e from Exame e join fetch e.especialidade where e.ativo = true order by e.nome")
    List<Exame> listarAtivos();
}