package com.rtrwh.backend.model;

public class AssessmentRequest {

    private double roofArea;
    private double runoffCoefficient;

    // NEW 👇
    private double latitude;
    private double longitude;

    public double getRoofArea() {
        return roofArea;
    }

    public void setRoofArea(double roofArea) {
        this.roofArea = roofArea;
    }

    public double getRunoffCoefficient() {
        return runoffCoefficient;
    }

    public void setRunoffCoefficient(double runoffCoefficient) {
        this.runoffCoefficient = runoffCoefficient;
    }

    // 👇 ADD THESE

    public double getLatitude() {
        return latitude;
    }

    public void setLatitude(double latitude) {
        this.latitude = latitude;
    }

    public double getLongitude() {
        return longitude;
    }

    public void setLongitude(double longitude) {
        this.longitude = longitude;
    }
}