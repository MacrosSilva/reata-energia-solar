"""Testes de seguranca locais: python tests/test_seguranca.py (precisa do playwright).

Serve a pasta em 127.0.0.1 com os cabecalhos do vercel.json e abre no Chromium.
"""
import functools
import http.server
import json
import pathlib
import sys
import threading

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
CONFIG = ROOT / "vercel.json"
HEADERS = []
if CONFIG.exists():
    for rule in json.loads(CONFIG.read_text(encoding="utf8"))["headers"]:
        assert rule["source"] == "/(.*)"
        HEADERS += [(h["key"], h["value"]) for h in rule["headers"]]


class Site(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        for key, value in HEADERS:
            self.send_header(key, value)
        super().end_headers()

    def log_message(self, *args):
        pass


class Attacker(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        body = f'<iframe src="http://127.0.0.1:{site_port}/"></iframe>'.encode()
        self.send_response(200)
        self.send_header("Content-Type", "text/html")
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass


def serve(handler):
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server.server_address[1]


site_port = serve(functools.partial(Site, directory=str(ROOT)))
attacker_port = serve(Attacker)
failures = 0


def check(name, ok, detail=""):
    global failures
    failures += not ok
    print("ok   " if ok else "FALHA", name, detail)


with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1280, "height": 800})
    requests, errors = [], []
    page.on("request", lambda r: requests.append(r.url))
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    response = page.goto(f"http://127.0.0.1:{site_port}/")
    page.wait_for_load_state("load")
    page.locator("#sustentabilidade").scroll_into_view_if_needed()
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(500)

    external = sorted({r for r in requests if f"127.0.0.1:{site_port}" not in r})
    check("nenhum pedido a terceiros", not external, str(external))
    check("pagina sem erro nem bloqueio da CSP",
          not [e for e in errors if "favicon" not in e and "404" not in e], str(errors))
    check("fonte Barlow carregada", page.evaluate(
        "[...document.fonts].some(f => f.family.includes('Barlow') && f.status === 'loaded')"))
    check("painel com 54 celulas e 8 rotulos", page.evaluate(
        "document.querySelectorAll('.pe-cell').length === 54"
        " && document.querySelectorAll('.pe-label-row').length === 8"))
    check("nosniff", response.headers.get("x-content-type-options") == "nosniff")

    page.evaluate("""() => {
        const a = document.createElement('div');
        a.innerHTML = '<img src="x" onerror="window.invadido = 1">';
        document.body.append(a);
        const s = document.createElement('script');
        s.textContent = 'window.invadido = 1';
        document.body.append(s);
    }""")
    page.wait_for_timeout(300)
    check("script injetado nao executa", not page.evaluate("window.invadido"))

    page.goto(f"http://127.0.0.1:{attacker_port}/")
    page.wait_for_timeout(500)
    frame = page.frames[1]
    check("site nao abre dentro de outro (clickjacking)", frame.locator("#navbar").count() == 0)
    browser.close()

sys.exit(1 if failures else 0)
