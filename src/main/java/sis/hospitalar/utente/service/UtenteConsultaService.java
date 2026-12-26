package sis.hospitalar.utente.service;

import java.time.LocalDate;
import java.util.UUID;
import org.springframework.stereotype.Service;
import sis.hospitalar.comum.excecao.BusinessException;
import sis.hospitalar.utente.repository.UtenteAdministrativoRepository;
import sis.hospitalar.utente.repository.UtenteIdRepository;

// Fachada do modulo utente para os restantes modulos. */
@Service
public class UtenteConsultaService {

    private final UtenteIdRepository repositorio;
    private final UtenteAdministrativoRepository administrativo;

    public UtenteConsultaService(UtenteIdRepository repositorio,
                                 UtenteAdministrativoRepository administrativo) {
        this.repositorio = repositorio;
        this.administrativo = administrativo;
    }

    public UUID idDoUtilizador(UUID utilizadorId) {
        return repositorio.idPorUtilizador(utilizadorId)
                .orElseThrow(() -> BusinessException.proibido("a conta nao corresponde a um utente"));
    }

    public UUID utilizadorDoUtente(UUID utenteId) {
        return repositorio.utilizadorIdPorUtente(utenteId)
                .orElseThrow(() -> BusinessException.naoEncontrado("utente nao encontrado"));
    }

    public DadosAdministrativos dadosAdministrativos(UUID utilizadorId) {
        var v = administrativo.porUtilizador(utilizadorId)
                .orElseThrow(() -> BusinessException.naoEncontrado("utente nao encontrado"));
        return new DadosAdministrativos(
                v.getNome(), v.getEmail(), LocalDate.parse(v.getDataNascimento()),
                v.getMorada(), v.getLocalidade(), v.getCodigoPostal(), v.getTelefone(),
                v.getEntidadeFinanceira(), v.getNumeroUtenteEntidade());
    }
}