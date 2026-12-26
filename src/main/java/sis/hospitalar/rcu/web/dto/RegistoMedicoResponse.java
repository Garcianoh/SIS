package sis.hospitalar.rcu.web.dto;

import java.time.Instant;
import java.util.UUID;
import sis.hospitalar.rcu.domain.TipoRegistoMedico;

public record RegistoMedicoResponse(
        UUID id,
        TipoRegistoMedico tipo,
        String conteudo,
        UUID clinicoId,
        int versao,
        Instant criadoEm
) {
}