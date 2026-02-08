package com.rtrwh.backend.model;

public class AssessmentResponse 
 {

    private double harvestPotential;
    private String suggestedStructure;

    public AssessmentResponse(double harvestPotential, String suggestedStructure) {
        this.harvestPotential = harvestPotential;
        this.suggestedStructure = suggestedStructure;
    }

    public double getHarvestPotential() {
        return harvestPotential;
    }

    public String getSuggestedStructure() {
        return suggestedStructure;
    }
}
