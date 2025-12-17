package br.com.pikafumo.backend.service;

import br.com.pikafumo.backend.dto.ApostaRequest;
import br.com.pikafumo.backend.model.Evento;
import br.com.pikafumo.backend.model.Opcao;
import br.com.pikafumo.backend.model.Palpite;
import br.com.pikafumo.backend.model.Usuario;
import br.com.pikafumo.backend.repository.EventoRepository;
import br.com.pikafumo.backend.repository.OpcaoRepository;
import br.com.pikafumo.backend.repository.PalpiteRepository;
import br.com.pikafumo.backend.repository.UsuarioRepository;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class ApostaService {

    private final EventoRepository eventoRepository;
    private final OpcaoRepository opcaoRepository;
    private final PalpiteRepository palpiteRepository;
    private final UsuarioRepository usuarioRepository;

    public List<Evento> listarEventosAbertos() {
        return eventoRepository.findByStatus("ABERTO");
    }

    @Transactional
    public Palpite realizarAposta(String emailUsuario, ApostaRequest request) {
        Usuario usuario = usuarioRepository.findByEmail(emailUsuario)
            .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));

        Opcao opcao = opcaoRepository.findById(request.getOpcaoId())
            .orElseThrow(() -> new RuntimeException("Opção inválida"));

        // Validação de Saldo
        if (usuario.getPontos() < request.getValor()) {
            throw new RuntimeException("Saldo insuficiente! Você tem " + usuario.getPontos() + " pontos.");
        }

        if (request.getValor() <= 0) {
            throw new RuntimeException("Valor da aposta deve ser positivo.");
        }

        // Descontar pontos
        usuario.setPontos(usuario.getPontos() - request.getValor());
        usuarioRepository.save(usuario);

        // Criar Palpite
        Palpite palpite = new Palpite();
        palpite.setUsuario(usuario);
        palpite.setOpcao(opcao);
        palpite.setValorApostado(request.getValor());
        palpite.setOddNoMomento(opcao.getOdd());

        return palpiteRepository.save(palpite);
    }

    public List<Palpite> listarMinhasApostas(String email) {
        Usuario usuario = usuarioRepository.findByEmail(email).orElseThrow();
        return palpiteRepository.findByUsuarioId(usuario.getId());
    }
}