package sis.hospitalar.rcu.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.UUID;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.Immutable;

@Entity
@Immutable
@Table(name = "registo_medico")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class RegistoMedico {

    @Id
    private UUID id;

    @Column(name = "rcu_id", nullable = false)
    private UUID rcuId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private TipoRegistoMedico tipo;

    /** Texto cifrado (AES-GCM, base64). */
    @Column(nullable = false)
    private String conteudo;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 10)
    private Visibilidade visibilidade;

    @Column(name = "clinico_id", nullable = false)
    private UUID clinicoId;

    @Column(nullable = false)
    private int versao;

    @Column(name = "substitui_id")
    private UUID substituiId;

    @Column(name = "criado_em", nullable = false)
    private Instant criadoEm;
}