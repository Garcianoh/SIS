package sis.hospitalar.utente.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import sis.hospitalar.utente.domain.EntidadeFinanceira;

public interface EntidadeFinanceiraRepository extends JpaRepository<EntidadeFinanceira, UUID> {
}
