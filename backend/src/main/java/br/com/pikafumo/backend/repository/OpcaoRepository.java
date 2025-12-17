package br.com.pikafumo.backend.repository;

import br.com.pikafumo.backend.model.Opcao;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OpcaoRepository extends JpaRepository<Opcao, Long> {}