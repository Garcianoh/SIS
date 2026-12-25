-- SIS - Flyway V10: versao HTML das notificacoes (o texto simples fica em "corpo")
ALTER TABLE notificacao ADD COLUMN corpo_html TEXT;