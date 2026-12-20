CREATE TABLE matriz_acesso (
    id UUID DEFAULT gen_random_uuid() NOT NULL,
    perfil VARCHAR(20) NOT NULL,
    recurso VARCHAR(40) NOT NULL,
    accao VARCHAR(20) NOT NULL,
    permitido BOOLEAN DEFAULT TRUE NOT NULL,
    CONSTRAINT pk_matriz_acesso PRIMARY KEY(id),
    CONSTRAINT uq_matriz_acesso_perfil_recurso_accao UNIQUE(perfil, recurso, accao),
    CONSTRAINT ck_matriz_acesso_perfil CHECK (perfil IN ('UTENTE', 'CLINICO', 'ADMINISTRATIVO'))
);

CREATE TABLE audit_log (
    id UUID DEFAULT gen_random_uuid() NOT NULL,
    utilizador_id UUID,
    perfil VARCHAR(20),
    accao VARCHAR(20) NOT NULL,
    recurso_tipo VARCHAR(40) NOT NULL,
    recurso_id UUID,
    rcu_id UUID,
    resultado VARCHAR(10) NOT NULL,
    ip VARCHAR(45) NOT NULL,
    criado_em TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT pk_audit_log PRIMARY KEY(id),
    CONSTRAINT fk_audit_log_utilizador_id FOREIGN KEY(utilizador_id) REFERENCES utilizador(id),
    CONSTRAINT fk_audit_log_rcu_id FOREIGN KEY(rcu_id) REFERENCES rcu(id),
    CONSTRAINT ck_audit_log_resultado CHECK (resultado IN ('PERMITIDO', 'NEGADO'))
);

CREATE TABLE notificacao (
    id UUID DEFAULT gen_random_uuid() NOT NULL,
    destinatario_id UUID NOT NULL,
    tipo VARCHAR(15) NOT NULL,
    canal VARCHAR(10) DEFAULT 'EMAIL' NOT NULL,
    assunto VARCHAR(200) NOT NULL,
    corpo TEXT NOT NULL,
    estado VARCHAR(10) DEFAULT 'PENDENTE' NOT NULL,
    tentativas INTEGER DEFAULT 0 NOT NULL,
    proxima_tentativa TIMESTAMPTZ,
    marcacao_id UUID,
    criado_em TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP NOT NULL,
    enviado_em TIMESTAMPTZ,
    CONSTRAINT pk_notificacao PRIMARY KEY(id),
    CONSTRAINT fk_notificacao_destinatario_id FOREIGN KEY(destinatario_id) REFERENCES utilizador(id),
    CONSTRAINT fk_notificacao_marcacao_id FOREIGN KEY(marcacao_id) REFERENCES marcacao(id),
    CONSTRAINT ck_notificacao_tipo CHECK (tipo IN ('CONFIRMACAO', 'CANCELAMENTO', 'LEMBRETE', 'CREDENCIAIS')),
    CONSTRAINT ck_notificacao_canal CHECK (canal IN ('EMAIL', 'SMS')),
    CONSTRAINT ck_notificacao_estado CHECK (estado IN ('PENDENTE', 'ENVIADA', 'FALHADA')),
    CONSTRAINT ck_notificacao_tentativas CHECK (tentativas >= 0)
);


-- tabela tecnica da biblioteca ShedLock
CREATE TABLE shedlock (
    name VARCHAR(64) NOT NULL,
    lock_until TIMESTAMP(3) NOT NULL,
    locked_at TIMESTAMP(3) NOT NULL,
    locked_by VARCHAR(255) NOT NULL,
    CONSTRAINT pk_shedlock PRIMARY KEY(name)
);


CREATE TRIGGER trg_audit_log_imutavel
    BEFORE UPDATE OR DELETE ON audit_log
    FOR EACH ROW EXECUTE FUNCTION bloquear_alteracao();

-- um unico lembrete por marcacao (evita e-mails duplicados)
CREATE UNIQUE INDEX uq_notificacao_lembrete_marcacao_id
    ON notificacao (marcacao_id) WHERE tipo = 'LEMBRETE';

CREATE INDEX ix_audit_log_rcu_criado_em ON audit_log (rcu_id, criado_em);
CREATE INDEX ix_audit_log_utilizador_criado_em ON audit_log (utilizador_id, criado_em);
CREATE INDEX ix_notificacao_destinatario_id ON notificacao (destinatario_id);
CREATE INDEX ix_notificacao_marcacao_id ON notificacao (marcacao_id);
CREATE INDEX ix_notificacao_estado_proxima_tentativa ON notificacao (estado, proxima_tentativa);