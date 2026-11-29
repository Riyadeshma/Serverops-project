
from flask import Flask, render_template, jsonify
import platform
import socket
import os
import shutil
from datetime import datetime

app = Flask(__name__, template_folder="../templates",
            static_folder="../static")

@app.route("/")
def dashboard():
    return render_template("index.html")


@app.route("/api/server-info")
def server_info():
    disk = shutil.disk_usage("/")

    return jsonify({
        "hostname": socket.gethostname(),
        "operating_system": platform.system(),
        "os_version": platform.release(),
        "python_version": platform.python_version(),
        "cpu_cores": os.cpu_count(),
        "disk_total": round(disk.total / (1024 ** 3), 2),
        "disk_used": round(disk.used / (1024 ** 3), 2),
        "disk_free": round(disk.free / (1024 ** 3), 2),
        "timestamp": datetime.now().strftime("%d %b %Y, %I:%M:%S %p")
    })


@app.route("/health")
def health():
    return jsonify({
        "status": "healthy",
        "message": "ServerOps application is running"
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)
