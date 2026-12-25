#!/usr/bin/env bash
# name: ghostdesk-captures
# summary: draw the GhostDesk panel and terminal QR screen with sample data, as webp
# params: $1 GhostDesk checkout (default ../ghostdesk), $2 output folder (default public/img/ghostdesk)
# effects: writes panel.webp and terminal.webp; temporary files are removed on exit
# example: scripts/ghostdesk-captures.sh ../ghostdesk public/img/ghostdesk
set -euo pipefail

gd="${1:-../ghostdesk}"
out="${2:-public/img/ghostdesk}"

fail() { printf '{"error": "%s"}\n' "$1"; exit 1; }
for tool in ghostdesk gcc google-chrome ffmpeg ffprobe; do
  command -v "$tool" >/dev/null || fail "missing tool: $tool"
done
[ -d "$gd/linux/src" ] && [ -d "$gd/shared" ] || fail "missing GhostDesk checkout: $gd"
[ -d "$out" ] || fail "missing output folder: $out"

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

# GhostDesk's own preview mode: the real panel with built-in sample names.
env -u WAYLAND_DISPLAY -u DISPLAY ghostdesk panel --render-preview "$tmp/panel.png" >/dev/null

cat > "$tmp/qr.c" <<'C'
#include "cli_qr.h"
int tr_tailscale_local_ipv4s(char (*o)[64], int c) { (void)o; (void)c; return 0; }
int main(void) {
  gd_cli_print_terminal_qr("HTTP://192.168.1.42:7444/T/A3K9M7", "http://192.168.1.42:7444/T/A3K9M7", "A3K9M7");
  return 0;
}
C
gcc -I"$gd/linux/src" -I"$gd/shared" "$tmp/qr.c" "$gd/linux/src/cli_qr.c" \
  "$gd/shared/MiniQr.c" "$gd/linux/src/tr_json.c" -lm -o "$tmp/qr"

{
  printf '<!doctype html><meta charset="utf-8"><body style="margin:0;background:#111113;color:#E4E4E7">'
  printf '<pre style="margin:0;padding:48px;font:22px/1 &quot;JetBrains Mono&quot;,&quot;Noto Sans Mono&quot;,monospace">'
  printf '<span style="color:#8FB2F2">$ ghostdesk qr</span>\n'
  # Drop colour codes, escape HTML, and give the code lines a light background so they scan.
  "$tmp/qr" | sed -E 's/\x1b\[[0-9;]*m//g; s/&/\&amp;/g; s/</\&lt;/g; s/>/\&gt;/g' |
    LC_ALL=C.UTF-8 sed -E 's%^( |█|▀|▄){10,}$%<span style="background:#F4F4F5;color:#000">&</span>%'
  printf '</pre>\n'
} > "$tmp/terminal.html"
google-chrome --headless=new --disable-gpu --hide-scrollbars --user-data-dir="$tmp/chrome" \
  --window-size=880,540 --screenshot="$tmp/terminal.png" "file://$tmp/terminal.html" >/dev/null 2>&1

size() { ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0:s=x "$1"; }
for name in panel terminal; do
  ffmpeg -y -loglevel error -i "$tmp/$name.png" -c:v libwebp -quality 88 "$out/$name.webp"
done
printf '{"panel": "%s", "terminal": "%s"}\n' "$(size "$out/panel.webp")" "$(size "$out/terminal.webp")"
