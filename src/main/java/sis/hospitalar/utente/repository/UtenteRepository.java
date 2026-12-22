package sis.hospitalar.utente.repository;

import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import sis.hospitalar.utente.domain.Utente;


public interface UtenteRepository extends JpaRepository<Utente, UUID> {
    Optional<Utente> findByUtilizadorId(UUID utilizadorId);
    boolean existsByEntidadeFinanceiraIdAndNumeroUtenteEntidade(UUID entidadeFinanceiraId, String numeroUtenteEntidade);
}
