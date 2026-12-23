package com.plogpatrol.service;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import com.plogpatrol.repository.UserRepository;
import com.plogpatrol.model.User;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // ================= REGISTER =================
    public String register(User user) {

        Optional<User> existingUser =
                userRepository.findByEmail(user.getEmail().trim().toLowerCase());

        if (existingUser.isPresent()) {
            return "Email already exists";
        }

        user.setEmail(user.getEmail().trim().toLowerCase());
        user.setPassword(passwordEncoder.encode(user.getPassword())); // ✅ ENCODE
        user.setRole("USER");

        userRepository.save(user);

        return "User Registered Successfully!";
    }

    // ================= LOGIN =================
    public User login(String email, String password) {

        Optional<User> optionalUser =
                userRepository.findByEmail(email.trim().toLowerCase());

        if (optionalUser.isEmpty()) {
            return null;
        }

        User user = optionalUser.get();

        if (passwordEncoder.matches(password, user.getPassword())) {
            return user;
        }

        return null;
    }
}