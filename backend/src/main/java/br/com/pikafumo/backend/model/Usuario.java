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
public class Usuario {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nome;

    @Column(nullable = false, unique = true, length = 100)
    private String email;

    @Column(nullable = false)
    private String senha;

    private Integer pontos = 50;

    @Column(name = "is_admin")
    private Boolean isAdmin = false;

    @Column(name = "cafes_feitos")
    private Integer cafesFeitos = 0;

    @Column(name = "cafes_pagos")
    private Integer cafesPagos = 0;

    @Column(name = "cafes_comprados")
    private Integer cafesComprados = 0;

    @Column(name = "cafes_comprados_pagos")
    private Integer cafesCompradosPagos = 0;

    @Column(name = "skin_equipada", length = 50)
    private String skinEquipada = "default";

    @Column(name = "flappy_skin_equipada", length = 50)
    private String flappySkinEquipada = "default";

    @Column(name = "criado_em")
    private LocalDateTime criadoEm = LocalDateTime.now();
}
