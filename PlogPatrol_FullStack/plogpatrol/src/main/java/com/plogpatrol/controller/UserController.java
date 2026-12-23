package com.plogpatrol.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.plogpatrol.model.User;
import com.plogpatrol.repository.UserRepository;

import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;   // ✅ Inject encoder

    // ✅ REGISTER
    @PostMapping("/register")
    public String registerUser(@RequestBody User user) {

        if (userRepository.existsByEmail(user.getEmail())) {
            return "Email already exists!";
        }

        user.setEmail(user.getEmail().trim().toLowerCase());
        user.setPassword(passwordEncoder.encode(user.getPassword()));  // ✅ ENCODE HERE
        user.setRole("USER");

        userRepository.save(user);

        return "User Registered Successfully!";
    }

    // ✅ FETCH USER BY ID
    @GetMapping("/{id}")
    public Optional<User> getUserById(@PathVariable Long id) {
        return userRepository.findById(id);
    }

    // ✅ UPDATE USER
    @PutMapping("/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User updatedUser) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setFullName(updatedUser.getFullName());
        user.setEmail(updatedUser.getEmail().trim().toLowerCase());

        return userRepository.save(user);
    }
    
    @PostMapping("/login")
    public String loginUser(@RequestBody User loginRequest) {

    	Optional<User> optionalUser = userRepository.findByEmail(
    	        loginRequest.getEmail().trim().toLowerCase()
    	);

    	if (optionalUser.isEmpty()) {
    	    return "Invalid Credentials";
    	}

    	User user = optionalUser.get();

    	if (passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
    	    return "Login Successful";
    	}

    	return "Invalid Credentials";
    }
}