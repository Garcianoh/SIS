package sis.hospitalar.utente.web.dto;

import java.util.UUID;

public record UtenteResponse(
    UUID id,
    String login,
    String nome
) {}
