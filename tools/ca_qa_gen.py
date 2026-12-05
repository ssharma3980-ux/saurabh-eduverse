"""CA Foundation Paper 3 (Quantitative Aptitude) question generator.
Every numerical answer is computed here, so keys are exact. Original questions in ICAI pattern."""
import math, random
from fractions import Fraction
from itertools import permutations

PA, PB, PC = "Part A: Business Mathematics", "Part B: Logical Reasoning", "Part C: Statistics"

def fmt(x, dp=2):
    if isinstance(x, Fraction):
        return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"
    if abs(x - round(x)) < 1e-9:
        v = int(round(x)); return f"{v:,}" if abs(v) >= 10000 else str(v)
    return f"{x:,.{dp}f}" if abs(x) >= 10000 else f"{x:.{dp}f}"

def lin(*terms):
    """terms: (coef, var) pairs, var '' for constant. Renders e.g. 3x² − 5x + 2."""
    out = ""
    for c, v in terms:
        if c == 0: continue
        sign = "−" if c < 0 else "+"; a = abs(c)
        body = (str(a) if (a != 1 or not v) else "") + v
        out += (("−" if c < 0 else "") + body) if not out else f" {sign} {body}"
    return out or "0"

def rup(x, dp=2): return "₹" + fmt(x, dp)

import re as _re
def perturb(c):
    m = _re.match(r"^(-?\d+)/(\d+)$", c)
    if m:
        a, b = int(m.group(1)), int(m.group(2)); fr = Fraction(a, b)
        cands = [fr + Fraction(1, b), fr - Fraction(1, b), fr * 2, fr / 2, fr + Fraction(1, 2), 1 / fr if a else Fraction(1)]
        return [str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}" for x in cands]
    m = _re.match(r"^(₹?)(-?[\d,]+(?:\.\d+)?)(%?)(.*)$", c)
    if m:
        pre, num, pct, rest = m.groups(); v = float(num.replace(",", "")); dp = len(num.split(".")[1]) if "." in num else 0
        f = lambda x: pre + (f"{x:,.{dp}f}" if abs(x) >= 10000 else f"{x:.{dp}f}") + pct + rest
        step = max(1, abs(v) * 0.1) if dp == 0 else max(10 ** -dp, abs(v) * 0.1)
        if dp == 0: step = round(step)
        return [f(v + step), f(v - step), f(v * 2), f(v + 2 * step), f(v / 2) if dp else f(v + 3 * step)]
    m = _re.match(r"^(\d+) : (\d+)$", c)
    if m:
        a, b = int(m.group(1)), int(m.group(2)); return [f"{b} : {a}", f"{a+1} : {b}", f"{a} : {b+1}", f"{a+b} : {b}"]
    return [c + " only", "None of these", "Cannot be determined"]

def _val(s):
    t = str(s).replace("₹", "").replace(",", "").replace("%", "").replace(" crore", "").strip()
    m = _re.match(r"^(-?\d+)/(\d+)$", t)
    if m: return Fraction(int(m.group(1)), int(m.group(2))) if int(m.group(2)) else None
    try: return Fraction(t)
    except Exception: return None

def pick(r, correct, cands):
    out = []; vals = [_val(correct)]
    def ok(c):
        if c == correct or c in out: return False
        v = _val(c)
        if v is not None and v in vals: return False
        return True
    for c in cands:
        if ok(c): out.append(c); vals.append(_val(c))
    for alt in perturb(correct):
        if len(out) >= 3: break
        if ok(alt): out.append(alt); vals.append(_val(alt))
    assert len(out) >= 3, (correct, cands)
    out = out[:3]; r.shuffle(out)
    return [correct] + out

def Q(chap, part, q, opts, ex, diff="std"):
    assert len(opts) == 4 and len(set(opts)) == 4, (q, opts)
    return {"part": part, "chap": chap, "q": q, "o": opts, "a": 0, "ex": ex, "diff": diff}

NAMES = ["Aman", "Bela", "Chirag", "Divya", "Eshan", "Farah", "Gopal", "Hina", "Irfan", "Jaya", "Kabir", "Lata", "Manav", "Nisha", "Om", "Pooja", "Rohan", "Sana", "Tarun", "Usha"]

