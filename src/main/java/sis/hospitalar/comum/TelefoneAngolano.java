package sis.hospitalar.comum;

import java.util.regex.Pattern;

public class TelefoneAngolano {

    private static final Pattern FORMATO = Pattern.compile("^(?:\\+244|00244)?9\\d{8}$");

    private TelefoneAngolano() {
    }

    //remove espaços, hifns e o prefixo do país, e devolve apenas os 9 digitos
    public static String normalizar(String bruto) {
        if (bruto == null) {
            throw new IllegalArgumentException("telefone em falta");
        }
        String limpo = bruto.replaceAll("[\\s-]", "");
        if (!FORMATO.matcher(limpo).matches()) {
            throw new IllegalArgumentException("numero angolano invalido");
        }
        return limpo.substring(limpo.length() - 9);
    }
}
