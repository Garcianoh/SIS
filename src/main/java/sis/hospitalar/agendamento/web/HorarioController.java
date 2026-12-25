package sis.hospitalar.agendamento.web;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import sis.hospitalar.agendamento.service.DisponibilidadeService;
import sis.hospitalar.agendamento.web.dto.HorarioLivreResponse;

@RestController
@RequestMapping("/api/horarios-livres")
public class HorarioController {
    
    private final DisponibilidadeService disponibilidadeService;

    public HorarioController(DisponibilidadeService disponibilidadeService) {
        this.disponibilidadeService = disponibilidadeService;
    }

    @GetMapping
    public List<HorarioLivreResponse> listar(@RequestParam UUID clinicoId, @RequestParam LocalDate data) {
        return disponibilidadeService.horariosLivres(clinicoId, data);
    }
}
