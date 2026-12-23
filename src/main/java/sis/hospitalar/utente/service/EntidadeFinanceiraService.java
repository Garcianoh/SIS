package sis.hospitalar.utente.service;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sis.hospitalar.utente.repository.EntidadeFinanceiraRepository;
import sis.hospitalar.utente.web.dto.EntidadeFinanceiraResponse;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EntidadeFinanceiraService {

    private final EntidadeFinanceiraRepository repositorio;

    @Transactional(readOnly = true)
    public List<EntidadeFinanceiraResponse> listar() {
        return repositorio.findAll(Sort.by("nome")).stream()
                .map(e -> new EntidadeFinanceiraResponse(e.getId(), e.getNome()))
                .toList();
    }
}