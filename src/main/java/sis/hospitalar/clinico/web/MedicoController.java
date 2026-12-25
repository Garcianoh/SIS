package sis.hospitalar.clinico.web;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import sis.hospitalar.clinico.service.MedicoService;
import sis.hospitalar.clinico.web.dto.MedicoResponse;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/medicos")
@RequiredArgsConstructor
public class MedicoController {

    private final MedicoService servico;

    @GetMapping
    public List<MedicoResponse> listar(@RequestParam(required = false) UUID especialidadeId) {
        return servico.listar(especialidadeId);
    }
}