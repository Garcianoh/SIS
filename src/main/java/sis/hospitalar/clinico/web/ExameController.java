package sis.hospitalar.clinico.web;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import sis.hospitalar.clinico.service.CatalogoService;
import sis.hospitalar.clinico.web.dto.ExameResponse;

import java.util.List;

@RestController
@RequestMapping("/api/exames")
@RequiredArgsConstructor
public class ExameController {

    private final CatalogoService catalogo;

    @GetMapping
    public List<ExameResponse> listar() {
        return catalogo.listarExames();
    }
}