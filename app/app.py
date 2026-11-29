
from flask import Flask, render_template, jsonify
import platform
import socket
from datetime import datetime

app = Flask(__name__, template_folder="../templates",
            static_folder="../static")

@app.route("/")
def dashboard():
    return render_template("index.html")


@app.route("/api/server-info")
def server_info():
    return jsonify({
        "hostname": socket.gethostname(),
        "operating_system": platform.system(),
        "os_version": platform.release(),
        "python_version": platform.python_version(),
        "application_status": "Running",
        "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    })


@app.route("/health")
def health():
    return jsonify({
        "status": "healthy",
        "message": "ServerOps application is running"
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
