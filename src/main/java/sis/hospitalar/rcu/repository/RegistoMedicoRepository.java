package sis.hospitalar.rcu.repository;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import sis.hospitalar.rcu.domain.RegistoMedico;
import sis.hospitalar.rcu.domain.Visibilidade;

public interface RegistoMedicoRepository extends JpaRepository<RegistoMedico, UUID> {

    // Versao mais recente de cada registo (nenhum outro o substitui) com a visibilidade pedida. */
    @Query("""
            select r from RegistoMedico r
            where r.rcuId = :rcuId
              and r.visibilidade = :visibilidade
              and not exists (select 1 from RegistoMedico s where s.substituiId = r.id)
            order by r.criadoEm desc
            """)
    List<RegistoMedico> atuais(@Param("rcuId") UUID rcuId,
                               @Param("visibilidade") Visibilidade visibilidade);
}