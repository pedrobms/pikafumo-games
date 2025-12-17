package br.com.pikafumo.backend.repository;

import br.com.pikafumo.backend.model.Evento;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EventoRepository extends JpaRepository<Evento, Long> {
    List<Evento> findByStatus(String status);
}