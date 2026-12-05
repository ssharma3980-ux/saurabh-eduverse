"""Independent re-solver for numeric Class 9 GM templates (parses the question text)."""
import json, re, math
from fractions import Fraction as Fr
b = json.load(open('/tmp/gm9.json'))
N = lambda s: s.replace('−', '-').replace('–', '-')
def num(s): return [int(x) for x in re.findall(r'-?\d+', N(s))]
chk = fail = 0; bad = []
def ok(q, exp):
    global chk, fail
    chk += 1; got = N(q['o'][q['a']])
    if N(str(exp)) not in got and got.replace(' ', '') != N(str(exp)).replace(' ', ''):
        fail += 1; bad.append((q['id'], q['q'], got, exp))
    # option uniqueness by value
    if len(set(x.strip() for x in q['o'])) < 4: bad.append((q['id'], 'DUP OPTIONS', q['o'], ''))
for q in b:
    t = N(q['q'])
    if m := re.match(r"Using Euclid's division algorithm, gcd\((\d+), (\d+)\)", t): ok(q, math.gcd(int(m[1]), int(m[2])))
    elif m := re.match(r"(\d+) mod (\d+)", t): ok(q, int(m[1]) % int(m[2]))
    elif m := re.match(r"Using lcm.*lcm\((\d+), (\d+)\)", t): a, c = int(m[1]), int(m[2]); ok(q, a * c // math.gcd(a, c))
    elif m := re.match(r"The list of divisors of (\d+)", t): n = int(m[1]); ok(q, sum(n % d == 0 for d in range(1, n + 1)))
    elif m := re.match(r"Three angles of a quadrilateral are (\d+)°, (\d+)° and (\d+)°", t): ok(q, f"{360-int(m[1])-int(m[2])-int(m[3])}°")
    elif m := re.match(r"Solve: (.*) = (-?\d+) and (.*) = (-?\d+)\.", t):
        def co(e):
            e = e.replace(' ', ''); a = re.search(r'([+-]?\d*)x', e); c = re.search(r'([+-]?\d*)y', e)
            f = lambda g: 0 if not g else (int(g[1]) if g[1] not in ('', '+', '-') else (-1 if g[1] == '-' else 1))
            return f(a), f(c)
        a1, b1 = co(m[1]); a2, b2 = co(m[3]); c1, c2 = int(m[2]), int(m[4]); D = a1 * b2 - a2 * b1
        ok(q, f"x = {Fr(c1*b2-c2*b1, D)}, y = {Fr(a1*c2-a2*c1, D)}")
    elif m := re.match(r"The slope of the line through \((-?\d+), (-?\d+)\) and \((-?\d+), (-?\d+)\)", t):
        x1, y1, x2, y2 = map(int, m.groups()); ok(q, str(Fr(y2 - y1, x2 - x1)))
    elif m := re.match(r"The total surface area of a cube of side (\d+)", t): ok(q, f"{6*int(m[1])**2} cm²")
    elif m := re.match(r"The volume of a cube of side (\d+)", t): ok(q, f"{int(m[1])**3} cm³")
    elif m := re.match(r"The (total surface area|volume) of a cuboid (\d+) cm × (\d+) cm × (\d+) cm", t):
        l, w, h = map(int, m.groups()[1:]); ok(q, f"{2*(l*w+w*h+h*l)} cm²" if m[1][0] == 't' else f"{l*w*h} cm³")
    elif m := re.match(r"Section A \((\d+) students\) averaged (\d+) and Section B \((\d+) students\) averaged (\d+)", t):
        n1, a1, n2, a2 = map(int, m.groups()); v = (n1 * a1 + n2 * a2) / (n1 + n2); ok(q, f"{v:.2f}".rstrip('0').rstrip('.'))
    elif m := re.match(r"In ΔABC, P and Q are midpoints of AB and AC. If BC = (\d+)", t): ok(q, f"{int(m[1])/2:g} cm")
    elif m := re.match(r"Two adjacent angles of a parallelogram are in the ratio (\d+) : (\d+)", t): p, s = int(m[1]), int(m[2]); ok(q, f"{180*s//(p+s)}°")
    elif m := re.match(r"The diagonals of a rhombus are (\d+) cm and (\d+) cm", t): ok(q, f"{math.isqrt((int(m[1])//2)**2+(int(m[2])//2)**2)} cm")
    elif m := re.match(r"A cone has radius (\d+) cm and height (\d+) cm. Its slant", t): ok(q, f"{math.isqrt(int(m[1])**2+int(m[2])**2)} cm")
    elif m := re.match(r"The (\d+)(st|nd|rd|th) term of the AP (-?\d+), (-?\d+),", t): n, a, a2 = int(m[1]), int(m[3]), int(m[4]); ok(q, a + (n - 1) * (a2 - a))
    elif m := re.match(r"The value of (.*) at x = (-?\d+) is", t):
        e = m[1].replace('x⁴', '*X**4').replace('x³', '*X**3').replace('x²', '*X**2').replace('x', '*X').replace(' ', '')
        e = re.sub(r'(^|[+-])\*', r'\g<1>1*', e); ok(q, eval(e, {'X': int(m[2])}))
    elif m := re.match(r"A bag has (\d+) red, (\d+) blue and (\d+) green balls.*P\(red\)", t): r_, bl, g = map(int, m.groups()[:3]); ok(q, str(Fr(r_, r_ + bl + g)))
    elif m := re.match(r"The midpoint of the segment joining \((-?\d+), (-?\d+)\) and \((-?\d+), (-?\d+)\)", t):
        x1, y1, x2, y2 = map(int, m.groups()); ok(q, f"({Fr(x1+x2,2)}, {Fr(y1+y2,2)})")
print("checked", chk, "failed", fail)
for x in bad[:25]: print(x)
