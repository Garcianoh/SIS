package sis.hospitalar.seguranca.service;

import java.util.Locale;
import java.util.UUID;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import sis.hospitalar.comum.excecao.BusinessException;
import sis.hospitalar.seguranca.domain.Utilizador;
import sis.hospitalar.seguranca.repository.UtilizadorRepository;

@Service
@RequiredArgsConstructor
class ContaServiceImpl implements ContaService {
    
    private final UtilizadorRepository utilizadorRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public UUID criarConta(NovaConta nova) {
        String login = nova.login().trim().toLowerCase(Locale.ROOT);
        String email = nova.email().trim().toLowerCase(Locale.ROOT);

        if (utilizadorRepository.existsByLogin(login)) {
            throw BusinessException.conflito("login existe");
        }

        if (utilizadorRepository.existsByEmail(email)) {
            throw BusinessException.conflito("email já registrado");
        }
        Utilizador utilizador = Utilizador.novo (
            login, email, nova.nome().trim(),
            passwordEncoder.encode(nova.password()),
            nova.perfil(), nova.deveMudarPassword()
        );

        try {
            return utilizadorRepository.saveAndFlush(utilizador).getId();
        } catch (DataIntegrityViolationException e) {
            throw BusinessException.conflito("login ou email j existem");
        }
    }
}
