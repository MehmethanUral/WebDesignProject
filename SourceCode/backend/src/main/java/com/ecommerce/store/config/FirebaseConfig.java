package com.ecommerce.store.config;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import com.google.firebase.auth.FirebaseAuth;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.ClassPathResource;

import java.io.IOException;
import java.io.InputStream;

/**
 * Firebase Admin SDK'yı resources/firebase-service-account.json ile başlatır.
 * Backend bu sayede frontend'den gelen giriş token'larının gerçek olup olmadığını doğrular.
 */
@Slf4j
@Configuration
public class FirebaseConfig {

    private static final String SERVICE_ACCOUNT_FILE = "firebase-service-account.json";

    @Bean
    public FirebaseAuth firebaseAuth() throws IOException {
        ClassPathResource resource = new ClassPathResource(SERVICE_ACCOUNT_FILE);
        if (!resource.exists()) {
            log.warn("{} bulunamadı. Giriş gerektiren istekler reddedilecek.", SERVICE_ACCOUNT_FILE);
            return null;
        }
        if (FirebaseApp.getApps().isEmpty()) {
            try (InputStream in = resource.getInputStream()) {
                FirebaseOptions options = FirebaseOptions.builder()
                        .setCredentials(GoogleCredentials.fromStream(in))
                        .build();
                FirebaseApp.initializeApp(options);
            }
        }
        log.info("Firebase başlatıldı.");
        return FirebaseAuth.getInstance();
    }
}
