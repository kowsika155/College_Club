package com.example.club.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.example.club.model.AppUser;
import com.example.club.repository.AppUserRepository;

@Configuration
public class AdminSeeder {
    @Bean
    CommandLineRunner createInitialAdmin(
            AppUserRepository repository, PasswordEncoder encoder) {
        return args -> {
            String username = System.getenv().getOrDefault("ADMIN_USERNAME", "admin");
            String password = System.getenv().get("ADMIN_PASSWORD");
            if (password != null && !password.isBlank()
                    && !repository.existsByUsername(username)) {
                repository.save(new AppUser(
                    username, encoder.encode(password), "ADMIN"));
                System.out.println("Initial admin account created: " + username);
            }
        };
    }
}
