package br.com.pikafumo.backend.security;

import br.com.pikafumo.backend.model.Usuario;
import br.com.pikafumo.backend.repository.UsuarioRepository;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;
import java.util.Collections;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final UsuarioRepository usuarioRepository;

    public CustomUserDetailsService(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        Usuario user = usuarioRepository.findByEmail(email)
            .orElseThrow(() -> new UsernameNotFoundException("Usuário não encontrado: " + email));

        String role = user.getIsAdmin() ? "ROLE_ADMIN" : "ROLE_USER";

        return new User (
            user.getEmail(),
            user.getSenha(),
            Collections.singletonList(new SimpleGrantedAuthority(role))
        );
    }
}