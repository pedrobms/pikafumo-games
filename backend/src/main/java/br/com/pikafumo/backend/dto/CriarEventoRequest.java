package br.com.pikafumo.backend.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
public class CriarEventoRequest {
    private String titulo;
    private String descricao;
    private LocalDateTime dataExpiracao;
    private List<OpcaoDTO> opcoes;

    @Data
    public static class OpcaoDTO {
        private String descricao;
        private BigDecimal oddInicial; // Opcional
    }
}