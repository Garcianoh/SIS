package sis.hospitalar.rcu.web;

import jakarta.validation.Valid;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import sis.hospitalar.rcu.service.RcuService;
import sis.hospitalar.rcu.web.dto.RcuResponse;
import sis.hospitalar.rcu.web.dto.RegistoPessoalRequest;
import sis.hospitalar.rcu.web.dto.RegistoPessoalResponse;
import sis.hospitalar.seguranca.domain.Perfil;

@RestController
@RequestMapping("/api/rcu")
public class RcuController {

    private final RcuService servico;

    public RcuController(RcuService servico) {
        this.servico = servico;
    }

    @GetMapping
    public RcuResponse consultar(
            @AuthenticationPrincipal(expression = "utilizadorId()") UUID utilizadorId,
            @AuthenticationPrincipal(expression = "perfil()") Perfil perfil) {
        return servico.consultar(utilizadorId, perfil);
    }

    @PostMapping("/registos-pessoais")
    public ResponseEntity<RegistoPessoalResponse> criarPessoal(
            @AuthenticationPrincipal(expression = "utilizadorId()") UUID utilizadorId,
            @AuthenticationPrincipal(expression = "perfil()") Perfil perfil,
            @Valid @RequestBody RegistoPessoalRequest pedido) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(servico.criarPessoal(utilizadorId, perfil, pedido));
    }

    @PutMapping("/registos-pessoais/{id}")
    public RegistoPessoalResponse atualizarPessoal(
            @AuthenticationPrincipal(expression = "utilizadorId()") UUID utilizadorId,
            @AuthenticationPrincipal(expression = "perfil()") Perfil perfil,
            @PathVariable UUID id,
            @Valid @RequestBody RegistoPessoalRequest pedido) {
        return servico.atualizarPessoal(utilizadorId, perfil, id, pedido);
    }
}