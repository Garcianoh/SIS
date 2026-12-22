package sis.hospitalar.utente.service;

import java.util.Locale;
import java.util.UUID;

import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import sis.hospitalar.comum.TelefoneAngolano;
import sis.hospitalar.comum.excecao.BusinessException;
import sis.hospitalar.seguranca.domain.Perfil;
import sis.hospitalar.seguranca.service.ContaService;
import sis.hospitalar.utente.domain.EntidadeFinanceira;
import sis.hospitalar.utente.domain.Utente;
import sis.hospitalar.utente.repository.EntidadeFinanceiraRepository;
import sis.hospitalar.utente.repository.UtenteRepository;
import sis.hospitalar.utente.web.dto.UtenteResponse;
import sis.hospitalar.utente.web.dto.RegistoUtenteRequest;

@Service
@RequiredArgsConstructor
public class UtenteService {

    private final ContaService contaService;
    private final UtenteRepository utenteRepository;
    private final EntidadeFinanceiraRepository entidadeFinanceiraRepository;

    
    @Transactional
    public UtenteResponse registar(RegistoUtenteRequest pedido) {
        EntidadeFinanceira entidade = entidadeFinanceiraRepository.findById(pedido.entidadeFinanceiraId()) 
            .orElseThrow(() -> BusinessException.pedidoInvalido("entidade financeira inexistente"));

        if (utenteRepository.existsByEntidadeFinanceiraIdAndNumeroUtenteEntidade(entidade.getId(), pedido.numeroUtenteEntidade())) {
                throw BusinessException.conflito("numero de utente já registrado nesta entidade");
        }

        UUID utilizadorId = contaService.criarConta(new ContaService.NovaConta(
            pedido.login(), pedido.email(), pedido.nome(),
            pedido.password(), Perfil.UTENTE, false));

        Utente utente = utenteRepository.save(Utente.novo(
            utilizadorId, 
            pedido.dataNascimento(), 
            pedido.morada().trim(), 
            pedido.localidade().trim(), 
            pedido.codigoPostal().trim(), 
            TelefoneAngolano.normalizar(pedido.telefone()), 
            pedido.numeroUtenteEntidade().trim(), 
            entidade));
        
        return new UtenteResponse(
            utente.getId(),
            pedido.login().trim().toLowerCase(Locale.ROOT),
            pedido.nome().trim()
        );
    }
}