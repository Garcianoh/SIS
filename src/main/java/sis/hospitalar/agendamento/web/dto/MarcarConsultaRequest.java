package sis.hospitalar.agendamento.web.dto;

import jakarta.validation.constraints.NotNull;
import java.time.Instant;
import java.util.UUID;

public record MarcarConsultaRequest(
        @NotNull(message = "indique o clinico")
        UUID clinicoId,
        @NotNull(message = "indique o inicio da consulta") 
        Instant inicio
) {
}