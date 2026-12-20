-- necessario paras as exclusion contrainsts ne marcacao
CREATE EXTENSION IF NOT EXISTS btree_gist;

-- usada para tornar tabelas "so de acrescentar"
CREATE FUNCTION bloquear_alteracao() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
    RAISE EXCEPTION 'A tabela % e so de acrescentar: % nao permitido',
        TG_TABLE_NAME, TG_OP;
END;
$$;

CREATE TABLE utilizador (
    id UUID DEFAULT gen_random_uuid() NOT NULL,
    login VARCHAR(50) NOT NULL,
    email VARCHAR(150) NOT NULL,
    nome VARCHAR(150) NOT NULL,
    password_hash VARCHAR(100) NOT NULL,
    perfil VARCHAR(20) NOT NULL,
    ativo BOOLEAN DEFAULT TRUE NOT NULL,
    tentativas_falhadas INTEGER DEFAULT 0 NOT NULL,
    bloqueado_ate TIMESTAMPTZ,
    deve_mudar_password BOOLEAN DEFAULT FALSE NOT NULL,
    criado_em TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP NOT NULL,
     CONSTRAINT pk_utilizador PRIMARY KEY(id),
    CONSTRAINT uq_utilizador_login UNIQUE(login),
    CONSTRAINT uq_utilizador_email UNIQUE(email),
    CONSTRAINT ck_utilizador_perfil CHECK (perfil IN ('UTENTE', 'CLINICO', 'ADMINISTRATIVO')),
    CONSTRAINT ck_utilizador_tentativas CHECK (tentativas_falhadas >= 0),
    CONSTRAINT ck_utilizador_email CHECK (email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$')
);


CREATE TABLE entidade_financeira (
    id UUID DEFAULT gen_random_uuid() NOT NULL,
    nome VARCHAR(150) NOT NULL,
    CONSTRAINT pk_entidade_financeira PRIMARY KEY(id),
    CONSTRAINT uq_entidade_financeira_nome UNIQUE(nome)
);

CREATE TABLE utente (
    id UUID DEFAULT gen_random_uuid() NOT NULL,
    utilizador_id UUID NOT NULL,
    data_nascimento DATE NOT NULL,
    morada VARCHAR(200) NOT NULL,
    localidade VARCHAR(100) NOT NULL,
    codigo_postal VARCHAR(20) NOT NULL,
    telefone VARCHAR(30) NOT NULL,
    numero_utente_entidade VARCHAR(50) NOT NULL,
    entidade_financeira_id UUID NOT NULL,
    CONSTRAINT pk_utente PRIMARY KEY(id),
    CONSTRAINT uq_utente_utilizador_id UNIQUE(utilizador_id),
    CONSTRAINT uq_utente_entidade_numero UNIQUE(entidade_financeira_id, numero_utente_entidade),
    CONSTRAINT fk_utente_utilizador_id FOREIGN KEY(utilizador_id) REFERENCES utilizador(id),
    CONSTRAINT fk_utente_entidade_financeira_id FOREIGN KEY(entidade_financeira_id) REFERENCES entidade_financeira(id)
);

CREATE TABLE clinico (
    id UUID DEFAULT gen_random_uuid() NOT NULL,
    utilizador_id UUID NOT NULL,
    numero_profissional VARCHAR(50) NOT NULL,
    telefone VARCHAR(30),
    CONSTRAINT pk_clinico PRIMARY KEY(id),
    CONSTRAINT uq_clinico_utilizador_id UNIQUE(utilizador_id),
    CONSTRAINT uq_clinico_numero_profissional UNIQUE(numero_profissional),
    CONSTRAINT fk_clinico_utilizador_id FOREIGN KEY(utilizador_id) REFERENCES utilizador(id)
);

CREATE TABLE administrativo (
    id UUID DEFAULT gen_random_uuid() NOT NULL,
    utilizador_id UUID NOT NULL,
    CONSTRAINT pk_administrativo PRIMARY KEY(id),
    CONSTRAINT uq_administrativo_utilizador_id UNIQUE(utilizador_id),
    CONSTRAINT fk_administrativo_utilizador_id FOREIGN KEY(utilizador_id) REFERENCES utilizador(id)
);

CREATE INDEX ix_utente_entidade_financeira_id ON utente (entidade_financeira_id);