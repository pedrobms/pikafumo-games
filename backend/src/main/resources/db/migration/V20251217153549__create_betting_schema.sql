-- Tabela de Eventos (Ex: "Quem ganha a copa?", "Vai chover amanhã?")
CREATE TABLE evento
(
    id             BIGSERIAL PRIMARY KEY,
    titulo         VARCHAR(255) NOT NULL,
    descricao      VARCHAR(500),
    data_expiracao TIMESTAMP    NOT NULL,
    status         VARCHAR(20) DEFAULT 'ABERTO', -- ABERTO, FECHADO, FINALIZADO
    criado_em      TIMESTAMP   DEFAULT CURRENT_TIMESTAMP
);

-- Opções de aposta para o evento (Ex: "Brasil", "Argentina", "Empate")
CREATE TABLE opcao
(
    id        BIGSERIAL PRIMARY KEY,
    evento_id BIGINT         NOT NULL,
    descricao VARCHAR(100)   NOT NULL,
    odd       DECIMAL(10, 2) NOT NULL, -- Multiplicador (ex: 1.50, 2.00)
    CONSTRAINT fk_opcao_evento FOREIGN KEY (evento_id) REFERENCES evento (id)
);

-- Palpites dos usuários
CREATE TABLE palpite
(
    id             BIGSERIAL PRIMARY KEY,
    usuario_id     BIGINT         NOT NULL,
    opcao_id       BIGINT         NOT NULL,
    valor_apostado INTEGER        NOT NULL,        -- Pontos apostados
    odd_no_momento DECIMAL(10, 2) NOT NULL,        -- Odd registrada na hora da aposta
    data_palpite   TIMESTAMP   DEFAULT CURRENT_TIMESTAMP,
    status         VARCHAR(20) DEFAULT 'PENDENTE', -- PENDENTE, GANHOU, PERDEU
    CONSTRAINT fk_palpite_usuario FOREIGN KEY (usuario_id) REFERENCES usuario (id),
    CONSTRAINT fk_palpite_opcao FOREIGN KEY (opcao_id) REFERENCES opcao (id)
);

-- Inserir dados de exemplo para testar
INSERT INTO evento (titulo, descricao, data_expiracao, status)
VALUES ('Quem vai ganhar o Mundial?', 'Final do mundial de clubes', '2025-12-25 16:00:00', 'ABERTO'),
       ('Próximo jogo do Brasil', 'Brasil vs Argentina', '2025-12-30 20:00:00', 'ABERTO');

INSERT INTO opcao (evento_id, descricao, odd)
VALUES (1, 'Real Madrid', 1.50),
       (1, 'Flamengo', 4.20),
       (2, 'Brasil', 2.10),
       (2, 'Empate', 3.00),
       (2, 'Argentina', 2.80);