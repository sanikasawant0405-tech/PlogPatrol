package com.plogpatrol.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.plogpatrol.model.User;
import com.plogpatrol.repository.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public String registerUser(User user) {

        // Null safety check
        if (user.getEmail() == null || user.getEmail().isEmpty()) {
            return "Email cannot be empty!";
        }

        if (user.getPassword() == null || user.getPassword().isEmpty()) {
            return "Password cannot be empty!";
        }

        // Check if email already exists
        if (userRepository.existsByEmail(user.getEmail())) {
            return "Email already registered!";
        }

        // Set default role
        user.setRole("USER");

        // Save user
        userRepository.save(user);

        return "Registration successful!";
    }
}