# ---------------- PART A ----------------
def a_ratio_share(r):
    a, b, c = r.sample(range(1, 9), 3); k = r.randint(5, 40) * 100; tot = (a + b + c) * k
    sh = b * k
    return Q("Ratio and Proportion", PA, f"₹{tot:,} is divided among X, Y and Z in the ratio {a} : {b} : {c}. Y's share is:",
             pick(r, rup(sh), [rup(a * k), rup(c * k), rup(sh + k), rup(tot // 3)]), f"Y = {b}/{a+b+c} × {tot:,} = ₹{sh:,}.", "easy")

def a_compound_ratio(r):
    a, b = r.sample(range(2, 10), 2); c, d = r.sample(range(2, 10), 2)
    f = Fraction(a * c, b * d); cr = f"{f.numerator} : {f.denominator}"
    w1 = Fraction(a + c, b + d); w2 = Fraction(a * d, b * c)
    return Q("Ratio and Proportion", PA, f"The compound ratio of {a} : {b} and {c} : {d} is:",
             pick(r, cr, [f"{w1.numerator} : {w1.denominator}", f"{w2.numerator} : {w2.denominator}", f"{f.denominator} : {f.numerator}"]),
             f"Compound ratio = ({a}×{c}) : ({b}×{d}) = {cr}.")

def a_duplicate(r):
    a, b = r.sample(range(2, 12), 2); g = math.gcd(a, b); a //= g; b //= g
    if a == b: a += 1
    kind = r.choice(["duplicate", "triplicate", "sub-duplicate"])
    if kind == "duplicate": ans, wr = f"{a*a} : {b*b}", [f"{a*a*a} : {b*b*b}", f"{2*a} : {2*b}", f"{b*b} : {a*a}"]
    elif kind == "triplicate": ans, wr = f"{a**3} : {b**3}", [f"{a*a} : {b*b}", f"{3*a} : {3*b}", f"{b**3} : {a**3}"]
    else:
        A, B = a * a, b * b; ans, wr = f"{a} : {b}", [f"{A*A} : {B*B}", f"{A} : {B}", f"{b} : {a}"]; a, b = A, B
    return Q("Ratio and Proportion", PA, f"The {kind} ratio of {a} : {b} is:", pick(r, ans, wr), f"{kind.capitalize()} ratio of x : y is " + {"duplicate": "x² : y²", "triplicate": "x³ : y³", "sub-duplicate": "√x : √y"}[kind] + f", giving {ans}.", "easy")

def a_mean_prop(r):
    x, y = r.choice([(4, 9), (4, 25), (9, 16), (16, 25), (2, 8), (3, 27), (5, 20), (8, 18), (12, 27), (6, 24), (7, 28), (9, 49)])
    m = int(math.isqrt(x * y))
    return Q("Ratio and Proportion", PA, f"The mean proportional between {x} and {y} is:",
             pick(r, str(m), [str((x + y) // 2), str(x * y), str(m + 2), str(m - 1)]), f"Mean proportional = √({x}×{y}) = {m}.", "easy")

def a_fourth_prop(r):
    a = r.randint(2, 9); b = r.randint(2, 12); c = a * r.randint(2, 9)
    d = Fraction(b * c, a)
    return Q("Ratio and Proportion", PA, f"The fourth proportional to {a}, {b} and {c} is:",
             pick(r, fmt(d), [fmt(Fraction(a * c, b)), fmt(Fraction(a * b, c)), fmt(d + 2), fmt(b + c - a)]), f"a : b = c : d ⇒ d = bc/a = {b}×{c}/{a} = {fmt(d)}.")

def a_indices(r):
    base = r.choice([2, 3, 5]); m, n, k = r.randint(3, 9), r.randint(2, 7), r.randint(1, 6)
    e = m + n - k
    if e < 0 or e > 10: e = abs(e) % 6 + 1; k = m + n - e
    val = base ** e
    return Q("Indices and Logarithms", PA, f"The value of ({base}^{m} × {base}^{n}) ÷ {base}^{k} is:",
             pick(r, fmt(val), [fmt(base ** (m * n - k)) if m * n - k < 12 else fmt(base ** (e + 2)), fmt(base ** (e + 1)), fmt(base ** max(e - 1, 0)), fmt(base * e)]),
             f"aᵐ × aⁿ ÷ aᵏ = a^(m+n−k) = {base}^{e} = {fmt(val)}.", "easy")

def a_log_value(r):
    L2, L3, L7 = 0.3010, 0.4771, 0.8451
    combos = [(12, 2 * L2 + L3, "2 log 2 + log 3"), (18, L2 + 2 * L3, "log 2 + 2 log 3"), (24, 3 * L2 + L3, "3 log 2 + log 3"), (36, 2 * L2 + 2 * L3, "2 log 2 + 2 log 3"),
              (72, 3 * L2 + 2 * L3, "3 log 2 + 2 log 3"), (14, L2 + L7, "log 2 + log 7"), (21, L3 + L7, "log 3 + log 7"), (5, 1 - L2, "1 − log 2"), (15, L3 + 1 - L2, "log 3 + 1 − log 2"),
              (45, 2 * L3 + 1 - L2, "2 log 3 + 1 − log 2"), (98, L2 + 2 * L7, "log 2 + 2 log 7"), (54, L2 + 3 * L3, "log 2 + 3 log 3")]
    n, v, how = r.choice(combos)
    ans = f"{v:.4f}"
    return Q("Indices and Logarithms", PA, f"Given log 2 = 0.3010, log 3 = 0.4771 and log 7 = 0.8451, the value of log {n} is:",
             pick(r, ans, [f"{v+0.3010:.4f}", f"{v-0.0791:.4f}", f"{v*1.1:.4f}", f"{v+0.1761:.4f}"]), f"log {n} = {how} = {ans}.")

def a_log_basic(r):
    b = r.choice([2, 3, 4, 5]); k = r.randint(2, 5); n = b ** k
    form = r.choice(["log_{b} {n}", "log_{n} {b}"])
    if form.startswith("log_{b}"):
        return Q("Indices and Logarithms", PA, f"The value of log base {b} of {n} is:", pick(r, str(k), [str(k + 1), str(n // b), str(k - 1), f"1/{k}"]), f"{b}^{k} = {n}, so log_{b} {n} = {k}.", "easy")
    return Q("Indices and Logarithms", PA, f"The value of log base {n} of {b} is:", pick(r, f"1/{k}", [str(k), f"1/{k+1}", fmt(Fraction(k, b)), f"1/{n}"]), f"{n}^(1/{k}) = {b}, so the value is 1/{k}.", "easy")

def a_linear(r):
    x = r.randint(-9, 12); a = r.randint(2, 9); c = r.randint(1, 9)
    if a == c: a += 1
    b = r.randint(-20, 20); d = a * x + b - c * x
    return Q("Equations", PA, f"Solve: {lin((a,'x'),(b,''))} = {lin((c,'x'),(d,''))}. The value of x is:", pick(r, str(x), [str(x + 1), str(-x if x else 2), str(x - 2), str(x + 3)]), f"({a} − {c})x = {d} − ({b}) = {d-b} ⇒ x = {x}.", "easy")

def a_quad_roots(r):
    p, q = r.sample(range(-8, 10), 2)
    s, pr = p + q, p * q
    eq = f"x² {'−' if s >= 0 else '+'} {abs(s)}x {'+' if pr >= 0 else '−'} {abs(pr)} = 0"
    ans = f"{min(p,q)} and {max(p,q)}"
    return Q("Equations", PA, f"The roots of {eq} are:", pick(r, ans, [f"{-max(p,q)} and {-min(p,q)}", f"{min(p,q)+1} and {max(p,q)-1}", f"{min(p,q)} and {max(p,q)+1}", f"{s} and {pr}"]),
             f"Sum = {s}, product = {pr}; the numbers are {ans}.")

def a_quad_sum_prod(r):
    a = r.randint(2, 6); b = r.randint(-15, 15); c = r.randint(-20, 20)
    if b == 0: b = 7
    if c == 0: c = -5
    which = r.choice(["sum", "product"])
    eq = f"{a}x² {'+' if b >= 0 else '−'} {abs(b)}x {'+' if c >= 0 else '−'} {abs(c)} = 0"
    if which == "sum":
        v = Fraction(-b, a); w = [fmt(Fraction(b, a)), fmt(Fraction(c, a)), fmt(Fraction(-c, a))]
    else:
        v = Fraction(c, a); w = [fmt(Fraction(-c, a)), fmt(Fraction(-b, a)), fmt(Fraction(b, a))]
    return Q("Equations", PA, f"For the equation {eq}, the {which} of the roots is:", pick(r, fmt(v), w), f"Sum = −b/a, product = c/a. Here {which} = {fmt(v)}.")

def a_simul(r):
    x, y = r.randint(1, 20), r.randint(1, 20); a, b = r.randint(1, 5), r.randint(1, 5)
    return Q("Equations", PA, f"If x + y = {x+y} and {a}x − {b}y = {a*x-b*y}, then x equals:", pick(r, str(x), [str(y), str(x + 1), str(x - 1), str(x + y)]),
             f"From the first, y = {x+y} − x. Substituting: {a}x − {b}({x+y} − x) = {a*x-b*y} ⇒ x = {x}.")

def a_ineq(r):
    a = r.randint(2, 7); b = r.choice([x for x in range(-10, 11) if x]); c = r.randint(-10, 30); sign = r.choice([">", "<", "≥", "≤"])
    v = Fraction(c - b, a)
    ans = f"x {sign} {fmt(v)}"; flip = {">": "<", "<": ">", "≥": "≤", "≤": "≥"}[sign]
    return Q("Linear Inequalities", PA, f"The solution of {lin((a,'x'),(b,''))} {sign} {c} is:", pick(r, ans, [f"x {flip} {fmt(v)}", f"x {sign} {fmt(Fraction(c + b, a))}", f"x {sign} {fmt(Fraction(c - b, 1))}"]),
             f"{a}x {sign} {c} − ({b}) = {c-b} ⇒ x {sign} {fmt(v)} (dividing by a positive number keeps the sign).", "easy")

def a_si(r):
    P = r.randint(5, 80) * 1000; R = r.choice([4, 5, 6, 7.5, 8, 9, 10, 12]); T = r.choice([2, 3, 4, 5, 6])
    I = P * R * T / 100
    return Q("Mathematics of Finance", PA, f"Simple interest on ₹{P:,} at {fmt(R)}% per annum for {T} years is:",
             pick(r, rup(I), [rup(P * ((1 + R / 100) ** T - 1)), rup(I / T), rup(I + P), rup(I * 1.1)]), f"SI = PRT/100 = {P:,} × {fmt(R)} × {T}/100 = ₹{fmt(I)}.", "easy")

def a_ci(r):
    P = r.randint(5, 50) * 1000; R = r.choice([5, 8, 10, 12, 15, 20]); n = r.choice([2, 3])
    A = P * (1 + R / 100) ** n; CI = A - P; SI = P * R * n / 100
    return Q("Mathematics of Finance", PA, f"Compound interest on ₹{P:,} at {R}% per annum compounded annually for {n} years is:",
             pick(r, rup(CI), [rup(SI), rup(A), rup(CI - P * R / 100), rup(CI * 1.05)]), f"A = {P:,}(1 + {R}/100)^{n} = ₹{fmt(A)}; CI = A − P = ₹{fmt(CI)}.")

def a_ci_si_diff(r):
    P = r.randint(2, 40) * 1000; R = r.choice([5, 8, 10, 12, 15, 20])
    d = P * (R / 100) ** 2
    return Q("Mathematics of Finance", PA, f"The difference between compound interest and simple interest on ₹{P:,} for 2 years at {R}% per annum is:",
             pick(r, rup(d), [rup(d * 2), rup(P * R / 100), rup(d / 2), rup(d * 3)]), f"For 2 years, CI − SI = P(R/100)² = {P:,} × ({R}/100)² = ₹{fmt(d)}.")

def a_eff(r):
    R = r.choice([6, 8, 10, 12, 16]); m = r.choice([2, 4]); e = ((1 + R / 100 / m) ** m - 1) * 100
    word = {2: "half-yearly", 4: "quarterly"}[m]
    return Q("Mathematics of Finance", PA, f"The effective annual rate equivalent to {R}% per annum compounded {word} is:",
             pick(r, f"{e:.2f}%", [f"{R:.2f}%", f"{e+0.5:.2f}%", f"{R/m:.2f}%", f"{e-0.2:.2f}%"]), f"E = (1 + {R}/{100*m})^{m} − 1 = {e:.2f}%.")

def a_annuity_fv(r):
    R = r.randint(1, 10) * 1000; i = r.choice([0.05, 0.08, 0.1]); n = r.choice([3, 4, 5])
    fv = R * ((1 + i) ** n - 1) / i
    return Q("Mathematics of Finance", PA, f"₹{R:,} is deposited at the end of every year for {n} years at {int(i*100)}% per annum compound interest. The amount at the end of {n} years is:",
             pick(r, rup(fv), [rup(R * n), rup(R * n * (1 + i)), rup(fv * (1 + i)), rup(fv - R)]), f"FV = R[(1 + i)ⁿ − 1]/i = {R:,} × [(1.{int(i*100):02d})^{n} − 1]/{i} = ₹{fmt(fv)}.")

def a_annuity_pv(r):
    R = r.randint(1, 10) * 1000; i = r.choice([0.05, 0.08, 0.1]); n = r.choice([2, 3, 4])
    pv = R * (1 - (1 + i) ** -n) / i
    return Q("Mathematics of Finance", PA, f"The present value of an annuity of ₹{R:,} payable at the end of each year for {n} years at {int(i*100)}% per annum is:",
             pick(r, rup(pv), [rup(R * n), rup(R * n / (1 + i)), rup(pv * (1 + i)), rup(R * ((1 + i) ** n - 1) / i)]), f"PV = R[1 − (1 + i)⁻ⁿ]/i = ₹{fmt(pv)}.")

def a_double(r):
    R = r.choice([4, 5, 8, 10, 12.5, 20, 25])
    return Q("Mathematics of Finance", PA, f"At simple interest of {fmt(R)}% per annum, a sum doubles itself in:",
             pick(r, f"{fmt(100/R)} years", [f"{fmt(72/R)} years", f"{fmt(200/R)} years", f"{fmt(50/R)} years", f"{fmt(100/R+2)} years"]), f"Interest must equal principal: R × T = 100 ⇒ T = 100/{fmt(R)}.", "easy")

def a_npr(r):
    n = r.randint(5, 10); k = r.randint(2, 4); v = math.perm(n, k); c = math.comb(n, k)
    kind = r.choice(["P", "C"])
    if kind == "P":
        return Q("Permutations and Combinations", PA, f"The value of {n}P{k} is:", pick(r, fmt(v), [fmt(c), fmt(n ** k), fmt(math.perm(n, k - 1)), fmt(v * 2)]), f"ⁿPᵣ = n!/(n − r)! = {fmt(v)}.", "easy")
    return Q("Permutations and Combinations", PA, f"The value of {n}C{k} is:", pick(r, fmt(c), [fmt(v), fmt(math.comb(n, k + 1)), fmt(c + n), fmt(math.comb(n + 1, k))]), f"ⁿCᵣ = n!/[r!(n − r)!] = {fmt(c)}.", "easy")

def a_word(r):
    w = r.choice(["BANANA", "LETTER", "APPLE", "COMMERCE", "ACCOUNT", "BALLOON", "SUCCESS", "MANAGER", "STATISTICS", "COFFEE", "PEPPER", "INDIA"])
    from collections import Counter
    cnt = Counter(w); v = math.factorial(len(w))
    for x in cnt.values(): v //= math.factorial(x)
    return Q("Permutations and Combinations", PA, f"The number of different arrangements of the letters of the word {w} is:",
             pick(r, fmt(v), [fmt(math.factorial(len(w))), fmt(v * 2), fmt(v // 2 if v > 2 else v + 3), fmt(math.factorial(len(w) - 1))]),
             f"{len(w)}! divided by the factorials of repeated letters ({', '.join(f'{k}:{c}' for k,c in cnt.items() if c>1) or 'none'}) = {fmt(v)}.")

def a_committee(r):
    m, wmn = r.randint(5, 8), r.randint(4, 6); size = r.randint(4, 5); kw = r.randint(1, min(3, size - 1))
    v = math.comb(wmn, kw) * math.comb(m, size - kw)
    return Q("Permutations and Combinations", PA, f"A committee of {size} is to be formed from {m} men and {wmn} women so that it has exactly {kw} women. The number of ways is:",
             pick(r, fmt(v), [fmt(math.comb(m + wmn, size)), fmt(math.comb(wmn, kw) + math.comb(m, size - kw)), fmt(math.perm(wmn, kw) * math.comb(m, size - kw)), fmt(v + m)]),
             f"{wmn}C{kw} × {m}C{size-kw} = {math.comb(wmn,kw)} × {math.comb(m,size-kw)} = {fmt(v)}.")

def a_circular(r):
    n = r.randint(5, 9); v = math.factorial(n - 1)
    return Q("Permutations and Combinations", PA, f"In how many ways can {n} persons sit around a round table?", pick(r, fmt(v), [fmt(math.factorial(n)), fmt(v // 2), fmt(math.factorial(n - 2)), fmt(v * 2)]), f"Circular arrangements = (n − 1)! = {n-1}! = {fmt(v)}.", "easy")

def a_ap(r):
    a, d, n = r.randint(-5, 15), r.randint(2, 9), r.randint(10, 30)
    kind = r.choice(["term", "sum"])
    if kind == "term":
        v = a + (n - 1) * d
        return Q("Sequence and Series", PA, f"The {n}th term of the AP {a}, {a+d}, {a+2*d}, … is:", pick(r, str(v), [str(a + n * d), str(v - d), str(a + (n - 2) * d), str(v + 1)]), f"Tₙ = a + (n − 1)d = {a} + {n-1}×{d} = {v}.", "easy")
    v = n * (2 * a + (n - 1) * d) // 2 if (n * (2 * a + (n - 1) * d)) % 2 == 0 else Fraction(n * (2 * a + (n - 1) * d), 2)
    return Q("Sequence and Series", PA, f"The sum of the first {n} terms of the AP {a}, {a+d}, {a+2*d}, … is:", pick(r, fmt(v), [fmt(n * (2 * a + n * d) // 2), fmt(n * (a + (n - 1) * d)), fmt(v + d), fmt(v - a)]), f"Sₙ = n/2[2a + (n − 1)d] = {fmt(v)}.")

def a_gp(r):
    a, q, n = r.randint(1, 5), r.choice([2, 3]), r.randint(4, 8)
    kind = r.choice(["term", "sum"])
    if kind == "term":
        v = a * q ** (n - 1)
        return Q("Sequence and Series", PA, f"The {n}th term of the GP {a}, {a*q}, {a*q*q}, … is:", pick(r, fmt(v), [fmt(a * q ** n), fmt(v // q), fmt(a * q * n), fmt(v + a)]), f"Tₙ = arⁿ⁻¹ = {a}×{q}^{n-1} = {fmt(v)}.", "easy")
    v = a * (q ** n - 1) // (q - 1)
    return Q("Sequence and Series", PA, f"The sum of the first {n} terms of the GP {a}, {a*q}, {a*q*q}, … is:", pick(r, fmt(v), [fmt(a * q ** (n - 1)), fmt(a * (q ** (n + 1) - 1) // (q - 1)), fmt(v - a), fmt(a * q ** n)]), f"Sₙ = a(rⁿ − 1)/(r − 1) = {fmt(v)}.")

def a_sets(r):
    A, B = r.randint(20, 60), r.randint(20, 60); I = r.randint(5, min(A, B) - 2)
    return Q("Sets, Relations and Functions", PA, f"In a class, {A} students study Accounts, {B} study Economics and {I} study both. How many study at least one of the two?",
             pick(r, str(A + B - I), [str(A + B), str(A + B - 2 * I), str(A + B + I), str(max(A, B))]), f"n(A ∪ B) = {A} + {B} − {I} = {A+B-I}.", "easy")

def a_subsets(r):
    n = r.randint(3, 8)
    kind = r.choice(["subsets", "proper"])
    if kind == "subsets":
        return Q("Sets, Relations and Functions", PA, f"The number of subsets of a set with {n} elements is:", pick(r, str(2 ** n), [str(2 ** n - 1), str(n * n), str(2 * n), str(2 ** (n - 1))]), f"Number of subsets = 2ⁿ = {2**n}.", "easy")
    return Q("Sets, Relations and Functions", PA, f"The number of proper subsets of a set with {n} elements is:", pick(r, str(2 ** n - 1), [str(2 ** n), str(n * n - 1), str(2 * n), str(2 ** (n - 1))]), f"Proper subsets = 2ⁿ − 1 = {2**n-1}.", "easy")

def a_func(r):
    a, b, c, d, x = r.randint(2, 5), r.randint(-5, 5), r.randint(2, 4), r.randint(-4, 6), r.randint(1, 4)
    g = c * x + d; v = a * g + b
    return Q("Sets, Relations and Functions", PA, f"If f(x) = {lin((a,'x'),(b,''))} and g(x) = {lin((c,'x'),(d,''))}, then f(g({x})) is:",
             pick(r, str(v), [str(c * (a * x + b) + d), str(a * x + b + c * x + d), str(v + a), str(g)]), f"g({x}) = {g}; f({g}) = {a}×{g} {'+' if b>=0 else '−'} {abs(b)} = {v}.")

def a_limit(r):
    a = r.randint(2, 9); kind = r.choice([2, 3])
    if kind == 2:
        return Q("Limits and Continuity", PA, f"The value of lim (x → {a}) (x² − {a*a})/(x − {a}) is:", pick(r, str(2 * a), [str(a), str(a * a), "0", str(2 * a + 1)]), f"(x² − {a*a})/(x − {a}) = x + {a} → {2*a}.")
    return Q("Limits and Continuity", PA, f"The value of lim (x → {a}) (x³ − {a**3})/(x − {a}) is:", pick(r, str(3 * a * a), [str(a ** 3), str(3 * a), str(a * a), "0"]), f"Standard limit (xⁿ − aⁿ)/(x − a) → naⁿ⁻¹ = 3×{a}² = {3*a*a}.")

def a_deriv(r):
    a, b, c, x = r.randint(1, 5), r.choice([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8]), r.randint(-9, 9), r.randint(1, 5)
    v = 3 * a * x * x + 2 * b * x
    return Q("Differential Calculus", PA, f"If y = {lin((a,'x³'),(b,'x²'),(c,''))}, then dy/dx at x = {x} is:", pick(r, str(v), [str(a * x ** 3 + b * x * x + c), str(3 * a * x + 2 * b), str(v + c), str(v - 2 * b * x)]), f"dy/dx = {lin((3*a,'x²'),(2*b,'x'))} = {v} at x = {x}.")

def a_mc(r):
    a, b, c, x = r.randint(1, 4), r.randint(2, 30), r.randint(100, 900), r.randint(5, 30)
    mc = 2 * a * x + b
    return Q("Differential Calculus", PA, f"The total cost function is C(x) = {a}x² + {b}x + {c}. The marginal cost when x = {x} units is:",
             pick(r, rup(mc), [rup(a * x * x + b * x + c), rup((a * x * x + b * x + c) / x), rup(a * x + b), rup(mc + b)]), f"MC = dC/dx = {2*a}x + {b} = ₹{mc}.")

def a_max(r):
    a = r.randint(1, 5); x0 = r.randint(5, 40); b = 2 * a * x0; c = r.randint(100, 2000)
    return Q("Differential Calculus", PA, f"Profit P(x) = −{a}x² + {b}x − {c}. Profit is maximum when x equals:", pick(r, str(x0), [str(b), str(2 * x0), str(x0 // 2 if x0 > 2 else x0 + 3), str(x0 + a)]), f"dP/dx = −{2*a}x + {b} = 0 ⇒ x = {x0}; second derivative is negative, so this is a maximum.")

def a_integral(r):
    a, b, k = r.randint(1, 6), r.choice([-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8,9,10]), r.randint(2, 5)
    v = Fraction(a * k * k, 2) + b * k
    return Q("Integral Calculus", PA, f"The value of ∫ from 0 to {k} of ({lin((a,'x'),(b,''))}) dx is:", pick(r, fmt(v), [fmt(a * k * k + b * k), fmt(a + b * k), fmt(v + k), fmt(Fraction(a * k * k, 2))]), f"[{a}x²/2 {'+' if b>=0 else '−'} {abs(b)}x] from 0 to {k} = {fmt(v)}.")

A_GENS = [a_ratio_share, a_compound_ratio, a_duplicate, a_mean_prop, a_fourth_prop, a_indices, a_log_value, a_log_basic, a_linear, a_quad_roots, a_quad_sum_prod, a_simul, a_ineq,
          a_si, a_ci, a_ci_si_diff, a_eff, a_annuity_fv, a_annuity_pv, a_double, a_npr, a_word, a_committee, a_circular, a_ap, a_gp, a_sets, a_subsets, a_func, a_limit, a_deriv, a_mc, a_max, a_integral]

# ---------------- PART B ----------------
def b_series(r):
    kind = r.choice(["ap", "gp", "diff", "sq", "alt"])
    if kind == "ap":
        a, d = r.randint(1, 30), r.randint(3, 12); s = [a + i * d for i in range(5)]; nx = a + 5 * d; how = f"add {d} each time"
    elif kind == "gp":
        a, q = r.randint(1, 5), r.choice([2, 3]); s = [a * q ** i for i in range(5)]; nx = a * q ** 5; how = f"multiply by {q}"
    elif kind == "diff":
        a, d, e = r.randint(1, 10), r.randint(1, 5), r.randint(1, 3); s = [a]
        for i in range(5): s.append(s[-1] + d + i * e)
        nx = s[5]; s = s[:5]; how = f"differences increase by {e}"
    elif kind == "sq":
        k = r.randint(1, 8); off = r.choice([0, 1, -1, 2]); s = [(k + i) ** 2 + off for i in range(5)]; nx = (k + 5) ** 2 + off; how = f"n² {'+' if off>=0 else '−'} {abs(off)} for n = {k}, {k+1}, …"
    else:
        a, m, d = r.randint(2, 6), r.choice([2, 3]), r.randint(1, 4); s = [a]
        for i in range(5): s.append(s[-1] * m if i % 2 == 0 else s[-1] + d)
        nx = s[5]; s = s[:5]; how = f"alternately ×{m} and +{d}"
    return Q("Number Series", PB, f"Find the next term: {', '.join(map(str, s))}, ?", pick(r, str(nx), [str(nx + 1), str(nx - 2), str(nx + s[1] - s[0]), str(nx * 2 if nx < 500 else nx + 5)]), f"Pattern: {how}. Next term = {nx}.", "easy")

def shift(w, k): return "".join(chr((ord(c) - 65 + k) % 26 + 65) for c in w)

def b_coding(r):
    words = ["CASH", "BOOK", "BANK", "LOAN", "TAX", "DEBIT", "AUDIT", "PROFIT", "LEDGER", "MONEY", "TRADE", "STOCK", "BILL", "COST", "RATE"]
    w1, w2 = r.sample(words, 2); k = r.choice([1, 2, 3, -1, -2])
    c1, c2 = shift(w1, k), shift(w2, k)
    return Q("Coding and Decoding", PB, f"If {w1} is written as {c1} in a certain code, how is {w2} written in that code?", pick(r, c2, [shift(w2, -k), shift(w2, k + 1), shift(w2, k)[::-1], c2[1:] + c2[0]]), f"Each letter is moved {abs(k)} place(s) {'forward' if k>0 else 'backward'}. {w2} → {c2}.")

def b_odd(r):
    kind = r.choice(["prime", "square", "even", "cube"])
    if kind == "prime":
        pr = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53]; nonp = [21, 27, 33, 39, 49, 51, 57, 91]
        g = r.sample(pr, 3); odd = r.choice(nonp); why = f"{odd} is not prime; the others are prime."
    elif kind == "square":
        g = [x * x for x in r.sample(range(4, 16), 3)]; odd = r.choice([x * x + 1 for x in range(5, 15)]); why = f"{odd} is not a perfect square; the others are."
    elif kind == "cube":
        g = [x ** 3 for x in r.sample(range(2, 10), 3)]; odd = r.choice([x ** 3 + 2 for x in range(2, 9)]); why = f"{odd} is not a perfect cube; the others are."
    else:
        g = [2 * x for x in r.sample(range(10, 60), 3)]; odd = 2 * r.randint(10, 60) + 1; why = f"{odd} is odd; the others are even."
    opts = [str(odd)] + [str(x) for x in g]
    show = sorted(opts, key=lambda z: int(z))
    return Q("Odd Man Out", PB, "Find the odd one out: " + ", ".join(show), opts, why, "easy")

def b_dir(r):
    a, b = r.choice([(3, 4), (6, 8), (5, 12), (8, 15), (9, 12), (12, 16), (7, 24)]); h = int(math.hypot(a, b))
    first = r.choice(["North", "South"]); second = r.choice(["East", "West"])
    nm = r.choice(NAMES)
    dir_ans = f"{h} m, {first.lower()}-{second.lower()}".replace("north-east", "north-east")
    return Q("Direction Sense", PB, f"{nm} walks {a} m towards {first}, then turns and walks {b} m towards {second}. How far and in which direction is {nm} from the starting point?",
             pick(r, f"{h} m, {first}-{second}", [f"{a+b} m, {first}-{second}", f"{h} m, {'South' if first=='North' else 'North'}-{second}", f"{h} m, {first}-{'West' if second=='East' else 'East'}", f"{abs(b-a)} m, {first}"]),
             f"Distance = √({a}² + {b}²) = {h} m; the end point lies to the {first}-{second} of the start.")

def b_alpha(r):
    n = r.randint(4, 12); k = r.randint(3, 8); side = r.choice(["left", "right"])
    if side == "left": pos = n + k; ans = chr(64 + pos)
    else: pos = 27 - n - k; ans = chr(64 + pos)
    base = chr(64 + n) if side == "left" else chr(64 + 27 - n)
    return Q("Alphabet Test", PB, f"In the English alphabet, which letter is {k}th to the right of the {n}th letter from the {side} end?" if side == "left" else f"In the English alphabet, which letter is {k}th to the left of the {n}th letter from the right end?",
             pick(r, ans, [chr(64 + pos + 1), chr(64 + pos - 1), chr(64 + (27 - pos)), chr(64 + n)]), f"The {n}th letter from the {side} is {base}; moving {k} places gives {ans}.", "easy")

BLOOD = [
 ("{A} is the son of {B}. {B} is the sister of {C}. How is {A} related to {C}?", "Nephew", ["Son", "Brother", "Cousin"], "{B} is {C}'s sister, so {B}'s son is {C}'s nephew."),
 ("{A} is the father of {B}. {B} is the brother of {C}. {C} is the daughter of {D}. How is {D} related to {A}?", "Wife", ["Sister", "Daughter", "Mother"], "{C} and {B} are children of {A} and {D}, so {D} is {A}'s wife."),
 ("{A} is the mother of {B}. {B} is the father of {C}. How is {A} related to {C}?", "Grandmother", ["Mother", "Aunt", "Sister"], "{A} is the mother of {C}'s father."),
 ("{A} is the brother of {B}. {B} is the daughter of {C}. {C} is the husband of {D}. How is {A} related to {D}?", "Son", ["Brother", "Nephew", "Husband"], "{A} is a child of {C} and {D}; {A} is male."),
 ("Pointing to a man, {A} says, 'He is the only son of my mother's father.' How is the man related to {A}?", "Maternal uncle", ["Father", "Brother", "Grandfather"], "The only son of the mother's father is the mother's brother."),
 ("{A}'s father is the only son of {B}'s father. How is {A} related to {B}, if {B} is female?", "{B} is {A}'s aunt", ["{B} is {A}'s mother", "{B} is {A}'s sister", "{B} is {A}'s grandmother"], "{B}'s father's only son is {B}'s brother, who is {A}'s father."),
 ("{A} is the husband of {B}. {C} is the only son of {B}. How is {C} related to {A}?", "Son", ["Nephew", "Brother", "Son-in-law"], "{C} is the son of {A}'s wife {B}."),
 ("{A} and {B} are sisters. {C} is the son of {B}. {D} is the father of {A}. How is {C} related to {D}?", "Grandson", ["Son", "Nephew", "Brother"], "{D} is {B}'s father, so {B}'s son {C} is {D}'s grandson."),
]
MALE = ["Aman", "Chirag", "Eshan", "Gopal", "Irfan", "Kabir", "Manav", "Om", "Rohan", "Tarun"]
FEMALE = ["Bela", "Divya", "Farah", "Hina", "Jaya", "Lata", "Nisha", "Pooja", "Sana", "Usha"]
BLOOD_G = ["MFX", "MMFF", "FMX", "MFMF", "X", "XF", "MFM", "FFMM"]  # M male, F female, X any
def b_blood(r):
    i = r.randrange(len(BLOOD)); t, ans, wr, ex = BLOOD[i]; g = BLOOD_G[i]
    m = r.sample(MALE, 4); f = r.sample(FEMALE, 4); n = {}
    for k, role in zip("ABCD"[:len(g)], g):
        n[k] = m.pop() if role == "M" else f.pop() if role == "F" else (m.pop() if r.random() < 0.5 else f.pop())
    fill = lambda s: s.format(**n)
    return Q("Blood Relations", PB, fill(t), pick(r, fill(ans), [fill(w) for w in wr]), fill(ex))

def b_seat(r):
    # five people in a row facing north: build a valid order and give clues that fix it
    names = r.sample(NAMES, 5); order = names[:]  # left to right
    A, B, C, D, E = order
    clues = [f"{C} sits in the middle.", f"{A} sits at the extreme left end.", f"{B} sits second from the left.", f"{E} sits at the extreme right end."]
    r.shuffle(clues)
    q = f"Five friends {', '.join(sorted(order))} sit in a row facing North. " + " ".join(clues) + " Who sits second from the right?"
    return Q("Seating Arrangement", PB, q, pick(r, D, [A, B, C, E]), f"Left to right: {', '.join(order)}. Second from the right is {D}.")

B_GENS = [b_series, b_series, b_coding, b_odd, b_dir, b_alpha, b_blood, b_seat]

# ---------------- PART C ----------------
def c_mean(r):
    n = r.randint(5, 8); xs = [r.randint(10, 90) for _ in range(n)]; s = sum(xs)
    m = Fraction(s, n)
    return Q("Measures of Central Tendency", PC, f"The arithmetic mean of {', '.join(map(str, xs))} is:", pick(r, fmt(float(m)), [fmt(float(m) + 1), fmt(sorted(xs)[n // 2]), fmt(float(Fraction(s, n - 1))), fmt(float(m) - 2)]), f"Mean = {s}/{n} = {fmt(float(m))}.", "easy")

def c_median(r):
    n = r.choice([7, 8, 9]); xs = r.sample(range(5, 99), n); sx = sorted(xs)
    med = sx[n // 2] if n % 2 else Fraction(sx[n // 2 - 1] + sx[n // 2], 2)
    return Q("Measures of Central Tendency", PC, f"The median of {', '.join(map(str, xs))} is:", pick(r, fmt(float(med)), [fmt(xs[n // 2]), fmt(float(Fraction(sum(xs), n))), fmt(sx[n // 2 - 1]), fmt(sx[n // 2 + 1])]), f"Arranged: {', '.join(map(str, sx))}. Median = {fmt(float(med))}.")

def c_empirical(r):
    mean, med = r.randint(20, 60), None
    med = mean + r.choice([-3, -2, 2, 3, 4]); mode = 3 * med - 2 * mean
    return Q("Measures of Central Tendency", PC, f"For a moderately skewed distribution, mean = {mean} and median = {med}. The mode is about:", pick(r, str(mode), [str(3 * mean - 2 * med), str(2 * med - mean), str(med), str(mode + 3)]), f"Mode = 3 Median − 2 Mean = {3*med} − {2*mean} = {mode}.")

def c_combined(r):
    n1, n2 = r.randint(10, 60), r.randint(10, 60); m1, m2 = r.randint(30, 80), r.randint(30, 80)
    v = Fraction(n1 * m1 + n2 * m2, n1 + n2)
    return Q("Measures of Central Tendency", PC, f"Group A has {n1} students with mean marks {m1}; group B has {n2} students with mean marks {m2}. The combined mean is:", pick(r, fmt(float(v)), [fmt((m1 + m2) / 2), fmt(float(v) + 1.5), fmt(float(Fraction(n1 * m2 + n2 * m1, n1 + n2))), fmt(float(v) - 2)]), f"(n₁x̄₁ + n₂x̄₂)/(n₁ + n₂) = {fmt(float(v))}.")

def c_range(r):
    xs = r.sample(range(10, 120), 6); L, S = max(xs), min(xs); cr = (L - S) / (L + S)
    return Q("Measures of Dispersion", PC, f"The coefficient of range of {', '.join(map(str, xs))} is:", pick(r, f"{cr:.2f}", [f"{(L-S)/L:.2f}", f"{(L+S)/(L-S):.2f}" if L != S else "1.00", f"{cr+0.05:.2f}", f"{(L-S)/S:.2f}"]), f"(L − S)/(L + S) = ({L} − {S})/({L} + {S}) = {cr:.2f}.")

def c_sd(r):
    while True:
        xs = [r.randint(1, 20) for _ in range(5)]; m = sum(xs) / 5; var = sum((x - m) ** 2 for x in xs) / 5
        if var > 0: break
    sd = math.sqrt(var)
    return Q("Measures of Dispersion", PC, f"The standard deviation of {', '.join(map(str, xs))} is:", pick(r, f"{sd:.2f}", [f"{var:.2f}", f"{math.sqrt(sum((x - m) ** 2 for x in xs)/4):.2f}", f"{sd+1:.2f}", f"{sum(abs(x-m) for x in xs)/5:.2f}"]), f"Mean = {m:.2f}; variance = {var:.2f}; SD = √{var:.2f} = {sd:.2f}.", "adv")

def c_sd_change(r):
    sd = r.randint(2, 12); k = r.choice([2, 3, -2, -3, 4]); c = r.randint(-10, 20)
    v = abs(k) * sd
    return Q("Measures of Dispersion", PC, f"The SD of x is {sd}. If y = {lin((k,'x'),(c,''))}, the SD of y is:", pick(r, str(v), [str(k * sd + c), str(k * sd), str(sd), str(k * k * sd)]), f"SD is unaffected by change of origin and scales by |{k}|: {v}.")

def c_cv(r):
    m = r.randint(20, 80); sd = r.randint(2, 20); cv = sd / m * 100
    return Q("Measures of Dispersion", PC, f"Mean = {m} and standard deviation = {sd}. The coefficient of variation is:", pick(r, f"{cv:.2f}%", [f"{m/sd:.2f}%", f"{cv/2:.2f}%", f"{sd*sd/m*100:.2f}%", f"{cv+5:.2f}%"]), f"CV = σ/x̄ × 100 = {sd}/{m} × 100 = {cv:.2f}%.")

def c_prob_dice(r):
    s = r.randint(4, 10); ways = sum(1 for a in range(1, 7) for b in range(1, 7) if a + b == s); p = Fraction(ways, 36)
    return Q("Probability", PC, f"Two fair dice are thrown. The probability that the sum is {s} is:", pick(r, fmt(p), [fmt(Fraction(ways, 6)) if ways < 6 else fmt(Fraction(ways + 1, 36)), fmt(Fraction(ways + 1, 36)), fmt(Fraction(1, s)), fmt(Fraction(ways, 12))]), f"{ways} favourable outcomes out of 36: {fmt(p)}.", "easy")

def c_prob_cards(r):
    kind = r.choice([("a king", 4), ("a red card", 26), ("a heart", 13), ("a face card", 12), ("a red king", 2), ("an ace or a king", 8), ("a black face card", 6)])
    p = Fraction(kind[1], 52)
    return Q("Probability", PC, f"A card is drawn at random from a well-shuffled pack of 52 cards. The probability that it is {kind[0]} is:", pick(r, fmt(p), [fmt(Fraction(kind[1], 26)) if kind[1] < 26 else "1/4", fmt(Fraction(kind[1] + 1, 52)), fmt(Fraction(1, 13)) if p != Fraction(1, 13) else "1/12", fmt(Fraction(kind[1], 48))]), f"{kind[1]} favourable cards out of 52 = {fmt(p)}.", "easy")

def c_prob_coins(r):
    n = r.choice([3, 4]); k = r.randint(1, n - 1)
    kind = r.choice(["exactly", "at least one"])
    if kind == "exactly": p = Fraction(math.comb(n, k), 2 ** n); txt = f"exactly {k} head{'s' if k>1 else ''}"; ex = f"{n}C{k}/2^{n} = {fmt(p)}."
    else: p = 1 - Fraction(1, 2 ** n); txt = "at least one head"; ex = f"1 − (1/2)^{n} = {fmt(p)}."
    return Q("Probability", PC, f"{n} fair coins are tossed. The probability of getting {txt} is:", pick(r, fmt(p), [fmt(Fraction(1, 2 ** n)), fmt(Fraction(k, n)), fmt(Fraction(math.comb(n, k) + 1, 2 ** n)), fmt(Fraction(1, 2))]), ex)

def c_prob_indep(r):
    a, b = Fraction(r.randint(1, 4), 5), Fraction(r.randint(1, 3), 4)
    kind = r.choice(["both", "either"])
    v = a * b if kind == "both" else a + b - a * b
    return Q("Probability", PC, f"A and B are independent events with P(A) = {fmt(a)} and P(B) = {fmt(b)}. P(A {'and' if kind=='both' else 'or'} B) is:", pick(r, fmt(v), [fmt(a + b) if kind == "both" else fmt(a * b), fmt(a * b + Fraction(1, 20)), fmt(1 - a * b), fmt(abs(a - b) if a != b else Fraction(1, 7))]), f"P(A∩B) = P(A)P(B); P(A∪B) = P(A) + P(B) − P(A∩B). Answer = {fmt(v)}.")

def c_expect(r):
    xs = sorted(r.sample(range(1, 10), 3)); ps = r.choice([(Fraction(1, 4), Fraction(1, 2), Fraction(1, 4)), (Fraction(1, 5), Fraction(2, 5), Fraction(2, 5)), (Fraction(1, 2), Fraction(1, 3), Fraction(1, 6))])
    e = sum(x * p for x, p in zip(xs, ps))
    return Q("Probability", PC, "A random variable X takes values " + ", ".join(map(str, xs)) + " with probabilities " + ", ".join(fmt(p) for p in ps) + ". E(X) is:", pick(r, fmt(e), [fmt(Fraction(sum(xs), 3)), fmt(e + 1), fmt(e * 2), fmt(Fraction(xs[1], 1))]), f"E(X) = Σ x p = {fmt(e)}.")

def c_binom(r):
    n = r.randint(5, 12); p = r.choice([Fraction(1, 2), Fraction(1, 3), Fraction(1, 4), Fraction(2, 5)]); q = 1 - p
    kind = r.choice(["mean", "var"])
    if kind == "mean": v = n * p; ex = f"Mean = np = {n} × {fmt(p)} = {fmt(v)}."; w = [fmt(n * p * q), fmt(n * q), fmt(n * p + 1)]
    else: v = n * p * q; ex = f"Variance = npq = {n} × {fmt(p)} × {fmt(q)} = {fmt(v)}."; w = [fmt(n * p), fmt(n * q), fmt(n * p * p)]
    return Q("Theoretical Distributions", PC, f"For a binomial distribution with n = {n} and p = {fmt(p)}, the {'mean' if kind=='mean' else 'variance'} is:", pick(r, fmt(v), w), ex)

def c_binom_pk(r):
    n = r.choice([3, 4, 5]); k = r.randint(0, n); p = Fraction(1, 2)
    v = math.comb(n, k) * p ** k * (1 - p) ** (n - k)
    return Q("Theoretical Distributions", PC, f"X follows a binomial distribution with n = {n}, p = 1/2. P(X = {k}) is:", pick(r, fmt(v), [fmt(Fraction(1, 2 ** n)), fmt(Fraction(k, n)) if k else fmt(Fraction(1, n + 1)), fmt(v + Fraction(1, 2 ** n)), fmt(Fraction(math.comb(n, k), n + 1))]), f"{n}C{k}(1/2)^{n} = {fmt(v)}.")

def c_poisson(r):
    m, e = r.choice([(1, 0.3679), (2, 0.1353), (3, 0.0498)])
    k = r.choice([0, 1, 2]); v = e * m ** k / math.factorial(k)
    return Q("Theoretical Distributions", PC, f"For a Poisson distribution with mean {m} (e^−{m} = {e}), P(X = {k}) is:", pick(r, f"{v:.4f}", [f"{e:.4f}" if k else f"{e*m:.4f}", f"{e*m**(k+1)/math.factorial(k+1):.4f}", f"{1-v:.4f}", f"{v/2:.4f}"]), f"P(X = {k}) = e^−m mᵏ/k! = {v:.4f}.")

def c_normal(r):
    sd = r.choice([6, 9, 12, 15, 30, 45])
    kind = r.choice(["QD", "MD"])
    v = Fraction(2, 3) * sd if kind == "QD" else Fraction(4, 5) * sd
    name = "quartile deviation" if kind == "QD" else "mean deviation"
    return Q("Theoretical Distributions", PC, f"For a normal distribution with standard deviation {sd}, the {name} is approximately:", pick(r, fmt(v), [fmt(Fraction(4, 5) * sd) if kind == "QD" else fmt(Fraction(2, 3) * sd), fmt(sd), fmt(Fraction(1, 2) * sd), fmt(sd * 2)]), f"For a normal curve, QD ≈ (2/3)σ and MD ≈ (4/5)σ. Answer = {fmt(v)}.")

def c_corr(r):
    sx, sy = r.randint(2, 10), r.randint(2, 10); rr = r.choice([0.4, 0.5, 0.6, 0.75, 0.8, -0.5, -0.6])
    cov = rr * sx * sy
    return Q("Correlation and Regression", PC, f"Cov(x, y) = {fmt(cov)}, σx = {sx} and σy = {sy}. The coefficient of correlation is:", pick(r, f"{rr:.2f}", [f"{cov/(sx+sy):.2f}", f"{-rr:.2f}", f"{cov/sx:.2f}", f"{rr/2:.2f}"]), f"r = Cov/(σxσy) = {fmt(cov)}/({sx}×{sy}) = {rr:.2f}.")

def c_reg_r(r):
    pairs = [(0.8, 0.45, 0.6), (0.9, 0.4, 0.6), (1.6, 0.4, 0.8), (0.5, 0.5, 0.5), (0.25, 1.0, 0.5), (0.36, 1.0, 0.6), (0.64, 1.0, 0.8), (0.32, 0.5, 0.4)]
    byx, bxy, rr = r.choice(pairs); neg = r.random() < 0.3
    if neg: byx, bxy, rr = -byx, -bxy, -rr
    return Q("Correlation and Regression", PC, f"The two regression coefficients are byx = {byx} and bxy = {bxy}{' (both negative)' if neg else ''}. The correlation coefficient is:", pick(r, f"{rr:.1f}", [f"{-rr:.1f}", f"{byx*bxy:.2f}", f"{(byx+bxy)/2:.2f}", f"{rr+0.1:.1f}"]), f"r = ±√(byx × bxy) = ±√{byx*bxy:.2f}, taking the common sign: {rr:.1f}.")

def c_reg_pred(r):
    a, b, x = r.randint(2, 30), r.choice([0.5, 1.2, 1.5, 2, 2.5, 3]), r.randint(5, 40)
    v = a + b * x
    return Q("Correlation and Regression", PC, f"The regression equation of y on x is y = {a} + {b}x. The estimated y when x = {x} is:", pick(r, fmt(v), [fmt(a * x + b), fmt(b * x), fmt(v + a), fmt((x - a) / b)]), f"y = {a} + {b}×{x} = {fmt(v)}.", "easy")

def c_spearman(r):
    n = r.randint(5, 8); d2 = r.randint(4, 40) * 2
    rr = 1 - 6 * d2 / (n * (n * n - 1))
    return Q("Correlation and Regression", PC, f"For {n} pairs of ranks, Σd² = {d2}. Spearman's rank correlation coefficient is:", pick(r, f"{rr:.2f}", [f"{1-6*d2/(n*n*(n-1)):.2f}", f"{1-d2/(n*(n*n-1)):.2f}", f"{-rr:.2f}", f"{rr+0.1:.2f}"]), f"R = 1 − 6Σd²/[n(n² − 1)] = 1 − {6*d2}/{n*(n*n-1)} = {rr:.2f}.")

def c_index(r):
    k = 3; p0 = [r.randint(5, 40) for _ in range(k)]; p1 = [x + r.randint(1, 15) for x in p0]; q0 = [r.randint(2, 15) for _ in range(k)]; q1 = [x + r.randint(-1, 5) for x in q0]
    kind = r.choice(["simple", "lasp", "paasche"])
    if kind == "simple": v = sum(p1) / sum(p0) * 100; nm = "simple aggregative price index"; ex = f"Σp₁/Σp₀ × 100 = {sum(p1)}/{sum(p0)} × 100 = {v:.2f}."
    elif kind == "lasp": v = sum(a * b for a, b in zip(p1, q0)) / sum(a * b for a, b in zip(p0, q0)) * 100; nm = "Laspeyres' price index"; ex = f"Σp₁q₀/Σp₀q₀ × 100 = {v:.2f}."
    else: v = sum(a * b for a, b in zip(p1, q1)) / sum(a * b for a, b in zip(p0, q1)) * 100; nm = "Paasche's price index"; ex = f"Σp₁q₁/Σp₀q₁ × 100 = {v:.2f}."
    other = sum(a * b for a, b in zip(p1, q1)) / sum(a * b for a, b in zip(p0, q0)) * 100
    rows = "; ".join(f"item {i+1}: p₀={p0[i]}, p₁={p1[i]}, q₀={q0[i]}, q₁={q1[i]}" for i in range(k))
    return Q("Index Numbers", PC, f"Data — {rows}. The {nm} is:", pick(r, f"{v:.2f}", [f"{sum(p0)/sum(p1)*100:.2f}", f"{other:.2f}", f"{v+3:.2f}", f"{v-4:.2f}"]), ex, "adv")

def c_fisher(r):
    L = r.choice([120, 125, 144, 150, 160, 180, 200]); P = r.choice([125, 135, 140, 150, 160, 162])
    v = math.sqrt(L * P)
    return Q("Index Numbers", PC, f"Laspeyres' index = {L} and Paasche's index = {P}. Fisher's ideal index is:", pick(r, f"{v:.2f}", [f"{(L+P)/2:.2f}", f"{2*L*P/(L+P)+1:.2f}", f"{v+2:.2f}", f"{L*P/100:.2f}"]), f"Fisher = √(L × P) = √({L}×{P}) = {v:.2f}.")

C_CONCEPT = [
 ("Statistical Representation of Data", "An ogive is a graph of:", "Cumulative frequencies", ["Simple frequencies", "Class marks only", "Relative frequencies by bars"], "An ogive plots cumulative frequency against class limits."),
 ("Statistical Representation of Data", "A histogram is drawn for:", "A continuous frequency distribution", ["Time series only", "Qualitative data only", "A discrete series of single values only"], "Rectangles on class intervals with no gaps."),
 ("Statistical Representation of Data", "The median of a distribution can be found graphically from:", "Ogives", ["A pie chart", "A bar chart", "A frequency polygon only"], "The x-value where the two ogives meet (or at N/2) gives the median."),
 ("Sampling", "A sampling method in which every unit has an equal chance of selection is:", "Simple random sampling", ["Purposive sampling", "Quota sampling", "Convenience sampling"], "Each unit has the same probability of being chosen."),
 ("Sampling", "Dividing a population into homogeneous groups and sampling from each is:", "Stratified sampling", ["Cluster sampling", "Systematic sampling", "Snowball sampling"], "Strata are internally homogeneous."),
 ("Sampling", "The difference between a sample statistic and the population parameter is called:", "Sampling error", ["Non-sampling error", "Standard deviation", "Bias of the population"], "It arises because only part of the population is studied."),
 ("Measures of Central Tendency", "The sum of deviations of observations from their arithmetic mean is:", "Zero", ["Minimum", "Maximum", "One"], "Σ(x − x̄) = 0 always."),
 ("Measures of Central Tendency", "The sum of squares of deviations is minimum when taken from the:", "Arithmetic mean", ["Median", "Mode", "Geometric mean"], "A property of the arithmetic mean."),
 ("Measures of Central Tendency", "The sum of absolute deviations is minimum when taken from the:", "Median", ["Mean", "Mode", "Harmonic mean"], "A property of the median."),
 ("Measures of Central Tendency", "For positive observations that are not all equal, the correct relation is:", "AM > GM > HM", ["HM > GM > AM", "GM > AM > HM", "AM = GM = HM"], "Equality holds only when all values are equal."),
 ("Measures of Dispersion", "Standard deviation is independent of change of:", "Origin", ["Scale", "Both origin and scale", "Neither"], "Adding a constant does not change SD; multiplying does."),
 ("Theoretical Distributions", "For a Poisson distribution, mean and variance are:", "Equal", ["Mean > variance always", "Mean < variance always", "Mean = 2 × variance"], "Both equal m."),
 ("Theoretical Distributions", "In a normal distribution, mean, median and mode are:", "Equal", ["Mean > median > mode", "Mean < median < mode", "Unrelated"], "The normal curve is symmetric."),
 ("Theoretical Distributions", "For a binomial distribution, mean is always:", "Greater than variance", ["Equal to variance", "Less than variance", "Equal to zero"], "Variance = npq = mean × q, and q < 1."),
 ("Correlation and Regression", "The coefficient of correlation lies between:", "−1 and +1", ["0 and 1", "−∞ and +∞", "0 and ∞"], "Bounds of Pearson's r."),
 ("Correlation and Regression", "If r = 0, the two regression lines are:", "Perpendicular to each other", ["Coincident", "Parallel", "At 45°"], "With r = 0 they are x = x̄ and y = ȳ."),
 ("Correlation and Regression", "If r = ±1, the two regression lines:", "Coincide", ["Are perpendicular", "Are parallel", "Do not exist"], "Perfect correlation gives one line."),
 ("Correlation and Regression", "The two regression lines intersect at:", "(x̄, ȳ)", ["The origin", "(σx, σy)", "(0, ȳ)"], "Both lines pass through the means."),
 ("Index Numbers", "Fisher's index is called 'ideal' because it satisfies:", "Both the time reversal and factor reversal tests", ["Only the time reversal test", "Only the circular test", "No test"], "Laspeyres and Paasche fail both."),
 ("Index Numbers", "Laspeyres' index uses as weights the:", "Base-year quantities", ["Current-year quantities", "Average quantities", "Prices"], "Weights = q₀."),
 ("Probability", "The probability of an impossible event is:", "0", ["1", "0.5", "−1"], "No outcome favours it."),
 ("Probability", "If A and B are mutually exclusive, P(A ∩ B) is:", "0", ["P(A)P(B)", "1", "P(A) + P(B)"], "They cannot occur together."),
]
def c_concept(r):
    ch, q, a, w, ex = r.choice(C_CONCEPT)
    return Q(ch, PC, q, pick(r, a, w), ex, "easy")

C_GENS = [c_mean, c_median, c_empirical, c_combined, c_range, c_sd, c_sd_change, c_cv, c_prob_dice, c_prob_cards, c_prob_coins, c_prob_indep, c_expect, c_binom, c_binom_pk, c_poisson,
          c_normal, c_corr, c_reg_r, c_reg_pred, c_spearman, c_index, c_fisher, c_concept, c_concept, c_concept]

A_CONCEPT = [
 ("Mathematics of Finance", "Money invested at the beginning of each period forms:", "An annuity due", ["An ordinary annuity", "A perpetuity", "A sinking fund"], "Payments at the start of each period."),
 ("Mathematics of Finance", "A fund created by regular deposits to repay a debt or replace an asset is a:", "Sinking fund", ["Perpetuity", "Annuity due", "Reserve fund"], "It accumulates to a target amount."),
 ("Mathematics of Finance", "The present value of a perpetuity of ₹R per period at rate i is:", "R/i", ["R × i", "R(1 + i)", "R/(1 + i)"], "PV = R/i."),
 ("Mathematics of Finance", "The process of finding present value from future value is called:", "Discounting", ["Compounding", "Amortisation", "Annuitisation"], "The reverse of compounding."),
 ("Permutations and Combinations", "The value of 0! is:", "1", ["0", "Not defined", "∞"], "By definition 0! = 1."),
 ("Permutations and Combinations", "ⁿCᵣ is equal to:", "ⁿCₙ₋ᵣ", ["ⁿPᵣ", "ⁿCᵣ₊₁", "r!"], "Choosing r is the same as leaving n − r."),
 ("Sets, Relations and Functions", "A relation that is reflexive, symmetric and transitive is called:", "An equivalence relation", ["An identity relation", "A function", "A universal relation"], "Definition of equivalence relation."),
 ("Sets, Relations and Functions", "A function in which every element of the co-domain has a pre-image is:", "Onto (surjective)", ["One-one only", "Constant", "Identity"], "The range equals the co-domain."),
 ("Linear Inequalities", "The region satisfying x ≥ 0 and y ≥ 0 lies in the:", "First quadrant", ["Second quadrant", "Third quadrant", "Fourth quadrant"], "Both coordinates non-negative."),
 ("Limits and Continuity", "A function f is continuous at x = a if:", "lim f(x) as x → a exists and equals f(a)", ["f(a) is defined only", "The left limit exists only", "f(a) = 0"], "Standard definition."),
 ("Indices and Logarithms", "log (mn) equals:", "log m + log n", ["log m × log n", "log m − log n", "n log m"], "Product rule of logarithms."),
 ("Indices and Logarithms", "The value of log 1 to any base is:", "0", ["1", "The base", "Not defined"], "a⁰ = 1."),
]
def a_concept(r):
    ch, q, a, w, ex = r.choice(A_CONCEPT)
    return Q(ch, PA, q, pick(r, a, w), ex, "easy")
A_GENS += [a_concept, a_concept]

def generate(part, count, seed, seen):
    gens = {PA: A_GENS, PB: B_GENS, PC: C_GENS}[part]; r = random.Random(seed); out = []; tries = 0
    while len(out) < count:
        tries += 1; assert tries < count * 400, (part, len(out))
        g = gens[len(out) % len(gens)] if r.random() < 0.6 else r.choice(gens)
        q = g(r)
        key = q["q"]
        if key in seen: continue
        seen.add(key)
        # shuffle options, keep key
        corr = q["o"][0]; o = q["o"][:]; r.shuffle(o); q["o"] = o; q["a"] = o.index(corr)
        out.append(q)
    return out
