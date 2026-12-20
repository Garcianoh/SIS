CREATE TABLE restricao_acesso (
    id UUID DEFAULT gen_random_uuid() NOT NULL,
    utente_id UUID NOT NULL,
    utilizador_id UUID NOT NULL,
    categoria VARCHAR(20) NOT NULL,
    criado_em TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT pk_restricao_acesso PRIMARY KEY(id),
    CONSTRAINT uq_restricao_acesso_utente_utilizador_categoria UNIQUE(utente_id, utilizador_id, categoria),
    CONSTRAINT fk_restricao_acesso_utente_id FOREIGN KEY(utente_id) REFERENCES utente(id),
    CONSTRAINT fk_restricao_acesso_utilizador_id FOREIGN KEY(utilizador_id) REFERENCES utilizador(id),
    CONSTRAINT ck_restricao_acesso_categoria CHECK (categoria IN ('ADMINISTRATIVO', 'PESSOAL', 'MEDICO_PUBLICO'))
);

CREATE TABLE delegacao (
    id UUID DEFAULT gen_random_uuid() NOT NULL,
    utente_id UUID NOT NULL,
    delegado_id UUID NOT NULL,
    pode_ver_clinico BOOLEAN DEFAULT FALSE NOT NULL,
    pode_marcar BOOLEAN DEFAULT FALSE NOT NULL,
    pode_editar_admin BOOLEAN DEFAULT FALSE NOT NULL,
    valida_de TIMESTAMPTZ NOT NULL,
    valida_ate TIMESTAMPTZ NOT NULL,
    consentimento_em TIMESTAMPTZ NOT NULL,
    revogada_em TIMESTAMPTZ,
    CONSTRAINT pk_delegacao PRIMARY KEY(id),
    CONSTRAINT fk_delegacao_utente_id FOREIGN KEY(utente_id) REFERENCES utente(id),
    CONSTRAINT fk_delegacao_delegado_id FOREIGN KEY(delegado_id) REFERENCES utilizador(id),
    CONSTRAINT ck_delegacao_validade CHECK (valida_ate > valida_de)
);


CREATE INDEX ix_restricao_acesso_utente_id ON restricao_acesso (utente_id);
CREATE INDEX ix_restricao_acesso_utilizador_id ON restricao_acesso (utilizador_id);
CREATE INDEX ix_delegacao_utente_id ON delegacao (utente_id);
CREATE INDEX ix_delegacao_delegado_id ON delegacao (delegado_id);
