package sis.hospitalar.utente.domain;

import java.time.LocalDate;
import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "utente")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Utente {
    
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, updatable = false)
    private UUID utilizadorId;

    @Column(nullable = false)
    private LocalDate dataNascimento;

    @Column(nullable = false, length = 200)
    private String morada;

    @Column(nullable = false, length = 100)
    private String localidade;

    @Column(nullable = false, length = 20)
    private String codigoPostal;

    @Column(nullable = false, length = 30)
    private String telefone;

    @Column(nullable = false, length = 50)
    private String numeroUtenteEntidade;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "entidade_financeira_id", nullable = false)
    private EntidadeFinanceira entidadeFinanceira;

    public static Utente novo(
        UUID utilizadorId,
        LocalDate dataNascimento,
        String morada,
        String localidade,
        String codigoPostal,
        String telefone,
        String numeroUtenteEntidade,
        EntidadeFinanceira entidadeFinanceira
    ) {
        Utente u = new Utente();
            u.utilizadorId = utilizadorId;
            u.dataNascimento = dataNascimento;
            u.morada = morada;
            u.localidade = localidade;
            u.codigoPostal = codigoPostal;
            u.telefone = telefone;
            u.numeroUtenteEntidade = numeroUtenteEntidade;
            u.entidadeFinanceira= entidadeFinanceira;
        return u;
    }
}
