"""Class 9 Ganita Manjari MCQs — Part I chapters 5-8."""
import math, random
from fractions import Fraction as Fr
from ca_qa_gen import fmt, lin
from gm9_a import Q, F, sq

C5 = "I’m Up and Down, and Round and Round"
C6 = "Measuring Space: Perimeter and Area"
C7 = "The Mathematics of Maybe: Introduction to Probability"
C8 = "Predicting What Comes Next: Exploring Sequences and Progressions"

def r2(x): return f"{x:.2f}".rstrip("0").rstrip(".")
def ordn(n): return f"{n}{'th' if 10 <= n % 100 <= 20 else {1: 'st', 2: 'nd', 3: 'rd'}.get(n % 10, 'th')}"

# ---------------- Chapter 5: Circles ----------------
D5 = [
 ("A circle is the locus of points in a plane that are:", "At a fixed distance from a fixed point", ["Equidistant from two fixed points", "On a fixed line", "Inside a square"], "Definition of a circle.", "easy"),
 ("The longest chord of a circle is its:", "Diameter", ["Radius", "Arc", "Tangent"], "The diameter passes through the centre.", "easy"),
 ("How many lines of reflection symmetry does a circle have?", "Infinitely many (every diameter)", ["One", "Two", "Four"], "Every diameter is a line of symmetry.", "easy"),
 ("The locus of points equidistant from two points A and B is:", "The perpendicular bisector of AB", ["The circle with diameter AB", "The line AB", "The midpoint of AB only"], "Every such point lies on it and vice-versa.", "std"),
 ("How many circles pass through two given points?", "Infinitely many", ["Exactly one", "Exactly two", "None"], "Centres lie on the perpendicular bisector.", "easy"),
 ("The smallest circle through two points A and B has radius:", "AB/2", ["AB", "2AB", "There is no smallest"], "AB is then a diameter.", "std"),
 ("Through three collinear points, the number of circles that can be drawn is:", "0", ["1", "2", "Infinitely many"], "Their perpendicular bisectors are parallel.", "std"),
 ("Through three non-collinear points, the number of circles is:", "Exactly one", ["None", "Two", "Infinitely many"], "Theorem 1: a unique circle.", "easy"),
 ("The circumcentre of a triangle is the point where:", "The perpendicular bisectors of the sides meet", ["The medians meet", "The angle bisectors meet", "The altitudes meet"], "It is equidistant from the vertices.", "easy"),
 ("For an obtuse-angled triangle, the circumcentre lies:", "Outside the triangle", ["Inside the triangle", "On the longest side", "At a vertex"], "Acute: inside; right: on hypotenuse.", "std"),
 ("For a right-angled triangle, the circumcentre lies:", "At the midpoint of the hypotenuse", ["Inside the triangle", "At the right-angle vertex", "Outside the triangle"], "The hypotenuse is a diameter.", "std"),
 ("Equal chords of a circle subtend equal angles at the centre. This is proved using:", "SSS congruence", ["AAA similarity", "RHS congruence only", "The midpoint theorem"], "Radii and equal chords give SSS.", "std"),
 ("The line joining the centre to the midpoint of a chord is:", "Perpendicular to the chord", ["Parallel to the chord", "Equal to the chord", "Half the radius"], "Theorem 4.", "easy"),
 ("The perpendicular from the centre of a circle to a chord:", "Bisects the chord", ["Trisects the chord", "Is equal to the radius", "Is parallel to a diameter"], "Theorem 5.", "easy"),
 ("Of two unequal chords of a circle, the longer chord is:", "Nearer to the centre", ["Farther from the centre", "At the same distance", "Always a diameter"], "Theorem 8.", "easy"),
 ("The angle subtended by an arc at the centre is ______ the angle it subtends at any point on the remaining part of the circle.", "Double", ["Half", "Equal to", "Three times"], "Theorem 9.", "easy"),
 ("The angle in a semicircle is:", "90°", ["180°", "45°", "60°"], "Half of the straight angle at the centre.", "easy"),
 ("Angles in the same segment of a circle are:", "Equal", ["Supplementary", "Complementary", "Always 90°"], "Each is half the central angle.", "easy"),
 ("The sum of either pair of opposite angles of a cyclic quadrilateral is:", "180°", ["90°", "360°", "270°"], "Theorem 11.", "easy"),
 ("If a pair of opposite angles of a quadrilateral is supplementary, the quadrilateral is:", "Cyclic", ["A rectangle", "A parallelogram", "A kite"], "Theorem 12 (converse).", "std"),
 ("The only parallelogram that can be inscribed in a circle is a:", "Rectangle", ["Rhombus that is not a square", "Any parallelogram", "Kite"], "Opposite angles must be equal and supplementary, so 90°.", "std"),
 ("The exterior angle of a cyclic quadrilateral equals the:", "Interior opposite angle", ["Adjacent interior angle", "Sum of all angles", "Central angle"], "Both are supplementary to the same angle.", "std"),
 ("The midpoints of all chords of a fixed length in a circle lie on:", "A circle concentric with the given circle", ["A straight line", "The circumference", "A square"], "They are all at the same distance from the centre.", "adv"),
 ("The shortest chord through a point A inside a circle (centre O) is the one:", "Perpendicular to OA", ["Passing through O", "Parallel to OA", "Making 45° with OA"], "It is the farthest such chord from the centre.", "adv"),
 ("A regular hexagon is inscribed in a circle of radius r. Its side is:", "r", ["2r", "r/2", "r√3"], "Six equilateral triangles meet at the centre.", "std"),
 ("The distance of each side of a regular hexagon inscribed in a circle of radius r from the centre is:", "r√3/2", ["r/2", "r", "r√2"], "Altitude of an equilateral triangle of side r.", "adv"),
 ("Cave paintings with circles, triangles and squares are found at:", "Gudahandi, Odisha", ["Bhimbetka only", "Ajanta", "Hampi"], "Mentioned in the chapter introduction.", "adv"),
 ("A circle has rotational symmetry:", "For every angle about its centre", ["Only for 180°", "Only for 90°", "For no angle"], "A rotating wheel looks the same at all times.", "easy"),
]

