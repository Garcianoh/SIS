package sis.hospitalar.clinico.web.dto;

import java.util.List;
import java.util.UUID;

//diasAtendimento segue ISO: 1 = segunda ... 7 = domingo.
public record MedicoResponse(
        UUID id,
        String nome,
        String fotoUrl,
        List<EspecialidadeResponse> especialidades,
        List<Integer> diasAtendimento
) {
}