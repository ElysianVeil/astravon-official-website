// Simple Chart.js setup for Astravon Dashboard

const chartConfig = (label, data, color) => ({
    type: 'line',
    data: {
        labels: ["I", "II", "III", "IV", "V", "VI"],
        datasets: [{
            label,
            data,
            borderColor: color,
            borderWidth: 2,
            fill: false,
            tension: 0.3
        }]
    },
    options: { responsive: true, scales: { y: { beginAtZero: true } } }
});

new Chart(document.getElementById('expansionChart'), chartConfig("Expansion Rate", [10, 20, 40, 60, 90, 120], "#FFD700"));
new Chart(document.getElementById('efficiencyChart'), chartConfig("Efficiency Index", [90, 88, 92, 94, 96, 97], "#339af0"));
new Chart(document.getElementById('resourceChart'), chartConfig("Resource Allocation", [50, 60, 55, 70, 85, 95], "#1f8b4c"));

// Logout simulation
document.getElementById("logout-btn").addEventListener("click", () => {
    alert("Logging out from the Astravon Command Center...");
    window.location.href = "../index.html";
});

