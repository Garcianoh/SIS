package sis.hospitalar.utente.web;

import java.net.URI;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.v3.oas.annotations.parameters.RequestBody;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import sis.hospitalar.utente.service.UtenteService;
import sis.hospitalar.utente.web.dto.RegistoUtenteRequest;
import sis.hospitalar.utente.web.dto.UtenteResponse;

@RestController
@RequestMapping("/api/utentes")
@RequiredArgsConstructor
public class UtenteController {
    
    private final UtenteService utenteService;

    //permite fazer o registo público de utente
    @PostMapping
    public ResponseEntity<UtenteResponse> registar(@Valid @RequestBody RegistoUtenteRequest request) {
        UtenteResponse resposta = utenteService.registar(request);
        return ResponseEntity.created(URI.create("/api/utentes/" + resposta.id())).body(resposta);
    }
}
