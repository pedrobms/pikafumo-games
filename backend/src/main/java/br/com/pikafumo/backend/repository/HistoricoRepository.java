package br.com.pikafumo.backend.repository;

import br.com.pikafumo.backend.model.Historico;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HistoricoRepository extends JpaRepository<Historico, Long> {
}