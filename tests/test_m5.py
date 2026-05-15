#!/usr/bin/env python3
"""Autocorreção — Módulo 5: Arrays e Fetch API | APW 2026 — 2T | EEEFM Narceu de Paiva Filho"""
import re, sys
from pathlib import Path

GREEN="\033[92m"; RED="\033[91m"; YELLOW="\033[93m"; BLUE="\033[94m"; BOLD="\033[1m"; RESET="\033[0m"
OK=f"{GREEN}✔{RESET}"; FAIL=f"{RED}✘{RESET}"
score=0; total=0; results={}

def read(p): return Path(p).read_text(encoding="utf-8", errors="ignore") if Path(p).exists() else None
def rl(p): return (read(p) or "").lower()
def c(text, pat, f=re.IGNORECASE|re.DOTALL): return bool(re.search(pat, text or "", f))
def n(text, pat, f=re.IGNORECASE|re.DOTALL): return len(re.findall(pat, text or "", f))
def check(ex, label, cond, pts=1):
    global score, total; total+=pts; results.setdefault(ex,[]).append((cond,label))
    if cond: score+=pts

# Ex01: map, filter, find
print(f"\n{BLUE}{BOLD}─── Ex01: map, filter, find ───{RESET}")
EX="ex01"; h=rl("exercicios/ex01/index.html"); js=read("exercicios/ex01/script.js") or ""
check(EX,"DOCTYPE html5",c(h,r'<!doctype\s+html'))
check(EX,"script.js linkado",c(h,r'<script[^>]+src.*script\.js'))
check(EX,"Array.map()",c(js,r'\.map\s*\('))
check(EX,"Array.filter()",c(js,r'\.filter\s*\('))
check(EX,"Array.find()",c(js,r'\.find\s*\('))
check(EX,"DOMContentLoaded",c(js,r'DOMContentLoaded'))
check(EX,"const/let",not c(js,r'\bvar\b'))
check(EX,"arrow function",c(js,r'=>'))
check(EX,"template literal",c(js,r'`[^`]+`'))
check(EX,"resultado no DOM",c(js,r'(innerHTML|textContent)\s*='))

# Ex02: reduce, forEach
print(f"\n{BLUE}{BOLD}─── Ex02: reduce e forEach ───{RESET}")
EX="ex02"; h=rl("exercicios/ex02/index.html"); js=read("exercicios/ex02/script.js") or ""
check(EX,"DOCTYPE html5",c(h,r'<!doctype\s+html'))
check(EX,"script.js linkado",c(h,r'<script[^>]+src.*script\.js'))
check(EX,"Array.reduce()",c(js,r'\.reduce\s*\('))
check(EX,"Array.forEach()",c(js,r'\.forEach\s*\('))
check(EX,"acumulador no reduce",c(js,r'\.reduce\s*\(\s*\([^)]+,[^)]+\)'))
check(EX,"DOMContentLoaded",c(js,r'DOMContentLoaded'))
check(EX,"const/let",not c(js,r'\bvar\b'))
check(EX,"arrow function",c(js,r'=>'))
check(EX,"template literal",c(js,r'`[^`]+`'))
check(EX,"resultado no DOM",c(js,r'(innerHTML|textContent)\s*='))

# Ex03: Spread, rest e destructuring de arrays
print(f"\n{BLUE}{BOLD}─── Ex03: Spread, rest e destructuring ───{RESET}")
EX="ex03"; h=rl("exercicios/ex03/index.html"); js=read("exercicios/ex03/script.js") or ""
check(EX,"DOCTYPE html5",c(h,r'<!doctype\s+html'))
check(EX,"script.js linkado",c(h,r'<script[^>]+src.*script\.js'))
check(EX,"spread operator (...)",c(js,r'\.\.\.[a-zA-Z_$]'))
check(EX,"destructuring de array",c(js,r'const\s*\['))
check(EX,"destructuring de objeto",c(js,r'const\s*\{'))
check(EX,"DOMContentLoaded",c(js,r'DOMContentLoaded'))
check(EX,"const/let",not c(js,r'\bvar\b'))
check(EX,"arrow function",c(js,r'=>'))
check(EX,"template literal",c(js,r'`[^`]+`'))
check(EX,"resultado no DOM",c(js,r'(innerHTML|textContent)\s*='))

# Ex04: fetch() básico
print(f"\n{BLUE}{BOLD}─── Ex04: fetch() básico ───{RESET}")
EX="ex04"; h=rl("exercicios/ex04/index.html"); js=read("exercicios/ex04/script.js") or ""
check(EX,"DOCTYPE html5",c(h,r'<!doctype\s+html'))
check(EX,"script.js linkado",c(h,r'<script[^>]+src.*script\.js'))
check(EX,"fetch()",c(js,r'\bfetch\s*\('))
check(EX,".then(response)",c(js,r'\.then\s*\('))
check(EX,".json()",c(js,r'\.json\s*\('))
check(EX,"DOMContentLoaded",c(js,r'DOMContentLoaded'))
check(EX,"const/let",not c(js,r'\bvar\b'))
check(EX,"arrow function",c(js,r'=>'))
check(EX,"dados exibidos no DOM",c(js,r'(innerHTML|textContent)\s*='))
check(EX,".catch() ou tratamento de erro",c(js,r'(\.catch\s*\(|catch\s*\()'))

