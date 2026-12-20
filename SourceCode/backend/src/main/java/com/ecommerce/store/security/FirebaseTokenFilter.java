package com.ecommerce.store.security;

import com.ecommerce.store.entity.User;
import com.ecommerce.store.service.UserService;
import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseAuthException;
import com.google.firebase.auth.FirebaseToken;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

/**
 * Her istekte "Authorization: Bearer <token>" başlığını okur.
 * Token'ı Firebase ile doğrular, kullanıcıyı veritabanında bulur/oluşturur ve
 * rolüyle birlikte Spring Security'ye "giriş yapmış" olarak bildirir.
 * Token yoksa veya geçersizse kullanıcı misafir sayılır; korumalı adresler 401 döner.
 */
@Slf4j
@Component
public class FirebaseTokenFilter extends OncePerRequestFilter {

    private final ObjectProvider<FirebaseAuth> firebaseAuth;
    private final UserService userService;

    public FirebaseTokenFilter(ObjectProvider<FirebaseAuth> firebaseAuth, UserService userService) {
        this.firebaseAuth = firebaseAuth;
        this.userService = userService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        String header = request.getHeader("Authorization");
        FirebaseAuth auth = firebaseAuth.getIfAvailable();

        if (header != null && header.startsWith("Bearer ") && auth != null) {
            try {
                FirebaseToken token = auth.verifyIdToken(header.substring(7));
                User user = userService.findOrCreate(token.getUid(), token.getEmail(), token.getName());
                var authority = new SimpleGrantedAuthority("ROLE_" + user.getRole().name());
                var authentication = new UsernamePasswordAuthenticationToken(user, null, List.of(authority));
                SecurityContextHolder.getContext().setAuthentication(authentication);
            } catch (FirebaseAuthException | IllegalArgumentException e) {
                log.debug("Geçersiz Firebase token: {}", e.getMessage());
            }
        }
        chain.doFilter(request, response);
    }
}
