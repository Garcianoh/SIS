package sis.hospitalar.seguranca.web.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record LoginRequest(
    @NotBlank @Size(max = 50)
    String login,

    @NotBlank @Size(max = 72)
    String password
) {
    
    @Override
    public String toString() {
        return "LoginRequest[login=" + login + ",password=***]";
    }
}
