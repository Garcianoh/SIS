package sis.hospitalar.rcu.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.UUID;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "rcu")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Rcu {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "utente_id", nullable = false, updatable = false)
    private UUID utenteId;

    @Enumerated(EnumType.STRING)
    @Column(length = 15)
    private Sexo sexo;

    @Column(name = "grupo_sanguineo", length = 3)
    private String grupoSanguineo;

    @Column(name = "atualizado_por", nullable = false)
    private UUID atualizadoPor;

    @Column(name = "atualizado_em", nullable = false)
    private Instant atualizadoEm;

    public static Rcu criar(UUID utenteId, UUID atualizadoPor, Instant agora) {
        Rcu rcu = new Rcu();
        rcu.utenteId = utenteId;
        rcu.atualizadoPor = atualizadoPor;
        rcu.atualizadoEm = agora;
        return rcu;
    }
}