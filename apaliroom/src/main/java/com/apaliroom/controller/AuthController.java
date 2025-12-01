package com.apaliroom.controller;

import com.apaliroom.entity.User;
import com.apaliroom.repository.UserRepository;
import com.apaliroom.security.JwtTokenUtil;
import com.apaliroom.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private JwtTokenUtil jwtTokenUtil;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserService userService;

    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    // ✅ REGISTER
    @PostMapping("/register")
    public User registerUser(@RequestBody User user) {
        return userService.registerUser(user);
    }

    // ✅ LOGIN & RETURN CUSTOM JSON RESPONSE
    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody User user) {
        Map<String, Object> response = new HashMap<>();

        // Check user in DB
        User existingUser = userRepository.findByEmail(user.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));

        // Validate password
        if (!passwordEncoder.matches(user.getPassword(), existingUser.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        // Generate JWT token
        String token = jwtTokenUtil.generateToken(existingUser.getEmail());

        // Prepare response object
        Map<String, Object> userData = new HashMap<>();
        userData.put("id", existingUser.getUserId());
        userData.put("name", existingUser.getFullName());
        userData.put("email", existingUser.getEmail());
        userData.put("phone", existingUser.getPhone());
        userData.put("role", existingUser.getRole().getRoleName());

        // Final response format
        response.put("user", userData);
        response.put("token", token);

        return response;
    }
}
