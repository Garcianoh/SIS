package sis.hospitalar.rcu.repository;

import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import sis.hospitalar.rcu.domain.Rcu;

public interface RcuRepository extends JpaRepository<Rcu, UUID> {

    Optional<Rcu> findByUtenteId(UUID utenteId);
}