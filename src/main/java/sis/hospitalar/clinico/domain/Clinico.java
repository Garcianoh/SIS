package sis.hospitalar.clinico.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.LinkedHashSet;
import java.util.Set;
import java.util.UUID;

//Dados profissionais do clinico. A identidade (nome, login) esta no modulo
//de seguranca; aqui so se guarda o id dessa conta, nunca uma referencia a entidade.
@Entity
@Table(name = "clinico")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Clinico {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, updatable = false)
    private UUID utilizadorId;

    @Column(nullable = false, length = 50)
    private String numeroProfissional;

    @Column(length = 30)
    private String telefone;

    @Column(length = 200)
    private String fotoUrl;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
            name = "clinico_especialidade",
            joinColumns = @JoinColumn(name = "clinico_id"),
            inverseJoinColumns = @JoinColumn(name = "especialidade_id"))
    private Set<Especialidade> especialidades = new LinkedHashSet<>();
}