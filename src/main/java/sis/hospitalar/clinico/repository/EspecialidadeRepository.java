package sis.hospitalar.clinico.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import sis.hospitalar.clinico.domain.Especialidade;

import java.util.List;
import java.util.UUID;

public interface EspecialidadeRepository extends JpaRepository<Especialidade, UUID> {

    List<Especialidade> findByAtivaTrueOrderByNomeAsc();
}