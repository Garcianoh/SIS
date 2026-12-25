package sis.hospitalar.clinico.service;

import java.util.UUID;
import org.springframework.stereotype.Service;
import sis.hospitalar.clinico.repository.ClinicoNomeRepository;
import sis.hospitalar.comum.excecao.BusinessException;

//Fachada do modulo clinico para os restantes modulos. 
@Service
public class ClinicoConsultaService {

    private final ClinicoNomeRepository repositorio;

    public ClinicoConsultaService(ClinicoNomeRepository repositorio) {
        this.repositorio = repositorio;
    }

    public String nomeDoClinico(UUID clinicoId) {
        return repositorio.nomePorClinico(clinicoId)
                .orElseThrow(() -> BusinessException.naoEncontrado("clinico nao encontrado"));
    }
}