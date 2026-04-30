package com.carriercompass.carriercompassartifact.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "counsellors")
@Getter
@Setter
public class Counsellor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String email;

    private String password; 

    private String specialization;

    private int experience;

    @Column(length = 1000)
    private String bio;
}