def c5_chord(r):
    rr, d = r.choice([(5, 3), (5, 4), (13, 5), (13, 12), (10, 6), (10, 8), (15, 9), (15, 12), (25, 7), (25, 24), (17, 8), (17, 15), (26, 10), (20, 12)])
    L = 2 * int(math.isqrt(rr * rr - d * d))
    return Q(C5, f"A chord of a circle of radius {rr} cm is at a distance of {d} cm from the centre. Its length is:", f"{L} cm", [f"{L//2} cm", f"{2*(rr-d)} cm", f"{rr+d} cm" if rr + d != L else f"{L+2} cm"], f"2√({rr}² – {d}²) = {L}.")

def c5_dist(r):
    rr, h = r.choice([(5, 3), (5, 4), (13, 5), (13, 12), (10, 6), (10, 8), (15, 9), (15, 12), (25, 7), (25, 24), (17, 8), (17, 15)])
    d = int(math.isqrt(rr * rr - h * h))
    return Q(C5, f"A chord of length {2*h} cm is drawn in a circle of diameter {2*rr} cm. Its distance from the centre is:", f"{d} cm", [f"{rr-h} cm" if rr - h != d else f"{d+1} cm", f"{h} cm", f"{2*d} cm"], f"√({rr}² – {h}²) = {d}.")

def c5_radius(r):
    h, d = r.choice([(8, 6), (4, 3), (12, 5), (12, 9), (24, 7), (15, 8), (6, 8), (5, 12)])
    R = int(math.isqrt(h * h + d * d))
    return Q(C5, f"A chord of length {2*h} cm is {d} cm from the centre. The radius of the circle is:", f"{R} cm", [f"{h+d} cm", f"{2*h} cm", f"{R+1} cm"], f"√({h}² + {d}²) = {R}.")

