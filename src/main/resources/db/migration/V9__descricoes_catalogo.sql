-- =====================================================================
-- SIS - Flyway V9: descricao curta das especialidades e dos exames
-- =====================================================================

ALTER TABLE especialidade ADD COLUMN descricao VARCHAR(255);
ALTER TABLE exame ADD COLUMN descricao VARCHAR(255);

UPDATE especialidade e SET descricao = v.descricao
FROM (VALUES
    ('Clínica geral', 'Prevenção, diagnóstico e acompanhamento da sua saúde.'),
    ('Cardiologia',   'Cuidados para o coração e o sistema cardiovascular.'),
    ('Pediatria',     'Cuidados de saúde para bebés, crianças e adolescentes.'),
    ('Ginecologia',   'Cuidados de saúde da mulher nas várias fases da vida.'),
    ('Ortopedia',     'Avaliação de queixas e lesões dos ossos e articulações.'),
    ('Dermatologia',  'Diagnóstico e tratamento de alterações da pele, cabelo e unhas.')
) AS v(nome, descricao)
WHERE e.nome = v.nome;

UPDATE exame e SET descricao = v.descricao
FROM (VALUES
    ('Análises clínicas',       'Testes laboratoriais para apoiar o diagnóstico e o acompanhamento clínico.'),
    ('Radiografia',             'Exame de imagem para avaliar ossos, articulações e outras estruturas.'),
    ('Ecografia',               'Exame por ultrassons para observar órgãos e tecidos em tempo real.'),
    ('Eletrocardiograma (ECG)', 'Registo da atividade elétrica do coração para avaliar o ritmo cardíaco.')
) AS v(nome, descricao)
WHERE e.nome = v.nome;