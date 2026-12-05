"""Class 9 Ganita Manjari MCQs — Part I chapters 1-4. Answers computed in code."""
import math, random
from fractions import Fraction as Fr
from ca_qa_gen import pick, fmt, lin

def Q(ch, q, a, wrong, ex, diff="std"):
    return {"chap": ch, "q": q, "a_text": a, "wrong": wrong, "ex": ex, "diff": diff}

def F(x):  # fraction / number text
    x = Fr(x).limit_denominator(100000)
    return str(x.numerator) if x.denominator == 1 else f"{x.numerator}/{x.denominator}"

def P(x, y): return f"({fmt(x)}, {fmt(y)})"
def sq(n):
    """√n in simplest surd form"""
    if n == 0: return "0"
    k = 1
    for i in range(int(math.isqrt(n)), 0, -1):
        if n % (i * i) == 0: k = i; break
    r = n // (k * k)
    if r == 1: return str(k)
    return (f"{k}√{r}" if k > 1 else f"√{r}")

C1 = "Orienting Yourself: The Use of Coordinates"
C2 = "Introduction to Linear Polynomials"
C3 = "The World of Numbers"
C4 = "Exploring Algebraic Identities"

# ---------------- Chapter 1 ----------------
D1 = [
 ("The point where the x-axis and the y-axis intersect is called the:", "Origin", ["Quadrant", "Abscissa", "Vertex"], "The axes meet at the origin O(0, 0).", "easy"),
 ("A point of the form (x, 0) always lies on the:", "x-axis", ["y-axis", "First quadrant", "Line y = x"], "Its y-coordinate is 0.", "easy"),
 ("A point of the form (0, y) always lies on the:", "y-axis", ["x-axis", "Second quadrant", "Origin only"], "Its x-coordinate is 0.", "easy"),
 ("In which quadrant do points have a negative x-coordinate and a positive y-coordinate?", "Quadrant II", ["Quadrant I", "Quadrant III", "Quadrant IV"], "Signs (–, +) belong to Quadrant II.", "easy"),
 ("The signs of the coordinates of a point in Quadrant IV are:", "(+, –)", ["(–, +)", "(–, –)", "(+, +)"], "Right of the y-axis and below the x-axis.", "easy"),
 ("The x-coordinate of a point tells its perpendicular distance from the:", "y-axis", ["x-axis", "origin along a slant", "line y = x"], "x is measured horizontally from the y-axis.", "std"),
 ("(x, y) = (y, x) is true:", "Only when x = y", ["For all x and y", "Only when x = –y", "Never"], "If x ≠ y the ordered pairs differ.", "std"),
 ("The plane formed by the two coordinate axes is called the:", "Cartesian (coordinate) plane", ["Number line", "Polar circle", "Sample space"], "Also called the xy-plane.", "easy"),
 ("The two-dimensional coordinate system was formalised in Europe by:", "René Descartes (1637)", ["Euclid", "Archimedes", "Lambert"], "Following related work of Fermat (1636).", "std"),
 ("Which Indian mathematician formalised zero and negative numbers, making the four-quadrant plane possible?", "Brahmagupta", ["Āryabhaṭa", "Bhāskara II", "Mādhava"], "Brahmagupta (c. 628 CE).", "std"),
 ("In ancient texts, which city marked the central longitude (prime meridian) for Indian astronomers?", "Ujjayinī", ["Pāṭaliputra", "Kāśī", "Takṣaśilā"], "Ujjayinī was the reference meridian in the Siddhāntas.", "std"),
 ("The streets of the Sindhu-Sarasvatī cities were laid in grids roughly how far apart?", "About 10 metres", ["About 1 metre", "About 100 metres", "About 1 kilometre"], "A coordinate system in practice.", "adv"),
 ("Reflecting a point in the y-axis changes:", "Only the sign of the x-coordinate", ["Only the sign of the y-coordinate", "Both signs", "Neither coordinate"], "(x, y) → (–x, y).", "std"),
 ("Reflecting a triangle in an axis changes its:", "Position, but not side lengths", ["Side lengths", "Area", "Angles"], "Reflection preserves lengths.", "std"),
 ("The distance between (x, y₁) and (x, y₂) is:", "|y₂ – y₁|", ["|x – y₁|", "y₁ + y₂", "√(y₁ + y₂)"], "Points on a vertical line.", "std"),
 ("Which theorem gives the distance formula between two points?", "Baudhāyana–Pythagoras theorem", ["Midpoint theorem", "Brahmagupta's formula", "Heron's formula"], "Horizontal and vertical shifts form the legs.", "easy"),
 ("If a point lies on the line through (–5, 0) parallel to the y-axis, its x-coordinate is:", "–5", ["0", "5", "Any number"], "Every point on that line has x = –5.", "std"),
 ("If a system of coordinates had no negative numbers, we could locate points:", "Only in the first quadrant (and on its axes)", ["Everywhere on the plane", "Only on the y-axis", "Only at the origin"], "Negative numbers are needed for the other three quadrants.", "adv"),
 ("A point with coordinates (0, 0) lies in:", "No quadrant (it is the origin)", ["Quadrant I", "Quadrant III", "All quadrants"], "Points on the axes are not in any quadrant.", "std"),
 ("The point (–3, –7) lies in:", "Quadrant III", ["Quadrant II", "Quadrant IV", "Quadrant I"], "Both coordinates negative.", "easy"),
]

def c1_quadrant(r):
    x, y = r.choice([-1, 1]) * r.randint(1, 15), r.choice([-1, 1]) * r.randint(1, 15)
    q = {(1, 1): "Quadrant I", (-1, 1): "Quadrant II", (-1, -1): "Quadrant III", (1, -1): "Quadrant IV"}[(1 if x > 0 else -1, 1 if y > 0 else -1)]
    return Q(C1, f"In which quadrant does the point {P(x, y)} lie?", q, [z for z in ["Quadrant I", "Quadrant II", "Quadrant III", "Quadrant IV"] if z != q], f"x is {'positive' if x>0 else 'negative'} and y is {'positive' if y>0 else 'negative'}.", "easy")

