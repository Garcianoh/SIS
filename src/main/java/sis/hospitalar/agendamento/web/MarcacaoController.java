package sis.hospitalar.agendamento.web;

import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import sis.hospitalar.agendamento.service.MarcacaoService;
import sis.hospitalar.agendamento.web.dto.MarcacaoResponse;
import sis.hospitalar.agendamento.web.dto.MarcarConsultaRequest;
import org.springframework.web.bind.annotation.PatchMapping;
import sis.hospitalar.agendamento.web.dto.ReagendarMarcacaoRequest;

@RestController
@RequestMapping("/api/marcacoes")
public class MarcacaoController {

    private final MarcacaoService servico;

    public MarcacaoController(MarcacaoService servico) {
        this.servico = servico;
    }

    @PostMapping
    public ResponseEntity<MarcacaoResponse> marcar(
            @AuthenticationPrincipal(expression = "utilizadorId()") UUID utilizadorId,
            @Valid @RequestBody MarcarConsultaRequest pedido) {
        return ResponseEntity.status(HttpStatus.CREATED).body(servico.marcar(utilizadorId, pedido));
    }

    @GetMapping
    public List<MarcacaoResponse> minhas(
            @AuthenticationPrincipal(expression = "utilizadorId()") UUID utilizadorId) {
        return servico.minhas(utilizadorId);
    }

    @PostMapping("/{id}/cancelamento")
    public MarcacaoResponse cancelar(
            @AuthenticationPrincipal(expression = "utilizadorId()") UUID utilizadorId,
            @PathVariable UUID id) {
        return servico.cancelar(utilizadorId, id);
    }

    @PatchMapping("/{id}")
    public MarcacaoResponse reagendar(
            @AuthenticationPrincipal(expression = "utilizadorId()") UUID utilizadorId,
            @PathVariable UUID id,
            @Valid @RequestBody ReagendarMarcacaoRequest pedido) {
        return servico.reagendar(utilizadorId, id, pedido);
    }
}