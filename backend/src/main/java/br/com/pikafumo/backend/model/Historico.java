package br.com.pikafumo.backend.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Historico {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "usuario_id", nullable = false)
    private Usuario usuario;

    @ManyToOne
    @JoinColumn(name = "jogo_id", nullable = false)
    private Jogo jogo;

    @Column(nullable = false)
    private Long pontuacao; // Corresponde a 'pontuacao', 'pontuacao_final', 'tempo_segundos' dependendo do jogo

    @Column(name = "data_jogo")
    private LocalDateTime dataJogo = LocalDateTime.now();

    // Campos opcionais para jogos específicos (como Termo ou Memória)
    private Integer tentativas;
    private Boolean ganhou;
}
