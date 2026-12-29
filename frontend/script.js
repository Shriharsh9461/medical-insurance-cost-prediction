
const API_URL = "https://medipredict-api-clc1.onrender.com/";

const form = document.getElementById("insuranceForm");
const predictBtn = document.getElementById("predictBtn");
const result = document.getElementById("result");
const predictionAmount = document.getElementById("predictionAmount");
const errorMessage = document.getElementById("errorMessage");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    result.classList.add("hidden");
    errorMessage.classList.add("hidden");

    predictBtn.disabled = true;
    predictBtn.textContent = "Predicting...";

    try {
        const inputData = {
            age: Number(document.getElementById("age").value),
            sex: document.getElementById("sex").value,
            bmi: Number(document.getElementById("bmi").value),
            children: Number(document.getElementById("children").value),
            smoker: document.getElementById("smoker").value,
            region: document.getElementById("region").value
        };

        // Validate user inputs before calling the API
        if (
            !Number.isFinite(inputData.age) ||
            inputData.age < 18 ||
            inputData.age > 64
        ) {
            throw new Error("Age must be between 18 and 64.");
        }

        if (
            !Number.isFinite(inputData.bmi) ||
            inputData.bmi <= 0 ||
            inputData.bmi > 100
        ) {
            throw new Error("Please enter a valid BMI between 0.1 and 100.");
        }

        if (
            !Number.isInteger(inputData.children) ||
            inputData.children < 0 ||
            inputData.children > 20
        ) {
            throw new Error("Number of children must be between 0 and 20.");
        }

        if (!["male", "female"].includes(inputData.sex)) {
            throw new Error("Please select a valid gender.");
        }

        if (!["yes", "no"].includes(inputData.smoker)) {
            throw new Error("Please select a valid smoking status.");
        }

        if (!["southwest", "southeast", "northwest", "northeast"].includes(inputData.region)) {
            throw new Error("Please select a valid region.");
        }

        const response = await fetch(`${API_URL}/predict`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(inputData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Prediction failed.");
        }

        // Handle negative model predictions
        if (
            data.status === "invalid_model_output" ||
            data.predicted_charges_usd === null
        ) {
            throw new Error(
                data.note || "The model could not generate a valid estimate. Please try different inputs."
            );
        }

        predictionAmount.textContent =
            new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD"
            }).format(data.predicted_charges_usd);

        result.classList.remove("hidden");

    } catch (error) {
        errorMessage.textContent =
            error.message || "Unable to connect to the backend.";

        errorMessage.classList.remove("hidden");

    } finally {
        predictBtn.disabled = false;
        predictBtn.textContent = "Predict Insurance Cost";
    }
});

// =====================================
// LOAD MODEL PERFORMANCE METRICS
// =====================================

async function loadModelMetrics() {
    const metricsError = document.getElementById("metricsError");

    try {
        const response = await fetch(`${API_URL}/metrics`);

        if (!response.ok) {
            throw new Error("Unable to load model metrics.");
        }

        const metrics = await response.json();

        // Format currency
        const formatUSD = (value) =>
            new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: metrics.currency || "USD"
            }).format(value);

        // Display evaluation metrics
        document.getElementById("r2Metric").textContent =
            (metrics.r2_score * 100).toFixed(2) + "%";

        document.getElementById("adjustedR2Metric").textContent =
            (metrics.adjusted_r2 * 100).toFixed(2) + "%";

        document.getElementById("maeMetric").textContent =
            formatUSD(metrics.mae);

        document.getElementById("rmseMetric").textContent =
            formatUSD(metrics.rmse);

        // Display cross-validation results
        document.getElementById("cvMeanMetric").textContent =
            (metrics.cross_validation_mean_r2 * 100).toFixed(2) + "%";

        document.getElementById("cvStdMetric").textContent =
            (metrics.cross_validation_std * 100).toFixed(2) + " percentage points";

    } catch (error) {
        metricsError.textContent =
            "Unable to load performance metrics. Please check the backend server.";

        metricsError.classList.remove("hidden");

        console.error("Metrics API Error:", error);
    }
}

// Load metrics when the webpage opens
loadModelMetrics();

// Reset prediction form
const resetBtn = document.getElementById("resetBtn");

resetBtn.addEventListener("click", () => {
    form.reset();

    result.classList.add("hidden");
    errorMessage.classList.add("hidden");

    window.scrollTo({
        top: document.getElementById("predict").offsetTop,
        behavior: "smooth"
    });
});
