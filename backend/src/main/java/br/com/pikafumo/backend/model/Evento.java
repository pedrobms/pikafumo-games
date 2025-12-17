package br.com.pikafumo.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "evento")
@Data
public class Evento {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String titulo;
    private String descricao;

    @Column(name = "data_expiracao")
    private LocalDateTime dataExpiracao;

    private String status; // ABERTO, FECHADO

    @OneToMany(mappedBy = "evento", fetch = FetchType.EAGER)
    private List<Opcao> opcoes;
}
