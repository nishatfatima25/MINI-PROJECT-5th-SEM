package com.carriercompass.carriercompassartifact.controller;

import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.carriercompass.carriercompassartifact.dto.LoginRequest;
import com.carriercompass.carriercompassartifact.dto.LoginResponse;
import com.carriercompass.carriercompassartifact.dto.SignupRequest;
import com.carriercompass.carriercompassartifact.service.UserService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/signup")
    public ResponseEntity<String> signup(@RequestBody SignupRequest request) {
        return ResponseEntity.ok(userService.signup(request));
    }

   @PostMapping("/login")
public ResponseEntity<LoginResponse> login(
        @RequestBody LoginRequest request,
        HttpServletResponse response) {

    LoginResponse loginResponse = userService.login(request);

    ResponseCookie cookie = ResponseCookie.from("jwt", loginResponse.getToken())
            .httpOnly(true)
            .secure(false)
            .path("/")
            .sameSite("Lax")
            .maxAge(24 * 60 * 60)
            .build();

    response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());

    return ResponseEntity.ok(loginResponse);
}


    @GetMapping("/me")
    public ResponseEntity<String> me() {
        return ResponseEntity.ok("Authenticated");
    }

   @PostMapping("/logout")
public ResponseEntity<String> logout(HttpServletResponse response) {

    ResponseCookie cookie = ResponseCookie.from("jwt", "")
            .httpOnly(true)
            .secure(false) 
            .path("/")
            .maxAge(0)   
            .sameSite("Lax")
            .build();

    response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());

    return ResponseEntity.ok("Logged out successfully");
}

}
