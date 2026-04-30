package com.carriercompass.carriercompassartifact.controller;

import com.carriercompass.carriercompassartifact.entity.Counsellor;
import com.carriercompass.carriercompassartifact.service.CounsellorService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/counsellors")
public class CounsellorController {

    private final CounsellorService counsellorService;

    public CounsellorController(CounsellorService counsellorService) {
        this.counsellorService = counsellorService;
    }

    @GetMapping
    public List<Counsellor> getCounsellors() {
        return counsellorService.getAllCounsellors();
    }
}
