package com.elibrary.config;

import com.elibrary.entity.User;
import com.elibrary.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (!userRepository.existsByEmail("admin@elibrary.com")) {
            User admin = User.builder()
                    .email("admin@elibrary.com")
                    .password(passwordEncoder.encode("admin123"))
                    .firstName("Admin")
                    .lastName("User")
                    .role(User.Role.ADMIN)
                    .build();
            userRepository.save(admin);
        }

        if (!userRepository.existsByEmail("librarian@elibrary.com")) {
            User librarian = User.builder()
                    .email("librarian@elibrary.com")
                    .password(passwordEncoder.encode("librarian123"))
                    .firstName("Library")
                    .lastName("Manager")
                    .role(User.Role.LIBRARIAN)
                    .build();
            userRepository.save(librarian);
        }

        if (!userRepository.existsByEmail("member@elibrary.com")) {
            User member = User.builder()
                    .email("member@elibrary.com")
                    .password(passwordEncoder.encode("member123"))
                    .firstName("John")
                    .lastName("Member")
                    .role(User.Role.MEMBER)
                    .build();
            userRepository.save(member);
        }
    }
}