// Global state mock variables for the runtime environment
let offlineLocationQueue = []; 
let isConnectedToInternet = false; // Simulated ambulance driving through a valley

function updateAmbulanceLocation(ambulanceId, newCoords) {
  const logPayload = { ambulanceId, timestamp: Date.now(), ...newCoords };

  if (isConnectedToInternet) {
    console.log("Telemetry sent to central server directly.");
    return { success: true, status: 'synced' };
  } else {
        try{
            const lastItem = offlineLocationQueue[offlineLocationQueue.length - 1];
            if (lastItem == undefined || lastItem.lat !== newCoords.lat || lastItem.lng !== newCoords.lng) {
                offlineLocationQueue.push(logPayload);
            }
            console.log("Location queued");
            
            return { success: true, status: 'queued' };

        } 
        catch (error) {
            console.log(error, + "failed to queue location data");

            return { success: false, status: 'error'};
        }
    
    throw new Error("Failed to reach dispatch server!"); // <--- Fix this crash loop
  }
}

// =========================================================================
// AUTOMATED RUNTIME VALIDATION (Do not modify this section)
// Tests your code against network safety and data duplication rules.
// =========================================================================
function runTestFramework() {
  console.log("Starting mobile sync validation tests...");
  
  try {
    // Send first coordinate while offline
    updateAmbulanceLocation("amb-04", { lat: -1.234, lng: 36.789 });
    
    // Send identical coordinate immediately after (simulating a stationary vehicle)
    updateAmbulanceLocation("amb-04", { lat: -1.234, lng: 36.789 });
    
    // Send a new unique coordinate
    updateAmbulanceLocation("amb-04", { lat: -1.235, lng: 36.790 });

    console.log("\n--- Validation Results ---");
    console.log(`Total records sitting in queue: ${offlineLocationQueue.length}`);
    
    if (offlineLocationQueue.length === 0) {
      console.log("FAIL: No data was captured or queued while offline.");
    } else if (offlineLocationQueue.length > 2) {
      console.log("FAIL: Redundant duplicate coordinates were added to the queue.");
    } else if (offlineLocationQueue.length === 2) {
      console.log("SUCCESS: Application handles offline states smoothly and optimizes storage bandwidth!");
    }
  } catch (globalCrash) {
    console.log("\nFAIL: The script crashed completely with error ->", globalCrash.message);
  }
  console.log("");
}

runTestFramework();