package com.carriercompass.carriercompassartifact.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class CounsellorResponse {

    private Long id;
    private String name;
    private String specialization;
    private int experience;
    private String bio;
}
