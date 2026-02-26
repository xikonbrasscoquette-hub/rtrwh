package com.rtrwh.backend.controller;

import com.rtrwh.backend.model.AssessmentRequest;
import com.rtrwh.backend.model.AssessmentResponse;
import com.rtrwh.backend.service.WeatherService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class AssessmentController {

    private WeatherService weatherService;

    // constructor
    public AssessmentController(WeatherService weatherService) {
        this.weatherService = weatherService;
    }

    @PostMapping("/assessment")
    public AssessmentResponse assess(@RequestBody AssessmentRequest request) {

        double rainfall = weatherService.getRainfall(
                request.getLatitude(),
                request.getLongitude()
        );

        // rainfall comes in mm → convert to meters
        double rainfallMeters = rainfall / 1000.0;

        // harvest in liters (m² × m × runoff × 1000 L/m³)
        double harvestPotential =
                request.getRoofArea()
                        * rainfallMeters
                        * request.getRunoffCoefficient()
                        * 1000;

        String structure =
                harvestPotential > 5000
                        ? "Large storage tank"
                        : "Small rooftop harvesting system";

        // realistic tank size (store 30% of yearly water)
        double tankSize = harvestPotential * 0.3;

        // realistic cost (₹25 per liter storage)
        double costPerLiter = 25;
        double cost = tankSize * costPerLiter;

        return new AssessmentResponse(
                harvestPotential,
                structure,
                rainfall,
                tankSize,
                cost
        );
    }

    @GetMapping("/health")
    public String healthCheck() {
        return "RTRWH Backend is running 🚀";
    }
}