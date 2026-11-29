
async function loadServerInfo() {
    try {
        const response = await fetch("/api/server-info");

        if (!response.ok) {
            throw new Error("Unable to fetch server information");
        }

        const data = await response.json();

        document.getElementById("appStatus").textContent =
            data.application_status;

        document.getElementById("hostname").textContent =
            data.hostname;

        document.getElementById("os").textContent =
            data.operating_system + " " + data.os_version;

        document.getElementById("python").textContent =
            data.python_version;

        document.getElementById("details").innerHTML =
            "<strong>Hostname:</strong> " + data.hostname +
            "<br><strong>Operating System:</strong> " +
            data.operating_system +
            "<br><strong>OS Version:</strong> " + data.os_version;

        document.getElementById("timestamp").textContent =
            "Last checked: " + data.timestamp;

    } catch (error) {
        document.getElementById("appStatus").textContent = "Error";
        document.getElementById("details").textContent = error.message;
    }
}

loadServerInfo();
