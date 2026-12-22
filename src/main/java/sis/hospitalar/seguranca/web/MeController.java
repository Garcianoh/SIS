package sis.hospitalar.seguranca.web;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import sis.hospitalar.seguranca.domain.Perfil;
import sis.hospitalar.seguranca.service.JwtService;

import java.util.UUID;

@RestController
@RequestMapping("/api/me")
public class MeController {

    @GetMapping
    public SessaoAtual eu(@AuthenticationPrincipal JwtService.DadosToken token) {
        return new SessaoAtual(token.utilizadorId(), token.perfil());
    }

    public record SessaoAtual(UUID id, Perfil perfil) {
    }
}