CREATE TABLE rcu (
    id UUID DEFAULT gen_random_uuid() NOT NULL,
    utente_id UUID NOT NULL,
    sexo VARCHAR(15),
    grupo_sanguineo VARCHAR(3),
    atualizado_por UUID NOT NULL,
    atualizado_em TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT pk_rcu PRIMARY KEY(id),
    CONSTRAINT uq_rcu_utente_id UNIQUE(utente_id),
    CONSTRAINT fk_rcu_utente_id FOREIGN KEY(utente_id) REFERENCES utente(id),
    CONSTRAINT fk_rcu_atualizado_por FOREIGN KEY(atualizado_por) REFERENCES utilizador(id),
    CONSTRAINT ck_rcu_sexo CHECK (sexo IS NULL OR sexo IN ('MASCULINO', 'FEMININO', 'OUTRO')),
    CONSTRAINT ck_rcu_grupo_sanguineo CHECK (
        grupo_sanguineo IS NULL OR
        grupo_sanguineo IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')
    )
);

CREATE TABLE registo_pessoal (
    id UUID DEFAULT gen_random_uuid() NOT NULL,
    rcu_id UUID NOT NULL,
    tipo VARCHAR(20) NOT NULL,
    descricao TEXT NOT NULL,
    data DATE NOT NULL,
    criado_em TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT pk_registo_pessoal PRIMARY KEY(id),
    CONSTRAINT fk_registo_pessoal_rcu_id FOREIGN KEY(rcu_id) REFERENCES rcu(id),
    CONSTRAINT ck_registo_pessoal_tipo CHECK (tipo IN ('HISTORIA_FAMILIAR', 'VACINA', 'ATIVIDADE'))
);

CREATE TABLE certificado_clinico (
    id UUID DEFAULT gen_random_uuid() NOT NULL,
    clinico_id UUID NOT NULL,
    numero_serie VARCHAR(100) NOT NULL,
    certificado_pem TEXT NOT NULL,
    emitido_em TIMESTAMPTZ NOT NULL,
    expira_em TIMESTAMPTZ NOT NULL,
    revogado BOOLEAN DEFAULT FALSE NOT NULL,
    CONSTRAINT pk_certificado_clinico PRIMARY KEY(id),
    CONSTRAINT uq_certificado_clinico_numero_serie UNIQUE(numero_serie),
    CONSTRAINT fk_certificado_clinico_clinico_id FOREIGN KEY(clinico_id) REFERENCES clinico(id),
    CONSTRAINT ck_certificado_clinico_validade CHECK (expira_em > emitido_em)
);

CREATE TABLE registo_medico (
    id UUID DEFAULT gen_random_uuid() NOT NULL,
    rcu_id UUID NOT NULL,
    tipo VARCHAR(20) NOT NULL,
    conteudo TEXT NOT NULL,
    visibilidade VARCHAR(10) DEFAULT 'PRIVADO' NOT NULL,
    clinico_id UUID NOT NULL,
    marcacao_id UUID,
    versao INTEGER DEFAULT 1 NOT NULL,
    substitui_id UUID,
    digest VARCHAR(64) NOT NULL,
    assinatura TEXT NOT NULL,
    certificado_id UUID NOT NULL,
    criado_em TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT pk_registo_medico PRIMARY KEY(id),
    CONSTRAINT uq_registo_medico_substitui_id UNIQUE(substitui_id),
    CONSTRAINT fk_registo_medico_rcu_id FOREIGN KEY(rcu_id) REFERENCES rcu(id),
    CONSTRAINT fk_registo_medico_clinico_id FOREIGN KEY(clinico_id) REFERENCES clinico(id),
    CONSTRAINT fk_registo_medico_marcacao_id FOREIGN KEY(marcacao_id) REFERENCES marcacao(id),
    CONSTRAINT fk_registo_medico_substitui_id FOREIGN KEY(substitui_id) REFERENCES registo_medico(id),
    CONSTRAINT fk_registo_medico_certificado_id FOREIGN KEY(certificado_id) REFERENCES certificado_clinico(id),
    CONSTRAINT ck_registo_medico_tipo CHECK (tipo IN (
        'ALERGIA', 'HISTORIA_CLINICA', 'DIAGNOSTICO',
        'PROCEDIMENTO', 'TERAPEUTICA', 'RESULTADO'
    )),
    CONSTRAINT ck_registo_medico_visibilidade CHECK (visibilidade IN ('PUBLICO', 'PRIVADO')),
    CONSTRAINT ck_registo_medico_versao CHECK (versao >= 1)
);

