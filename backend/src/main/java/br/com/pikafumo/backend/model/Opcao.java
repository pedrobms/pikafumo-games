package br.com.pikafumo.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;

import java.math.BigDecimal;

@Entity
@Table(name = "opcao")
@Data
public class Opcao {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String descricao;
    private BigDecimal odd;

    @ManyToOne
    @JoinColumn(name = "evento_id")
    @JsonIgnore // Evita loop infinito no JSON
    private Evento evento;
}