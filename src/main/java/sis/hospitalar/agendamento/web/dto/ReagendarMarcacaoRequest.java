package sis.hospitalar.agendamento.web.dto;

import jakarta.validation.constraints.NotNull;
import java.time.Instant;

public record ReagendarMarcacaoRequest(
        @NotNull(message = "indique o novo inicio") 
        Instant inicio,
        @NotNull(message = "indique a versao da marcacao") 
        Long versao
) {
}