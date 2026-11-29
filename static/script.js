
/* SIDEBAR NAVIGATION */

const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

navLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const selectedPage = this.dataset.page;

        // Remove active class from all navigation links
        navLinks.forEach(item => item.classList.remove("active"));

        // Hide all pages
        pages.forEach(page => page.classList.remove("active-page"));

        // Activate clicked link
        this.classList.add("active");

        // Display selected page
        const pageToShow = document.getElementById(selectedPage);

        if (pageToShow) {
            pageToShow.classList.add("active-page");
        }

        // Refresh server information when opening relevant sections
        if (selectedPage === "dashboard" || selectedPage === "servers") {
            loadServerInfo();
        }
    });
});


/* FETCH SERVER INFORMATION */

async function loadServerInfo() {
    const status = document.getElementById("appStatus");
    const apiStatus = document.getElementById("apiStatus");

    try {
        const response = await fetch("/api/server-info");

        if (!response.ok) {
            throw new Error("Unable to fetch server information");
        }

        const data = await response.json();

        // Dashboard status
        status.textContent = "Healthy";
        apiStatus.textContent = "Online";

        // Dashboard cards
        document.getElementById("hostname").textContent = data.hostname;
        document.getElementById("cpu").textContent = data.cpu_cores;
        document.getElementById("python").textContent = data.python_version;

        // Storage
        document.getElementById("diskUsed").textContent = data.disk_used;
        document.getElementById("diskTotal").textContent = data.disk_total;
        document.getElementById("diskFree").textContent = data.disk_free;

        const percentage = data.disk_total > 0
            ? (data.disk_used / data.disk_total) * 100
            : 0;

        document.getElementById("diskBar").style.width =
            Math.min(percentage, 100) + "%";

        // Environment
        document.getElementById("os").textContent = data.operating_system;
        document.getElementById("osVersion").textContent = data.os_version;
        document.getElementById("timestamp").textContent = data.timestamp;

        // Servers page
        document.getElementById("serverHostname").textContent = data.hostname;
        document.getElementById("serverOS").textContent =
            data.operating_system + " " + data.os_version;
        document.getElementById("serverPython").textContent = data.python_version;
        document.getElementById("serverCPU").textContent = data.cpu_cores;
        document.getElementById("serverDisk").textContent =
            data.disk_used + " GB used / " + data.disk_total + " GB total";

        document.getElementById("serverMessage").textContent =
            "Server information successfully retrieved.";

    } catch (error) {
        status.textContent = "Offline";
        apiStatus.textContent = "Offline";

        document.getElementById("hostname").textContent = "--";
        document.getElementById("cpu").textContent = "--";
        document.getElementById("python").textContent = "--";

        document.getElementById("serverMessage").textContent =
            "Could not retrieve server information. Check whether Flask is running.";

        console.error("Dashboard error:", error);
    }
}


/* INITIAL LOAD AND AUTOMATIC REFRESH */

loadServerInfo();

setInterval(() => {
    loadServerInfo();
}, 10000);
