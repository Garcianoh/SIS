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
import java.time.LocalDate;
import java.util.UUID;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "registo_pessoal")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class RegistoPessoal {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "rcu_id", nullable = false, updatable = false)
    private UUID rcuId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private TipoRegistoPessoal tipo;

    //Texto cifrado (AES-GCM, base64). */
    @Column(nullable = false)
    private String descricao;

    @Column(nullable = false)
    private LocalDate data;

    @Column(name = "criado_em", nullable = false, updatable = false)
    private Instant criadoEm;

    public static RegistoPessoal criar(UUID rcuId, TipoRegistoPessoal tipo, String descricaoCifrada,
                                       LocalDate data, Instant agora) {
        RegistoPessoal r = new RegistoPessoal();
        r.rcuId = rcuId;
        r.tipo = tipo;
        r.descricao = descricaoCifrada;
        r.data = data;
        r.criadoEm = agora;
        return r;
    }

    public void atualizar(TipoRegistoPessoal tipo, String descricaoCifrada, LocalDate data) {
        this.tipo = tipo;
        this.descricao = descricaoCifrada;
        this.data = data;
    }
}