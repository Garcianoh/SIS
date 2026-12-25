package sis.hospitalar.agendamento.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.UUID;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "horario_atendimento")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class HorarioAtendimento {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "clinico_id", nullable = false)
    private UUID clinicoId;

    // 1 = segunda ... 7 = domingo. 
    @Column(name = "dia_semana", nullable = false)
    private int diaSemana;

    @Column(name = "horario_inicio", nullable = false)
    private LocalTime horarioInicio;

    @Column(name = "horario_fim", nullable = false)
    private LocalTime horarioFim;

    @Column(name = "duracao_min", nullable = false)
    private int duracaoMin;

    @Column(name = "valido_de", nullable = false)
    private LocalDate validoDe;

    @Column(name = "valido_ate")
    private LocalDate validoAte;
}