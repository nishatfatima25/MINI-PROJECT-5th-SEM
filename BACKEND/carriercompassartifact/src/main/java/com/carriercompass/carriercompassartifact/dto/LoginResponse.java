package com.carriercompass.carriercompassartifact.dto;

import lombok.Getter;

@Getter
public class LoginResponse {

    private String token;
    private String role;
    private String name;

    public LoginResponse(String token, String role, String name) {
        this.token = token;
        this.role = role;
        this.name = name;
    }

}
