package sis.hospitalar.seguranca.domain;

public enum Perfil {
    UTENTE,
    CLINICO,
    ADMINISTRATIVO;

    public String autoridade() {
        return "ROLE_" + name();
    }
}
