package sis.hospitalar.utente.repository;

import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.Repository;
import org.springframework.data.repository.query.Param;
import sis.hospitalar.utente.domain.Utente;

public interface UtenteAdministrativoRepository extends Repository<Utente, UUID> {

    interface Vista {
        String getNome();
        String getEmail();
        String getDataNascimento();
        String getMorada();
        String getLocalidade();
        String getCodigoPostal();
        String getTelefone();
        String getEntidadeFinanceira();
        String getNumeroUtenteEntidade();
    }

    @Query(value = """
            SELECT ut.nome                              AS "nome",
                   ut.email                             AS "email",
                   to_char(u.data_nascimento, 'YYYY-MM-DD') AS "dataNascimento",
                   u.morada                             AS "morada",
                   u.localidade                         AS "localidade",
                   u.codigo_postal                      AS "codigoPostal",
                   u.telefone                           AS "telefone",
                   ef.nome                              AS "entidadeFinanceira",
                   u.numero_utente_entidade             AS "numeroUtenteEntidade"
            FROM utente u
            JOIN utilizador ut ON ut.id = u.utilizador_id
            JOIN entidade_financeira ef ON ef.id = u.entidade_financeira_id
            WHERE u.utilizador_id = :utilizadorId
            """, nativeQuery = true)
    Optional<Vista> porUtilizador(@Param("utilizadorId") UUID utilizadorId);
}