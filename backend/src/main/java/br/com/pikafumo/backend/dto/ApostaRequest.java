package br.com.pikafumo.backend.dto;

import lombok.Data;

@Data
public class ApostaRequest {
    private Long opcaoId;
    private Integer valor;
}
