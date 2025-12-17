package br.com.pikafumo.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class RankingDTO {
    private String nome;
    private Integer pontos;
    private String skinEquipada;
}