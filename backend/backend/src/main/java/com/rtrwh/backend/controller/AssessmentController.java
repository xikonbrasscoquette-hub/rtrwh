package com.rtrwh.backend.controller;

import com.rtrwh.backend.model.AssessmentRequest;
import com.rtrwh.backend.model.AssessmentResponse;
import org.springframework.web.bind.annotation.*;

import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class AssessmentController {

    @PostMapping("/assessment")
    public AssessmentResponse assess(@RequestBody AssessmentRequest request) {

        double harvestPotential =
                request.getRoofArea()
                        * request.getRainfall()
                        * request.getRunoffCoefficient();

        String structure =
                harvestPotential > 5000
                        ? "Large storage tank"
                        : "Small rooftop harvesting system";

        return new AssessmentResponse(harvestPotential, structure);
    }

    @GetMapping("/health")
    public String healthCheck() {
        return "RTRWH Backend is running 🚀";
    }
}
