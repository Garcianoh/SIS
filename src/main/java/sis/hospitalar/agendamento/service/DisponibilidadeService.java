package sis.hospitalar.agendamento.service;

import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sis.hospitalar.agendamento.domain.EstadoMarcacao;
import sis.hospitalar.agendamento.domain.HorarioAtendimento;
import sis.hospitalar.agendamento.domain.Marcacao;
import sis.hospitalar.agendamento.repository.HorarioAtendimentoRepository;
import sis.hospitalar.agendamento.repository.MarcacaoRepository;
import sis.hospitalar.agendamento.web.dto.HorarioLivreResponse;
import sis.hospitalar.comum.excecao.BusinessException;

@Service
public class DisponibilidadeService {

    private final HorarioAtendimentoRepository horarios;
    private final MarcacaoRepository marcacoes;
    private final ZoneId fuso;
    private final int janelaDias;

    public DisponibilidadeService(HorarioAtendimentoRepository horarios,
                                  MarcacaoRepository marcacoes,
                                  @Value("${sis.agenda.fuso:Africa/Luanda}") String fuso,
                                  @Value("${sis.agenda.janela-dias:90}") int janelaDias) {
        this.horarios = horarios;
        this.marcacoes = marcacoes;
        this.fuso = ZoneId.of(fuso);
        this.janelaDias = janelaDias;
    }

    public ZoneId fuso() {
        return fuso;
    }

    @Transactional(readOnly = true)
    public List<HorarioLivreResponse> horariosLivres(UUID clinicoId, LocalDate data) {
        LocalDate hoje = LocalDate.now(fuso);
        if (data.isBefore(hoje)) {
            throw new BusinessException("a data nao pode estar no passado", HttpStatus.BAD_REQUEST);
        }
        if (data.isAfter(hoje.plusDays(janelaDias))) {
            throw new BusinessException(
                    "so e possivel consultar horarios ate " + janelaDias + " dias", HttpStatus.BAD_REQUEST);
        }

        List<HorarioAtendimento> blocos =
                horarios.ativosNoDia(clinicoId, data.getDayOfWeek().getValue(), data);
        if (blocos.isEmpty()) {
            return List.of();
        }

        Instant inicioDia = data.atStartOfDay(fuso).toInstant();
        Instant fimDia = data.plusDays(1).atStartOfDay(fuso).toInstant();
        List<Marcacao> ocupadas =
                marcacoes.sobrepostas(clinicoId, inicioDia, fimDia, EstadoMarcacao.CANCELADA);
        Instant agora = Instant.now();

        List<HorarioLivreResponse> livres = new ArrayList<>();
        for (HorarioAtendimento bloco : blocos) {
            LocalDateTime cursor = data.atTime(bloco.getHorarioInicio());
            LocalDateTime limite = data.atTime(bloco.getHorarioFim());
            while (!cursor.plusMinutes(bloco.getDuracaoMin()).isAfter(limite)) {
                Instant inicio = cursor.atZone(fuso).toInstant();
                Instant fim = cursor.plusMinutes(bloco.getDuracaoMin()).atZone(fuso).toInstant();
                boolean futuro = inicio.isAfter(agora);
                boolean livre = ocupadas.stream()
                        .noneMatch(m -> m.getInicio().isBefore(fim) && m.getFim().isAfter(inicio));
                if (futuro && livre) {
                    livres.add(new HorarioLivreResponse(inicio, fim));
                }
                cursor = cursor.plusMinutes(bloco.getDuracaoMin());
            }
        }
        livres.sort(Comparator.comparing(HorarioLivreResponse::inicio));
        return livres;
    }
}