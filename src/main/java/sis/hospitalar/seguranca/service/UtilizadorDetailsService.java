package sis.hospitalar.seguranca.service;

import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import sis.hospitalar.seguranca.domain.Utilizador;
import sis.hospitalar.seguranca.repository.UtilizadorRepository;

import java.time.Instant;
import java.util.Locale;

//Ensina o Spring Security a ir buscar utilizadores a base de dados.
@Service
@RequiredArgsConstructor
public class UtilizadorDetailsService implements UserDetailsService {

    private final UtilizadorRepository utilizadores;

    @Override
    public UserDetails loadUserByUsername(String login) throws UsernameNotFoundException {
        Utilizador u = utilizadores.findByLogin(login.trim().toLowerCase(Locale.ROOT))
                .orElseThrow(() -> new UsernameNotFoundException("utilizador inexistente"));

        return User.withUsername(u.getLogin())
                .password(u.getPasswordHash())
                .authorities(u.getPerfil().autoridade())
                .disabled(!u.isAtivo())
                .accountLocked(u.estaBloqueado(Instant.now()))
                .build();
    }
}