"""Loopback-only server for the browser suite, including parallel cold loads."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class Server(ThreadingHTTPServer):
    # Several fresh browser contexts request the whole asset graph together.
    request_queue_size = 128


class Handler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1] / "docs"
    with Server(("127.0.0.1", 8769), partial(Handler, directory=str(root))) as server:
        server.serve_forever()
