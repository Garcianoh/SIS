package sis.hospitalar.notificacao.service;

import java.time.Instant;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sis.hospitalar.notificacao.domain.Notificacao;
import sis.hospitalar.notificacao.repository.NotificacaoRepository;

@Slf4j
@Service
public class EnvioNotificacoes {

    private static final int TAMANHO_LOTE = 20;
    private static final int MAX_TENTATIVAS = 5;

    private final NotificacaoRepository repositorio;
    private final EnviadorEmail enviador;

    public EnvioNotificacoes(NotificacaoRepository repositorio, EnviadorEmail enviador) {
        this.repositorio = repositorio;
        this.enviador = enviador;
    }

    @Scheduled(fixedDelayString = "${sis.notificacao.intervalo-ms:15000}")
    @Transactional
    public void enviarPendentes() {
        for (Notificacao n : repositorio.reclamarPendentes(Instant.now(), TAMANHO_LOTE)) {
            try {
                String email = repositorio.emailDoDestinatario(n.getDestinatarioId())
                        .orElseThrow(() -> new IllegalStateException("destinatario sem email"));
                                enviador.enviar(email, n.getAssunto(), n.getCorpo(), n.getCorpoHtml());
                n.marcarEnviada(Instant.now());
            } catch (Exception e) {
                log.warn("falha ao enviar notificacao {} ({})", n.getId(), e.getClass().getSimpleName());
                n.registarFalha(Instant.now(), MAX_TENTATIVAS);
            }
        }
    }
}