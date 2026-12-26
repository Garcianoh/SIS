package sis.hospitalar.utente.service;

import java.time.LocalDate;

public record DadosAdministrativos(
        String nome,
        String email,
        LocalDate dataNascimento,
        String morada,
        String localidade,
        String codigoPostal,
        String telefone,
        String entidadeFinanceira,
        String numeroUtenteEntidade
) {
}