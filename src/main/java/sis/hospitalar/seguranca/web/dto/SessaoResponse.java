package sis.hospitalar.seguranca.web.dto;

import sis.hospitalar.seguranca.domain.Perfil;

import java.time.Instant;

//Resposta do login e do refresh. O refresh token nunca vai aqui: vai em cookie. */
public record SessaoResponse(
    String accessToken, 
    Instant expiraEm, 
    Perfil perfil, 
    boolean deveMudarPassword)
{
}