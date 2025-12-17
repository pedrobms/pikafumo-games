package br.com.pikafumo.backend.dto;

import lombok.Data;

@Data
public class ScoreRequest {
    private String jogo;
    private Long pontos;
}
