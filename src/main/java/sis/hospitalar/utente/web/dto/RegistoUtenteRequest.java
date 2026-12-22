package sis.hospitalar.utente.web.dto;

import java.time.LocalDate;
import java.util.UUID;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegistoUtenteRequest(
    @NotBlank @Size(min = 3, max = 50)
    @Pattern(regexp = "^[A-Za-z0-9._-]+$", message = "apenas letras, numeros, ponto, hifen e sublinhado")
    String login,

    @NotBlank @Size(min = 8, max = 72, message = "entre 8 e 72 caracteres")
    @Pattern(regexp = "^(?=.*[A-Za-z])(?=.*\\d).+$", message = "deve ter pelo menos uma letra e um numero")
    String password,

    @NotBlank @Size(max = 150)
    String nome,

    @NotBlank @Email @Size(max = 150)
    String email,

    @NotNull @Past
    LocalDate dataNascimento,

    @NotBlank @Size(max = 200)
    String morada,

    @NotBlank @Size(max = 100)
    String localidade,

    @NotBlank @Size(max = 20)
    String codigoPostal,

    @NotBlank
    @Size(max = 30)
    @Pattern(regexp = "^(\\+244\\s?|00244\\s?)?9\\d{2}[\\s-]?\\d{3}[\\s-]?\\d{3}$",
            message = "numero angolano invalido: 9 digitos a comecar por 9")
    String telefone,

    @NotNull
    UUID entidadeFinanceiraId,

    @NotBlank @Size(max = 50)
    String numeroUtenteEntidade
) {
    //para evitar que a palavra passe apareça em logs se o objeto for impresso
    @Override
    public String toString() {
        return "RegistoUtenteRequest[login=" + login + ", password=***";
    }
}
