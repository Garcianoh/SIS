package sis.hospitalar.utente.repository;

import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.Repository;
import org.springframework.data.repository.query.Param;
import sis.hospitalar.utente.domain.Utente;

public interface UtenteIdRepository extends Repository<Utente, UUID> {

    @Query(value = "SELECT id FROM utente WHERE utilizador_id = :utilizadorId", nativeQuery = true)
    Optional<UUID> idPorUtilizador(@Param("utilizadorId") UUID utilizadorId);

    @Query(value = "SELECT utilizador_id FROM utente WHERE id = :utenteId", nativeQuery = true)
    Optional<UUID> utilizadorIdPorUtente(@Param("utenteId") UUID utenteId);
}