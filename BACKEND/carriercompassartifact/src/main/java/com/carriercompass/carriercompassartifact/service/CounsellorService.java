package com.carriercompass.carriercompassartifact.service;

import com.carriercompass.carriercompassartifact.entity.Counsellor;
import com.carriercompass.carriercompassartifact.repository.CounsellorRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CounsellorService {

    private final CounsellorRepository counsellorRepository;

    public CounsellorService(CounsellorRepository counsellorRepository) {
        this.counsellorRepository = counsellorRepository;
    }

    public List<Counsellor> getAllCounsellors() {
        return counsellorRepository.findAll();
    }
}
