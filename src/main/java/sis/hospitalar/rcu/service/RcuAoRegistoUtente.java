package sis.hospitalar.rcu.service;

import java.time.Instant;

import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

import sis.hospitalar.rcu.domain.Rcu;
import sis.hospitalar.rcu.repository.RcuRepository;
import sis.hospitalar.utente.domain.UtenteRegistado;

// UC04 passo 5: cada utente registado ganha o seu RCU, na mesma transacao do registo. */
@Component
public class RcuAoRegistoUtente {

    private final RcuRepository rcus;

    public RcuAoRegistoUtente(RcuRepository rcus) {
        this.rcus = rcus;
    }

    @EventListener
    public void aoRegistar(UtenteRegistado evento) {
        rcus.save(Rcu.criar(evento.utenteId(), evento.utilizadorId(), Instant.now()));
    }
}