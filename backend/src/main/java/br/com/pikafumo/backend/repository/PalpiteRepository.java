package br.com.pikafumo.backend.repository;

import br.com.pikafumo.backend.model.Palpite;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PalpiteRepository extends JpaRepository<Palpite, Long> {
    List<Palpite> findByUsuarioId(Long usuarioId);
}
