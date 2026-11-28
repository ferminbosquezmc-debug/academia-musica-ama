#!/usr/bin/env bash
# Hace una imagen de prueba con varias láminas (Edge sin ventana). Uso: bash ver_laminas.sh SALIDA.png "carpeta" "lam1 lam2 ..." alto
# Edge a veces no escribe la imagen: se reintenta hasta 4 veces con un perfil nuevo.
E="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"; OUT=$1; SRC=$2; H=${4:-2400}; T="$(cygpath -m "${TMPDIR:-/tmp}")/ver_laminas"; mkdir -p "$T"
html="<!doctype html><body style='margin:0;background:#333;display:flex;flex-wrap:wrap;gap:8px;width:1500px'>"; for n in $3; do html="$html<img style='width:740px' src='file:///$SRC/$n.svg'>"; done; echo "$html" > "$T/v.html"
for i in 1 2 3 4; do rm -f "$OUT"; timeout 90 "$E" --headless=new --disable-gpu --no-first-run --user-data-dir="$T/p$RANDOM" --hide-scrollbars --allow-file-access-from-files --screenshot="$OUT" --window-size=1500,$H "file:///$T/v.html" 2>&1 | tail -0; [ -f "$OUT" ] && { echo "ok $OUT"; exit 0; }; done; echo "no se pudo"; exit 1
