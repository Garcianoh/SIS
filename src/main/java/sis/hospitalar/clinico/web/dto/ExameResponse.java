package sis.hospitalar.clinico.web.dto;

import java.util.UUID;

public record ExameResponse(
        UUID id,
        String nome,
        String descricao,
        EspecialidadeResponse especialidade,
        int duracaoMin,
        boolean requerPrescricao
) {
}