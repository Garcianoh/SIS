package sis.hospitalar.seguranca.domain;

import java.time.Duration;
import java.time.Instant;
import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "utilizador")
@Getter
@Setter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Utilizador {
    
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, length = 50, updatable = false)
    private String login;

    @Column(nullable = false, length = 150)
    private String email;

    @Column(nullable = false, length = 100)
    private String nome;

    @Column(nullable = false, length = 100)
    private String passwordHash;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20, updatable = false)
    private Perfil perfil;

    @Column(nullable = false)
    private boolean ativo = true;

    @Column(nullable = false)
    private int tentativasFalhadas;

    private Instant bloqueadoAte;

    @Column(nullable = false)
    private boolean deveMudarPassword;

    @Column(nullable = false, updatable = false)
    private Instant criadoEm;

    public static Utilizador novo(
        String login, 
        String email, 
        String nome, 
        String passwordHash, 
        Perfil perfil, 
        boolean deveMudarPassword
    ) {
        Utilizador u = new Utilizador();
            u.login = login;
            u.email = email;
            u.nome = nome;
            u.passwordHash = passwordHash;
            u.perfil = perfil;
            u.deveMudarPassword = deveMudarPassword;
        return u;
    }

    @PrePersist
    void aoCriar() {
        if (criadoEm == null) {
            criadoEm = Instant.now();
        }
    }

    public boolean estaBloqueado (Instant agora) {
        return bloqueadoAte != null && bloqueadoAte.isAfter(agora);
    }

    public void registarFalhaDeLogin(int maximoTentativas, Duration duracaoBloqueio, Instant agora) {
        tentativasFalhadas++;
        if (tentativasFalhadas >= maximoTentativas) {
            bloqueadoAte = agora.plus(duracaoBloqueio);
            tentativasFalhadas = 0;
        }
    }

    public void registarLoginComSucesso() {
        tentativasFalhadas = 0;
        bloqueadoAte = null;
    }

    public void alterarpasswordHash(String novoHash) {
        this.passwordHash = novoHash;
        this.deveMudarPassword = false;
    }

    public void desativar() {
        this.ativo = false;
    }
}
