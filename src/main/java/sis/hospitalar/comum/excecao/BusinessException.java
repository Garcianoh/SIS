package sis.hospitalar.comum.excecao;

import org.springframework.http.HttpStatus;

import lombok.Getter;

@Getter
public class BusinessException extends RuntimeException {
    
    private final HttpStatus status;

    public BusinessException(String mensagem, HttpStatus status) {
        super(mensagem);
        this.status = status;
    }

    public static BusinessException pedidoInvalido(String mensagem) {
        return new BusinessException(mensagem, HttpStatus.BAD_REQUEST);
    }

    public static BusinessException naoEncontrado(String mensagem) {
        return new BusinessException(mensagem, HttpStatus.NOT_FOUND);
    }

    public static BusinessException proibido(String mensagem) {
        return new BusinessException(mensagem, HttpStatus.FORBIDDEN);
    }

    public static BusinessException conflito(String mensagem) {
        return new BusinessException(mensagem, HttpStatus.CONFLICT);
    }
}
