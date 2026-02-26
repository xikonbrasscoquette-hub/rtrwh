package com.rtrwh.backend.model;

public class AssessmentResponse {

    private double harvestPotential;
    private String structure;
    private double rainfall;
    private double tankSize;
    private double cost;

    public AssessmentResponse(
            double harvestPotential,
            String structure,
            double rainfall,
            double tankSize,
            double cost
    ) {
        this.harvestPotential = harvestPotential;
        this.structure = structure;
        this.rainfall = rainfall;
        this.tankSize = tankSize;
        this.cost = cost;
    }

    public double getHarvestPotential() { return harvestPotential; }
    public String getStructure() { return structure; }
    public double getRainfall() { return rainfall; }
    public double getTankSize() { return tankSize; }
    public double getCost() { return cost; }
}