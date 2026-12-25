package sis.hospitalar.agendamento.web.dto;

import java.time.Instant;
import java.util.UUID;

import sis.hospitalar.agendamento.domain.EstadoMarcacao;
import sis.hospitalar.agendamento.domain.TipoMarcacao;

public record MarcacaoResponse(
        UUID id,
        TipoMarcacao tipo,
        UUID clinicoId,
        Instant inicio,
        Instant fim,
        EstadoMarcacao estado,
        long versao
) {
}