# Ex05: async/await com fetch
print(f"\n{BLUE}{BOLD}─── Ex05: async/await ───{RESET}")
EX="ex05"; h=rl("exercicios/ex05/index.html"); js=read("exercicios/ex05/script.js") or ""
check(EX,"DOCTYPE html5",c(h,r'<!doctype\s+html'))
check(EX,"script.js linkado",c(h,r'<script[^>]+src.*script\.js'))
check(EX,"async function ou arrow async",c(js,r'\basync\b'))
check(EX,"await",c(js,r'\bawait\b'))
check(EX,"fetch()",c(js,r'\bfetch\s*\('))
check(EX,"await response.json()",c(js,r'await[^;]+\.json\s*\('))
check(EX,"DOMContentLoaded",c(js,r'DOMContentLoaded'))
check(EX,"const/let",not c(js,r'\bvar\b'))
check(EX,"arrow function",c(js,r'=>'))
check(EX,"dados exibidos no DOM",c(js,r'(innerHTML|textContent)\s*='))

# Ex06: try/catch com fetch
print(f"\n{BLUE}{BOLD}─── Ex06: try/catch ───{RESET}")
EX="ex06"; h=rl("exercicios/ex06/index.html"); js=read("exercicios/ex06/script.js") or ""
check(EX,"DOCTYPE html5",c(h,r'<!doctype\s+html'))
check(EX,"script.js linkado",c(h,r'<script[^>]+src.*script\.js'))
check(EX,"try { ... }",c(js,r'\btry\s*\{'))
check(EX,"catch (erro)",c(js,r'\bcatch\s*\('))
check(EX,"async/await",c(js,r'\basync\b.*\bawait\b'))
check(EX,"fetch()",c(js,r'\bfetch\s*\('))
check(EX,"mensagem de erro no DOM",c(js,r'(innerHTML|textContent)\s*='))
check(EX,"DOMContentLoaded",c(js,r'DOMContentLoaded'))
check(EX,"const/let",not c(js,r'\bvar\b'))
check(EX,"arrow function ou async function",c(js,r'=>|\basync\b'))

# Ex07: sort e métodos avançados de array
print(f"\n{BLUE}{BOLD}─── Ex07: sort e métodos avançados ───{RESET}")
EX="ex07"; h=rl("exercicios/ex07/index.html"); js=read("exercicios/ex07/script.js") or ""
check(EX,"DOCTYPE html5",c(h,r'<!doctype\s+html'))
check(EX,"script.js linkado",c(h,r'<script[^>]+src.*script\.js'))
check(EX,"Array.sort()",c(js,r'\.sort\s*\('))
check(EX,"Array.some() ou every()",c(js,r'\.(some|every)\s*\('))
check(EX,"Array.includes() ou indexOf()",c(js,r'\.(includes|indexOf)\s*\('))
check(EX,"DOMContentLoaded",c(js,r'DOMContentLoaded'))
check(EX,"const/let",not c(js,r'\bvar\b'))
check(EX,"arrow function",c(js,r'=>'))
check(EX,"template literal",c(js,r'`[^`]+`'))
check(EX,"resultado no DOM",c(js,r'(innerHTML|textContent)\s*='))

# Ex08: Promise.all
print(f"\n{BLUE}{BOLD}─── Ex08: Promise.all ───{RESET}")
EX="ex08"; h=rl("exercicios/ex08/index.html"); js=read("exercicios/ex08/script.js") or ""
check(EX,"DOCTYPE html5",c(h,r'<!doctype\s+html'))
check(EX,"script.js linkado",c(h,r'<script[^>]+src.*script\.js'))
check(EX,"Promise.all()",c(js,r'Promise\.all\s*\('))
check(EX,"async/await",c(js,r'\basync\b'))
check(EX,"2+ chamadas fetch()",n(js,r'\bfetch\s*\(')>=2)
check(EX,"try/catch",c(js,r'\btry\s*\{'))
check(EX,"DOMContentLoaded",c(js,r'DOMContentLoaded'))
check(EX,"const/let",not c(js,r'\bvar\b'))
check(EX,"arrow function",c(js,r'=>'))
check(EX,"resultado no DOM",c(js,r'(innerHTML|textContent)\s*='))

