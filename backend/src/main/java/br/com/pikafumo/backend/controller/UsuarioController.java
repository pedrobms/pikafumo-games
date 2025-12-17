package br.com.pikafumo.backend.controller;

import br.com.pikafumo.backend.dto.RankingDTO;
import br.com.pikafumo.backend.model.Usuario;
import br.com.pikafumo.backend.repository.UsuarioRepository;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/usuarios")
@AllArgsConstructor
public class UsuarioController {

    private final UsuarioRepository usuarioRepository;

    @GetMapping
    public List<Usuario> listarTodos() {
        return usuarioRepository.findAll();
    }

    @GetMapping("/ranking")
    public List<RankingDTO> getRanking() {
        return usuarioRepository.findTop20Ranking();
    }

}