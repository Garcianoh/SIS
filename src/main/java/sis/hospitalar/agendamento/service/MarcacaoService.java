package sis.hospitalar.agendamento.service;

import java.time.Instant;
import java.util.List;
import java.util.UUID;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.orm.ObjectOptimisticLockingFailureException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sis.hospitalar.agendamento.domain.EstadoMarcacao;
import sis.hospitalar.agendamento.domain.Marcacao;
import sis.hospitalar.agendamento.repository.MarcacaoRepository;
import sis.hospitalar.agendamento.web.dto.HorarioLivreResponse;
import sis.hospitalar.agendamento.web.dto.MarcacaoResponse;
import sis.hospitalar.agendamento.web.dto.MarcarConsultaRequest;
import sis.hospitalar.agendamento.web.dto.ReagendarMarcacaoRequest;
import sis.hospitalar.clinico.service.ClinicoConsultaService;
import sis.hospitalar.comum.excecao.BusinessException;
import sis.hospitalar.notificacao.service.NotificacaoService;
import sis.hospitalar.utente.service.UtenteConsultaService;

@Service
public class MarcacaoService {

    private final MarcacaoRepository marcacoes;
    private final DisponibilidadeService disponibilidade;
    private final UtenteConsultaService utentes;
    private final ClinicoConsultaService clinicos;
    private final NotificacaoService notificacoes;

    public MarcacaoService(MarcacaoRepository marcacoes,
                           DisponibilidadeService disponibilidade,
                           UtenteConsultaService utentes,
                           ClinicoConsultaService clinicos,
                           NotificacaoService notificacoes) {
        this.marcacoes = marcacoes;
        this.disponibilidade = disponibilidade;
        this.utentes = utentes;
        this.clinicos = clinicos;
        this.notificacoes = notificacoes;
    }

    @Transactional
    public MarcacaoResponse marcar(UUID utilizadorId, MarcarConsultaRequest pedido) {
        UUID utenteId = utentes.idDoUtilizador(utilizadorId);
        return criar(utenteId, utilizadorId, pedido.clinicoId(), pedido.inicio());
    }

    /** Reutilizavel pelo pessoal administrativo (marcar em nome de um utente). */
    @Transactional
    public MarcacaoResponse criar(UUID utenteId, UUID criadoPor, UUID clinicoId, Instant inicio) {
        HorarioLivreResponse horario = horarioLivre(clinicoId, inicio);

        Marcacao marcacao = Marcacao.consulta(
                utenteId, clinicoId, horario.inicio(), horario.fim(), criadoPor, Instant.now());
        Marcacao guardada;
        try {
            guardada = marcacoes.saveAndFlush(marcacao);
        } catch (DataIntegrityViolationException e) {
            throw BusinessException.conflito(
                    "horario ja ocupado, ou o utente ja tem uma marcacao nesse periodo");
        }

        notificacoes.confirmacaoDeMarcacao(
                utentes.utilizadorDoUtente(utenteId),
                guardada.getId(),
                clinicos.nomeDoClinico(clinicoId),
                guardada.getInicio());
        return paraResposta(guardada);
    }

    @Transactional(readOnly = true)
    public List<MarcacaoResponse> minhas(UUID utilizadorId) {
        UUID utenteId = utentes.idDoUtilizador(utilizadorId);
        return marcacoes.findByUtenteIdOrderByInicioDesc(utenteId).stream()
                .map(MarcacaoService::paraResposta)
                .toList();
    }

    @Transactional
    public MarcacaoResponse reagendar(UUID utilizadorId, UUID marcacaoId,
                                      ReagendarMarcacaoRequest pedido) {
        Marcacao marcacao = obterDoUtente(utilizadorId, marcacaoId);

        if (marcacao.getVersao() != pedido.versao()) {
            throw BusinessException.conflito(
                    "a marcacao foi alterada entretanto; atualize e tente novamente");
        }
        exigirMarcadaEFutura(marcacao, "reagendar");
        if (pedido.inicio().equals(marcacao.getInicio())) {
            throw BusinessException.pedidoInvalido("indique um horario diferente do atual");
        }

        HorarioLivreResponse horario = horarioLivre(marcacao.getClinicoId(), pedido.inicio());
        marcacao.reagendar(horario.inicio(), horario.fim());
        try {
            marcacoes.saveAndFlush(marcacao);
        } catch (DataIntegrityViolationException | ObjectOptimisticLockingFailureException e) {
            throw BusinessException.conflito(
                    "o horario ja foi ocupado ou a marcacao foi alterada; tente novamente");
        }

        notificacoes.descartarLembretePendente(marcacao.getId());
        notificacoes.reagendamentoDeMarcacao(
                utilizadorId,
                marcacao.getId(),
                clinicos.nomeDoClinico(marcacao.getClinicoId()),
                marcacao.getInicio());
        return paraResposta(marcacao);
    }

    @Transactional
    public MarcacaoResponse cancelar(UUID utilizadorId, UUID marcacaoId) {
        Marcacao marcacao = obterDoUtente(utilizadorId, marcacaoId);
        exigirMarcadaEFutura(marcacao, "cancelar");
        marcacao.cancelar();

        notificacoes.descartarLembretePendente(marcacao.getId());
        notificacoes.cancelamentoDeMarcacao(
                utilizadorId,
                marcacao.getId(),
                clinicos.nomeDoClinico(marcacao.getClinicoId()),
                marcacao.getInicio());
        return paraResposta(marcacao);
    }

    private HorarioLivreResponse horarioLivre(UUID clinicoId, Instant inicio) {
        var data = inicio.atZone(disponibilidade.fuso()).toLocalDate();
        return disponibilidade.horariosLivres(clinicoId, data).stream()
                .filter(h -> h.inicio().equals(inicio))
                .findFirst()
                .orElseThrow(() -> BusinessException.conflito("horario indisponivel"));
    }

    private Marcacao obterDoUtente(UUID utilizadorId, UUID marcacaoId) {
        UUID utenteId = utentes.idDoUtilizador(utilizadorId);
        return marcacoes.findById(marcacaoId)
                .filter(m -> m.getUtenteId().equals(utenteId))
                .orElseThrow(() -> BusinessException.naoEncontrado("marcacao nao encontrada"));
    }

    private static void exigirMarcadaEFutura(Marcacao marcacao, String accao) {
        if (marcacao.getEstado() != EstadoMarcacao.MARCADA) {
            throw BusinessException.conflito("so e possivel " + accao + " marcacoes no estado MARCADA");
        }
        if (!marcacao.getInicio().isAfter(Instant.now())) {
            throw BusinessException.conflito("a marcacao ja comecou");
        }
    }

    private static MarcacaoResponse paraResposta(Marcacao m) {
        return new MarcacaoResponse(m.getId(), m.getTipo(), m.getClinicoId(),
                m.getInicio(), m.getFim(), m.getEstado(), m.getVersao());
    }
}