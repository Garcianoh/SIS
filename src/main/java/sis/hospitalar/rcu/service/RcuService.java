package sis.hospitalar.rcu.service;

import java.time.Instant;
import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import sis.hospitalar.comum.excecao.BusinessException;
import sis.hospitalar.rcu.domain.Rcu;
import sis.hospitalar.rcu.domain.RegistoMedico;
import sis.hospitalar.rcu.domain.RegistoPessoal;
import sis.hospitalar.rcu.domain.Visibilidade;
import sis.hospitalar.rcu.repository.RcuRepository;
import sis.hospitalar.rcu.repository.RegistoMedicoRepository;
import sis.hospitalar.rcu.repository.RegistoPessoalRepository;
import sis.hospitalar.rcu.web.dto.DadosFixosResponse;
import sis.hospitalar.rcu.web.dto.RcuResponse;
import sis.hospitalar.rcu.web.dto.RegistoMedicoResponse;
import sis.hospitalar.rcu.web.dto.RegistoPessoalRequest;
import sis.hospitalar.rcu.web.dto.RegistoPessoalResponse;
import sis.hospitalar.seguranca.domain.Accao;
import sis.hospitalar.seguranca.domain.Perfil;
import sis.hospitalar.seguranca.domain.Recurso;
import sis.hospitalar.seguranca.service.CifraService;
import sis.hospitalar.seguranca.service.ControloAcessoService;
import sis.hospitalar.utente.service.UtenteConsultaService;

@Service
public class RcuService {

    private final RcuRepository rcus;
    private final RegistoPessoalRepository pessoais;
    private final RegistoMedicoRepository medicos;
    private final UtenteConsultaService utentes;
    private final ControloAcessoService controlo;
    private final CifraService cifra;

    public RcuService(RcuRepository rcus,
                      RegistoPessoalRepository pessoais,
                      RegistoMedicoRepository medicos,
                      UtenteConsultaService utentes,
                      ControloAcessoService controlo,
                      CifraService cifra) {
        this.rcus = rcus;
        this.pessoais = pessoais;
        this.medicos = medicos;
        this.utentes = utentes;
        this.controlo = controlo;
        this.cifra = cifra;
    }

    // O utente consulta o seu RCU: dados administrativos, pessoais e medicos PUBLICOS. */
    @Transactional(readOnly = true)
    public RcuResponse consultar(UUID utilizadorId, Perfil perfil) {
        Rcu rcu = rcuDoUtilizador(utilizadorId);
        controlo.exigir(utilizadorId, perfil, Recurso.RCU_ADMINISTRATIVO, Accao.VER, null, rcu.getId());
        controlo.exigir(utilizadorId, perfil, Recurso.RCU_PESSOAL, Accao.VER, null, rcu.getId());
        controlo.exigir(utilizadorId, perfil, Recurso.RCU_MEDICO, Accao.VER, null, rcu.getId());

        List<RegistoPessoalResponse> listaPessoal =
                pessoais.findByRcuIdOrderByDataDescCriadoEmDesc(rcu.getId()).stream()
                        .map(r -> paraResposta(r, rcu.getId()))
                        .toList();
        List<RegistoMedicoResponse> listaMedica =
                medicos.atuais(rcu.getId(), Visibilidade.PUBLICO).stream()
                        .map(r -> paraResposta(r, rcu.getId()))
                        .toList();

        return new RcuResponse(
                rcu.getId(),
                utentes.dadosAdministrativos(utilizadorId),
                new DadosFixosResponse(rcu.getSexo(), rcu.getGrupoSanguineo()),
                listaPessoal,
                listaMedica);
    }

    @Transactional
    public RegistoPessoalResponse criarPessoal(UUID utilizadorId, Perfil perfil,
                                               RegistoPessoalRequest pedido) {
        Rcu rcu = rcuDoUtilizador(utilizadorId);
        controlo.exigir(utilizadorId, perfil, Recurso.RCU_PESSOAL, Accao.CRIAR, null, rcu.getId());

        String texto = pedido.descricao().trim();
        RegistoPessoal registo = pessoais.save(RegistoPessoal.criar(
                rcu.getId(), pedido.tipo(), cifra.cifrar(texto, rcu.getId()),
                pedido.data(), Instant.now()));
        return new RegistoPessoalResponse(registo.getId(), registo.getTipo(), texto, registo.getData());
    }

    @Transactional
    public RegistoPessoalResponse atualizarPessoal(UUID utilizadorId, Perfil perfil, UUID registoId,
                                                   RegistoPessoalRequest pedido) {
        Rcu rcu = rcuDoUtilizador(utilizadorId);
        controlo.exigir(utilizadorId, perfil, Recurso.RCU_PESSOAL, Accao.ATUALIZAR, registoId, rcu.getId());

        RegistoPessoal registo = pessoais.findById(registoId)
                .filter(r -> r.getRcuId().equals(rcu.getId()))
                .orElseThrow(() -> BusinessException.naoEncontrado("registo nao encontrado"));

        String texto = pedido.descricao().trim();
        registo.atualizar(pedido.tipo(), cifra.cifrar(texto, rcu.getId()), pedido.data());
        return new RegistoPessoalResponse(registo.getId(), registo.getTipo(), texto, registo.getData());
    }

    private Rcu rcuDoUtilizador(UUID utilizadorId) {
        UUID utenteId = utentes.idDoUtilizador(utilizadorId);
        return rcus.findByUtenteId(utenteId)
                .orElseThrow(() -> BusinessException.naoEncontrado("RCU nao encontrado"));
    }

    private RegistoPessoalResponse paraResposta(RegistoPessoal r, UUID rcuId) {
        return new RegistoPessoalResponse(
                r.getId(), r.getTipo(), cifra.decifrar(r.getDescricao(), rcuId), r.getData());
    }

    private RegistoMedicoResponse paraResposta(RegistoMedico r, UUID rcuId) {
        return new RegistoMedicoResponse(
                r.getId(), r.getTipo(), cifra.decifrar(r.getConteudo(), rcuId),
                r.getClinicoId(), r.getVersao(), r.getCriadoEm());
    }
}