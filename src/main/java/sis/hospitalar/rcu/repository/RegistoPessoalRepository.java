package sis.hospitalar.rcu.repository;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import sis.hospitalar.rcu.domain.RegistoPessoal;

public interface RegistoPessoalRepository extends JpaRepository<RegistoPessoal, UUID> {

    List<RegistoPessoal> findByRcuIdOrderByDataDescCriadoEmDesc(UUID rcuId);
}