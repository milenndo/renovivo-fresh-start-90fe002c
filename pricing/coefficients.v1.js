// Quantity coefficients as [low, base, high] scenarios.
// Evidence: ASSUMPTION for every value. None is calibrated on a completed
// Renovivo project yet, so none may be presented as a measurement.
// LEGACY marks a base value taken over from src/lib/estimate.ts.
// A calibrated revision is supplied by the private catalogue ("coefficients"),
// because this repository is public.
export const COEFFICIENTS_VERSION='1.0.0-uncalibrated';
export const coefficients={
 height:[2.55,2.6,2.75],            // m, LEGACY 2.6
 corridorShare:[.08,.10,.13],       // of floor area
 corridorWidth:[1.4,1.2,1.1],       // m
 bathArea:[3.5,4.5,6],              // m2 per bathroom
 roomAspect:[1.2,1.35,1.6],         // length to width
 kitchenSeparateNew:[0,0,1],
 kitchenSeparateOld:[0,1,1],
 windowArea:[2.6,2,1.6],            // m2 per dry room, larger opening = less wall
 doorArea:[1.9,1.9,1.8],            // m2 per side
 doorWidth:[.95,.9,.8],             // m
 electricPerRoom:[5,6,8],           // points, LEGACY 6
 electricFixed:[10,12,16],          // points, LEGACY 12
 cablePerPoint:[6,8,11],            // m
 plumbingPerBath:[5,6,7],           // points, LEGACY 6
 plumbingFixed:[3,4,6],             // points, LEGACY 4
 lightsPerRoom:[1,2,3],             // LEGACY 2
 electricMovedShell:[.15,.3,.5], electricMovedPartial:[.1,.25,.5], electricMovedOld:[.1,.2,.35],
 plumbingMovedShell:[.2,.4,.7], plumbingMovedPartial:[.1,.3,.6], plumbingMovedOld:[.1,.25,.5],
 partialRemaining:[.4,.7,1],        // share of finishes still to be done
 levelShell:[.3,.6,1], levelOld:[.4,.7,1],   // share of floor needing levelling
 repairOld:[.1,.25,.5], repairShell:[.02,.05,.12],  // share of walls needing repair
 boxingPerBath:[2,4,7],             // m2 drywall casing
 ceilingShare:[.05,.12,.25],        // share of dry ceilings that is suspended
 wetWallPerBath:[6,8,11],           // m2 waterproofed wall
 wastePerFinishArea:[.02,.03,.045], // m3 per m2 removed
 packagingPerArea:[.01,.02,.03],    // m3 per m2 of home
 materialMass:[.06,.09,.13],        // t per m2 of home
 managementShare:[.06,.09,.13],     // management hours per labour hour
 kitchenLength:[3,3.6,4.8],         // m
 wardrobePerRoom:[2.5,4,6],         // m2 front
 heatedShare:[.55,.65,.75],         // of dry floor
 hiddenLightPerRoom:[2,4,7]         // m
};
