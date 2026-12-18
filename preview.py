from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os

class Handler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        '.js': 'application/javascript',
        '.mjs': 'application/javascript',
        '.sog': 'application/octet-stream',
    }

if __name__ == '__main__':
    os.chdir(Path(__file__).resolve().parent)
    print('Preview: http://localhost:8001/project/fecosplat/', flush=True)
    ThreadingHTTPServer(('127.0.0.1', 8001), Handler).serve_forever()