# Ex09: Filtro e busca em dados
print(f"\n{BLUE}{BOLD}─── Ex09: Filtro e busca ───{RESET}")
EX="ex09"; h=rl("exercicios/ex09/index.html"); js=read("exercicios/ex09/script.js") or ""
check(EX,"DOCTYPE html5",c(h,r'<!doctype\s+html'))
check(EX,"script.js linkado",c(h,r'<script[^>]+src.*script\.js'))
check(EX,"filter() para busca",c(js,r'\.filter\s*\('))
check(EX,"input de busca no HTML",c(h,r'<input'))
check(EX,"addEventListener input",c(js,r"addEventListener\s*\(\s*['\"]input"))
check(EX,"toLowerCase() para normalizar",c(js,r'\.toLowerCase\s*\('))
check(EX,"DOMContentLoaded",c(js,r'DOMContentLoaded'))
check(EX,"const/let",not c(js,r'\bvar\b'))
check(EX,"arrow function",c(js,r'=>'))
check(EX,"resultado no DOM",c(js,r'(innerHTML|textContent|insertAdjacentHTML)\s*'))

# Ex10: Mini-app com fetch + DOM
print(f"\n{BLUE}{BOLD}─── Ex10: Mini-app Fetch + DOM ───{RESET}")
EX="ex10"; h=rl("exercicios/ex10/index.html"); js=read("exercicios/ex10/script.js") or ""
check(EX,"DOCTYPE html5",c(h,r'<!doctype\s+html'))
check(EX,"script.js linkado",c(h,r'<script[^>]+src.*script\.js'))
check(EX,"fetch()",c(js,r'\bfetch\s*\('))
check(EX,"async/await",c(js,r'\basync\b.*\bawait\b'))
check(EX,"map() ou filter() nos dados",c(js,r'\.(map|filter)\s*\('))
check(EX,"try/catch",c(js,r'\btry\s*\{'))
check(EX,"DOMContentLoaded",c(js,r'DOMContentLoaded'))
check(EX,"const/let",not c(js,r'\bvar\b'))
check(EX,"arrow function (3+)",n(js,r'=>')>=3)
check(EX,"template literal",c(js,r'`[^`]+`'))

# Projeto BPL: VivaAracruz
print(f"\n{BLUE}{BOLD}─── Projeto BPL: VivaAracruz ───{RESET}")
EX="projeto"; h=rl("index.html"); js=read("main.js") or ""
check(EX,"index.html existe",Path("index.html").exists())
check(EX,"main.js existe",Path("main.js").exists())
check(EX,"DOCTYPE html5",c(h,r'<!doctype\s+html'))
check(EX,"lang=pt-BR",c(h,r'lang=["\']pt-br["\']'))
check(EX,"meta viewport",c(h,r'<meta[^>]+viewport'))
check(EX,"VivaAracruz ou eventos",c(h,r'(viva.*aracruz|aracruz.*viva|eventos|agenda)'))
check(EX,"fetch() usado",c(js,r'\bfetch\s*\('))
check(EX,"async/await",c(js,r'\basync\b.*\bawait\b'))
check(EX,"try/catch",c(js,r'\btry\s*\{'))
check(EX,"map() ou filter()",c(js,r'\.(map|filter)\s*\('))
check(EX,"eventos renderizados no DOM",c(js,r'(innerHTML|insertAdjacentHTML)\s*'))
check(EX,"busca ou filtro funcional",c(js,r'(filter|toLowerCase|includes)\s*'))
check(EX,"DOMContentLoaded",c(js,r'DOMContentLoaded'))
check(EX,"const/let",not c(js,r'\bvar\b'))
check(EX,"arrow functions",c(js,r'=>'))
check(EX,"template literals",c(js,r'`[^`]+`'))
check(EX,"loading state (carregando...)",c(js,r'(carregando|loading|spinner)'))
check(EX,"mensagem de erro ao usuário",c(js,r'(erro|error|falhou|failed)'))
check(EX,"CSS externo linkado",c(h,r'<link[^>]+stylesheet'))
check(EX,"sem alert() para dados",not c(js,r'\balert\s*\('))

# Relatório
print(f"\n{'='*60}\n{BOLD}RELATÓRIO — M5: Arrays e Fetch API{RESET}\n{'='*60}")
for ex, checks in results.items():
    passed=sum(1 for ok,_ in checks if ok); tot=len(checks)
    bar="█"*passed+"░"*(tot-passed)
    status=OK if passed==tot else (YELLOW+"~"+RESET if passed>=tot*0.7 else FAIL)
    print(f"  {status} {ex.upper().ljust(8)} [{bar}] {passed}/{tot}")
pct=round(score/total*100) if total else 0
print(f"\n{'='*60}\n  TOTAL: {score}/{total} ({pct}%)")
if pct>=70: print(f"  {GREEN}{BOLD}✔ APROVADO{RESET}"); sys.exit(0)
else: print(f"  {RED}{BOLD}✘ REPROVADO — mínimo 70%{RESET}"); sys.exit(1)
