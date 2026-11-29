import platform
import socket
import shutil
import json
from datetime import datetime

def get_server_info():
    return {
        "hostname": socket.gethostname(),
        "operating_system": platform.system(),
        "os_version": platform.release(),
        "architecture": platform.machine(),
        "python_version": platform.python_version(),
        "cpu_count": __import__("os").cpu_count(),
        "disk_usage": shutil.disk_usage("/")._asdict(),
        "timestamp": datetime.now().isoformat()
    }

if __name__ == "__main__":
    print(json.dumps(get_server_info(), indent=4))
