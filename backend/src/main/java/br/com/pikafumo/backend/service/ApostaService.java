package br.com.pikafumo.backend.service;

import br.com.pikafumo.backend.dto.ApostaRequest;
import br.com.pikafumo.backend.dto.CriarEventoRequest;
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

import java.math.BigDecimal;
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

        // Recalcular Odds
        recalcularOdds(opcao.getEvento().getId(), opcao.getId(), request.getValor());

        return palpiteRepository.save(palpite);
    }

    public List<Palpite> listarMinhasApostas(String email) {
        Usuario usuario = usuarioRepository.findByEmail(email).orElseThrow();
        return palpiteRepository.findByUsuarioId(usuario.getId());
    }

    @Transactional
    public Evento criarEvento(CriarEventoRequest request) {
        Evento evento = new Evento();
        evento.setTitulo(request.getTitulo());
        evento.setDescricao(request.getDescricao());
        evento.setDataExpiracao(request.getDataExpiracao());
        evento.setStatus("ABERTO");

        Evento salvo = eventoRepository.save(evento);

        // Criar opções
        for (CriarEventoRequest.OpcaoDTO opDto : request.getOpcoes()) {
            Opcao opcao = new Opcao();
            opcao.setDescricao(opDto.getDescricao());
            // Se não informar odd, define padrão 2.00
            opcao.setOdd(opDto.getOddInicial() != null ? opDto.getOddInicial() : BigDecimal.valueOf(2.00));
            opcao.setEvento(salvo);
            opcaoRepository.save(opcao);
        }
        return salvo;
    }

    private void recalcularOdds(Long eventoId, Long opcaoApostadaId, Integer valorApostado) {
        Evento evento = eventoRepository.findById(eventoId).orElseThrow();

        // Reduz a odd da opção apostada (teto mínimo 1.01)
        Opcao opApostada = evento.getOpcoes().stream().filter(o -> o.getId().equals(opcaoApostadaId)).findFirst().get();
        BigDecimal novaOdd = opApostada.getOdd().multiply(BigDecimal.valueOf(1.0 - (valorApostado / 1000.0)));
        if (novaOdd.doubleValue() < 1.05) novaOdd = BigDecimal.valueOf(1.05);
        opApostada.setOdd(BigDecimal.valueOf(Math.round(novaOdd.doubleValue() * 100.0) / 100.0));
        opcaoRepository.save(opApostada);

        // Aumenta a odd das outras
        for (Opcao op : evento.getOpcoes()) {
            if (!op.getId().equals(opcaoApostadaId)) {
                BigDecimal oddAumentada = op.getOdd().multiply(BigDecimal.valueOf(1.0 + (valorApostado / 2000.0)));
                op.setOdd(BigDecimal.valueOf(Math.round(oddAumentada.doubleValue() * 100.0) / 100.0));
                opcaoRepository.save(op);
            }
        }
    }
}