#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
EQUO — Servidor Local de Desenvolvimento e Demonstração
======================================================
Servidor HTTP leve para visualização local da plataforma EQUO (São Paulo).
Disponibiliza a tela de login (login.html) e o dashboard analítico (index.html).

Uso:
    python3 server.py [porta]
"""

import http.server
import os
import sys
import socketserver
import mimetypes

DEFAULT_PORT = 3000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

# Assegurar tipos MIME corretos
mimetypes.add_type("text/html; charset=utf-8", ".html")
mimetypes.add_type("text/css; charset=utf-8", ".css")
mimetypes.add_type("application/javascript; charset=utf-8", ".js")
mimetypes.add_type("image/svg+xml", ".svg")
mimetypes.add_type("image/png", ".png")
mimetypes.add_type("image/jpeg", ".jpg")
mimetypes.add_type("application/json", ".json")

class EquoHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    """Handler customizado com redirecionamento de raiz e controle de cache."""
    
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def do_GET(self):
        # Redireciona a raiz "/" para a tela de login
        if self.path in ("/", "/login"):
            self.send_response(302)
            self.send_header("Location", "/login.html")
            self.end_headers()
            return
        return super().do_GET()

    def end_headers(self):
        # Previne cache durante desenvolvimento para que alterações reflitam imediatamente
        self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        self.send_header("Access-Control-Allow-Origin", "*")
        super().end_headers()

    def log_message(self, format, *args):
        # Log simplificado e limpo no console
        sys.stderr.write(f"[{self.log_date_time_string()}] {format % args}\n")
        sys.stderr.flush()

def start_server():
    port = DEFAULT_PORT
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            print(f"Porta inválida '{sys.argv[1]}'. Utilizando padrão {DEFAULT_PORT}.")
            port = DEFAULT_PORT

    ports_to_try = [port, 8000, 8080, 8888, 5000]
    httpd = None
    chosen_port = None

    for p in ports_to_try:
        try:
            # Permitir reuso do endereço imediatamente
            socketserver.TCPServer.allow_reuse_address = True
            httpd = socketserver.TCPServer(("0.0.0.0", p), EquoHTTPRequestHandler)
            chosen_port = p
            break
        except OSError:
            continue

    if not httpd:
        print("Erro: Não foi possível vincular nenhuma porta padrão (3000, 8000, 8080, 8888, 5000).")
        sys.exit(1)

    print("=" * 64)
    print(" 🌿 EQUO — Servidor Local de Desenvolvimento Ativo")
    print("=" * 64)
    print(f" Diretório Servido : {DIRECTORY}")
    print(f" Porta Ativa       : {chosen_port}")
    print("-" * 64)
    print(f" 🔑 Tela de Login  : http://localhost:{chosen_port}/login.html")
    print(f"                     http://127.0.0.1:{chosen_port}/login.html")
    print(f" 📊 Dashboard SP   : http://localhost:{chosen_port}/index.html")
    print(f"                     http://127.0.0.1:{chosen_port}/index.html")
    print("-" * 64)
    print(" Pressione Ctrl+C para encerrar o servidor.")
    print("=" * 64)
    sys.stdout.flush()

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor finalizado com sucesso.")
        httpd.server_close()

if __name__ == "__main__":
    start_server()