def c5_inscribed(r):
    c = r.choice(range(20, 170, 2))
    return Q(C5, f"An arc subtends {c}° at the centre. The angle it subtends at a point on the remaining part of the circle is:", f"{c//2}°", [f"{c}°", f"{2*c}°" if 2 * c < 360 else f"{c+10}°", f"{180-c}°" if 180 - c != c // 2 else f"{c//2+5}°"], "Half the central angle.", "easy")

def c5_central(r):
    a = r.randint(15, 85)
    return Q(C5, f"An angle in the major segment, subtended by a chord AB, is {a}°. The angle AOB at the centre (minor arc) is:", f"{2*a}°", [f"{a}°", f"{180-a}°" if 180 - a != 2 * a else f"{a+30}°", f"{360-2*a}°"], "Central angle = 2 × inscribed angle.", "easy")

def c5_cyclic(r):
    a = r.randint(40, 140)
    return Q(C5, f"In cyclic quadrilateral ABCD, ∠A = {a}°. Then ∠C =", f"{180-a}°", [f"{a}°" if a != 90 else "180°", f"{360-a}°", f"{90-a//2}°"], "Opposite angles are supplementary.", "easy")

def c5_cyclic_x(r):
    p, q, s, t = r.choice([2, 3, 4]), r.randint(-20, 20), r.choice([3, 5, 1]), r.randint(-20, 20)
    # p x + q + s x + t = 180
    if (180 - q - t) % (p + s): return c5_cyclic(r)
    x = (180 - q - t) // (p + s)
    A, Cc = p * x + q, s * x + t
    if not (0 < A < 180 and 0 < Cc < 180): return c5_cyclic(r)
    return Q(C5, f"PQRS is cyclic with ∠P = ({lin((p,'x'),(q,''))})° and ∠R = ({lin((s,'x'),(t,''))})°. Then x =", str(x), [str(x + 5), str((180 - q - t) // max(p, s)), str(x - 3)], f"{p+s}x + {q+t} = 180 ⇒ x = {x}; ∠P = {A}°, ∠R = {Cc}°.", "std")

def c5_chord_angle(r):
    rr = r.choice([6, 8, 10, 12, 14, 20]); ang = r.choice([60, 90, 120, 180])
    v = {60: str(rr), 90: f"{rr}√2", 120: f"{rr}√3", 180: str(2 * rr)}[ang]
    w = {60: [f"{rr}√3", f"{rr//2}", f"{rr}√2"], 90: [str(rr), f"{rr}√3", str(2 * rr)], 120: [str(rr), f"{rr}√2", str(2 * rr)], 180: [str(rr), f"{rr}√3", f"{rr}√2"]}[ang]
    return Q(C5, f"In a circle of radius {rr} cm, a chord subtends {ang}° at the centre. Its length is:", f"{v} cm", [f"{x} cm" for x in w], "Use the isosceles triangle formed with the radii.", "std")

def c5_parallel(r):
    rr, a, b = r.choice([(5, 3, 4), (13, 5, 12), (10, 6, 8), (25, 7, 24), (17, 8, 15)])
    da, db = int(math.isqrt(rr * rr - a * a)), int(math.isqrt(rr * rr - b * b))
    side = r.choice(["opposite sides", "the same side"])
    v = da + db if side == "opposite sides" else abs(da - db)
    return Q(C5, f"Two parallel chords of lengths {2*a} cm and {2*b} cm lie on {side} of the centre of a circle of radius {rr} cm. The distance between them is:", f"{v} cm", [f"{da+db if v!=da+db else abs(da-db)} cm", f"{abs(a-b)} cm" if abs(a - b) not in (v,) else f"{v+1} cm", f"{rr} cm" if rr != v else f"{v+2} cm"], f"Distances from centre: {da} and {db}.", "adv")

def c5_semicircle(r):
    a = r.randint(15, 75)
    return Q(C5, f"AB is a diameter and C is a point on the circle with ∠CAB = {a}°. Then ∠CBA =", f"{90-a}°", [f"{a}°" if a != 45 else "90°", f"{180-a}°", f"{90+a}°"], "∠ACB = 90°, so the other two angles add to 90°.", "std")

G5 = [c5_chord, c5_dist, c5_radius, c5_inscribed, c5_central, c5_cyclic, c5_cyclic_x, c5_chord_angle, c5_parallel, c5_semicircle]

# ---------------- Chapter 6: Perimeter and Area ----------------
PI = Fr(22, 7)
D6 = [
 ("The perimeter of a shape is:", "The total length of its boundary", ["The space it covers", "Its longest side", "Twice its area"], "Walk once around the border.", "easy"),
 ("In a relay race on a curved track, runners in outer lanes start ahead because:", "Outer lanes are longer around the curve", ["Outer runners are slower", "It is a tradition", "The finish line is different"], "This offset is the stagger.", "std"),
 ("Archimedes trapped π between the perimeters of inscribed and circumscribed polygons up to:", "96 sides", ["6 sides", "12 sides", "24,576 sides"], "Giving 3 10/71 < π < 3 1/7.", "std"),
 ("Zu Chongzhi's fraction 355/113 (Milü) approximates π as about:", "3.1415929", ["3.125", "3.1416 exactly", "3.142857"], "Best rational approximation for over 800 years.", "adv"),
 ("Mādhava computed π correct to about:", "11 decimal places", ["2 decimal places", "100 decimal places", "4 decimal places"], "Using his infinite series.", "adv"),
 ("The symbol π was introduced by William Jones in:", "1706", ["499", "1761", "1600"], "From the Greek 'perimetros'.", "adv"),
 ("Which statement about π and 22/7 is correct?", "22/7 is only an approximation of π", ["π = 22/7 exactly", "22/7 is irrational", "π is rational"], "π is irrational.", "easy"),
 ("The area of a triangle with sides a, b, c and semi-perimeter s is given by:", "√(s(s – a)(s – b)(s – c))", ["½ab", "s²", "abc/4"], "Heron's formula.", "easy"),
 ("A median divides a triangle into two triangles of:", "Equal area", ["Equal perimeter", "Equal angles", "Area ratio 2 : 1"], "Same base length and height.", "std"),
 ("Among all rectangles with perimeter 40 cm, the one with the greatest area is:", "The 10 cm × 10 cm square", ["19 cm × 1 cm", "15 cm × 5 cm", "12 cm × 8 cm"], "Area 100 cm².", "std"),
 ("Area of a rhombus with diagonals d₁ and d₂ is:", "½ d₁ d₂", ["d₁ d₂", "2(d₁ + d₂)", "d₁² + d₂²"], "Half the product of diagonals.", "easy"),
 ("If every side of a figure is doubled, its area becomes:", "4 times", ["2 times", "8 times", "Unchanged"], "Area scales by k².", "std"),
 ("Area of a sector of angle θ in a circle of radius r is:", "(θ/360) × πr²", ["(θ/360) × 2πr", "θr²", "πr²/θ"], "A fraction of the full circle.", "easy"),
 ("Length of an arc of angle θ in a circle of radius r is:", "(θ/360) × 2πr", ["(θ/360) × πr²", "θr", "2πr/θ"], "A fraction of the circumference.", "easy"),
 ("Joining midpoints of the sides of any quadrilateral gives a parallelogram whose area is:", "Half the area of the quadrilateral", ["Equal to the quadrilateral", "One-fourth", "Twice"], "Varignon parallelogram.", "adv"),
 ("P and Q are points on side AB of parallelogram ABCD. area(ΔPCD) : area(ΔQCD) =", "1 : 1", ["1 : 2", "2 : 1", "Depends on P and Q"], "Same base CD, same height.", "std"),
]

def c6_circ(r):
    rr = r.choice([7, 14, 21, 28, 35, 3.5, 10.5, 42])
    C = 2 * PI * Fr(rr).limit_denominator(2)
    return Q(C6, f"The circumference of a circle of radius {rr} cm (π = 22/7) is:", f"{r2(float(C))} cm", [f"{r2(float(PI*Fr(rr).limit_denominator(2)))} cm", f"{r2(float(PI*Fr(rr).limit_denominator(2)**2))} cm", f"{r2(float(C)+7)} cm"], "C = 2πr.", "easy")

def c6_radius_from_C(r):
    rr = r.choice([7, 14, 21, 28, 35, 3.5, 10.5]); C = 2 * PI * Fr(rr).limit_denominator(2)
    return Q(C6, f"The circumference of a circle is {r2(float(C))} cm (π = 22/7). Its radius is:", f"{r2(rr)} cm", [f"{r2(rr*2)} cm", f"{r2(rr/2)} cm", f"{r2(rr+7)} cm"], "r = C/(2π).", "easy")

def c6_arc(r):
    rr, th = r.choice([(7, 90), (14, 45), (21, 60), (3.5, 60), (7, 120), (14, 90), (21, 120), (28, 45), (6.3, 120), (10.5, 60)])
    L = Fr(th, 360) * 2 * PI * Fr(rr).limit_denominator(10)
    return Q(C6, f"The length of an arc of angle {th}° in a circle of radius {rr} cm (π = 22/7) is:", f"{r2(float(L))} cm", [f"{r2(float(L*2))} cm", f"{r2(float(Fr(th,360)*PI*Fr(rr).limit_denominator(10)**2))} cm", f"{r2(float(L/2))} cm"], f"({th}/360) × 2 × 22/7 × {rr}.")

def c6_sector(r):
    rr, th = r.choice([(7, 90), (14, 45), (21, 60), (7, 60), (14, 90), (21, 120), (28, 45), (7, 120), (3.5, 90)])
    A = Fr(th, 360) * PI * Fr(rr).limit_denominator(2) ** 2
    return Q(C6, f"The area of a sector of angle {th}° in a circle of radius {rr} cm (π = 22/7) is:", f"{r2(float(A))} cm²", [f"{r2(float(A*2))} cm²", f"{r2(float(Fr(th,360)*2*PI*Fr(rr).limit_denominator(2)))} cm²", f"{r2(float(PI*Fr(rr).limit_denominator(2)**2))} cm²"], f"({th}/360) × 22/7 × {rr}².")

def c6_heron(r):
    a, b, c = r.choice([(3, 4, 5), (5, 12, 13), (13, 14, 15), (7, 24, 25), (9, 10, 17), (6, 8, 10), (5, 5, 6), (10, 13, 13), (8, 15, 17), (11, 13, 20), (12, 16, 20), (20, 21, 29)])
    s = Fr(a + b + c, 2); A2 = s * (s - a) * (s - b) * (s - c); A = math.isqrt(int(A2))
    return Q(C6, f"Using Heron's formula, the area of a triangle with sides {a} cm, {b} cm and {c} cm is:", f"{A} cm²", [f"{a*b//2} cm²" if a * b // 2 != A else f"{A*2} cm²", f"{int(s)*2} cm²", f"{A+6} cm²"], f"s = {F(s)}; √({F(s)}×{F(s-a)}×{F(s-b)}×{F(s-c)}) = {A}.")

def c6_tri(r):
    b, h = r.randint(4, 30), r.randint(3, 20)
    return Q(C6, f"A triangle has base {b} cm and height {h} cm. Its area is:", f"{r2(b*h/2)} cm²", [f"{b*h} cm²", f"{r2((b+h)/2)} cm²", f"{2*(b+h)} cm²"], "½ × base × height.", "easy")

def c6_trap(r):
    a, b, h = r.randint(5, 40), r.randint(5, 40), r.randint(3, 20)
    return Q(C6, f"A trapezium has parallel sides {a} cm and {b} cm, and height {h} cm. Its area is:", f"{r2((a+b)*h/2)} cm²", [f"{(a+b)*h} cm²", f"{r2(a*b*h/2)} cm²", f"{r2((a+b)/2+h)} cm²"], "½(a + b)h.", "easy")

def c6_rhombus(r):
    d = r.randint(4, 20); k = r.choice([2, 3])
    A = k * d * d // 2 if (k * d * d) % 2 == 0 else None
    if A is None: d += 1; A = k * d * d // 2
    return Q(C6, f"One diagonal of a rhombus is {k} times the other, and its area is {A} cm². The shorter diagonal is:", f"{d} cm", [f"{k*d} cm", f"{2*d} cm" if k != 2 else f"{d+2} cm", f"{A//d} cm" if A // d not in (d, k * d) else f"{d-1} cm"], f"½ × d × {k}d = {A} ⇒ d² = {d*d}.", "std")

def c6_ratio_tri(r):
    p, q, s_ = r.choice([(3, 4, 5), (5, 12, 13), (6, 8, 10), (8, 15, 17), (3, 5, 7), (2, 3, 4)])
    k = r.randint(2, 6); a, b, c = p * k, q * k, s_ * k; per = a + b + c
    return Q(C6, f"The sides of a triangle are in the ratio {p} : {q} : {s_} and its perimeter is {per} cm. Its longest side is:", f"{c} cm", [f"{a} cm", f"{b} cm", f"{per//3} cm" if per // 3 != c else f"{c+k} cm"], f"k = {per}/{p+q+s_} = {k}.", "easy")

def c6_wheel(r):
    d = r.choice([56, 70, 84, 112, 140]); dist = r.choice([1, 2, 5, 10])
    circ = PI * d; revs = Fr(dist * 100000) / circ
    return Q(C6, f"A wheel of diameter {d} cm rolls {dist} km. About how many complete revolutions does it make? (π = 22/7)", str(int(revs)), [str(int(revs) * 2), str(int(revs / 2)), str(int(revs) + 100)], f"Circumference = {float(circ):.0f} cm; {dist*100000}/{float(circ):.0f} ≈ {float(revs):.1f}.", "std")

def c6_iso(r):
    leg, base = r.choice([(5, 6), (5, 8), (13, 10), (13, 24), (10, 12), (10, 16), (17, 16), (25, 14), (15, 18)])
    h = int(math.isqrt(leg * leg - (base // 2) ** 2))
    return Q(C6, f"An isosceles triangle has equal sides {leg} cm and base {base} cm. Its area is:", f"{base*h//2} cm²", [f"{base*leg//2} cm²", f"{base*h} cm²", f"{leg*leg//2} cm²"], f"Height = √({leg}² – {base//2}²) = {h}.", "std")

def c6_scale(r):
    k = r.choice([2, 3, 4, 5, Fr(1, 2), Fr(3, 2)])
    return Q(C6, f"Each side of a polygon is multiplied by {F(k)}. Its area is multiplied by:", F(k * k), [F(k), F(2 * k), F(k ** 3)], "Area scales as the square.", "easy")

def c6_inscribed(r):
    shape, val = r.choice([("square", 2 / math.pi), ("equilateral triangle", 3 * math.sqrt(3) / (4 * math.pi)), ("regular hexagon", 3 * math.sqrt(3) / (2 * math.pi))])
    others = [2 / math.pi, 3 * math.sqrt(3) / (4 * math.pi), 3 * math.sqrt(3) / (2 * math.pi), 1 / math.pi]
    w = [f"{x:.3f}" for x in others if abs(x - val) > 1e-6][:3]
    return Q(C6, f"{'An' if shape[0] in 'aeiou' else 'A'} {shape} is inscribed in a circle. The fraction of the circle's area it covers is about:", f"{val:.3f}", w, "Compare polygon area with πr².", "adv")

G6 = [c6_circ, c6_radius_from_C, c6_arc, c6_sector, c6_heron, c6_heron, c6_tri, c6_trap, c6_rhombus, c6_ratio_tri, c6_wheel, c6_iso, c6_scale, c6_inscribed]

# ---------------- Chapter 7: Probability ----------------
D7 = [
 ("Probability is measured on a scale from:", "0 to 1", ["–1 to 1", "1 to 10", "0 to 100 only"], "0 impossible, 1 certain.", "easy"),
 ("The probability of an impossible event is:", "0", ["1", "0.5", "–1"], "It can never happen.", "easy"),
 ("The probability of a certain event is:", "1", ["0", "0.5", "100"], "It always happens.", "easy"),
 ("The set of all possible outcomes of a random experiment is called the:", "Sample space", ["Event", "Trial", "Frequency"], "Denoted S.", "easy"),
 ("An event is:", "A subset of the sample space", ["Always a single outcome", "The whole sample space only", "A number between 1 and 10"], "One or more outcomes.", "easy"),
 ("Experimental probability is:", "Number of times the event occurred ÷ total trials", ["Favourable outcomes ÷ possible outcomes", "Always 1/2", "Total trials ÷ occurrences"], "Relative frequency from data.", "easy"),
 ("Theoretical probability assumes that all outcomes are:", "Equally likely", ["Impossible", "Certain", "Recorded in an experiment"], "Fair situation.", "easy"),
 ("As the number of trials increases, experimental probability tends to approach theoretical probability. This is the:", "Law of Large Numbers", ["Gambler's fallacy", "Law of averages for small samples", "Sampling error"], "Long-run behaviour.", "std"),
 ("A coin shows heads six times in a row. The probability of tails on the next toss is:", "1/2", ["More than 1/2", "Less than 1/2", "1"], "The coin has no memory.", "easy"),
 ("Believing a tail is 'due' after many heads is called:", "Gambler's fallacy", ["Law of Large Numbers", "Fair sampling", "Relative frequency"], "Each toss is independent.", "easy"),
 ("The game of Snakes and Ladders evolved from the Indian game:", "Jñān-Chaupad", ["Chaturanga", "Pachisi", "Gilli-danda"], "Ladders = virtues, snakes = vices.", "std"),
 ("'It will snow in Mumbai in July' is best described as:", "Impossible (or almost impossible)", ["Certain", "Even chance", "More likely"], "Mumbai has monsoon, not snow, in July.", "easy"),
 ("Which experiment has equally likely outcomes?", "Rolling a fair 6-sided die", ["Drawing from a bag of 3 red and 7 blue marbles (colour)", "Trying to start a car", "Predicting rain"], "Each face has the same chance.", "std"),
 ("A tree diagram is most useful for:", "Listing outcomes of multi-step experiments", ["Drawing bar graphs", "Finding averages", "Measuring angles"], "Each path is one outcome.", "easy"),
 ("When three coins are tossed and the number of heads is recorded, the sample space is:", "{0, 1, 2, 3}", ["{1, 2, 3}", "{0, 1, 2}", "{0, 1, 2, 3, 4}"], "From no heads to all three.", "std"),
 ("A probability of 0.75 for winning means:", "Winning is more likely than not", ["Winning is impossible", "Even chance", "Winning is certain"], "75% chance.", "easy"),
 ("To make a sample more reliable for estimating a school's preferences, we should:", "Use a larger, more representative sample", ["Ask only one class", "Ask only friends", "Use a smaller sample"], "Sampling in statistics.", "std"),
 ("Probability that a die shows a number greater than 6 is:", "0", ["1/6", "1", "6"], "No face shows more than 6.", "easy"),
]

def c7_die(r):
    ev = r.choice([("an even number", {2, 4, 6}), ("a prime number", {2, 3, 5}), ("a number greater than 4", {5, 6}), ("a multiple of 3", {3, 6}), ("a number less than 3", {1, 2}), ("an odd number", {1, 3, 5}), ("a 4", {4}), ("a number at most 5", {1, 2, 3, 4, 5}), ("a factor of 6", {1, 2, 3, 6})])
    p = Fr(len(ev[1]), 6)
    return Q(C7, f"A fair die is rolled once. The probability of getting {ev[0]} is:", F(p), [F(1 - p) if p != Fr(1, 2) else "1/3", F(Fr(len(ev[1]), 5)) if len(ev[1]) < 5 else "1/6", F(Fr(1, len(ev[1]) + 1))], f"{len(ev[1])} favourable out of 6.", "easy")

def c7_word(r):
    w = r.choice(["PROBABILITY", "MATHEMATICS", "PEACE", "STATISTICS", "BANANA", "ASSESSMENT", "COMMITTEE", "INDIA", "ALGEBRA", "GEOMETRY"])
    from collections import Counter
    c = Counter(w); L = r.choice([k for k in c if c[k] >= 1])
    p = Fr(c[L], len(w))
    return Q(C7, f"A letter is picked at random from the word '{w}'. The probability that it is '{L}' is:", F(p), [F(Fr(1, len(w))) if c[L] > 1 else F(Fr(2, len(w))), F(Fr(c[L], len(set(w)))) if Fr(c[L], len(set(w))) != p else "1/2", F(1 - p)], f"'{L}' appears {c[L]} time(s) in {len(w)} letters.", "easy")

def c7_bag(r):
    a, b, c = r.randint(1, 8), r.randint(1, 8), r.randint(1, 8); n = a + b + c
    col, k = r.choice([("red", a), ("blue", b), ("green", c), ("not red", b + c), ("not blue", a + c)])
    p = Fr(k, n)
    return Q(C7, f"A bag has {a} red, {b} blue and {c} green balls. One ball is drawn at random. P({col}) =", F(p), [F(1 - p) if 1 - p != p else F(Fr(1, n)), F(Fr(k, n - k)) if n - k else "1", F(Fr(k + 1, n)) if k + 1 <= n else "0"], f"{k} favourable out of {n}.", "easy")

def c7_coins(r):
    n = r.choice([2, 3]); kind = r.choice(["exactly one head", "at least one head", "no head", "exactly two heads", "all heads"])
    from itertools import product
    outs = list(product("HT", repeat=n)); h = lambda o: o.count("H")
    f = {"exactly one head": lambda o: h(o) == 1, "at least one head": lambda o: h(o) >= 1, "no head": lambda o: h(o) == 0, "exactly two heads": lambda o: h(o) == 2, "all heads": lambda o: h(o) == n}[kind]
    p = Fr(sum(1 for o in outs if f(o)), len(outs))
    return Q(C7, f"{n} fair coins are tossed together. P({kind}) =", F(p), [F(1 - p) if 1 - p != p else F(Fr(1, len(outs))), F(Fr(1, n + 1)), F(Fr(sum(1 for o in outs if f(o)), n + 1)) if sum(1 for o in outs if f(o)) <= n + 1 else "1/2"], f"Sample space has {len(outs)} outcomes.", "std")

def c7_two_dice(r):
    kind = r.choice(["sum is 7", "sum is 8", "sum is a prime number greater than 5", "doublet", "sum is 10 or more", "sum is less than 5", "product is 12"])
    f = {"sum is 7": lambda a, b: a + b == 7, "sum is 8": lambda a, b: a + b == 8, "sum is a prime number greater than 5": lambda a, b: a + b in (7, 11), "doublet": lambda a, b: a == b, "sum is 10 or more": lambda a, b: a + b >= 10, "sum is less than 5": lambda a, b: a + b < 5, "product is 12": lambda a, b: a * b == 12}[kind]
    k = sum(1 for a in range(1, 7) for b in range(1, 7) if f(a, b)); p = Fr(k, 36)
    return Q(C7, f"Two fair dice are rolled. P({kind}) =", F(p), [F(Fr(k, 12)) if k < 12 else "1/2", F(Fr(k + 1, 36)), F(Fr(k, 6)) if k < 6 else "1/3"], f"{k} favourable out of 36.", "adv")

def c7_exp(r):
    n = r.choice([20, 25, 40, 50, 60, 100, 120, 200]); k = r.randint(1, n // 2)
    return Q(C7, f"A die is rolled {n} times and shows 6 exactly {k} times. The experimental probability of getting 6 is:", F(Fr(k, n)), ["1/6" if Fr(k, n) != Fr(1, 6) else "1/5", F(Fr(n - k, n)), F(Fr(k, 6)) if k < 6 else F(Fr(1, n))], f"{k}/{n} = {F(Fr(k,n))}.", "easy")

def c7_survey(r):
    s = r.choice([30, 40, 50, 60]); k = r.randint(5, s // 2); N = s * r.randint(10, 40)
    est = Fr(k * N, s)
    if est.denominator != 1: N = s * 20; est = Fr(k * N, s)
    return Q(C7, f"In a sample of {s} students, {k} prefer the Science Club. Estimate how many of {N} students in the school prefer it.", str(est), [str(k * N // 100) if k * N // 100 != est else str(est + 10), str(N - est), str(k * 10)], f"({k}/{s}) × {N} = {est}.", "std")

def c7_nonrep(r):
    a, b = r.randint(2, 6), r.randint(2, 6); kind = r.choice(["red then blue", "both blue", "both red"])
    n = a + b
    p = {"red then blue": Fr(a, n) * Fr(b, n - 1), "both blue": Fr(b, n) * Fr(b - 1, n - 1), "both red": Fr(a, n) * Fr(a - 1, n - 1)}[kind]
    wr = {"red then blue": Fr(a, n) * Fr(b, n), "both blue": Fr(b, n) ** 2, "both red": Fr(a, n) ** 2}[kind]
    return Q(C7, f"A basket has {a} red and {b} blue balls. Two balls are drawn one after another without replacement. P({kind}) =", F(p), [F(wr), F(p * 2) if p * 2 <= 1 else F(p / 2), F(Fr(1, n))], "Multiply along the branches of the tree diagram.", "adv")

def c7_outfits(r):
    a, b, c = r.randint(2, 5), r.randint(2, 5), r.choice([1, 2, 3])
    if c == 1:
        return Q(C7, f"A child has {a} shirts and {b} pairs of pants. How many different outfits (one shirt + one pant) are possible?", str(a * b), [str(a + b), str(a * b + 1), str(2 * a * b)], "Multiply the choices.", "easy")
    return Q(C7, f"A stall offers {a} snacks, {b} drinks and {c} desserts. How many meals of one of each are possible?", str(a * b * c), [str(a + b + c), str(a * b + c), str(a * b * c * 2)], "Multiply the choices.", "easy")

def c7_spinner(r):
    n = r.choice([6, 8, 10, 12]); kind = r.choice(["an odd number", "a number greater than 2", f"a number less than {n+1}", "a multiple of 3", "a multiple of 4"])
    f = {"an odd number": lambda x: x % 2, "a number greater than 2": lambda x: x > 2, f"a number less than {n+1}": lambda x: x <= n, "a multiple of 3": lambda x: x % 3 == 0, "a multiple of 4": lambda x: x % 4 == 0}[kind]
    k = sum(1 for x in range(1, n + 1) if f(x)); p = Fr(k, n)
    return Q(C7, f"A spinner is equally likely to stop at any of 1, 2, …, {n}. P({kind}) =", F(p), [F(1 - p) if 1 - p != p else F(Fr(1, n)), F(Fr(k, n + 1)), F(Fr(1, k)) if k > 1 else "1/2"], f"{k} of {n} numbers.", "easy")

def c7_mcq(r):
    n, k = r.choice([(3, 2), (3, 1), (2, 1), (3, 3), (3, 0)])
    p = Fr(math.comb(n, k)) * Fr(1, 4) ** k * Fr(3, 4) ** (n - k)
    return Q(C7, f"A student guesses all {n} questions of a test, each with 4 options and one correct answer. P(exactly {k} correct) =", F(p), [F(Fr(1, 4) ** k * Fr(3, 4) ** (n - k)) if math.comb(n, k) > 1 else F(Fr(1, 4)), F(Fr(k, n)) if k else "1/4", F(Fr(math.comb(n, k), 4 ** n))], f"{math.comb(n,k)} × (1/4)^{k} × (3/4)^{n-k}.", "adv")

G7 = [c7_die, c7_word, c7_bag, c7_coins, c7_two_dice, c7_exp, c7_survey, c7_nonrep, c7_outfits, c7_spinner, c7_mcq]

# ---------------- Chapter 8: Sequences ----------------
D8 = [
 ("A sequence is:", "An ordered list of numbers", ["A set with no order", "Only an AP", "A single number"], "Each number is a term.", "easy"),
 ("The triangular numbers are:", "1, 3, 6, 10, 15, …", ["1, 4, 9, 16, …", "1, 2, 4, 8, …", "1, 3, 5, 7, …"], "Sums of natural numbers.", "easy"),
 ("Each square number is the sum of:", "Consecutive odd numbers starting from 1", ["Consecutive even numbers", "Consecutive triangular numbers only", "Powers of 2"], "1 + 3 + 5 + … + (2n – 1) = n².", "easy"),
 ("An explicit formula gives a term using:", "Its position number n", ["Only the previous term", "Only the first term", "The sum of all terms"], "e.g. tₙ = 2n – 1.", "easy"),
 ("A recursive formula gives a term using:", "Earlier terms of the sequence", ["Only n", "Only the last term", "Random numbers"], "e.g. tₙ = tₙ₋₁ + 3.", "easy"),
 ("The sequence 1, 2, 3, 5, 8, 13, … was first written down by:", "Virahānka (7th century CE)", ["Fibonacci (13th century)", "Āryabhaṭa", "Euclid"], "In the context of Prakrit metre.", "std"),
 ("Virahānka discovered the sequence 1, 2, 3, 5, 8, … while studying:", "Poetic metre (Prakrit)", ["Rabbit populations", "Planetary orbits", "Trade accounts"], "Vṛttajātisamuchaya.", "std"),
 ("In an AP, the difference between consecutive terms is:", "Constant", ["Increasing", "Always 1", "Zero"], "Common difference d.", "easy"),
 ("When the points (n, tₙ) of an AP are plotted, they lie on:", "A straight line", ["A circle", "A curve that rises ever faster", "A parabola"], "AP terms grow linearly.", "std"),
 ("When the points (n, tₙ) of a GP with r = 2 are plotted, they:", "Do not lie on a straight line", ["Lie on a straight line", "Lie on a circle", "Form a horizontal line"], "Terms grow by multiplication.", "std"),
 ("The sequence 1, –1, 1, –1, … is a:", "GP with r = –1", ["AP with d = –1", "Neither AP nor GP", "GP with r = 1"], "Each term is –1 × the previous.", "std"),
 ("The sum 1 + 2 + … + n = n(n + 1)/2 first appears in writing in:", "Āryabhaṭa's Āryabhaṭīya", ["Euclid's Elements", "Brahmasphuṭasiddhānta", "Līlāvatī"], "Chapter 2, verse 19.", "std"),
 ("In the Sierpiński triangle, the number of black triangles at stage n is:", "3ⁿ", ["4ⁿ", "3n", "2ⁿ"], "Each triangle becomes 3.", "std"),
 ("In the Sierpiński triangle (stage 0 area 1), the black area at stage n is:", "(3/4)ⁿ", ["(1/4)ⁿ", "3/4 × n", "1 – n/4"], "Each stage keeps 3/4 of the area.", "std"),
 ("In the Sierpiński carpet, the number of shaded squares at stage n is:", "8ⁿ", ["9ⁿ", "8n", "3ⁿ"], "Each square becomes 8.", "std"),
 ("In the Sierpiński carpet (stage 0 area 1), the shaded area at stage n is:", "(8/9)ⁿ", ["(1/9)ⁿ", "8/9 × n", "(9/8)ⁿ"], "Each stage keeps 8/9.", "adv"),
 ("Wacław Sierpiński was a mathematician from:", "Poland", ["Italy", "Greece", "India"], "1882–1969.", "adv"),
 ("Fractals are shapes that:", "Look similar to the whole when zoomed in", ["Have no pattern", "Are always circles", "Have exactly 4 sides"], "Self-similarity.", "easy"),
 ("If x, y, z are the 4th, 10th and 16th terms of a GP, then:", "y² = xz", ["2y = x + z", "y = xz", "x + y + z = 0"], "They form a GP with ratio r⁶.", "adv"),
 ("P₁ = 1, P₂ = 2, Pₙ = P₁ + … + Pₙ₋₁ + 1 gives Pₙ =", "2ⁿ⁻¹", ["n", "n²", "2n – 1"], "1, 2, 4, 8, 16, …", "adv"),
]

def c8_ap_term(r):
    a, d, n = r.randint(-20, 30), r.choice([-1, 1]) * r.randint(2, 9), r.randint(8, 40)
    return Q(C8, f"The {ordn(n)} term of the AP {a}, {a+d}, {a+2*d}, … is:", str(a + (n - 1) * d), [str(a + n * d), str(a + (n - 2) * d), str(n * d)], f"a + (n – 1)d = {a} + {n-1}×({d}).", "easy")

def c8_which(r):
    a, d, n = r.randint(-20, 40), r.choice([-1, 1]) * r.randint(2, 9), r.randint(10, 60)
    t = a + (n - 1) * d
    return Q(C8, f"Which term of the AP {a}, {a+d}, {a+2*d}, … is {t}?", ordn(n), [ordn(n+1), ordn(n-1), ordn(abs(t//d) if d and abs(t//d) not in (n, n-1, n+1) else n+2)], f"{a} + (n – 1)({d}) = {t} ⇒ n = {n}.")

def c8_explicit(r):
    p, q = r.randint(2, 7), r.randint(-9, 9); n = r.randint(15, 120)
    t = p * n + q
    isterm = r.random() < 0.5
    val = t if isterm else t + r.randint(1, p - 1)
    ans = f"Yes, the {ordn(n)} term" if isterm else "No"
    return Q(C8, f"Is {val} a term of the sequence tₙ = {lin((p,'n'),(q,''))}?", ans, ["No" if isterm else f"Yes, the {ordn(n)} term", f"Yes, the {ordn(n+1)} term", f"Yes, the {ordn(n-1)} term"], f"Solve {p}n + ({q}) = {val}: n = {F(Fr(val-q,p))}.", "std")

def c8_two_terms(r):
    a, d = r.randint(-30, 30), r.randint(2, 9); m, k = r.randint(3, 12), r.randint(14, 25); n = r.randint(26, 45)
    return Q(C8, f"In an AP, the {ordn(m)} term is {a+(m-1)*d} and the {ordn(k)} term is {a+(k-1)*d}. The {ordn(n)} term is:", str(a + (n - 1) * d), [str(a + n * d), str(a + (n - 1) * (d + 1)), str((a + (k - 1) * d) * n // k)], f"d = {d}, a = {a}.", "adv")

def c8_sum_n(r):
    n = r.choice([10, 20, 25, 30, 40, 50, 100, 45, 60])
    return Q(C8, f"The sum 1 + 2 + 3 + … + {n} equals:", str(n * (n + 1) // 2), [str(n * n // 2), str(n * (n - 1) // 2), str(n * (n + 1))], "n(n + 1)/2.", "easy")

def c8_sum_range(r):
    a = r.randint(10, 60); b = a + r.randint(10, 60)
    v = b * (b + 1) // 2 - (a - 1) * a // 2
    return Q(C8, f"The sum {a} + {a+1} + … + {b} equals:", str(v), [str(b * (b + 1) // 2 - a * (a + 1) // 2), str((a + b) * (b - a) // 2), str(v + a)], f"S_{b} – S_{a-1} = {v}.", "std")

def c8_count(r):
    m = r.choice([3, 4, 6, 7, 8, 9, 11, 13]); lo, hi = r.choice([(10, 99), (100, 999), (10, 250), (50, 500)])
    first = ((lo + m - 1) // m) * m; last = (hi // m) * m; cnt = (last - first) // m + 1
    return Q(C8, f"How many multiples of {m} lie between {lo} and {hi} (inclusive)?", str(cnt), [str(cnt + 1), str(cnt - 1), str((hi - lo) // m)], f"First {first}, last {last}: ({last} – {first})/{m} + 1 = {cnt}.", "std")

def c8_gp_term(r):
    a, rr, n = r.randint(1, 6), r.choice([2, 3, -2, 5]), r.randint(4, 9)
    return Q(C8, f"The {ordn(n)} term of the GP {a}, {a*rr}, {a*rr*rr}, … is:", str(a * rr ** (n - 1)), [str(a * rr ** n), str(a * rr * (n - 1)), str((a * rr) ** (n - 1))], f"a·r^(n–1) = {a}×({rr})^{n-1}.", "std")

def c8_gp_which(r):
    a, rr, n = r.choice([2, 3, 5]), r.choice([2, 3, 4]), r.randint(5, 10)
    t = a * rr ** (n - 1)
    return Q(C8, f"Which term of the GP {a}, {a*rr}, {a*rr*rr}, … is {t}?", ordn(n), [ordn(n-1), ordn(n+1), ordn(t//(a*rr)) if t // (a * rr) not in (n, n - 1, n + 1) else ordn(n+2)], f"{a}×{rr}^(n–1) = {t} ⇒ n = {n}.", "std")

def c8_gp_from(r):
    rr, m, k = r.choice([2, 3]), r.randint(3, 6), r.randint(8, 11); a = r.randint(1, 5)
    return Q(C8, f"A GP has common ratio {rr} and its {ordn(m)} term is {a*rr**(m-1)}. Its {ordn(k)} term is:", str(a * rr ** (k - 1)), [str(a * rr ** k), str(a * rr ** (m - 1) * (k - m) * rr), str(a * rr ** (k - 2))], f"Multiply by {rr}^{k-m}.", "std")

def c8_recur(r):
    t1, p, q = r.randint(1, 5), r.choice([2, 3]), r.randint(-3, 4); n = r.randint(4, 6)
    t = [t1]
    for _ in range(n - 1): t.append(p * t[-1] + q)
    return Q(C8, f"t₁ = {t1} and tₙ = {lin((p,'tₙ₋₁'),(q,''))} for n ≥ 2. Then t{''.join('₀₁₂₃₄₅₆₇₈₉'[int(c)] for c in str(n))} =", str(t[-1]), [str(t[-2]), str(p * t[-1] + q), str(t[-1] + 1)], "Terms: " + ", ".join(map(str, t)) + ".", "std")

def c8_ball(r):
    h, p, n = r.choice([24, 80, 100, 64, 81]), r.choice([Fr(3, 4), Fr(3, 5), Fr(1, 2), Fr(2, 3)]), r.randint(2, 5)
    v = h * p ** n
    return Q(C8, f"A ball dropped from {h} m rises to {F(p)} of its previous height after each bounce. Its height after bounce {n} is:", f"{r2(float(v))} m", [f"{r2(float(h*p**(n-1)))} m", f"{r2(float(h - h*p*n))} m" if h - h * p * n > 0 else f"{r2(float(v*2))} m", f"{r2(float(h*p*n))} m"], f"{h} × ({F(p)})^{n}.", "std")

def c8_salary(r):
    s0, inc, s1 = r.choice([300000, 400000, 500000]), r.choice([10000, 20000, 25000]), None
    n = r.randint(5, 15); s1 = s0 + n * inc
    return Q(C8, f"A salary starts at ₹{s0:,} and rises by ₹{inc:,} each year. After how many increments will it reach ₹{s1:,}?", f"{n}", [f"{n+1}", f"{n-1}", f"{s1//inc}"], f"({s1} – {s0})/{inc} = {n}.", "easy")

def c8_bacteria(r):
    b, h = r.choice([20, 30, 50, 100]), r.randint(2, 8)
    return Q(C8, f"A culture of {b} bacteria doubles every hour. The number after {h} hours is:", str(b * 2 ** h), [str(b * 2 * h), str(b * 2 ** (h - 1)), str(b + 2 ** h)], f"{b} × 2^{h}.", "easy")

G8 = [c8_ap_term, c8_which, c8_explicit, c8_two_terms, c8_sum_n, c8_sum_range, c8_count, c8_gp_term, c8_gp_which, c8_gp_from, c8_recur, c8_ball, c8_salary, c8_bacteria]

CHAPTERS_B = [(C5, D5, G5), (C6, D6, G6), (C7, D7, G7), (C8, D8, G8)]
