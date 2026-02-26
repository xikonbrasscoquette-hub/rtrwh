export function calculateRWH(area) {

    const rainfall = 2200;   // mm Navi Mumbai avg
    const runoff = 0.8;
  
    const yearlyLiters = area * rainfall * runoff;
  
    const tankSize = yearlyLiters * 0.3;
  
    const cost = tankSize * 1.8; // ₹ per liter estimate
  
    return {
      yearlyLiters: Math.round(yearlyLiters),
      tankSize: Math.round(tankSize),
      cost: Math.round(cost)
    };
  }