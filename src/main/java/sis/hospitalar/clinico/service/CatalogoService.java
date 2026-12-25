package sis.hospitalar.clinico.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sis.hospitalar.clinico.domain.Especialidade;
import sis.hospitalar.clinico.repository.EspecialidadeRepository;
import sis.hospitalar.clinico.repository.ExameRepository;
import sis.hospitalar.clinico.web.dto.EspecialidadeResponse;
import sis.hospitalar.clinico.web.dto.ExameResponse;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CatalogoService {

    private final EspecialidadeRepository especialidades;
    private final ExameRepository exames;

    @Transactional(readOnly = true)
    public List<EspecialidadeResponse> listarEspecialidades() {
        return especialidades.findByAtivaTrueOrderByNomeAsc().stream()
                .map(CatalogoService::paraResposta)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<ExameResponse> listarExames() {
        return exames.listarAtivos().stream()
                .map(e -> new ExameResponse(
                        e.getId(),
                        e.getNome(),
                        e.getDescricao(),
                        paraResposta(e.getEspecialidade()),
                        e.getDuracaoMin(),
                        e.isRequerPrescricao()))
                .toList();
    }

    private static EspecialidadeResponse paraResposta(Especialidade e) {
        return new EspecialidadeResponse(e.getId(), e.getNome(), e.getDescricao());
    }
}