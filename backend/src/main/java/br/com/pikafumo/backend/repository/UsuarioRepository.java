package br.com.pikafumo.backend.repository;

import br.com.pikafumo.backend.dto.RankingDTO;
import br.com.pikafumo.backend.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    Optional<Usuario> findByEmail(String email);

    @Query("SELECT new br.com.pikafumo.backend.dto.RankingDTO(u.nome, u.pontos, u.skinEquipada) " +
           "FROM Usuario u " +
           "ORDER BY u.pontos DESC")
    List<RankingDTO> findTop20Ranking();
}
