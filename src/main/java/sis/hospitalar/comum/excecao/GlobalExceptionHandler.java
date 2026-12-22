package sis.hospitalar.comum.excecao;

import java.time.Instant;
import java.util.List;
import java.util.Map;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ProblemDetail;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

import lombok.extern.slf4j.Slf4j;

//traduz todas as excepçoes para respostas
@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler extends ResponseEntityExceptionHandler {

    @ExceptionHandler(BusinessException.class)
    public ResponseEntity<Object> aoOcorrerErroDeNegocio(BusinessException ex) {
        return construir(ex.getStatus(), ex.getMessage(), Map.of());
    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<Object> aoViolarIntegridade(DataIntegrityViolationException ex) {
        log.warn("Violacao de integridade: {}", ex.getMostSpecificCause().getMessage());
        return construir(HttpStatus.CONFLICT, "conflito com dados existentes", Map.of());
    }

    @ExceptionHandler(AuthenticationException.class)
    public ResponseEntity<Object> aoFaltarAutenticacao(AuthenticationException ex) {
        return construir(HttpStatus.UNAUTHORIZED, "autenticacao necessaria", Map.of());
    }

    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<Object> aoNegarAcesso(AccessDeniedException ex) {
        return construir(HttpStatus.FORBIDDEN, "sem permissao para esta operacao", Map.of());
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<Object> aoOcorrerErroInesperado(Exception ex) {
        log.error("Erro inesperado", ex);
        return construir(HttpStatus.INTERNAL_SERVER_ERROR, "Erro interno do servidor", Map.of());
    }

    
    @Override
    protected ResponseEntity<Object> handleMethodArgumentNotValid(MethodArgumentNotValidException ex,
                                                                HttpHeaders headers,
                                                                HttpStatusCode status,
                                                                WebRequest request) {
        List<Map<String, String>> erros = ex.getBindingResult().getFieldErrors().stream()
                .map(e -> Map.of("campo", e.getField(),
                                "mensagem", String.valueOf(e.getDefaultMessage())))
                .toList();

        ProblemDetail problema = ProblemDetail.forStatusAndDetail(HttpStatus.BAD_REQUEST, "pedido invalido");
        problema.setProperty("errors", erros);
        problema.setProperty("timestamp", Instant.now());

        return ResponseEntity.badRequest().body(problema);
    }

    
    private ResponseEntity<Object> construir(HttpStatus status, String detalhe, Map<String, Object> extras) {
        ProblemDetail problema = ProblemDetail.forStatusAndDetail(status, detalhe);
        problema.setTitle(status.getReasonPhrase());
        problema.setProperty("timestamp", Instant.now());
        extras.forEach(problema::setProperty);

        return ResponseEntity.status(status).body(problema);
    }
}