CREATE TABLE prescricao (
    id UUID DEFAULT gen_random_uuid() NOT NULL,
    rcu_id UUID NOT NULL,
    exame_id UUID NOT NULL,
    especialidade_id UUID NOT NULL,
    clinico_id UUID NOT NULL,
    valida_ate TIMESTAMPTZ NOT NULL,
    estado VARCHAR(10) DEFAULT 'ATIVA' NOT NULL,
    marcacao_id UUID,
    digest VARCHAR(64) NOT NULL,
    assinatura TEXT NOT NULL,
    certificado_id UUID NOT NULL,
    emitida_em TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT pk_prescricao PRIMARY KEY(id),
    -- prescricao de uso unico: uma marcacao consome no maximo uma prescricao
    CONSTRAINT uq_prescricao_marcacao_id UNIQUE(marcacao_id),
    CONSTRAINT fk_prescricao_rcu_id FOREIGN KEY(rcu_id) REFERENCES rcu(id),
    CONSTRAINT fk_prescricao_exame_id FOREIGN KEY(exame_id) REFERENCES exame(id),
    CONSTRAINT fk_prescricao_especialidade_id FOREIGN KEY(especialidade_id) REFERENCES especialidade(id),
    CONSTRAINT fk_prescricao_clinico_id FOREIGN KEY(clinico_id) REFERENCES clinico(id),
    CONSTRAINT fk_prescricao_marcacao_id FOREIGN KEY(marcacao_id) REFERENCES marcacao(id),
    CONSTRAINT fk_prescricao_certificado_id FOREIGN KEY(certificado_id) REFERENCES certificado_clinico(id),
    CONSTRAINT ck_prescricao_estado CHECK (estado IN ('ATIVA', 'USADA', 'EXPIRADA')),
    CONSTRAINT ck_prescricao_validade CHECK (valida_ate > emitida_em),
    CONSTRAINT ck_prescricao_usada CHECK (estado <> 'USADA' OR marcacao_id IS NOT NULL)
);

CREATE TABLE anexo (
    id UUID DEFAULT gen_random_uuid() NOT NULL,
    rcu_id UUID NOT NULL,
    registo_medico_id UUID,
    nome_original VARCHAR(255) NOT NULL,
    nome_armazenado VARCHAR(100) NOT NULL,
    tipo_mime VARCHAR(100) NOT NULL,
    tamanho_bytes BIGINT NOT NULL,
    sha256 CHAR(64) NOT NULL,
    carregado_por UUID NOT NULL,
    criado_em TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT pk_anexo PRIMARY KEY(id),
    CONSTRAINT uq_anexo_nome_armazenado UNIQUE(nome_armazenado),
    CONSTRAINT fk_anexo_rcu_id FOREIGN KEY(rcu_id) REFERENCES rcu(id),
    CONSTRAINT fk_anexo_registo_medico_id FOREIGN KEY(registo_medico_id) REFERENCES registo_medico(id),
    CONSTRAINT fk_anexo_carregado_por FOREIGN KEY(carregado_por) REFERENCES utilizador(id),
    CONSTRAINT ck_anexo_tipo_mime CHECK (tipo_mime IN ('application/pdf', 'image/jpeg', 'image/png')),
    CONSTRAINT ck_anexo_tamanho CHECK (tamanho_bytes > 0 AND tamanho_bytes <= 10485760)
);

-- registo_medico nunca sofre UPDATE nem DELETE
CREATE TRIGGER trg_registo_medico_imutavel
    BEFORE UPDATE OR DELETE ON registo_medico
    FOR EACH ROW EXECUTE FUNCTION bloquear_alteracao();

CREATE INDEX ix_rcu_atualizado_por ON rcu (atualizado_por);
CREATE INDEX ix_registo_pessoal_rcu_id ON registo_pessoal (rcu_id);
CREATE INDEX ix_certificado_clinico_clinico_id ON certificado_clinico (clinico_id);
CREATE INDEX ix_registo_medico_rcu_criado_em ON registo_medico (rcu_id, criado_em);
CREATE INDEX ix_registo_medico_clinico_id ON registo_medico (clinico_id);
CREATE INDEX ix_registo_medico_marcacao_id ON registo_medico (marcacao_id);
CREATE INDEX ix_registo_medico_certificado_id ON registo_medico (certificado_id);
CREATE INDEX ix_prescricao_rcu_estado ON prescricao (rcu_id, estado);
CREATE INDEX ix_prescricao_exame_id ON prescricao (exame_id);
CREATE INDEX ix_prescricao_especialidade_id ON prescricao (especialidade_id);
CREATE INDEX ix_prescricao_clinico_id ON prescricao (clinico_id);
CREATE INDEX ix_prescricao_certificado_id ON prescricao (certificado_id);
CREATE INDEX ix_anexo_rcu_id ON anexo (rcu_id);
CREATE INDEX ix_anexo_registo_medico_id ON anexo (registo_medico_id);
CREATE INDEX ix_anexo_carregado_por ON anexo (carregado_por);
