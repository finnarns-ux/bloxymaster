cd /tmp/claude-0/s/456701002290/scratchpad/; B=./venv/bin/python
p(){ for a in "$@"; do set -- $a; $B anim/anim.py x $(seq -s, $1 2 $2) 26 4 prev; done; }
p "0 17" "18 49" "139 171" & p "50 89" "90 138" & wait; p "172 192" & p "193 232" & wait; touch anim/PREV_OK
f(){ for r in "$@"; do $B anim/anim.py x $r 56 10 frames; done; }
f 0-17 50-89 139-171 193-213 & f 18-49 90-138 172-192 214-232 & wait; touch anim/FULL_OK
