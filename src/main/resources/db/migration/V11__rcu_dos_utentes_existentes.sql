-- SIS - Flyway V11: cria o RCU dos utentes registados antes de o RCU ser criado no registo
INSERT INTO rcu (utente_id, atualizado_por)
SELECT u.id, u.utilizador_id
FROM utente u
WHERE NOT EXISTS (SELECT 1 FROM rcu r WHERE r.utente_id = u.id);