package sis.hospitalar.utente.domain;

import java.util.UUID;

//Evento publicado quando um utente e registado.
public record UtenteRegistado(UUID utenteId, UUID utilizadorId) {
}