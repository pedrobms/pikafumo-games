package br.com.pikafumo.backend.controller;

import br.com.pikafumo.backend.dto.ScoreRequest;
import br.com.pikafumo.backend.model.Historico;
import br.com.pikafumo.backend.model.Jogo;
import br.com.pikafumo.backend.model.Usuario;
import br.com.pikafumo.backend.repository.HistoricoRepository;
import br.com.pikafumo.backend.repository.JogoRepository;
import br.com.pikafumo.backend.repository.UsuarioRepository;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/historico")
@AllArgsConstructor
public class HistoricoController {

    private final HistoricoRepository historicoRepository;
    private final UsuarioRepository usuarioRepository;
    private final JogoRepository jogoRepository;

    @PostMapping
    public ResponseEntity<?> salvarPontuacao(@RequestBody ScoreRequest request) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Usuario usuario = usuarioRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));

        Jogo jogo = jogoRepository.findByNome(request.getJogo())
            .orElseThrow(() -> new RuntimeException("Jogo não encontrado: " + request.getJogo()));

        Historico historico = new Historico();
        historico.setUsuario(usuario);
        historico.setJogo(jogo);
        historico.setPontuacao(request.getPontos());

        historicoRepository.save(historico);

        return ResponseEntity.ok("Pontuação salva!");
    }
}