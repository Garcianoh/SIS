-- =====================================================================
-- SIS - Flyway V7: dados de referencia do catalogo
-- =====================================================================

-- fotografia de perfil do clinico, mostrada no catalogo publico
ALTER TABLE clinico ADD COLUMN foto_url VARCHAR(200);

INSERT INTO entidade_financeira (nome) VALUES
    ('Particular (sem seguro)'),
    ('ENSA Seguros'),
    ('AAA Seguros'),
    ('Nossa Seguros')
ON CONFLICT (nome) DO NOTHING;

INSERT INTO especialidade (nome) VALUES
    ('Clínica geral'),
    ('Cardiologia'),
    ('Pediatria'),
    ('Ginecologia'),
    ('Ortopedia'),
    ('Dermatologia')
ON CONFLICT (nome) DO NOTHING;

INSERT INTO exame (nome, requer_prescricao, especialidade_id, duracao_min)
SELECT v.nome, v.requer_prescricao, e.id, v.duracao_min
FROM (VALUES
    ('Análises clínicas',        FALSE, 'Clínica geral', 15),
    ('Radiografia',              TRUE,  'Ortopedia',     20),
    ('Ecografia',                TRUE,  'Ginecologia',   30),
    ('Eletrocardiograma (ECG)',  TRUE,  'Cardiologia',   20)
) AS v(nome, requer_prescricao, especialidade, duracao_min)
JOIN especialidade e ON e.nome = v.especialidade
ON CONFLICT (nome) DO NOTHING;