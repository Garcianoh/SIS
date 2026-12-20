
INSERT INTO matriz_acesso (perfil, recurso, accao) VALUES
-- ---------------------------- UTENTE ---------------------------------
('UTENTE', 'MARCACAO',           'VER'),
('UTENTE', 'MARCACAO',           'CRIAR'),
('UTENTE', 'MARCACAO',           'ATUALIZAR'),   -- reagendar
('UTENTE', 'MARCACAO',           'CANCELAR'),
('UTENTE', 'RCU_ADMINISTRATIVO', 'VER'),
('UTENTE', 'RCU_ADMINISTRATIVO', 'ATUALIZAR'),
('UTENTE', 'RCU_PESSOAL',        'VER'),
('UTENTE', 'RCU_PESSOAL',        'CRIAR'),
('UTENTE', 'RCU_PESSOAL',        'ATUALIZAR'),
('UTENTE', 'RCU_MEDICO',         'VER'),         -- apenas registos PUBLICOS
('UTENTE', 'ANEXO',              'VER'),
('UTENTE', 'ANEXO',              'CRIAR'),
('UTENTE', 'RESTRICAO_ACESSO',   'VER'),
('UTENTE', 'RESTRICAO_ACESSO',   'CRIAR'),
('UTENTE', 'RESTRICAO_ACESSO',   'ATUALIZAR'),
('UTENTE', 'DELEGACAO',          'VER'),
('UTENTE', 'DELEGACAO',          'CRIAR'),
('UTENTE', 'DELEGACAO',          'ATUALIZAR'),   -- revogar


-- ---------------------------- CLINICO --------------------------------
('CLINICO', 'CLINICO',            'VER'),        -- o seu proprio registo
('CLINICO', 'CLINICO',            'ATUALIZAR'),
('CLINICO', 'HORARIO',            'VER'),
('CLINICO', 'HORARIO',            'ATUALIZAR'),  -- RF11, com regras no servico
('CLINICO', 'AGENDA',             'VER'),
('CLINICO', 'RCU_ADMINISTRATIVO', 'VER'),
('CLINICO', 'RCU_PESSOAL',        'VER'),
('CLINICO', 'RCU_MEDICO',         'VER'),
('CLINICO', 'RCU_MEDICO',         'CRIAR'),      -- cria nova versao
('CLINICO', 'PRESCRICAO',         'VER'),
('CLINICO', 'PRESCRICAO',         'CRIAR'),
('CLINICO', 'ANEXO',              'VER'),
('CLINICO', 'ANEXO',              'CRIAR'),



-- ------------------------- ADMINISTRATIVO ----------------------------
('ADMINISTRATIVO', 'CLINICO',               'VER'),
('ADMINISTRATIVO', 'CLINICO',               'CRIAR'),
('ADMINISTRATIVO', 'CLINICO',               'ATUALIZAR'),
('ADMINISTRATIVO', 'CLINICO_ESPECIALIDADE', 'VER'),
('ADMINISTRATIVO', 'CLINICO_ESPECIALIDADE', 'CRIAR'),
('ADMINISTRATIVO', 'CLINICO_ESPECIALIDADE', 'ATUALIZAR'),
('ADMINISTRATIVO', 'ESPECIALIDADE',         'CRIAR'),
('ADMINISTRATIVO', 'ESPECIALIDADE',         'ATUALIZAR'),
('ADMINISTRATIVO', 'HORARIO',               'VER'),
('ADMINISTRATIVO', 'HORARIO',               'CRIAR'),
('ADMINISTRATIVO', 'HORARIO',               'ATUALIZAR'),
('ADMINISTRATIVO', 'MARCACAO',              'VER'),
('ADMINISTRATIVO', 'MARCACAO',              'CRIAR'),
('ADMINISTRATIVO', 'MARCACAO',              'ATUALIZAR'),
('ADMINISTRATIVO', 'MARCACAO',              'CANCELAR'),
('ADMINISTRATIVO', 'PRESCRICAO',            'VERIFICAR'),  -- so existencia e validade
('ADMINISTRATIVO', 'RCU_ADMINISTRATIVO',    'VER'),
('ADMINISTRATIVO', 'RCU_ADMINISTRATIVO',    'ATUALIZAR');