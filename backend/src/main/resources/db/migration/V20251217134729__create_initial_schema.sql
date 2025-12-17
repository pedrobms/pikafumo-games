-- Tabela de Usuários
CREATE TABLE usuario
(
    id                    BIGSERIAL PRIMARY KEY,
    nome                  VARCHAR(100) NOT NULL,
    email                 VARCHAR(100) NOT NULL UNIQUE,
    senha                 VARCHAR(255) NOT NULL,
    pontos                INTEGER     DEFAULT 50,
    is_admin              BOOLEAN     DEFAULT FALSE,
    cafes_feitos          INTEGER     DEFAULT 0,
    cafes_pagos           INTEGER     DEFAULT 0,
    cafes_comprados       INTEGER     DEFAULT 0,
    cafes_comprados_pagos INTEGER     DEFAULT 0,
    skin_equipada         VARCHAR(50) DEFAULT 'default',
    flappy_skin_equipada  VARCHAR(50) DEFAULT 'default',
    criado_em             TIMESTAMP   DEFAULT CURRENT_TIMESTAMP
);

-- Tabela Mestre de Jogos (Para evitar criar uma tabela por jogo)
CREATE TABLE jogo
(
    id        BIGSERIAL PRIMARY KEY,
    nome      VARCHAR(50) NOT NULL UNIQUE,
    descricao VARCHAR(255)
);

-- Tabela Unificada de Histórico (Substitui dino_historico, flappy_historico, etc)
CREATE TABLE historico
(
    id         BIGSERIAL PRIMARY KEY,
    usuario_id BIGINT NOT NULL,
    jogo_id    BIGINT NOT NULL,
    pontuacao  BIGINT NOT NULL,
    tentativas INTEGER,
    ganhou     BOOLEAN,
    data_jogo  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_historico_usuario FOREIGN KEY (usuario_id) REFERENCES usuario (id),
    CONSTRAINT fk_historico_jogo FOREIGN KEY (jogo_id) REFERENCES jogo (id)
);

-- Inserção dos Jogos
INSERT INTO jogo (nome, descricao)
VALUES ('dino', 'O jogo do dinossauro'),
       ('flappy', 'Flappy Bird clone'),
       ('memoria', 'Jogo da memória'),
       ('termo', 'Adivinhe a palavra'),
       ('xadrez', 'Xadrez online'),
       ('bj', 'Blackjack'),
       ('poker', 'Poker Texas Holdem'),
       ('uno', 'Uno Card Game'),
       ('naval', 'Batalha Naval');

-- Criação do Admin
INSERT INTO usuario (nome, email, senha, is_admin, pontos)
VALUES ('Admin Master',
        'admin@pikafumo.com',
        '$2y$10$P6IE2l3qXrk0bvRttIzT.ubiHMraq/dRYVoDIL3mp6yBa26qwdIhe',
        TRUE,
        1000);