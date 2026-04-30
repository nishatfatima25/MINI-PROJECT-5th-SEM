package com.carriercompass.carriercompassartifact.repository;

import com.carriercompass.carriercompassartifact.entity.Counsellor;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CounsellorRepository extends JpaRepository<Counsellor, Long> {

    boolean existsByEmail(String email);
}
