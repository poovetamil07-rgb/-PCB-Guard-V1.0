let simulationMode = "normal";


function logEvent(message, status) {
    const eventLog = document.getElementById("eventLog");

    const eventItem = document.createElement("div");
    eventItem.className = "event-item";

    const time = new Date().toLocaleTimeString();

    eventItem.innerHTML = `
        <span>${time} — ${message}</span>
        <span class="${status === "NORMAL" ? "event-normal" : "event-fault"}">
            ${status}
        </span>
    `;

    eventLog.prepend(eventItem);

    // Keep only the latest 8 events
    while (eventLog.children.length > 8) {
        eventLog.removeChild(eventLog.lastElementChild);
    }
}

function setMode(mode) {
    simulationMode = mode;

    if (mode === "normal") {
        logEvent("System returned to normal operation", "NORMAL");
    }
    else if (mode === "overvoltage") {
        logEvent("Overvoltage detected – Load switched OFF", "FAULT");
    }
    else if (mode === "overtemperature") {
        logEvent("Overtemperature detected – Load switched OFF", "FAULT");
    }

    updateDashboard();
}


function updateDashboard() {

    let voltage = 12.00;
    let current = 0.36;
    let temperature = 25;

    if (simulationMode === "normal") {
        voltage = 12 + (Math.random() * 0.2 - 0.1);
        current = 0.36 + (Math.random() * 0.02 - 0.01);
        temperature = 25 + Math.floor(Math.random() * 3);
    }

    else if (simulationMode === "overvoltage") {
        voltage = 16.5;
        current = 0.36;
        temperature = 30;
    }

    else if (simulationMode === "overtemperature") {
        voltage = 12;
        current = 0.36;
        temperature = 65;
    }

    const power = voltage * current;

    let fault = "NORMAL";
    let loadStatus = "ON";

    if (voltage > 15) {
        fault = "OVERVOLTAGE";
        loadStatus = "OFF";
    }
    else if (temperature > 60) {
        fault = "OVERTEMPERATURE";
        loadStatus = "OFF";
    }
    
// Update fault alert panel
const alertPanel = document.getElementById("faultAlert");
const alertIcon = document.getElementById("alertIcon");
const alertTitle = document.getElementById("alertTitle");
const alertMessage = document.getElementById("alertMessage");
const alertResponse = document.getElementById("alertResponse");

if (fault === "OVERVOLTAGE") {
    alertPanel.classList.add("active-fault");
    alertIcon.textContent = "⚠";
    alertTitle.textContent = "OVERVOLTAGE DETECTED";
    alertMessage.textContent =
        "Input voltage exceeded the 15V protection threshold.";
    alertResponse.textContent = "Load OFF";
}
else if (fault === "OVERTEMPERATURE") {
    alertPanel.classList.add("active-fault");
    alertIcon.textContent = "⚠";
    alertTitle.textContent = "OVERTEMPERATURE DETECTED";
    alertMessage.textContent =
        "Temperature exceeded the 60°C protection threshold.";
    alertResponse.textContent = "Load OFF";
}
else {
    alertPanel.classList.remove("active-fault");
    alertIcon.textContent = "✓";
    alertTitle.textContent = "SYSTEM NORMAL";
    alertMessage.textContent =
        "All simulated parameters are within normal operating limits.";
    alertResponse.textContent = "Load ON";
}


    document.getElementById("voltage").textContent =
        voltage.toFixed(2) + " V";
        // Update voltage monitoring graph
voltageChart.data.labels.push(
    new Date().toLocaleTimeString()
);

voltageChart.data.datasets[0].data.push(voltage);

if (voltageChart.data.labels.length > 10) {
    voltageChart.data.labels.shift();
    voltageChart.data.datasets[0].data.shift();
}

voltageChart.update();

    document.getElementById("current").textContent =
        current.toFixed(2) + " A";

    document.getElementById("power").textContent =
        power.toFixed(2) + " W";

    document.getElementById("temperature").textContent =
        temperature + " °C";

    const faultElement = document.getElementById("faultStatus");

faultElement.textContent = fault;

if (fault === "NORMAL") {
    faultElement.className = "normal-status";
} else {
    faultElement.className = "fault-status";
}
const healthElement = document.getElementById("systemHealth");
const healthBadge = healthElement.parentElement;

if (fault === "NORMAL") {
    healthElement.textContent = "SYSTEM HEALTHY";
    healthBadge.className = "system-health system-healthy";
} else {
    healthElement.textContent = "SYSTEM FAULT DETECTED";
    healthBadge.className = "system-health system-fault";
}

    document.getElementById("loadStatus").textContent = loadStatus;
}


// Voltage monitoring chart

const voltageLabels = [];
const voltageData = [];

const voltageChart = new Chart(
    document.getElementById("voltageChart"),
    {
        type: "line",

        data: {
            labels: voltageLabels,
            datasets: [{
                label: "Input Voltage (V)",
                data: voltageData,
                borderColor: "#38bdf8",
                backgroundColor: "rgba(56, 189, 248, 0.15)",
                borderWidth: 2,
                fill: true,
                tension: 0.3
            }]
        },

        
options: {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
        legend: {
            labels: {
                color: "#94a3b8",
                usePointStyle: true
            }
        }
    },

    scales: {
        y: {
            min: 0,
            title: {
                display: true,
                text: "Voltage (V)",
                color: "#ffffff"
            },
            ticks: {
                color: "#94a3b8"
            }
        },

        x: {
            title: {
                display: true,
                text: "Time",
                color: "#ffffff"
            },
            ticks: {
                color: "#94a3b8",
                maxTicksLimit: 5,
                maxRotation: 0,
                minRotation: 0
            }
        }
    }
}

    });
updateDashboard();
setInterval(updateDashboard, 2000);// setInterval(updateDashboard, 2000);

function exportFaultReport() {
    const eventItems = document.querySelectorAll(
        "#eventLog .event-item"
    );

    let csv = "Event Details,Status\n";

    eventItems.forEach(item => {
        const details = item.children[0].textContent.trim();
        const status = item.children[1].textContent.trim();

        const safeDetails = `"${details.replace(/"/g, '""')}"`;

        csv += `${safeDetails},"${status}"\n`;
    });

    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "PCB_Guard_Fault_Report.csv";

    link.click();

    URL.revokeObjectURL(url);
}
