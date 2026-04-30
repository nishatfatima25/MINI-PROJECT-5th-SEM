package com.carriercompass.carriercompassartifact.dto;

import com.carriercompass.carriercompassartifact.entity.Role;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SignupRequest {

    private String name;
    private String email;
    private String password;
    private Role role;

    private String specialization;
    private int experience;
    private String bio;

}
