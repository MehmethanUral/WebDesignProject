package com.ecommerce.store.service;

import com.ecommerce.store.entity.Role;
import com.ecommerce.store.entity.User;
import com.ecommerce.store.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.Set;
import java.util.stream.Collectors;

/** Firebase'den gelen kullanıcıyı veritabanındaki kullanıcıyla eşleştirir. */
@Service
public class UserService {

    private final UserRepository userRepository;
    private final Set<String> adminEmails;

    public UserService(UserRepository userRepository,
                       @Value("${app.admin-emails}") String adminEmails) {
        this.userRepository = userRepository;
        this.adminEmails = Arrays.stream(adminEmails.split(","))
                .map(String::trim).map(String::toLowerCase)
                .filter(s -> !s.isEmpty())
                .collect(Collectors.toSet());
    }

    /**
     * Kullanıcı ilk kez giriş yaptığında tabloya ekler, sonraki girişlerde bulur.
     * application.properties'teki admin e-postaları otomatik ADMIN rolü alır.
     */
    @Transactional
    public User findOrCreate(String firebaseUid, String email, String displayName) {
        User user = userRepository.findByFirebaseUid(firebaseUid).orElseGet(() -> {
            User u = new User();
            u.setFirebaseUid(firebaseUid);
            return u;
        });
        user.setEmail(email);
        if (displayName != null) {
            user.setDisplayName(displayName);
        }
        user.setRole(email != null && adminEmails.contains(email.toLowerCase()) ? Role.ADMIN : Role.USER);
        return userRepository.save(user);
    }
}
