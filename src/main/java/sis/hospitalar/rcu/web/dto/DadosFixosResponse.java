package sis.hospitalar.rcu.web.dto;

import sis.hospitalar.rcu.domain.Sexo;

public record DadosFixosResponse(Sexo sexo, String grupoSanguineo) {
}