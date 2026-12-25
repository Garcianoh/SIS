package sis.hospitalar.notificacao.service;

import java.util.List;
import org.springframework.web.util.HtmlUtils;

//Gera o HTML dos e-mails do SIS (tabelas e estilos inline, para compatibilidade). */
final class ModeloEmail {

    record Detalhe(String rotulo, String valor) {
    }

    enum Tom {
        POSITIVO("#E6F5EF", "#0A5C47"),
        AVISO("#FDF3DC", "#8A6414");

        final String fundo;
        final String texto;

        Tom(String fundo, String texto) {
            this.fundo = fundo;
            this.texto = texto;
        }
    }

    private static final String FONTE = "font-family:Arial,Helvetica,sans-serif;";

    private ModeloEmail() {
    }

    static String html(Tom tom, String estado, String titulo, String intro,
                       List<Detalhe> detalhes, String textoBotao, String ligacao, String nota) {
        StringBuilder linhas = new StringBuilder();
        for (Detalhe d : detalhes) {
            linhas.append("<tr><td style=\"padding:8px 0;").append(FONTE).append("\">")
                    .append("<div style=\"font-size:12px;font-weight:bold;letter-spacing:0.5px;")
                    .append("text-transform:uppercase;color:#3E524C;\">").append(e(d.rotulo())).append("</div>")
                    .append("<div style=\"margin-top:2px;font-size:17px;font-weight:bold;color:#14231F;\">")
                    .append(e(d.valor())).append("</div></td></tr>");
        }

        return "<!DOCTYPE html>"
                + "<html lang=\"pt\"><head><meta charset=\"UTF-8\">"
                + "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"
                + "<title>" + e(titulo) + "</title></head>"
                + "<body style=\"margin:0;padding:0;background:#F7FBF9;\">"
                // texto de pre-visualizacao (aparece ao lado do assunto na caixa de entrada)
                + "<div style=\"display:none;max-height:0;overflow:hidden;opacity:0;\">" + e(intro) + "</div>"
                + "<table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" "
                + "style=\"background:#F7FBF9;\"><tr><td align=\"center\" style=\"padding:24px 12px;\">"

                + "<table role=\"presentation\" width=\"600\" cellpadding=\"0\" cellspacing=\"0\" "
                + "style=\"width:100%;max-width:600px;background:#FFFFFF;border:1px solid #DCE8E2;"
                + "border-radius:16px;\">"

                // cabecalho
                + "<tr><td style=\"padding:22px 32px;border-bottom:1px solid #DCE8E2;" + FONTE + "\">"
                + "<span style=\"display:inline-block;background:#0E7A5F;color:#FFFFFF;font-size:14px;"
                + "font-weight:bold;letter-spacing:1px;padding:6px 12px;border-radius:8px;\">SIS</span>"
                + "<span style=\"margin-left:10px;font-size:13px;color:#3E524C;\">"
                + "Sistema de Informação de Saúde</span></td></tr>"

                // corpo
                + "<tr><td style=\"padding:32px;" + FONTE + "color:#14231F;\">"
                + "<span style=\"display:inline-block;background:" + tom.fundo + ";color:" + tom.texto + ";"
                + "font-size:12px;font-weight:bold;padding:4px 12px;border-radius:999px;\">" + e(estado) + "</span>"
                + "<h1 style=\"margin:16px 0 8px;font-size:24px;line-height:1.3;color:#14231F;\">"
                + e(titulo) + "</h1>"
                + "<p style=\"margin:0 0 20px;font-size:16px;line-height:1.5;color:#3E524C;\">" + e(intro) + "</p>"

                + "<table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" "
                + "style=\"background:#E6F5EF;border-radius:12px;\"><tr><td style=\"padding:12px 20px;\">"
                + "<table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\">"
                + linhas + "</table></td></tr></table>"

                + "<p style=\"margin:28px 0 0;\"><a href=\"" + e(ligacao) + "\" "
                + "style=\"display:inline-block;background:#0E7A5F;color:#FFFFFF;font-size:15px;"
                + "font-weight:bold;text-decoration:none;padding:12px 24px;border-radius:10px;\">"
                + e(textoBotao) + "</a></p>"

                + "<p style=\"margin:24px 0 0;font-size:14px;line-height:1.5;color:#3E524C;\">" + e(nota) + "</p>"
                + "</td></tr>"

                // rodape
                + "<tr><td style=\"padding:20px 32px;border-top:1px solid #DCE8E2;" + FONTE
                + "font-size:12px;line-height:1.5;color:#3E524C;\">"
                + "Esta é uma mensagem automática do SIS. Por favor, não responda a este e-mail."
                + "</td></tr>"

                + "</table></td></tr></table></body></html>";
    }

    private static String e(String texto) {
        return HtmlUtils.htmlEscape(texto);
    }
}