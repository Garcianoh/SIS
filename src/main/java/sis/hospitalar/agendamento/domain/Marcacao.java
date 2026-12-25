package sis.hospitalar.agendamento.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Version;
import java.time.Instant;
import java.util.UUID;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "marcacao")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Marcacao {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 10)
    private TipoMarcacao tipo;

    @Column(name = "utente_id", nullable = false, updatable = false)
    private UUID utenteId;

    @Column(name = "clinico_id", nullable = false, updatable = false)
    private UUID clinicoId;

    @Column(name = "exame_id", updatable = false)
    private UUID exameId;

    @Column(nullable = false)
    private Instant inicio;

    @Column(nullable = false)
    private Instant fim;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 15)
    private EstadoMarcacao estado;

    @Column(name = "criado_por", nullable = false, updatable = false)
    private UUID criadoPor;

    @Version
    private long versao;

    @Column(name = "criado_em", nullable = false, updatable = false)
    private Instant criadoEm;

    public static Marcacao consulta(UUID utenteId, UUID clinicoId, Instant inicio, Instant fim,
                                    UUID criadoPor, Instant agora) {
        Marcacao m = new Marcacao();
        m.tipo = TipoMarcacao.CONSULTA;
        m.utenteId = utenteId;
        m.clinicoId = clinicoId;
        m.inicio = inicio;
        m.fim = fim;
        m.estado = EstadoMarcacao.MARCADA;
        m.criadoPor = criadoPor;
        m.criadoEm = agora;
        return m;
    }

    public void cancelar() {
        this.estado = EstadoMarcacao.CANCELADA;
    }

    public void reagendar(Instant novoInicio, Instant novoFim) {
        this.inicio = novoInicio;
        this.fim = novoFim;
    }
}