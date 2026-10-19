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
import socket
import socketserver
import mimetypes

DEFAULT_PORT = 3000
DEFAULT_HOST = "0.0.0.0"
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
        if self.path == "/index":
            self.send_response(302)
            self.send_header("Location", "/index.html")
            self.end_headers()
            return
        return super().do_GET()

    def handle_one_request(self):
        """Trata desconexões abruptas de navegadores móveis sem despejar tracebacks no terminal."""
        try:
            super().handle_one_request()
        except (BrokenPipeError, ConnectionResetError):
            pass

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

def get_local_ip_addresses():
    """Detecta os endereços IPv4 da máquina na rede local (Wi-Fi / Ethernet)."""
    ips = set()
    # 1. Tentar socket UDP para identificar a interface de saída da LAN
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.settimeout(0.5)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        if ip and not ip.startswith("127.") and not ip.startswith("169.254."):
            ips.add(ip)
        s.close()
    except Exception:
        pass

    # 2. Tentar via hostname e getaddrinfo
    try:
        host_name = socket.gethostname()
        for info in socket.getaddrinfo(host_name, None, socket.AF_INET):
            ip = info[4][0]
            if ip and not ip.startswith("127.") and not ip.startswith("169.254."):
                ips.add(ip)
    except Exception:
        pass

    return sorted(list(ips))

def start_server():
    port = DEFAULT_PORT
    host = DEFAULT_HOST

    # Suporte a argumentos: python3 server.py [porta] [host]
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            print(f"⚠️  Porta inválida '{sys.argv[1]}'. Utilizando padrão {DEFAULT_PORT}.")
            port = DEFAULT_PORT

    if len(sys.argv) > 2:
        host = sys.argv[2]

    ports_to_try = [port, 8000, 8080, 8888, 5000]
    httpd = None
    chosen_port = None

    for p in ports_to_try:
        try:
            # Permitir reuso do endereço imediatamente
            socketserver.TCPServer.allow_reuse_address = True
            httpd = socketserver.TCPServer((host, p), EquoHTTPRequestHandler)
            chosen_port = p
            break
        except OSError:
            continue

    if not httpd:
        print("❌ Erro: Não foi possível vincular nenhuma das portas testadas:")
        print(f"   Portas: {', '.join(str(p) for p in ports_to_try)}")
        print("   Verifique se há outro processo utilizando estas portas e encerre-o.")
        sys.exit(1)

    if chosen_port != port:
        print(f"⚠️  Aviso: A porta solicitada ({port}) estava ocupada ou indisponível.")
        print(f"   Utilizando automaticamente a porta alternativa disponível: {chosen_port}.\n")

    local_ips = get_local_ip_addresses()

    print("=" * 68)
    print(" 🌿 EQUO — Servidor Local de Desenvolvimento e Acesso em Rede")
    print("=" * 68)
    print(f" Diretório Servido : {DIRECTORY}")
    print(f" Interface de Rede : {host} (Acessível na rede local / Wi-Fi)")
    print(f" Porta Ativa       : {chosen_port}")
    print("-" * 68)
    print(" 💻 ACESSO NO COMPUTADOR LOCAL:")
    print(f" 🔑 Login Demonstrativo : http://localhost:{chosen_port}/login.html")
    print(f" 📊 Dashboard Principal : http://localhost:{chosen_port}/index.html")
    print(f" ℹ️  Sobre o Projeto     : http://localhost:{chosen_port}/sobre.html")
    print(f" ⚙️  Configurações       : http://localhost:{chosen_port}/configuracoes.html")
    print(f" 👤 Perfil do Analista  : http://localhost:{chosen_port}/perfil.html")
    print("-" * 68)
    print(" 📱 ACESSO PELO CELULAR (Conectado à mesma rede Wi-Fi):")
    if local_ips:
        for ip in local_ips:
            print(f" 🌐 IP Local Detectado: {ip}")
            print(f" 🔑 Login no Celular    : http://{ip}:{chosen_port}/login.html")
            print(f" 📊 Dashboard no Celular: http://{ip}:{chosen_port}/index.html")
    else:
        print(" ⚠️  Nenhum endereço IPv4 de rede local foi detectado automaticamente neste ambiente.")
        print(f" -> Para acessar pelo celular, descubra o IP do computador na sua rede Wi-Fi e acesse:")
        print(f"    http://<IP-DO-COMPUTADOR>:{chosen_port}/index.html")
        print(" -> Como descobrir o IP no terminal do seu computador:")
        print("    • Linux  : 'ip -4 addr show' ou 'hostname -I'")
        print("    • macOS  : 'ipconfig getifaddr en0' (ou en1 para Wi-Fi)")
        print("    • Windows: 'ipconfig' (procure pelo IPv4 no Adaptador Wi-Fi)")
    print("-" * 68)
    print(" 🛡️ REGRAS DE FIREWALL (Caso o celular não conecte):")
    print(f" • Ubuntu/Debian (UFW): sudo ufw allow {chosen_port}/tcp comment 'EQUO Dev Server'")
    print(f" • Não é necessário desativar o firewall completo.")
    print("-" * 68)
    print(" ℹ️  O servidor ficará ativo enquanto este terminal estiver aberto.")
    print(" Pressione Ctrl+C para encerrar o servidor com segurança.")
    print("=" * 68)
    sys.stdout.flush()

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor finalizado com sucesso.")
        httpd.server_close()

if __name__ == "__main__":
    start_server()
