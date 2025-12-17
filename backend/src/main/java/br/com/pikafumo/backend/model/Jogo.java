package br.com.pikafumo.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Jogo {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String nome; // Ex: 'dino', 'flappy', 'termo'

    private String descricao;

}
