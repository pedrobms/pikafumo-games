package br.com.pikafumo.backend.controller;

import br.com.pikafumo.backend.dto.ApostaRequest;
import br.com.pikafumo.backend.model.Evento;
import br.com.pikafumo.backend.service.ApostaService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/apostas")
@AllArgsConstructor
public class ApostaController {

    private ApostaService apostaService;

    @GetMapping("/eventos")
    public List<Evento> listarEventos() {
        return apostaService.listarEventosAbertos();
    }

    @PostMapping("/palpitar")
    public ResponseEntity<?> apostar(@RequestBody ApostaRequest request) {
        try {
            String email = SecurityContextHolder.getContext().getAuthentication().getName();
            return ResponseEntity.ok(apostaService.realizarAposta(email, request));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/meus-palpites")
    public ResponseEntity<?> meusPalpites() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(apostaService.listarMinhasApostas(email));
    }
}
