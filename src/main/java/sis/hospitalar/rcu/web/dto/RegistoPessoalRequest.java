package sis.hospitalar.rcu.web.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;
import sis.hospitalar.rcu.domain.TipoRegistoPessoal;

public record RegistoPessoalRequest(
        @NotNull(message = "indique o tipo") TipoRegistoPessoal tipo,
        @NotBlank(message = "indique a descricao")
        @Size(max = 2000, message = "maximo de 2000 caracteres") String descricao,
        @NotNull(message = "indique a data")
        @PastOrPresent(message = "a data nao pode estar no futuro") LocalDate data
) {
}