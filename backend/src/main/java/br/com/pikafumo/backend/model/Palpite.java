package br.com.pikafumo.backend.model;

import jakarta.persistence.*;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "palpite")
@Data
public class Palpite {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "usuario_id")
    private Usuario usuario;

    @ManyToOne
    @JoinColumn(name = "opcao_id")
    private Opcao opcao;

    @Column(name = "valor_apostado")
    private Integer valorApostado;

    @Column(name = "odd_no_momento")
    private BigDecimal oddNoMomento;

    @Column(name = "data_palpite")
    private LocalDateTime dataPalpite = LocalDateTime.now();

    private String status = "PENDENTE";
}
