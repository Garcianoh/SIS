package sis.hospitalar.seguranca.service;
/*
Ponto de entrada do modulo de segurança para criiar contas ,
os outros modulos utente, clinico, usam esta interface em vez de aceder ao repositorio
*/

import java.util.UUID;

import sis.hospitalar.seguranca.domain.Perfil;

public interface ContaService {
    
    UUID criarConta(NovaConta nova);

    record NovaConta(String login, String email, String nome, String password,
                    Perfil perfil, boolean deveMudarPassword) {

        @Override
        public String toString() {
            return "NovaConta[login=" + login + ", perfil=" + perfil + "]";
        }

    }
}
