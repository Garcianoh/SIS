package sis.hospitalar.seguranca.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

import java.time.Duration;

// Valores do application.yaml sob "sis.seguranca".
@ConfigurationProperties(prefix = "sis.seguranca")
public record SegurancaProperties(Jwt jwt, Login login) {

    public record Jwt(String segredo, Duration accessTtl, Duration refreshTtl) {

        @Override
        public String toString() {
            return "Jwt[segredo=***]";
        }
    }

    public record Login(int maxTentativas, Duration bloqueio) {
    }
}