CREATE TABLE especialidade (
    id UUID DEFAULT gen_random_uuid() NOT NULL,
    nome VARCHAR(100) NOT NULL,
    ativa BOOLEAN DEFAULT TRUE NOT NULL,
    CONSTRAINT pk_especialidade PRIMARY KEY(id),
    CONSTRAINT uq_especialidade_nome UNIQUE(nome)
);

CREATE TABLE clinico_especialidade (
    clinico_id UUID NOT NULL,
    especialidade_id UUID NOT NULL,
    CONSTRAINT pk_clinico_especialidade PRIMARY KEY(clinico_id, especialidade_id),
    CONSTRAINT fk_clinico_especialidade_clinico_id FOREIGN KEY(clinico_id) REFERENCES clinico(id),
    CONSTRAINT fk_clinico_especialidade_especialidade_id FOREIGN KEY(especialidade_id) REFERENCES especialidade(id)
);

CREATE TABLE exame (
    id UUID DEFAULT gen_random_uuid() NOT NULL,
    nome VARCHAR(100) NOT NULL,
    requer_prescricao BOOLEAN DEFAULT FALSE NOT NULL,
    especialidade_id UUID NOT NULL,
    duracao_min INTEGER NOT NULL,
    ativo BOOLEAN DEFAULT TRUE NOT NULL,
    CONSTRAINT pk_exame PRIMARY KEY(id),
    CONSTRAINT uq_exame_nome UNIQUE(nome),
    CONSTRAINT fk_exame_especialidade_id FOREIGN KEY(especialidade_id) REFERENCES especialidade(id),
    CONSTRAINT ck_exame_duracao CHECK (duracao_min > 0)
);

CREATE TABLE horario_atendimento (
    id UUID DEFAULT gen_random_uuid() NOT NULL,
    clinico_id UUID NOT NULL,
    dia_semana INTEGER NOT NULL,
    horario_inicio TIME NOT NULL,
    horario_fim TIME NOT NULL,
    duracao_min INTEGER NOT NULL,
    valido_de DATE NOT NULL,
    valido_ate DATE,
    CONSTRAINT pk_horario_atendimento PRIMARY KEY(id),
    CONSTRAINT fk_horario_atendimento_clinico_id FOREIGN KEY(clinico_id) REFERENCES clinico(id),
    CONSTRAINT ck_horario_atendimento_dia CHECK (dia_semana BETWEEN 1 AND 7),
    CONSTRAINT ck_horario_atendimento_horas CHECK (horario_fim > horario_inicio),
    CONSTRAINT ck_horario_atendimento_duracao CHECK (duracao_min > 0),
    CONSTRAINT ck_horario_atendimento_validade CHECK (valido_ate IS NULL OR valido_ate > valido_de)
);


CREATE TABLE marcacao (
    id UUID DEFAULT gen_random_uuid() NOT NULL,
    tipo VARCHAR(10) NOT NULL,
    utente_id UUID NOT NULL,
    clinico_id UUID NOT NULL,
    exame_id UUID,
    inicio TIMESTAMPTZ NOT NULL,
    fim TIMESTAMPTZ NOT NULL,
    estado VARCHAR(15) DEFAULT 'MARCADA' NOT NULL,
    criado_por UUID NOT NULL,
    versao BIGINT DEFAULT 0 NOT NULL,
    criado_em TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT pk_marcacao PRIMARY KEY(id),
    CONSTRAINT fk_marcacao_utente_id FOREIGN KEY(utente_id) REFERENCES utente(id),
    CONSTRAINT fk_marcacao_clinico_id FOREIGN KEY(clinico_id) REFERENCES clinico(id),
    CONSTRAINT fk_marcacao_exame_id FOREIGN KEY(exame_id) REFERENCES exame(id),
    CONSTRAINT fk_marcacao_criado_por FOREIGN KEY(criado_por) REFERENCES utilizador(id),
    CONSTRAINT ck_marcacao_tipo CHECK (tipo IN ('CONSULTA', 'EXAME')),
    CONSTRAINT ck_marcacao_estado CHECK (estado IN ('MARCADA', 'CANCELADA', 'REALIZADA')),
    CONSTRAINT ck_marcacao_tempo CHECK (fim > inicio),
    CONSTRAINT ck_marcacao_exame CHECK (
        (tipo = 'EXAME' AND exame_id IS NOT NULL) OR
        (tipo = 'CONSULTA' AND exame_id IS NULL)
    ),
    -- RF21: o mesmo clinico nunca tem duas marcacoes sobrepostas
    CONSTRAINT ex_marcacao_clinico_sem_sobreposicao EXCLUDE USING gist (
        clinico_id WITH =, tstzrange(inicio, fim) WITH &&
    ) WHERE (estado <> 'CANCELADA'),
    -- o mesmo utente tambem nao pode ter duas marcacoes sobrepostas
    CONSTRAINT ex_marcacao_utente_sem_sobreposicao EXCLUDE USING gist (
        utente_id WITH =, tstzrange(inicio, fim) WITH &&
    ) WHERE (estado <> 'CANCELADA')
);

CREATE INDEX ix_clinico_especialidade_especialidade_id ON clinico_especialidade (especialidade_id);
CREATE INDEX ix_exame_especialidade_id ON exame (especialidade_id);
CREATE INDEX ix_horario_atendimento_clinico_dia ON horario_atendimento (clinico_id, dia_semana);
CREATE INDEX ix_marcacao_utente_inicio ON marcacao (utente_id, inicio);
CREATE INDEX ix_marcacao_clinico_inicio ON marcacao (clinico_id, inicio);
CREATE INDEX ix_marcacao_exame_id ON marcacao (exame_id);
CREATE INDEX ix_marcacao_criado_por ON marcacao (criado_por);
CREATE INDEX ix_marcacao_estado_inicio ON marcacao (estado, inicio);