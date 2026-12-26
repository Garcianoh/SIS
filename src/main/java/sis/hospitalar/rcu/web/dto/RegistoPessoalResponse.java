package sis.hospitalar.rcu.web.dto;

import java.time.LocalDate;
import java.util.UUID;
import sis.hospitalar.rcu.domain.TipoRegistoPessoal;

public record RegistoPessoalResponse(UUID id, TipoRegistoPessoal tipo, String descricao, LocalDate data) {
}