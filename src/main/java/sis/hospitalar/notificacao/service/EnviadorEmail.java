package sis.hospitalar.notificacao.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import java.io.UnsupportedEncodingException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailPreparationException;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Component;

@Component
public class EnviadorEmail {

    private static final String NOME_REMETENTE = "SIS – Sistema de Informação de Saúde";

    private final JavaMailSender correio;
    private final String remetente;

    public EnviadorEmail(JavaMailSender correio,
                         @Value("${sis.notificacao.remetente}") String remetente) {
        this.correio = correio;
        this.remetente = remetente;
    }

    //Envia texto simples e, se existir, a versao HTML como alternativa.
    public void enviar(String para, String assunto, String texto, String html) {
        try {
            MimeMessage mensagem = correio.createMimeMessage();
            MimeMessageHelper ajuda = new MimeMessageHelper(mensagem, true, "UTF-8");
            ajuda.setFrom(remetente, NOME_REMETENTE);
            ajuda.setTo(para);
            ajuda.setSubject(assunto);
            if (html != null) {
                ajuda.setText(texto, html);
            } else {
                ajuda.setText(texto);
            }
            correio.send(mensagem);
        } catch (MessagingException | UnsupportedEncodingException e) {
            throw new MailPreparationException(e);
        }
    }
}