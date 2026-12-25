package sis.hospitalar.clinico.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sis.hospitalar.clinico.domain.Clinico;
import sis.hospitalar.clinico.domain.Especialidade;
import sis.hospitalar.clinico.repository.ClinicoRepository;
import sis.hospitalar.clinico.repository.ClinicoRepository.DiaDeAtendimento;
import sis.hospitalar.clinico.repository.ClinicoRepository.NomeDoClinico;
import sis.hospitalar.clinico.web.dto.EspecialidadeResponse;
import sis.hospitalar.clinico.web.dto.MedicoResponse;

import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MedicoService {

    private final ClinicoRepository repositorio;

    //Lista os medicos com conta activa. Com especialidadeId, so os dessa especialidade.
    @Transactional(readOnly = true)
    public List<MedicoResponse> listar(UUID especialidadeId) {
        List<Clinico> clinicos = especialidadeId == null
                ? repositorio.listarComEspecialidades()
                : repositorio.listarPorEspecialidade(especialidadeId);

        if (clinicos.isEmpty()) {
            return List.of();
        }

        List<UUID> ids = clinicos.stream().map(Clinico::getId).toList();

        Map<UUID, String> nomes = repositorio.nomes(ids).stream()
                .collect(Collectors.toMap(NomeDoClinico::getClinicoId, NomeDoClinico::getNome));

        Map<UUID, List<Integer>> dias = repositorio.diasDeAtendimento(ids).stream()
                .collect(Collectors.groupingBy(
                        DiaDeAtendimento::getClinicoId,
                        Collectors.mapping(DiaDeAtendimento::getDiaSemana, Collectors.toList())));

        return clinicos.stream()
                .filter(c -> nomes.containsKey(c.getId()))
                .map(c -> paraResposta(c, nomes.get(c.getId()), dias.getOrDefault(c.getId(), List.of())))
                .sorted(Comparator.comparing(MedicoResponse::nome))
                .toList();
    }

    private static MedicoResponse paraResposta(Clinico clinico, String nome, List<Integer> dias) {
        List<EspecialidadeResponse> especialidades = clinico.getEspecialidades().stream()
                .filter(Especialidade::isAtiva)
                .map(e -> new EspecialidadeResponse(e.getId(), e.getNome(), e.getDescricao()))
                .sorted(Comparator.comparing(EspecialidadeResponse::nome))
                .toList();

        return new MedicoResponse(
                clinico.getId(), nome, clinico.getFotoUrl(), especialidades, dias.stream().sorted().toList());
    }
}