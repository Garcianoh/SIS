package sis.hospitalar.agendamento.service;

import java.time.Duration;
import java.time.Instant;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sis.hospitalar.agendamento.domain.Marcacao;
import sis.hospitalar.agendamento.repository.MarcacaoRepository;
import sis.hospitalar.clinico.service.ClinicoConsultaService;
import sis.hospitalar.notificacao.service.NotificacaoService;
import sis.hospitalar.utente.service.UtenteConsultaService;

//Cria o lembrete das marcacoes que comecam nas proximas 24 horas. */
@Slf4j
@Service
public class LembretesDeMarcacao {

    private static final long CHAVE_BLOQUEIO = 7_241_001L;
    private static final int TAMANHO_LOTE = 50;

    private final MarcacaoRepository marcacoes;
    private final UtenteConsultaService utentes;
    private final ClinicoConsultaService clinicos;
    private final NotificacaoService notificacoes;

    public LembretesDeMarcacao(MarcacaoRepository marcacoes,
                               UtenteConsultaService utentes,
                               ClinicoConsultaService clinicos,
                               NotificacaoService notificacoes) {
        this.marcacoes = marcacoes;
        this.utentes = utentes;
        this.clinicos = clinicos;
        this.notificacoes = notificacoes;
    }

    @Scheduled(fixedDelayString = "${sis.agenda.intervalo-lembretes-ms:300000}")
    @Transactional
    public void criarLembretes() {
        if (!marcacoes.tentarBloqueio(CHAVE_BLOQUEIO)) {
            return; // outra instancia esta a tratar disto
        }
        Instant agora = Instant.now();
        // so marcacoes que comecam entre daqui a 1h e 24h, e criadas ha mais de 1h
        // (quem acabou de marcar ja recebeu a confirmacao)
        for (Marcacao m : marcacoes.paraLembrar(
                agora.plus(Duration.ofHours(1)),
                agora.plus(Duration.ofHours(24)),
                agora.minus(Duration.ofHours(1)),
                TAMANHO_LOTE)) {
            notificacoes.lembreteDeMarcacao(
                    utentes.utilizadorDoUtente(m.getUtenteId()),
                    m.getId(),
                    clinicos.nomeDoClinico(m.getClinicoId()),
                    m.getInicio());
            log.info("lembrete criado para a marcacao {}", m.getId());
        }
    }
}