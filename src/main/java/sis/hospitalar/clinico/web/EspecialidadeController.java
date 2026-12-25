package sis.hospitalar.clinico.web;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import lombok.RequiredArgsConstructor;
import sis.hospitalar.clinico.service.CatalogoService;
import sis.hospitalar.clinico.web.dto.EspecialidadeResponse;

@RestController
@RequestMapping("/api/especialidades")
@RequiredArgsConstructor
public class EspecialidadeController {

    private final CatalogoService catalogo;

    @GetMapping
    public List<EspecialidadeResponse> listar() {
        return catalogo.listarEspecialidades();
    }
}