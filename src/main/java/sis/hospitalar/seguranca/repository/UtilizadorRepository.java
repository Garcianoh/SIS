package sis.hospitalar.seguranca.repository;

import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import sis.hospitalar.seguranca.domain.Utilizador;


public interface UtilizadorRepository extends JpaRepository<Utilizador, UUID> {
    Optional<Utilizador> findByLogin(String login);
    boolean existsByLogin(String login);
    boolean existsByEmail(String email);
}
