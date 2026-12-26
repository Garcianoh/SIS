package sis.hospitalar.seguranca.service;

import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.SecureRandom;
import java.util.Base64;
import java.util.HexFormat;
import java.util.UUID;
import javax.crypto.Cipher;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

//AES-256-GCM. Formato guardado: base64(iv[12] || cifrado+etiqueta). */
@Component
public class CifraService {

    private static final int IV_BYTES = 12;
    private static final int ETIQUETA_BITS = 128;

    private final SecretKeySpec chave;
    private final SecureRandom aleatorio = new SecureRandom();

    public CifraService(@Value("${sis.seguranca.rcu-chave}") String chaveHex) {
        if (chaveHex == null || !chaveHex.matches("[0-9a-fA-F]{64}")) {
            throw new IllegalStateException(
                    "RCU_CHAVE invalida: tem de ter 64 caracteres hexadecimais (openssl rand -hex 32)");
        }
        this.chave = new SecretKeySpec(HexFormat.of().parseHex(chaveHex), "AES");
    }

    //O contexto (id do RCU) fica ligado ao texto cifrado como dado autenticado. */
    public String cifrar(String texto, UUID contexto) {
        try {
            byte[] iv = new byte[IV_BYTES];
            aleatorio.nextBytes(iv);
            Cipher cifra = Cipher.getInstance("AES/GCM/NoPadding");
            cifra.init(Cipher.ENCRYPT_MODE, chave, new GCMParameterSpec(ETIQUETA_BITS, iv));
            cifra.updateAAD(contexto.toString().getBytes(StandardCharsets.UTF_8));
            byte[] cifrado = cifra.doFinal(texto.getBytes(StandardCharsets.UTF_8));

            byte[] saida = new byte[IV_BYTES + cifrado.length];
            System.arraycopy(iv, 0, saida, 0, IV_BYTES);
            System.arraycopy(cifrado, 0, saida, IV_BYTES, cifrado.length);
            return Base64.getEncoder().encodeToString(saida);
        } catch (GeneralSecurityException e) {
            throw new IllegalStateException("falha ao cifrar", e);
        }
    }

    public String decifrar(String cifrado, UUID contexto) {
        try {
            byte[] entrada = Base64.getDecoder().decode(cifrado);
            Cipher cifra = Cipher.getInstance("AES/GCM/NoPadding");
            cifra.init(Cipher.DECRYPT_MODE, chave,
                    new GCMParameterSpec(ETIQUETA_BITS, entrada, 0, IV_BYTES));
            cifra.updateAAD(contexto.toString().getBytes(StandardCharsets.UTF_8));
            byte[] claro = cifra.doFinal(entrada, IV_BYTES, entrada.length - IV_BYTES);
            return new String(claro, StandardCharsets.UTF_8);
        } catch (GeneralSecurityException | IllegalArgumentException e) {
            throw new IllegalStateException("falha ao decifrar (dados alterados ou chave errada)", e);
        }
    }
}