def c1_dist(r):
    a, b = r.choice([(3, 4), (5, 12), (6, 8), (8, 15), (9, 12), (7, 24), (12, 16), (2, 3), (1, 2), (4, 7), (5, 5), (2, 6)])
    x1, y1 = r.randint(-8, 8), r.randint(-8, 8); x2, y2 = x1 + r.choice([-1, 1]) * a, y1 + r.choice([-1, 1]) * b
    d2 = a * a + b * b
    return Q(C1, f"The distance between {P(x1, y1)} and {P(x2, y2)} is:", sq(d2), [sq(d2 + 2), str(a + b), sq(abs(a * a - b * b)) if a != b else sq(2 * d2)], f"√({a}² + {b}²) = √{d2} = {sq(d2)}.")

def c1_mid(r):
    x1, y1, x2, y2 = [r.randint(-12, 12) * 2 for _ in range(4)]
    if (x1, y1) == (x2, y2): x2 += 4
    mx, my = (x1 + x2) // 2, (y1 + y2) // 2
    return Q(C1, f"The midpoint of the segment joining {P(x1, y1)} and {P(x2, y2)} is:", P(mx, my), [P((x2 - x1) // 2, (y2 - y1) // 2), P(my, mx) if mx != my else P(mx + 1, my), P(x1 + x2, y1 + y2)], f"((x₁ + x₂)/2, (y₁ + y₂)/2) = {P(mx, my)}.")

def c1_other_end(r):
    mx, my, x1, y1 = [r.randint(-10, 10) for _ in range(4)]
    bx, by = 2 * mx - x1, 2 * my - y1
    return Q(C1, f"M{P(mx, my)} is the midpoint of A{P(x1, y1)} and B. The coordinates of B are:", P(bx, by), [P((mx + x1) / 2, (my + y1) / 2) if (mx + x1) % 2 == 0 and (my + y1) % 2 == 0 else P(mx + x1, my + y1), P(x1 - mx, y1 - my), P(2 * x1 - mx, 2 * y1 - my)], f"B = (2·{mx} – ({x1}), 2·{my} – ({y1})) = {P(bx, by)}.", "adv")

def c1_reflect(r):
    x, y = r.randint(-9, 9) or 3, r.randint(-9, 9) or -4
    ax = r.choice(["x-axis", "y-axis"])
    ans = P(x, -y) if ax == "x-axis" else P(-x, y)
    return Q(C1, f"The image of the point {P(x, y)} on reflection in the {ax} is:", ans, [P(-x, -y), P(x, -y) if ax == "y-axis" else P(-x, y), P(y, x)], "Reflection in the x-axis changes the sign of y; in the y-axis, the sign of x.")

def c1_axisdist(r):
    x, y = r.choice([-1, 1]) * r.randint(1, 20), r.choice([-1, 1]) * r.randint(1, 20)
    if abs(x) == abs(y): y += 1 if y > 0 else -1
    which = r.choice(["x-axis", "y-axis"])
    v = abs(y) if which == "x-axis" else abs(x)
    return Q(C1, f"The perpendicular distance of the point {P(x, y)} from the {which} is:", f"{v} units", [f"{abs(x) if which=='x-axis' else abs(y)} units", f"{abs(x)+abs(y)} units", f"{-v} units"], f"Distance from the {which} is |{'y' if which=='x-axis' else 'x'}| = {v}.", "easy")

def c1_fourth(r):
    x1, y1 = r.randint(-5, 8), r.randint(-5, 8); w, h = r.randint(2, 7), r.randint(2, 6)
    A, B, Cc = (x1, y1), (x1 + w, y1), (x1 + w, y1 + h)
    D = (x1, y1 + h)
    return Q(C1, f"Three corners of a rectangle are {P(*A)}, {P(*B)} and {P(*Cc)}. The fourth corner is:", P(*D), [P(x1 + w, y1 - h), P(x1 - w, y1 + h), P(x1 + h, y1 + w) if (x1 + h, y1 + w) != D else P(x1, y1 - h)], "Opposite sides of a rectangle are parallel to the axes here.")

def c1_collinear(r):
    a, b = r.choice([(1, 2), (2, 3), (3, 4), (1, -2), (2, -1), (4, 3)]); k = r.choice([2, 3])
    x0, y0 = r.randint(-5, 5), r.randint(-5, 5)
    pts = [(x0, y0), (x0 + a, y0 + b), (x0 + k * a, y0 + k * b)]
    off = r.random() < 0.5
    if off: pts[2] = (pts[2][0], pts[2][1] + 1)
    ans = "Not collinear" if off else "Collinear"
    return Q(C1, f"Are the points {P(*pts[0])}, {P(*pts[1])} and {P(*pts[2])} collinear?", ans, ["Collinear" if off else "Not collinear", "Only if the origin is included", "Cannot be decided"], "Compare the steps: equal ratios of y-change to x-change mean collinear.", "adv")

def c1_circle(r):
    x, y = r.choice([(1, -8), (-4, 7), (-7, -4), (3, 4), (5, 12), (6, 8), (-8, 6), (9, 12)])
    R2 = x * x + y * y
    px, py = r.randint(-9, 9), r.randint(-9, 9)
    d2 = px * px + py * py
    ans = "Inside the circle" if d2 < R2 else ("On the circle" if d2 == R2 else "Outside the circle")
    return Q(C1, f"A circle has centre O(0, 0) and passes through {P(x, y)}. The point {P(px, py)} lies:", ans, [z for z in ["Inside the circle", "On the circle", "Outside the circle", "At the centre"] if z != ans][:3], f"Radius² = {R2}; distance² of the point = {d2}.", "adv")

def c1_square_area(r):
    a, b = r.randint(1, 5), r.randint(1, 5)
    A, B, Cc, Dd = (a, b), (-b, a), (-a, -b), (b, -a)
    area = (a + b) ** 2 + (a - b) ** 2
    return Q(C1, f"ABCD has vertices A{P(*A)}, B{P(*B)}, C{P(*Cc)} and D{P(*Dd)}. It is a square. Its area is:", f"{area} sq. units", [f"{4*area} sq. units", f"{area//2} sq. units", f"{(a+b)**2} sq. units" if (a + b) ** 2 != area else f"{area+1} sq. units"], f"Area = AB² = ({a+b})² + ({b-a})² = {area}.", "adv")

G1 = [c1_quadrant, c1_dist, c1_dist, c1_mid, c1_other_end, c1_reflect, c1_axisdist, c1_fourth, c1_collinear, c1_circle, c1_square_area]

# ---------------- Chapter 2 ----------------
D2 = [
 ("The degree of the polynomial 2x² – 5x + 3 is:", "2", ["1", "3", "5"], "Highest power of x is 2.", "easy"),
 ("A polynomial of degree 1 is called a:", "Linear polynomial", ["Quadratic polynomial", "Cubic polynomial", "Constant polynomial"], "Degree 1 = linear.", "easy"),
 ("The degree of the constant polynomial –9 is:", "0", ["1", "–9", "Not defined"], "–9 = –9x⁰.", "easy"),
 ("In x⁴ – 3x³ + 6x² – 2x + 7, the coefficient of x³ is:", "–3", ["3", "6", "–2"], "The term is –3x³.", "easy"),
 ("In 4z³ + 5z² – 11, the coefficient of z is:", "0", ["4", "5", "–11"], "There is no z term.", "std"),
 ("The constant term of 9x³ + 5x² – 8x – 10 is:", "–10", ["9", "–8", "10"], "The term without a variable.", "easy"),
 ("A linear pattern is a sequence in which:", "The difference between consecutive terms is constant", ["The ratio of consecutive terms is constant", "Terms are squares", "Terms alternate in sign"], "Constant difference.", "easy"),
 ("In y = ax + b, the number a is called the:", "Slope", ["y-intercept", "Constant term", "Degree"], "a measures steepness.", "easy"),
 ("The line y = ax + b cuts the y-axis at:", "(0, b)", ["(b, 0)", "(a, b)", "(0, a)"], "Put x = 0.", "easy"),
 ("Lines with the same slope but different y-intercepts are:", "Parallel", ["Perpendicular", "Coincident", "Intersecting at the origin"], "Equal slopes, different intercepts.", "easy"),
 ("Linear growth is represented by a straight line with:", "Positive slope", ["Negative slope", "Zero slope", "Undefined slope"], "y increases as x increases.", "easy"),
 ("Linear decay is represented by a straight line with:", "Negative slope", ["Positive slope", "Zero slope", "Slope 1"], "y decreases as x increases.", "easy"),
 ("Every line of the form y = ax passes through:", "The origin", ["(1, 0)", "(0, 1)", "(a, 0)"], "When x = 0, y = 0.", "easy"),
 ("Compared with y = x, the line y = 3x is:", "Steeper", ["Less steep", "Parallel", "The same line"], "Slope 3 > 1.", "easy"),
 ("Which of these is a linear polynomial?", "5 – 4y", ["x² + 1", "3z³", "x(10 – x)"], "Highest power 1.", "easy"),
 ("The expression 10x – x² (area of a rectangle made from a 20 cm wire) is a:", "Quadratic polynomial", ["Linear polynomial", "Cubic polynomial", "Constant"], "Highest power 2.", "std"),
 ("All functions f(x) = ax + a (a > 0) have graphs that:", "Pass through (–1, 0)", ["Pass through the origin", "Are parallel to each other", "Have slope 1"], "f(–1) = –a + a = 0.", "adv"),
 ("A polynomial in one variable is also called:", "Univariate polynomial", ["Bivariate polynomial", "Linear equation", "Identity"], "Univariate = one variable.", "easy"),
 ("In the auto fare 15n – 5 (n ≥ 2 km), what does 15 represent?", "Fare per extra km", ["Starting fare", "Total km", "Fixed booking fee"], "It is the slope.", "std"),
 ("In y = 20x + 150 (bill for x GB of data), the number 150 represents:", "The fixed monthly fee", ["Cost per GB", "Total data", "Number of months"], "Value when x = 0.", "std"),
]

def c2_eval(r):
    a, b, c, x = r.randint(1, 9), r.randint(-9, 9), r.randint(-9, 9), r.randint(-4, 5)
    v = a * x * x + b * x + c
    return Q(C2, f"The value of {lin((a,'x²'),(b,'x'),(c,''))} at x = {x} is:", str(v), [str(a * x * x - b * x + c) if b * x != 0 else str(v + 2), str(a * 2 * x + b * x + c), str(v - c + 1)], f"{a}({x})² + ({b})({x}) + ({c}) = {v}.", "easy")

def c2_deg(r):
    n = r.randint(1, 4); terms = [(r.randint(1, 9) * r.choice([-1, 1]), f"x{['','','²','³','⁴'][k]}" if k else "") for k in range(n, -1, -1)]
    terms[0] = (abs(terms[0][0]) or 1, terms[0][1])
    return Q(C2, f"The degree of {lin(*terms)} is:", str(n), [str(n + 1), str(len(terms)), str(n - 1)], f"Highest power of x is {n}.", "easy")

def c2_ages(r):
    k, s, t = r.choice([2, 3, 4]), r.randint(8, 18), r.choice([4, 5, 6, 10])
    m = k * s; tot = s + m + 2 * t
    return Q(C2, f"A mother's age is {k} times her son's age. After {t} years, their ages will add up to {tot} years. The son's present age is:", f"{s} years", [f"{m} years", f"{s+t} years", f"{tot//(k+1)} years" if tot // (k + 1) != s else f"{s+2} years"], f"s + {k}s + {2*t} = {tot} ⇒ s = {s}.")

def c2_ratio(r):
    p, q = r.choice([(2, 5), (3, 7), (4, 9), (3, 5), (2, 7)]); k = r.randint(5, 25); d = (q - p) * k
    return Q(C2, f"Two positive integers are in the ratio {p} : {q} and their difference is {d}. The integers are:", f"{p*k} and {q*k}", [f"{p*d} and {q*d}", f"{p*k+1} and {q*k+1}", f"{q*k} and {(q-p)*k+q*k}"], f"{q}k – {p}k = {d} ⇒ k = {k}.")

def c2_coins(r):
    m, a, b = r.choice([2, 3, 4]), r.choice([1, 2]), r.choice([5, 10]); n = r.randint(4, 15); tot = n * (m * a + b)
    return Q(C2, f"Ruby has {m} times as many ₹{a} coins as ₹{b} coins, worth ₹{tot} in all. How many ₹{b} coins does she have?", str(n), [str(m * n), str(tot // b), str(n + m)], f"{m}n×{a} + n×{b} = {tot} ⇒ n = {n}.")

def c2_rect(r):
    w = r.randint(2, 12); k, c = r.choice([2, 3]), r.randint(1, 5); l = k * w + c; P_ = 2 * (l + w)
    return Q(C2, f"The length of a rectangle is {c} more than {k} times its width, and its perimeter is {P_} cm. Its width is:", f"{w} cm", [f"{l} cm", f"{P_//4} cm" if P_ // 4 != w else f"{w+1} cm", f"{w+c} cm"], f"2({k}w + {c} + w) = {P_} ⇒ w = {w}.")

def c2_nth(r):
    a, d = r.randint(50, 900), r.choice([-1, 1]) * r.randint(5, 60); n = r.randint(3, 20)
    ctx = r.choice(["savings (₹)", "members", "pages left"])
    return Q(C2, f"A quantity starts at {a} and {'increases' if d>0 else 'decreases'} by {abs(d)} every month. Its value after {n} months is:", str(a + d * n), [str(a + d * (n - 1)), str(a - d * n), str(d * n)], f"{a} {'+' if d>0 else '−'} {abs(d)}×{n} = {a+d*n}.", "easy")

def c2_runout(r):
    d = r.choice([5, 8, 12, 15, 20, 25]); n = r.randint(10, 60); a = d * n
    return Q(C2, f"A prepaid balance of ₹{a} reduces by ₹{d} each day. After how many days will it run out?", f"{n} days", [f"{n-1} days", f"{a//10} days" if a // 10 != n else f"{n+5} days", f"{n+1} days"], f"{a} – {d}x = 0 ⇒ x = {n}.", "easy")

def c2_relation(r):
    a, b = r.randint(2, 60), r.randint(50, 500); x1 = r.randint(2, 15); x2 = x1 + r.randint(2, 10)
    y1, y2 = a * x1 + b, a * x2 + b
    return Q(C2, f"A bill y = ax + b is ₹{y1} when x = {x1} and ₹{y2} when x = {x2}. The values of a and b are:", f"a = {a}, b = {b}", [f"a = {b}, b = {a}", f"a = {a+1}, b = {b-x1}", f"a = {y2//x2}, b = 0" if y2 % x2 == 0 and y2 // x2 != a else f"a = {a}, b = {b+a}"], f"a = ({y2} – {y1})/({x2} – {x1}) = {a}; b = {y1} – {a}×{x1} = {b}.")

def c2_slope_int(r):
    k, m, c = r.choice([1, 2, 3, 5]), r.randint(-6, 6) or 2, r.randint(-9, 9)
    A, Cc = k * m, k * c
    return Q(C2, f"For the line {k if k>1 else ''}y = {lin((A,'x'),(Cc,''))}, the slope and y-intercept are:", f"{F(Fr(A,k))} and {F(Fr(Cc,k))}", [f"{A} and {Cc}" if k > 1 else f"{F(Fr(Cc,k))} and {F(Fr(A,k))}", f"{F(Fr(-A,k))} and {F(Fr(Cc,k))}", f"{F(Fr(A,k))} and {F(Fr(-Cc,k))}" if Cc else f"{F(Fr(A,k))} and 1"], f"Divide by {k}: y = {F(Fr(A,k))}x + ({F(Fr(Cc,k))}).")

def c2_through(r):
    a, b = r.choice([-1, 1]) * r.randint(1, 5), r.randint(-6, 6); x1, x2 = r.randint(-3, 2), r.randint(3, 6)
    y1, y2 = a * x1 + b, a * x2 + b
    return Q(C2, f"The linear polynomial p(x) whose graph passes through {P(x1, y1)} and {P(x2, y2)} is:", lin((a, 'x'), (b, '')), [lin((-a, 'x'), (b, '')), lin((a, 'x'), (-b if b else 1, '')), lin((a, 'x'), (b + a, ''))], f"Slope = ({y2} – ({y1}))/({x2} – ({x1})) = {a}; intercept {b}.", "adv")

def c2_pattern(r):
    a, d = r.randint(1, 6), r.randint(2, 6); n = r.randint(8, 30)
    seq = [a + d * i for i in range(4)]
    return Q(C2, f"A tile pattern has {', '.join(map(str, seq))}, … tiles at stages 1, 2, 3, 4. How many tiles are there at stage {n}?", str(a + d * (n - 1)), [str(a + d * n), str(d * n), str(a * n)], f"Stage n has {d}n + ({a-d}) tiles ⇒ {a+d*(n-1)}.")

def c2_hex(r):
    n = r.randint(5, 40); m = 5 * n + 1
    return Q(C2, f"In a growing pattern of hexagons sharing one side, stage n uses 5n + 1 matchsticks. How many matchsticks are used at stage {n}?", str(m), [str(6 * n), str(5 * n), str(m + 5)], f"5×{n} + 1 = {m}.", "easy")

def c2_temp(r):
    c = r.choice([-40, -10, 0, 15, 20, 25, 30, 35, 37, 40, 45, 50, 60, 100])
    f = Fr(9, 5) * c + 32
    return Q(C2, f"Using F = (9/5)C + 32, {c} °C equals:", f"{F(f)} °F", [f"{F(Fr(5,9)*c+32)} °F", f"{F(f+32)} °F" if c else "0 °F", f"{F(Fr(9,5)*(c+32))} °F"], f"(9/5)×{c} + 32 = {F(f)}.")

def c2_twodig(r):
    a, b = r.randint(1, 9), r.randint(1, 9)
    if a == b: b = (a % 9) + 1
    s = 11 * (a + b)
    return Q(C2, f"A two-digit number with digits differing by {abs(a-b)} is added to the number formed by reversing its digits; the sum is {s}. One such number is:", f"{max(a,b)}{min(a,b)}", [f"{a+b}{abs(a-b)}" if a + b < 10 else f"{max(a,b)}{max(a,b)}", f"{max(a,b)+1}{min(a,b)-1}" if min(a, b) > 1 else f"{s}", f"{abs(a-b)}{a+b}" if a + b < 10 else f"{min(a,b)}{min(a,b)}"], f"11(a + b) = {s} ⇒ a + b = {a+b}; with a – b = {abs(a-b)}: {max(a,b)}{min(a,b)} (or its reverse).", "adv")

G2 = [c2_eval, c2_deg, c2_ages, c2_ratio, c2_coins, c2_rect, c2_nth, c2_runout, c2_relation, c2_slope_int, c2_through, c2_pattern, c2_hex, c2_temp, c2_twodig]

# ---------------- Chapter 3 ----------------
D3 = [
 ("The earliest known tally-marked bone with 29 notches (about 35,000 years old) is the:", "Lebombo bone", ["Ishango bone", "Bakhshali manuscript", "Rhind papyrus"], "Found in the Lebombo Mountains.", "std"),
 ("One column of the Ishango bone has groups 11, 13, 17, 19 — these are:", "The primes between 10 and 20", ["Odd squares", "Multiples of 11", "Fibonacci numbers"], "All are prime.", "easy"),
 ("In the Vedas, the name parārdha was given to:", "10¹²", ["10⁵", "10⁷", "10⁵³"], "Powers of 10 were named up to 10¹².", "adv"),
 ("The Bakhshālī manuscript represents zero by a:", "Dot (bindu)", ["Circle with a cross", "Blank space", "Bar"], "Early written zero.", "std"),
 ("Brahmagupta's Brāhmasphuṭasiddhānta (628 CE) defined zero as:", "a – a", ["a + a", "a ÷ a", "a × 1"], "A number subtracted from itself.", "std"),
 ("Brahmagupta called positive numbers 'fortunes' (dhana) and negative numbers:", "Debts (ṛiṇa)", ["Voids (śhūnya)", "Gains (lābha)", "Parts (bhāga)"], "Debts are negative.", "easy"),
 ("By Brahmagupta's rules, the product of two debts is:", "A fortune", ["A debt", "Zero", "Undefined"], "(–) × (–) = (+).", "easy"),
 ("The symbol ℤ for integers comes from the German word:", "Zahlen", ["Zero", "Zeichen", "Zeit"], "Zahlen = numbers.", "std"),
 ("Natural numbers are NOT closed under:", "Subtraction", ["Addition", "Multiplication", "Counting"], "3 – 5 is not natural.", "easy"),
 ("A rational number is any number of the form p/q where p, q are integers and:", "q ≠ 0", ["p ≠ 0", "p > q", "q = 1"], "Division by zero is undefined.", "easy"),
 ("Rational numbers are closed under division except:", "Division by zero", ["Division by 1", "Division by negatives", "Division of fractions"], "Cannot divide by 0.", "std"),
 ("Between any two rational numbers there is always another rational number. This property is called:", "Density", ["Closure", "Commutativity", "Completeness"], "Take the average.", "easy"),
 ("The first proof that √2 is irrational is credited to:", "Hippasus", ["Euclid", "Lambert", "Archimedes"], "A Pythagorean, by contradiction.", "std"),
 ("The method used to prove √2 irrational is:", "Proof by contradiction", ["Direct computation", "Mathematical induction", "Proof by example"], "Assume rational, reach a contradiction.", "easy"),
 ("Āryabhaṭa's value of π, 3927/1250, was called:", "Āsanna (approximate)", ["Exact", "Śhūnya", "Parārdha"], "He knew it was approximate.", "std"),
 ("π was proved irrational by:", "Johann Lambert in 1761", ["Āryabhaṭa in 499", "Mādhava in the 14th century", "Euler in 1737"], "Lambert, 1761.", "std"),
 ("Mādhava of Sangamagrama found that π equals:", "4(1 – 1/3 + 1/5 – 1/7 + …)", ["22/7 exactly", "3.1416 exactly", "√10"], "An infinite series.", "std"),
 ("A rational number p/q (lowest terms) has a terminating decimal exactly when q has:", "No prime factors other than 2 and 5", ["Only odd factors", "Only the factor 3", "At least one factor 7"], "Then q divides a power of 10.", "std"),
 ("The decimal expansion of an irrational number is:", "Non-terminating and non-repeating", ["Terminating", "Non-terminating and repeating", "Always ending in 0"], "No repeating block.", "easy"),
 ("0.999… (9 repeating) is equal to:", "1", ["Slightly less than 1", "0.9", "Not a number"], "x = 0.9̄ ⇒ 10x – x = 9 ⇒ x = 1.", "std"),
 ("The repeating block of 1/7 is the cyclic number:", "142857", ["714285", "076923", "123456"], "1/7 = 0.142857…", "easy"),
 ("The union of rational and irrational numbers is the set of:", "Real numbers", ["Integers", "Natural numbers", "Imaginary numbers"], "ℝ = ℚ ∪ irrationals.", "easy"),
 ("Which of these is irrational?", "√12", ["√81", "0.333…", "0.12345 12345…"], "12 is not a perfect square.", "easy"),
 ("The number 1.0100100010000… (pattern of growing zeros) is:", "Irrational", ["Rational", "An integer", "Terminating"], "It never repeats a fixed block.", "std"),
 ("When dividing by 7 in long division, the possible non-zero remainders are 1 to 6, so the decimal of 1/7:", "Must repeat", ["Must terminate", "Is irrational", "Has exactly 7 digits"], "A remainder repeats.", "std"),
 ("If a and b are non-zero rationals with a + 1/b = 0, then ab is:", "Negative (ab = –1)", ["Positive", "Zero", "Undefined"], "a = –1/b ⇒ ab = –1.", "adv"),
 ("If rationals x, y, z satisfy x + y + z = 0 and xy + yz + zx = 0, then:", "x = y = z = 0", ["x = y = z = 1", "Only x = 0", "No such numbers exist"], "x² + y² + z² = 0.", "adv"),
 ("The hypotenuses in the square-root spiral are:", "√2, √3, √4, √5, …", ["1, 2, 3, 4, …", "2, 4, 8, 16, …", "√2, 2√2, 3√2, …"], "Each step adds 1 to the square.", "std"),
 ("√(–1) cannot be placed on the real number line; it is called:", "An imaginary number i", ["Zero", "An irrational number", "A rational number"], "No real square equals –1.", "easy"),
 ("On counting finger joints with the thumb, one hand gives a count of:", "12", ["10", "5", "15"], "4 fingers × 3 joints.", "easy"),
]

def c3_int(r):
    a, b = r.randint(-25, 25), r.randint(-25, 25)
    op = r.choice(["×", "–", "+"])
    v = a * b if op == "×" else (a - b if op == "–" else a + b)
    return Q(C3, f"Using Brahmagupta's rules, ({a}) {op} ({b}) =", str(v), [str(-v) if v else "1", str(a + b if op != "+" else a - b), str(abs(a) * abs(b) if op == "×" and v < 0 else v + 1)], f"Result = {v}.", "easy")

def c3_temp(r):
    t, d = r.randint(-5, 20), r.randint(5, 30)
    return Q(C3, f"The temperature at noon is {t} °C and drops by {d} °C by midnight. The midnight temperature is:", f"{t-d} °C", [f"{t+d} °C", f"{d-t} °C", f"{-(t+d)} °C" if t + d else "1 °C"], f"{t} – {d} = {t-d}.", "easy")

def c3_frac(r):
    a, b = Fr(r.randint(-9, 9) or 1, r.randint(2, 12)), Fr(r.randint(-9, 9) or 1, r.randint(2, 12))
    op = r.choice(["+", "–", "×", "÷"])
    v = a + b if op == "+" else a - b if op == "–" else a * b if op == "×" else a / b
    return Q(C3, f"({F(a)}) {op} ({F(b)}) =", F(v), [F(a - b if op == "+" else a + b if op == "–" else a / b if op == "×" else a * b), F(-v) if v else "1", F(Fr(a.numerator + b.numerator, a.denominator + b.denominator)) if a.denominator + b.denominator else "0"], f"Answer = {F(v)}.")

def c3_term(r):
    q = r.choice([8, 16, 20, 25, 40, 50, 125, 250, 3, 6, 7, 9, 11, 12, 15, 30, 21, 13, 24, 80])
    p = r.randint(1, 3 * q)
    while math.gcd(p, q) != 1: p += 1
    m = q
    for f in (2, 5):
        while m % f == 0: m //= f
    ans = "Terminating" if m == 1 else "Non-terminating repeating"
    return Q(C3, f"Without dividing, the decimal expansion of {p}/{q} is:", ans, ["Non-terminating repeating" if m == 1 else "Terminating", "Non-terminating non-repeating", "Cannot be decided"], f"{q} = {'only 2s and 5s' if m==1 else 'has a prime factor other than 2 and 5'}.", "easy")

def c3_places(r):
    a, b = r.randint(0, 5), r.randint(0, 5)
    if a == b == 0: a = 2
    q = 2 ** a * 5 ** b; p = r.randint(1, q * 3)
    while math.gcd(p, q) != 1: p += 1
    return Q(C3, f"A rational number in lowest form has denominator 2^{a} × 5^{b}. Its decimal expansion terminates after how many decimal places?", str(max(a, b)), [str(a + b) if a + b != max(a, b) else str(max(a, b) + 1), str(min(a, b)) if min(a, b) != max(a, b) else str(max(a, b) - 1), str(q)], f"Multiply to get 10^{max(a,b)} in the denominator.", "adv")

def c3_pure(r):
    blk = r.choice(["3", "6", "45", "27", "18", "142857", "12", "81", "7", "5", "36", "123"])
    n = len(blk); v = Fr(int(blk), 10 ** n - 1)
    return Q(C3, f"The repeating decimal 0.{blk}{blk}{blk}… (block '{blk}' repeating) as p/q in lowest terms is:", F(v), [F(Fr(int(blk), 10 ** n)), F(Fr(int(blk), 10 ** n - 1) + Fr(1, 10 ** n - 1)), F(Fr(int(blk), 10 ** (n + 1) - 1))], f"x = 0.{blk}… ⇒ (10^{n} – 1)x = {blk} ⇒ x = {F(v)}.")

def c3_mixed(r):
    i, nr, rp = r.randint(0, 3), str(r.randint(1, 9)), str(r.randint(1, 9))
    if nr == rp: rp = str((int(rp) % 9) + 1)
    s = f"{i}.{nr}{rp}{rp}{rp}…"
    v = Fr(int(f"{i}{nr}{rp}") - int(f"{i}{nr}"), 90)
    return Q(C3, f"Express {s} (only '{rp}' repeating) as p/q:", F(v), [F(Fr(int(f'{i}{nr}{rp}'), 100)), F(Fr(int(f'{i}{nr}{rp}') - int(f'{i}{nr}'), 99)), F(v + Fr(1, 90))], f"100x – 10x = {i}{nr}{rp}.{rp}… – {i}{nr}.{rp}… ⇒ 90x = {int(f'{i}{nr}{rp}')-int(f'{i}{nr}')}.", "adv")

def c3_dec(r):
    p, q = r.choice([(3, 8), (7, 20), (13, 250), (3, 50), (9, 16), (5, 32), (11, 40), (17, 25), (1, 16), (7, 125)])
    v = p / q
    s = f"{v:.6f}".rstrip("0")
    return Q(C3, f"The decimal form of {p}/{q} is:", s, [f"{p/q*10:.6f}".rstrip("0"), f"{q/p:.4f}".rstrip("0"), f"0.{p}{q}"], f"{p} ÷ {q} = {s}.", "easy")

def c3_between(r):
    a, b = r.randint(-5, 5), None
    b = a + 1
    k = r.choice([2, 4, 5, 10])
    m = Fr(2 * a + 1, 2)
    return Q(C3, f"A rational number lying between {a} and {b} is:", F(m), [F(Fr(b + 1, 1)), F(Fr(a - 1, 2)) if Fr(a - 1, 2) < a else F(Fr(a - 1)), F(Fr(b, 1) + Fr(1, k))], f"The average ({a} + {b})/2 = {F(m)} lies between them.", "easy")

def c3_abs(r):
    a, b = Fr(r.randint(-20, 20), r.choice([1, 2, 3, 4])), Fr(r.randint(-20, 20), r.choice([1, 2, 3, 4]))
    if a == b: b += 1
    return Q(C3, f"The distance between {F(a)} and {F(b)} on the number line is:", F(abs(a - b)), [F(abs(a) + abs(b)) if abs(a) + abs(b) != abs(a - b) else F(abs(a - b) + 1), F(abs(abs(a) - abs(b))) if abs(abs(a) - abs(b)) != abs(a - b) else F(abs(a - b) + 2), F(a + b) if a + b != abs(a - b) else F(abs(a - b) + 3)], f"|{F(a)} – ({F(b)})| = {F(abs(a-b))}.", "std")

def c3_kurta(r):
    each = Fr(r.choice([9, 7, 5, 11]), 4); n = r.randint(3, 9); rem = Fr(r.randint(0, 3), 4)
    tot = each * n + (rem if rem < each else 0)
    mixed = lambda f: f"{f.numerator//f.denominator} {F(f - f.numerator//f.denominator)}" if f.denominator != 1 and f > 1 else F(f)
    return Q(C3, f"A tailor has {mixed(tot)} m of silk. Each kurta needs {mixed(each)} m. How many complete kurtas can he make?", str(n), [str(n + 1), str(int(tot)), str(n - 1)], f"{F(tot)} ÷ {F(each)} = {F(tot/each)} ⇒ {n} complete kurtas.", "std")

def c3_irr(r):
    n = r.choice([2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 15, 18, 20, 4, 9, 16, 25, 36, 49, 64, 81, 100])
    isq = math.isqrt(n) ** 2 == n
    return Q(C3, f"√{n} is:", "Rational" if isq else "Irrational", ["Irrational" if isq else "Rational", "Neither rational nor irrational", "Imaginary"], f"{n} is {'a' if isq else 'not a'} perfect square.", "easy")

G3 = [c3_int, c3_temp, c3_frac, c3_frac, c3_term, c3_places, c3_pure, c3_mixed, c3_dec, c3_between, c3_abs, c3_kurta, c3_irr]

# ---------------- Chapter 4 ----------------
D4 = [
 ("An algebraic identity is an equation that is true:", "For all values of its variables", ["For exactly one value", "Only for positive values", "Only for integers"], "Unlike an ordinary equation.", "easy"),
 ("x² – 1 = 24 is an equation, not an identity, because it holds only for:", "x = 5 or x = –5", ["All x", "No x", "x = 24"], "It is not true for every x.", "easy"),
 ("(a + b)² – (a² + b²) equals:", "2ab", ["0", "ab", "a² b²"], "The middle term decides which is larger.", "easy"),
 ("(a + b)² < a² + b² exactly when:", "ab < 0", ["ab > 0", "a = b", "a + b > 0"], "Since (a + b)² – (a² + b²) = 2ab.", "std"),
 ("For any three consecutive squares, smallest + largest – 2 × middle always equals:", "2", ["0", "1", "4"], "(n – 1)² + (n + 1)² – 2n² = 2.", "std"),
 ("Śrīdharāchārya (750 CE) used which identity to compute squares quickly?", "a² = (a + b)(a – b) + b²", ["(a + b)³ = a³ + 3a²b + 3ab² + b³", "x³ + y³ = (x + y)(x² – xy + y²)", "(a – b)² = a² + b² – 2ab"], "55² = 60 × 50 + 25.", "std"),
 ("A cube of edge (a + b) splits into 2 cubes and how many cuboids?", "6", ["3", "4", "8"], "3 of a²b and 3 of ab².", "std"),
 ("In (a – b)³ = a³ – 3a²b + 3ab² – b³, the signs of the terms:", "Alternate", ["Are all positive", "Are all negative", "Are + + – –"], "Two positive, two negative, alternately.", "easy"),
 ("x – y is a factor of:", "xⁿ – yⁿ for every natural number n", ["Only x² – y²", "x² + y²", "x³ + y³"], "x – y divides x² – y², x³ – y³, x⁴ – y⁴, …", "adv"),
 ("x³ + y³ + z³ – 3xyz equals:", "(x + y + z)(x² + y² + z² – xy – yz – zx)", ["(x + y + z)³", "(x + y + z)(x² + y² + z²)", "(x – y – z)(x² + y² + z²)"], "Standard identity.", "std"),
 ("x³ – y³ equals:", "(x – y)(x² + xy + y²)", ["(x – y)(x² – xy + y²)", "(x – y)³", "(x + y)(x² – xy + y²)"], "Multiply out to check.", "easy"),
 ("x³ + y³ equals:", "(x + y)(x² – xy + y²)", ["(x + y)(x² + xy + y²)", "(x + y)³", "(x – y)(x² + xy + y²)"], "Multiply out to check.", "easy"),
 ("If x + y + z = 0, then x³ + y³ + z³ equals:", "3xyz", ["0", "xyz", "(x + y + z)³"], "From the identity for x³ + y³ + z³ – 3xyz.", "std"),
 ("n³ – n is always divisible by 6 for natural n because it equals:", "(n – 1)n(n + 1)", ["n(n² + 1)", "(n – 1)²(n + 1)", "n²(n – 1)"], "Product of three consecutive integers.", "adv"),
 ("In algebra tiles, x² + 7x + 12 is arranged as a rectangle of sides:", "x + 3 and x + 4", ["x + 2 and x + 6", "x + 1 and x + 12", "x + 7 and x + 12"], "7x is split as 3x + 4x.", "easy"),
 ("(px + a)(qx + b) = pqx² + (___)x + ab. The blank is:", "pb + qa", ["pa + qb", "p + q", "ab"], "Distributive property.", "std"),
 ("James writes (a – b)²(a + b) = (a² – 2ab + b²)(a + b); Reshma writes (a – b)(a² – b²). Who is correct?", "Both", ["Only James", "Only Reshma", "Neither"], "Both give a³ – a²b – ab² + b³.", "std"),
 ("A rational expression can be simplified by cancelling a common factor only if that factor is:", "Not equal to zero", ["Positive", "An integer", "Linear"], "Cannot divide by zero.", "easy"),
 ("If both x – 2 and x – 1/2 are factors of px² + 5x + r, then:", "p = r", ["p = –r", "p + r = 5", "p = 2r"], "Product of roots = r/p = 1.", "adv"),
 ("If a + b + c = 5 and ab + bc + ca = 10, then a³ + b³ + c³ – 3abc equals:", "–25", ["25", "125", "–125"], "a² + b² + c² = 25 – 20 = 5; 5(5 – 10) = –25.", "adv"),
]

def c4_sq(r):
    n = r.choice(list(range(21, 99)) + list(range(101, 120)) + [195, 198, 199, 201, 205, 299, 301, 995, 1004, 1104, 1120])
    return Q(C4, f"Using a suitable identity, {n}² equals:", f"{n*n:,}".replace(",", ""), [str(n * n + 2 * n), str(n * n - n), str(n * n + 100)], f"{n}² = {n*n}.", "easy")

def c4_prod(r):
    m = r.choice([20, 30, 40, 50, 60, 100, 200]); d = r.randint(1, 9)
    return Q(C4, f"Using (a + b)(a – b) = a² – b², {m+d} × {m-d} equals:", str(m * m - d * d), [str(m * m + d * d), str(m * m - 2 * d), str((m + d) * (m - d) + d)], f"{m}² – {d}² = {m*m} – {d*d} = {m*m-d*d}.", "easy")

def c4_expand2(r):
    a, b = r.randint(1, 9), r.choice([-1, 1]) * r.randint(1, 9)
    return Q(C4, f"(" + lin((a, 'x'), (b, 'y')) + ")² =", lin((a * a, 'x²'), (2 * a * b, 'xy'), (b * b, 'y²')), [lin((a * a, 'x²'), (b * b, 'y²')), lin((a * a, 'x²'), (a * b, 'xy'), (b * b, 'y²')), lin((a * a, 'x²'), (-2 * a * b, 'xy'), (b * b, 'y²'))], "(a + b)² = a² + 2ab + b².", "easy")

def c4_factor_sq(r):
    a, b = r.randint(1, 9), r.choice([-1, 1]) * r.randint(1, 9)
    while math.gcd(a, abs(b)) != 1 or a == abs(b): a, b = r.randint(1, 9), r.choice([-1, 1]) * r.randint(1, 9)
    k = r.choice([1, 1, 2, 3])
    expr = lin((k * a * a, 'x²'), (k * 2 * a * b, 'xy'), (k * b * b, 'y²'))
    ans = (f"{k}" if k > 1 else "") + "(" + lin((a, 'x'), (b, 'y')) + ")²"
    wrong = [(f"{k}" if k > 1 else "") + "(" + lin((a, 'x'), (-b, 'y')) + ")²", "(" + lin((b, 'x'), (a, 'y')) + ")²", "(" + lin((a, 'x'), (b, 'y')) + ")(" + lin((a, 'x'), (-b, 'y')) + ")"]
    return Q(C4, f"Factorise completely: {expr}", ans, wrong, "Perfect-square trinomial (after taking out the common factor).")

def c4_split(r):
    p, q = r.sample([x for x in range(-9, 10) if x], 2)
    while p + q == 0: q = r.choice([x for x in range(-9, 10) if x and x != p])
    s, pr = p + q, p * q
    expr = lin((1, 'x²'), (s, 'x'), (pr, ''))
    f = lambda u: "(" + lin((1, 'x'), (u, '')) + ")"
    return Q(C4, f"Factorise: {expr}", f(p) + f(q), [f(-p) + f(-q), f(p) + f(-q) if p != -q else f(p + 1) + f(q), f(s) + f(1) if s not in (0, -1) and pr != s else f(p + 1) + f(q - 1)], f"Need a + b = {s}, ab = {pr}: {p} and {q}.")

def c4_split2(r):
    a, c = r.choice([(2, 3), (3, 2), (2, 5), (5, 2), (3, 4), (2, 1), (3, 1)]); b, d = r.choice([-1, 1]) * r.randint(1, 5), r.choice([-1, 1]) * r.randint(1, 5)
    while math.gcd(a, abs(b)) != 1 or math.gcd(c, abs(d)) != 1 or a * d + b * c == 0 or Fr(b, a) == Fr(d, c):
        b, d = r.choice([-1, 1]) * r.randint(1, 5), r.choice([-1, 1]) * r.randint(1, 5)
    expr = lin((a * c, 'x²'), (a * d + b * c, 'x'), (b * d, ''))
    f = lambda m, n: "(" + lin((m, 'x'), (n, '')) + ")"
    return Q(C4, f"Factorise: {expr}", f(a, b) + f(c, d), [f(a, -b) + f(c, -d), f(a, -d) + f(c, -b), f(a, d) + f(c, b), f(a * c, b) + f(1, d), f(a, b + 1) + f(c, d), f(a, b) + f(c, d + 1)], f"Split the middle term; ({a}x)({c}x) and ({b})({d}).", "adv")

def c4_cube(r):
    a = r.choice([101, 102, 99, 98, 103, 97, 201, 199, 11, 12, 21, 19, 1001, 999, 105, 95, 147, 127])
    return Q(C4, f"Using (a ± b)³, {a}³ equals:", str(a ** 3), [str(a ** 3 + 3 * a), str(a ** 3 - a * a), str(a ** 3 + 300)], f"{a}³ = {a**3}.", "std")

def c4_sum_cubes(r):
    x, y, z = r.sample(range(1, 9), 3)
    s, p, q2 = x + y + z, x * y * z, x * x + y * y + z * z
    return Q(C4, f"Three numbers have sum {s}, product {p} and sum of squares {q2}. The sum of their cubes is:", str(x ** 3 + y ** 3 + z ** 3), [str(s ** 3), str(3 * p + q2), str(s * q2)], f"xy + yz + zx = ({s}² – {q2})/2 = {(s*s-q2)//2}; cubes = s(q – (xy+yz+zx)) + 3xyz = {x**3+y**3+z**3}.", "adv")

def c4_xinv(r):
    k = r.randint(2, 7); v = Fr(k * k + 1, k)
    return Q(C4, f"If x + 1/x = {F(v)}, one value of x is:", str(k), [str(k + 1), F(v), str(k * k)], f"x = {k} or 1/{k}.", "adv")

def c4_rect(r):
    p, q = r.sample(range(1, 10), 2)
    s, pr = p + q, p * q
    return Q(C4, f"A rectangle is made from one x² tile, {s} x-tiles and {pr} unit tiles. Its sides are:", f"x + {min(p,q)} and x + {max(p,q)}", [f"x + {s} and x + {pr}", f"x + 1 and x + {pr}" if pr != max(p, q) and s != 1 + pr else f"x + {s} and x", f"x + {min(p,q)+1} and x + {max(p,q)-1}" if (min(p,q)+1)*(max(p,q)-1) != pr else f"x + {pr} and x + 1"], f"Need a + b = {s}, ab = {pr}.")

def c4_pool(r):
    b, d = r.randint(4, 20), r.choice([2, 3, 4, 5, 6])
    l = b + d; A = l * b
    return Q(C4, f"A rectangular pool's breadth is {d} m less than its length and its area is {A} m². Its length is:", f"{l} m", [f"{b} m", f"{A//d} m" if A // d != l else f"{l+d} m", f"{l+1} m"], f"x(x – {d}) = {A} ⇒ (x – {l})(x + {b}) = 0 ⇒ x = {l}.")

def c4_path(r):
    a = r.choice([20, 30, 40, 50, 60]); s = r.randint(1, 5)
    v = (a + 2 * s) ** 2 - a * a
    return Q(C4, f"A square ground of side {a} m has a path of width {s} m all around it (outside). The area of the path is:", f"{v} m²", [f"{4*a*s} m²", f"{(a+s)**2-a*a} m²", f"{a*a-(a-2*s)**2} m²"], f"({a} + 2×{s})² – {a}² = {v}.")

G4 = [c4_sq, c4_prod, c4_expand2, c4_factor_sq, c4_split, c4_split2, c4_cube, c4_sum_cubes, c4_xinv, c4_rect, c4_pool, c4_path]

CHAPTERS_A = [(C1, D1, G1), (C2, D2, G2), (C3, D3, G3), (C4, D4, G4)]
