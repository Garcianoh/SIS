package sis.hospitalar.agendamento.web.dto;

import java.time.Instant;

public record HorarioLivreResponse(
    Instant inicio,
    Instant fim
){}
