package sis.hospitalar.utente.service;

import java.util.UUID;
import org.springframework.stereotype.Service;
import sis.hospitalar.comum.excecao.BusinessException;
import sis.hospitalar.utente.repository.UtenteIdRepository;

//Fachada do modulo utente para os restantes modulos.
@Service
public class UtenteConsultaService {

    private final UtenteIdRepository repositorio;

    public UtenteConsultaService(UtenteIdRepository repositorio) {
        this.repositorio = repositorio;
    }

    public UUID utilizadorDoUtente(UUID utenteId) {
        return repositorio.utilizadorIdPorUtente(utenteId)
                .orElseThrow(() -> BusinessException.naoEncontrado("utente nao encontrado"));
    }

    public UUID idDoUtilizador(UUID utilizadorId) {
        return repositorio.idPorUtilizador(utilizadorId)
                .orElseThrow(() -> BusinessException.proibido("a conta nao corresponde a um utente"));
    }
}