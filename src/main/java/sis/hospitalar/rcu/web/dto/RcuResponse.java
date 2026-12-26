package sis.hospitalar.rcu.web.dto;

import java.util.List;
import java.util.UUID;
import sis.hospitalar.utente.service.DadosAdministrativos;

public record RcuResponse(
        UUID id,
        DadosAdministrativos administrativo,
        DadosFixosResponse dadosFixos,
        List<RegistoPessoalResponse> pessoais,
        List<RegistoMedicoResponse> medicos
) {
}