package sis.hospitalar.notificacao.service;

import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Locale;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import sis.hospitalar.notificacao.domain.Notificacao;
import sis.hospitalar.notificacao.domain.TipoNotificacao;
import sis.hospitalar.notificacao.repository.NotificacaoRepository;
import sis.hospitalar.notificacao.service.ModeloEmail.Detalhe;
import sis.hospitalar.notificacao.service.ModeloEmail.Tom;

import sis.hospitalar.notificacao.domain.EstadoNotificacao;

@Service
public class NotificacaoService {

    private static final String ASSINATURA = "SIS – Sistema de Informação de Saúde";
    private static final Locale PT = Locale.forLanguageTag("pt");

    private final NotificacaoRepository repositorio;
    private final DateTimeFormatter formatoDia;
    private final DateTimeFormatter formatoHora;
    private final String ligacaoMarcacoes;

    public NotificacaoService(NotificacaoRepository repositorio,
                              @Value("${sis.agenda.fuso:Africa/Luanda}") String fuso,
                              @Value("${sis.notificacao.url-aplicacao:http://localhost:5173}") String urlAplicacao) {
        this.repositorio = repositorio;
        ZoneId zona = ZoneId.of(fuso);
        this.formatoDia = DateTimeFormatter.ofPattern("EEEE, d 'de' MMMM 'de' yyyy", PT).withZone(zona);
        this.formatoHora = DateTimeFormatter.ofPattern("HH:mm", PT).withZone(zona);
        this.ligacaoMarcacoes = urlAplicacao.replaceAll("/+$", "") + "/utente";
    }

    @Transactional(propagation = Propagation.MANDATORY)
    public void confirmacaoDeMarcacao(UUID destinatarioId, UUID marcacaoId,
                                      String clinico, Instant inicio) {
        registar(destinatarioId, marcacaoId, TipoNotificacao.CONFIRMACAO,
                "Consulta marcada para " + dia(inicio),
                Tom.POSITIVO, "Confirmada",
                "A sua consulta está marcada",
                "A sua consulta foi marcada com sucesso. Guarde os dados abaixo.",
                clinico, inicio,
                "Se não puder comparecer, cancele a marcação na sua área reservada para libertar o horário.");
    }

    @Transactional(propagation = Propagation.MANDATORY)
    public void cancelamentoDeMarcacao(UUID destinatarioId, UUID marcacaoId,
                                       String clinico, Instant inicio) {
        registar(destinatarioId, marcacaoId, TipoNotificacao.CANCELAMENTO,
                "Consulta cancelada de " + dia(inicio),
                Tom.AVISO, "Cancelada",
                "A sua consulta foi cancelada",
                "A marcação abaixo foi cancelada e o horário ficou livre.",
                clinico, inicio,
                "Pode marcar uma nova consulta quando quiser, na sua área reservada.");
    }

        @Transactional(propagation = Propagation.MANDATORY)
    public void reagendamentoDeMarcacao(UUID destinatarioId, UUID marcacaoId,
                                        String clinico, Instant inicio) {
        registar(destinatarioId, marcacaoId, TipoNotificacao.CONFIRMACAO,
                "Consulta reagendada para " + dia(inicio),
                Tom.POSITIVO, "Reagendada",
                "A sua consulta foi reagendada",
                "A sua consulta mudou para o novo horário indicado abaixo.",
                clinico, inicio,
                "Se o novo horário não lhe servir, pode reagendar ou cancelar na sua área reservada.");
    }

    @Transactional(propagation = Propagation.MANDATORY)
    public void lembreteDeMarcacao(UUID destinatarioId, UUID marcacaoId,
                                   String clinico, Instant inicio) {
        registar(destinatarioId, marcacaoId, TipoNotificacao.LEMBRETE,
                "Lembrete: consulta a " + dia(inicio),
                Tom.POSITIVO, "Lembrete",
                "Tem uma consulta nas próximas 24 horas",
                "Este é um lembrete da sua consulta.",
                clinico, inicio,
                "Se não puder comparecer, cancele a marcação na sua área reservada para libertar o horário.");
    }

    //Impede que um lembrete ainda por enviar saia com dados desatualizados.
    @Transactional(propagation = Propagation.MANDATORY)
    public void descartarLembretePendente(UUID marcacaoId) {
        repositorio.apagar(marcacaoId, TipoNotificacao.LEMBRETE, EstadoNotificacao.PENDENTE);
    }

    private void registar(UUID destinatarioId, UUID marcacaoId, TipoNotificacao tipo, String assunto,
                          Tom tom, String estado, String titulo, String intro,
                          String clinico, Instant inicio, String nota) {
        String data = maiuscula(formatoDia.format(inicio));
        String hora = formatoHora.format(inicio);

        List<Detalhe> detalhes = List.of(
                new Detalhe("Profissional", clinico),
                new Detalhe("Data", data),
                new Detalhe("Hora", hora));

        String html = ModeloEmail.html(tom, estado, titulo, intro, detalhes,
                "Ver as minhas marcações", ligacaoMarcacoes, nota);

        String texto = titulo + "\n\n" + intro + "\n\n"
                + "Profissional: " + clinico + "\n"
                + "Data: " + data + "\n"
                + "Hora: " + hora + "\n\n"
                + nota + "\n\n"
                + "Área reservada: " + ligacaoMarcacoes + "\n\n"
                + ASSINATURA + "\n";

        repositorio.save(Notificacao.email(
                destinatarioId, tipo, assunto, texto, html, marcacaoId, Instant.now()));
    }

    private String dia(Instant instante) {
        return DateTimeFormatter.ofPattern("dd/MM/yyyy", PT)
                .withZone(formatoDia.getZone()).format(instante);
    }

    private static String maiuscula(String texto) {
        return texto.isEmpty() ? texto : Character.toUpperCase(texto.charAt(0)) + texto.substring(1);
    }
}