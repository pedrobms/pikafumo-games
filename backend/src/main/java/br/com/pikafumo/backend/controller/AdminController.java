package br.com.pikafumo.backend.controller;

import br.com.pikafumo.backend.dto.CriarEventoRequest;
import br.com.pikafumo.backend.service.ApostaService;
import br.com.pikafumo.backend.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")
public class AdminController {

    @Autowired private ApostaService apostaService;
    @Autowired private UsuarioRepository usuarioRepository;

    @PostMapping("/eventos")
    public ResponseEntity<?> criarEvento(@RequestBody CriarEventoRequest request) {
        return ResponseEntity.ok(apostaService.criarEvento(request));
    }
}