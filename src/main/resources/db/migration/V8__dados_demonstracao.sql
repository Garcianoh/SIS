-- =====================================================================
-- SIS - Flyway V8: dados de demonstracao (clinicos ilustrativos)
-- As contas ficam sem acesso: o hash nao e um BCrypt valido, logo nenhum
-- login funciona ate o administrador definir uma palavra-passe.
-- =====================================================================

INSERT INTO utilizador (login, email, nome, password_hash, perfil, deve_mudar_password) VALUES
    ('helena.mateus', 'helena.mateus@sis.pdc.ao', 'Dra. Helena Mateus', '!sem-acesso', 'CLINICO', TRUE),
    ('daniel.afonso', 'daniel.afonso@sis.pdc.ao', 'Dr. Daniel Afonso',   '!sem-acesso', 'CLINICO', TRUE),
    ('sofia.manuel',  'sofia.manuel@sis.pdc.ao',  'Dra. Sofia Manuel',   '!sem-acesso', 'CLINICO', TRUE);

INSERT INTO clinico (utilizador_id, numero_profissional, telefone, foto_url)
SELECT u.id, v.numero, v.telefone, v.foto
FROM (VALUES
    ('helena.mateus', 'OMA-0001', '923000001', '/img/medico-helena.webp'),
    ('daniel.afonso', 'OMA-0002', '923000002', '/img/medico-daniel.webp'),
    ('sofia.manuel',  'OMA-0003', '923000003', '/img/medico-sofia.webp')
) AS v(login, numero, telefone, foto)
JOIN utilizador u ON u.login = v.login;

INSERT INTO clinico_especialidade (clinico_id, especialidade_id)
SELECT c.id, e.id
FROM (VALUES
    ('OMA-0001', 'Clínica geral'),
    ('OMA-0002', 'Cardiologia'),
    ('OMA-0003', 'Pediatria')
) AS v(numero, especialidade)
JOIN clinico c ON c.numero_profissional = v.numero
JOIN especialidade e ON e.nome = v.especialidade;

-- dia_semana ISO: 1 = segunda ... 7 = domingo
INSERT INTO horario_atendimento (clinico_id, dia_semana, horario_inicio, horario_fim, duracao_min, valido_de)
SELECT c.id, v.dia, v.inicio, v.fim, 30, CURRENT_DATE
FROM (VALUES
    ('OMA-0001', 1, TIME '09:00', TIME '13:00'),
    ('OMA-0001', 3, TIME '09:00', TIME '13:00'),
    ('OMA-0002', 2, TIME '14:00', TIME '18:00'),
    ('OMA-0002', 4, TIME '14:00', TIME '18:00'),
    ('OMA-0003', 1, TIME '09:00', TIME '13:00'),
    ('OMA-0003', 5, TIME '09:00', TIME '13:00')
) AS v(numero, dia, inicio, fim)
JOIN clinico c ON c.numero_profissional = v.numero;