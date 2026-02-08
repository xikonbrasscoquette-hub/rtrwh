package com.rtrwh.backend.model;


public class AssessmentRequest {

    private double roofArea;
    private double rainfall;
    private double runoffCoefficient;

    public double getRoofArea() {
        return roofArea;
    }

    public void setRoofArea(double roofArea) {
        this.roofArea = roofArea;
    }

    public double getRainfall() {
        return rainfall;
    }

    public void setRainfall(double rainfall) {
        this.rainfall = rainfall;
    }

    public double getRunoffCoefficient() {
        return runoffCoefficient;
    }

    public void setRunoffCoefficient(double runoffCoefficient) {
        this.runoffCoefficient = runoffCoefficient;
    }
}
