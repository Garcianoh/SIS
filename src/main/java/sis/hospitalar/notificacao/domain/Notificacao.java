package sis.hospitalar.notificacao.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Duration;
import java.time.Instant;
import java.util.UUID;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "notificacao")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Notificacao {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "destinatario_id", nullable = false, updatable = false)
    private UUID destinatarioId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 15)
    private TipoNotificacao tipo;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 10)
    private CanalNotificacao canal;

    @Column(nullable = false, length = 200)
    private String assunto;

    @Column(nullable = false)
    private String corpo;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 10)
    private EstadoNotificacao estado;

    @Column(nullable = false)
    private int tentativas;

    @Column(name = "proxima_tentativa")
    private Instant proximaTentativa;

    @Column(name = "marcacao_id", updatable = false)
    private UUID marcacaoId;

    @Column(name = "criado_em", nullable = false, updatable = false)
    private Instant criadoEm;

    @Column(name = "enviado_em")
    private Instant enviadoEm;

    @Column(name = "corpo_html")
    private String corpoHtml;

    public static Notificacao email(UUID destinatarioId, TipoNotificacao tipo, String assunto,
                                    String corpo, String corpoHtml, UUID marcacaoId, Instant agora) {
        Notificacao n = new Notificacao();
        n.destinatarioId = destinatarioId;
        n.tipo = tipo;
        n.canal = CanalNotificacao.EMAIL;
        n.assunto = assunto;
        n.corpo = corpo;
        n.corpoHtml = corpoHtml;
        n.estado = EstadoNotificacao.PENDENTE;
        n.marcacaoId = marcacaoId;
        n.criadoEm = agora;
        return n;
    }

    public void marcarEnviada(Instant agora) {
        this.estado = EstadoNotificacao.ENVIADA;
        this.enviadoEm = agora;
    }

    //Recuo exponencial (2, 4, 8, 16 min); ao fim de maxTentativas fica FALHADA.
    public void registarFalha(Instant agora, int maxTentativas) {
        this.tentativas++;
        if (this.tentativas >= maxTentativas) {
            this.estado = EstadoNotificacao.FALHADA;
            this.proximaTentativa = null;
        } else {
            this.proximaTentativa = agora.plus(Duration.ofMinutes(1L << this.tentativas));
        }
    }
}