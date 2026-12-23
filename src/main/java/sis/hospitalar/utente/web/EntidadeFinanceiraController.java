package sis.hospitalar.utente.web;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import sis.hospitalar.utente.service.EntidadeFinanceiraService;
import sis.hospitalar.utente.web.dto.EntidadeFinanceiraResponse;

import java.util.List;

@RestController
@RequestMapping("/api/entidades-financeiras")
@RequiredArgsConstructor
public class EntidadeFinanceiraController {

    private final EntidadeFinanceiraService servico;

    @GetMapping
    public List<EntidadeFinanceiraResponse> listar() {
        return servico.listar();
    }
}