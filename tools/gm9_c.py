"""Class 9 Ganita Manjari MCQs — Part II chapters 9-14."""
import math, random
from fractions import Fraction as Fr
from ca_qa_gen import fmt, lin
from gm9_a import Q, F, sq
from gm9_b import r2

C9 = "Propositions and their Converses"
C10 = "How Quantities Combine: Understanding Data"
C11 = "The World of Algorithms"
C12 = "Quadrilaterals"
C13 = "Two Variables, One Line"
C14 = "Math of Space: Surface Area and Volume"

# ---------------- Chapter 9 ----------------
D9 = [
 ("A proposition is a statement that is:", "Either true or false", ["Always true", "A question", "A command"], "Definition.", "easy"),
 ("The converse of 'If X then Y' is:", "If Y then X", ["If not X then not Y", "If not Y then not X", "X and Y"], "Swap hypothesis and conclusion.", "easy"),
 ("'If X then Y' can also be written as:", "X implies Y", ["Y implies X", "X or Y", "Not X"], "Same meaning.", "easy"),
 ("A single example showing that a proposition is false is called a:", "Counterexample", ["Converse", "Proof", "Axiom"], "One counterexample is enough.", "easy"),
 ("'If it rains, the road is wet' is true. Its converse 'If the road is wet, it has rained' is:", "Not necessarily true", ["Always true", "Meaningless", "The same statement"], "A tanker may have spilled water.", "easy"),
 ("'If a number is a multiple of 6, it is a multiple of 3.' Its converse is false. A counterexample is:", "9", ["12", "18", "6"], "9 is a multiple of 3 but not of 6.", "easy"),
 ("For a positive integer n: 'n is a perfect square' and 'n has an odd number of factors' are:", "Both true implications of each other", ["Only the first implies the second", "Only the second implies the first", "Unrelated"], "Each implies the other.", "std"),
 ("'If two triangles are congruent, they have equal area' is true. Its converse is:", "False", ["True", "True only for right triangles", "True for equilateral triangles only"], "Equal areas do not force congruence.", "easy"),
 ("The converse of the Baudhāyana–Pythagoras theorem ('if a² + b² = c², the triangle is right-angled') is:", "True", ["False", "True only for integers", "True only for isosceles triangles"], "Proved using SSS with a constructed right triangle.", "std"),
 ("Fermat claimed all numbers 2^(2ⁿ) + 1 are prime. The claim was disproved by:", "Euler", ["Gauss", "Euclid", "Brahmagupta"], "2^32 + 1 = 641 × 6700417.", "std"),
 ("The value of 2^(2³) + 1 is:", "257", ["65", "129", "513"], "2⁸ + 1.", "easy"),
 ("'If a quadrilateral is a square, all its angles are equal.' The converse is false because of the:", "Rectangle", ["Rhombus", "Kite", "Trapezium"], "A non-square rectangle has equal angles.", "easy"),
 ("For real x, y: 'If x = y, then x² = y²'. The converse fails for:", "x = 2, y = –2", ["x = 3, y = 3", "x = 0, y = 0", "x = 1, y = 1"], "Squares equal, numbers not.", "easy"),
 ("For real x, y: 'x = y' and 'x³ = y³' are:", "Equivalent (each implies the other)", ["Only x = y implies x³ = y³", "Only x³ = y³ implies x = y", "Unrelated"], "Cube roots of reals are unique.", "std"),
 ("'If a and b are perfect squares, ab is a perfect square.' A counterexample to the converse is:", "a = 2, b = 8", ["a = 4, b = 9", "a = 1, b = 16", "a = 9, b = 9"], "16 is a square but 2 and 8 are not.", "std"),
 ("'If n is divisible by 24, it is divisible by 4 and 6.' The converse fails for:", "12", ["24", "48", "72"], "12 is divisible by 4 and 6 but not by 24.", "std"),
 ("'If n is divisible by 60, it is divisible by 5 and 12.' Its converse is:", "True, since lcm(5, 12) = 60", ["False, counterexample 30", "False, counterexample 120", "Meaningless"], "5 and 12 are co-prime.", "adv"),
 ("A number with exactly 4 divisors that is NOT a product of two distinct primes is:", "8", ["6", "10", "15"], "8 = 2³ has divisors 1, 2, 4, 8.", "adv"),
 ("A counterexample to 'all numbers 4n² + 1 are prime' is:", "n = 4 (gives 65)", ["n = 1 (gives 5)", "n = 2 (gives 17)", "n = 3 (gives 37)"], "65 = 5 × 13.", "std"),
 ("A counterexample to 'all numbers n² + n + 11 are prime' is:", "n = 10 (gives 121)", ["n = 1 (gives 13)", "n = 2 (gives 17)", "n = 4 (gives 31)"], "121 = 11².", "std"),
 ("A counterexample to 'if n is prime, 2ⁿ – 1 is prime' is:", "n = 11 (2047 = 23 × 89)", ["n = 2 (3)", "n = 3 (7)", "n = 5 (31)"], "2047 is composite.", "adv"),
 ("Is checking divisibility by 2 and by 4 enough to show a number is divisible by 8?", "No, e.g. 12", ["Yes, always", "Yes, for even numbers", "No, e.g. 16"], "12 is divisible by 2 and 4 but not 8.", "std"),
 ("'A number is divisible by 3' and 'the sum of its digits is a multiple of 3' are:", "Equivalent", ["Only the first implies the second", "Only the second implies the first", "Unrelated"], "The digit-sum test works both ways.", "std"),
 ("It can happen that a proposition and its converse are:", "Both false", ["Never both false", "Always both true", "Always opposite"], "e.g. 'If n is a multiple of 4, it is a multiple of 6' and its converse are both false (4 and 6).", "adv"),
 ("If AB = AC in triangle ABC, the angles opposite these sides are equal. The converse (equal angles ⇒ equal opposite sides) is:", "True", ["False", "True only for right triangles", "True only if all angles are 60°"], "Drop the altitude to prove it.", "std"),
 ("'If two lines are parallel, corresponding angles made by a transversal are equal.' The converse is:", "True", ["False", "True only for perpendicular transversals", "Meaningless"], "Equal corresponding angles ⇒ parallel lines.", "std"),
]

def c9_counter_div(r):
    a, b, L = r.choice([(4, 6, 24), (2, 4, 8), (6, 8, 48), (4, 10, 40), (6, 9, 54), (6, 10, 60), (4, 14, 56)])
    l = a * b // math.gcd(a, b)
    if l == L: return c9_counter_div(r)
    good = l * r.choice([1, 3, 5]) if (l * 3) % L else l
    while good % L == 0: good += l
    wrong = [L * k for k in (1, 2, 3)]
    return Q(C9, f"'If n is divisible by {a} and by {b}, then n is divisible by {L}.' A counterexample is:", str(good), [str(w) for w in wrong], f"{good} is divisible by {a} and {b} but not by {L}.", "std")

def c9_prime_form(r):
    form, f = r.choice([("4n + 3", lambda n: 4 * n + 3), ("2n + 1 (n even)", lambda n: 2 * n + 1), ("6n + 1", lambda n: 6 * n + 1), ("n² + 1", lambda n: n * n + 1), ("3n + 2", lambda n: 3 * n + 2)])
    isp = lambda x: x > 1 and all(x % d for d in range(2, int(x ** .5) + 1))
    cands = [n for n in range(1, 30) if (form != "2n + 1 (n even)" or n % 2 == 0)]
    bad = [n for n in cands if not isp(f(n))]; good = [n for n in cands if isp(f(n))]
    n0 = r.choice(bad[:4]); g = r.sample(good[:6], 3)
    return Q(C9, f"Which value of n gives a counterexample to 'every number of the form {form} is prime'?", f"n = {n0} (gives {f(n0)})", [f"n = {x} (gives {f(x)})" for x in g], f"{f(n0)} is composite.", "std")

def c9_squares(r):
    n = r.randint(2, 60)
    nd = sum(1 for d in range(1, n + 1) if n % d == 0)
    sq_ = math.isqrt(n) ** 2 == n
    return Q(C9, f"The number {n} has {nd} factors. Which is true?", "It is a perfect square" if sq_ else "It is not a perfect square", ["It is not a perfect square" if sq_ else "It is a perfect square", "Every number has an odd number of factors", "It must be prime"], "n is a perfect square ⇔ it has an odd number of factors.", "std")

def c9_converse_text(r):
    p, q = r.choice([("a number is even", "its square is even"), ("a triangle is equilateral", "all its angles are 60°"), ("a figure is a square", "it is a rhombus"), ("x > 3", "x > 1"), ("a number ends in 0", "it is divisible by 5"), ("a quadrilateral is a rectangle", "its diagonals are equal")])
    P, Qs = {"a number is even": ("a number's square is even", "the number is even"), "a triangle is equilateral": ("all angles of a triangle are 60°", "it is equilateral"),
            "a figure is a square": ("a figure is a rhombus", "it is a square"), "x > 3": ("x > 1", "x > 3"), "a number ends in 0": ("a number is divisible by 5", "it ends in 0"),
            "a quadrilateral is a rectangle": ("the diagonals of a quadrilateral are equal", "it is a rectangle")}[p]
    return Q(C9, f"The converse of 'If {p}, then {q}' is:", f"If {P}, then {Qs}", [f"If {p}, then {q} (the same statement)", f"If it is not true that {p}, then it is not true that {q}", f"{p[0].upper()+p[1:]} and {q}"], "Swap the hypothesis and the conclusion.", "easy")

G9 = [c9_counter_div, c9_prime_form, c9_squares, c9_converse_text]

# ---------------- Chapter 10 ----------------
D10 = [
 ("The average of two group averages equals the combined average only when:", "The groups have the same size", ["The groups have different sizes", "One group is empty", "Always"], "Otherwise use a weighted mean.", "std"),
 ("In a weighted mean, each value is multiplied by:", "Its weight (size or importance)", ["The number of values", "The largest value", "Zero"], "x̄ = Σwx / Σw.", "easy"),
 ("The weighted mean formula was written by Brahmagupta to find the:", "Mean depth of an irregular pit", ["Area of a circle", "Volume of a sphere", "Value of π"], "Brāhmasphuṭasiddhānta, c. 628 CE.", "std"),
 ("Śrīdharāchārya used weighted means to estimate:", "The purity of gold alloys", ["The speed of planets", "Prime numbers", "Lengths of shadows"], "Purity in varṇa.", "std"),
 ("In the varṇa system, pure gold has a purity of:", "16 varṇa", ["24 varṇa", "10 varṇa", "100 varṇa"], "k varṇa means k/16 gold.", "std"),
 ("Mixing 500 mL of 10% jaggery lemonade with 200 mL of 20% lemonade gives a concentration that is:", "Closer to 10%", ["Exactly 15%", "Closer to 20%", "30%"], "The larger quantity has more influence.", "std"),
 ("If all the weights in a weighted mean are doubled, the weighted mean:", "Does not change", ["Doubles", "Halves", "Becomes zero"], "The factor cancels from top and bottom.", "std"),
 ("A stacked bar chart is best for comparing:", "Totals while showing their components", ["Only percentages", "Only one value", "Angles"], "Bars are joined one after another.", "easy"),
 ("A 100% stacked bar chart shows:", "Proportions within each bar, not actual totals", ["Actual totals", "Only the largest category", "Changes over time only"], "Each bar is 100%.", "easy"),
 ("From a 100% stacked bar chart alone, we CANNOT tell:", "Which group has the larger actual number in a category", ["What fraction each part is", "Which part is largest within a bar", "That each bar totals 100%"], "Totals are hidden.", "std"),
 ("A 100% stacked bar chart is similar to a pie chart because both show:", "Parts of a whole", ["Exact totals", "Trends over time", "Averages"], "Length vs angle split proportionally.", "easy"),
 ("A disadvantage of stacked bars is that, apart from the first segment, segments:", "Do not start from zero, so they are harder to compare", ["Are always equal", "Cannot be coloured", "Show only totals"], "No common baseline.", "std"),
 ("The data on time spent by an average Indian on activities (2024) came from the:", "National Time Use Survey", ["Census of India", "IUCN Red List", "NCRB report"], "Source cited in the chapter.", "adv"),
 ("Looking only at the average of a very diverse group can:", "Hide differences within the data", ["Show every individual's value", "Always give the mode", "Remove all errors"], "Grouping reveals trends.", "easy"),
 ("When the time spent per day on activities is shown for one person as a single stacked bar of 24 hours, it is:", "Both a stacked bar and a 100% stacked bar", ["Only a pie chart", "A line graph", "A histogram"], "The total is fixed at 24 h.", "adv"),
 ("A cluster-column chart groups bars to compare:", "Several categories across several groups", ["Only one value", "Proportions only", "Time on a clock"], "Bars placed side by side.", "easy"),
]

def c10_two_groups(r):
    n1, n2 = r.randint(10, 40), r.randint(10, 40); a1, a2 = r.randint(55, 90), r.randint(55, 90)
    v = Fr(n1 * a1 + n2 * a2, n1 + n2)
    return Q(C10, f"Section A ({n1} students) averaged {a1} and Section B ({n2} students) averaged {a2}. The combined average is:", r2(float(v)), [r2((a1 + a2) / 2), r2(float(Fr(n1 * a2 + n2 * a1, n1 + n2))), r2(float(v) + 1.5)], f"({n1}×{a1} + {n2}×{a2})/{n1+n2} = {r2(float(v))}.")

def c10_mix(r):
    v1, v2 = r.choice([100, 200, 300, 400, 500]), r.choice([100, 200, 300, 400, 500]); c1, c2 = r.choice([5, 10, 15, 20]), r.choice([10, 20, 25, 30])
    c = Fr(v1 * c1 + v2 * c2, v1 + v2)
    return Q(C10, f"{v1} mL of a drink with {c1}% sugar is mixed with {v2} mL of a drink with {c2}% sugar. The sugar concentration of the mixture is:", f"{r2(float(c))}%", [f"{r2((c1+c2)/2)}%", f"{c1+c2}%", f"{r2(float(Fr(v1*c2+v2*c1, v1+v2)))}%"], f"({v1}×{c1} + {v2}×{c2})/{v1+v2}.")

def c10_weights(r):
    s = [r.randint(50, 95) for _ in range(3)]; w = r.choice([(3, 2, 5), (1, 1, 2), (2, 3, 5), (1, 2, 3), (3, 4, 5)])
    v = Fr(sum(a * b for a, b in zip(s, w)), sum(w))
    return Q(C10, f"Marks: internal {s[0]}%, project {s[1]}%, final {s[2]}%, combined in the ratio {w[0]} : {w[1]} : {w[2]}. The annual score is:", f"{r2(float(v))}%", [f"{r2(sum(s)/3)}%", f"{r2(float(Fr(sum(a*b for a,b in zip(s,w[::-1])),sum(w))))}%", f"{r2(float(v)+2)}%"], f"Σ(mark × weight)/{sum(w)}.")

def c10_varna(r):
    q = [r.randint(2, 15) for _ in range(3)]; p = r.sample(range(9, 16), 3)
    v = Fr(sum(a * b for a, b in zip(q, p)), sum(q))
    return Q(C10, f"A goldsmith melts {q[0]} units at {p[0]} varṇa, {q[1]} units at {p[1]} varṇa and {q[2]} units at {p[2]} varṇa. The purity of the result is about:", f"{r2(float(v))} varṇa", [f"{r2(sum(p)/3)} varṇa", f"{r2(float(v)+1)} varṇa", f"{r2(float(Fr(sum(p),sum(q))*3))} varṇa"], f"Σ(quantity × varṇa)/Σquantity.", "std")

def c10_alloy(r):
    wa, pa, wb, pb, pc = r.choice([200, 100, 150]), r.choice([70, 80, 60]), r.choice([120, 100, 50]), r.choice([50, 40]), r.choice([45, 30, 35])
    for target in range(pc + 1, pa):
        # (wa pa + wb pb + y pc) = target (wa + wb + y)
        num = wa * pa + wb * pb - target * (wa + wb); den = target - pc
        if den > 0 and num > 0 and num % den == 0 and 10 <= num // den <= 400:
            y = num // den
            return Q(C10, f"Batch A ({wa} kg, {pa}% copper) and batch B ({wb} kg, {pb}% copper) are mixed with batch C ({pc}% copper) to get {target}% copper. Batch C weighs:", f"{y} kg", [f"{y+20} kg", f"{wa+wb} kg" if wa + wb != y else f"{y-20} kg", f"{y//2} kg"], f"{wa}×{pa} + {wb}×{pb} + {pc}y = {target}({wa+wb} + y).", "adv")
    return c10_mix(r)

def c10_new_avg(r):
    n, a, x = r.randint(10, 30), r.randint(20, 60), None
    x = a + r.randint(5, 30); v = Fr(n * a + x, n + 1)
    return Q(C10, f"The average of {n} values is {a}. A new value {x} is added. The new average is:", r2(float(v)), [r2((a + x) / 2), r2(float(Fr(n * a + x, n))), str(a)], f"({n}×{a} + {x})/{n+1}.")

def c10_runrate(r):
    o, rr, last = r.randint(5, 19), r.randint(5, 9), r.randint(6, 20)
    v = Fr(o * rr + last, o + 1)
    return Q(C10, f"After {o} overs a team's run rate is {rr}. It scores {last} runs in the next over. The new run rate is:", r2(float(v)), [r2((rr + last) / 2), r2(float(Fr(o * rr + last, o))), str(rr + 1)], f"({o}×{rr} + {last})/{o+1}.")

def c10_profit(r):
    s1, p1, s2, p2 = r.choice([8000, 6000, 10000]), r.choice([20, 30, 25]), r.choice([1000, 2000, 4000]), r.choice([40, 50, 60])
    v = Fr(s1 * p1 + s2 * p2, s1 + s2)
    return Q(C10, f"A shop earns {p1}% profit on ₹{s1:,} of book sales and {p2}% on ₹{s2:,} of cover sales. Overall profit percentage on total sales is:", f"{r2(float(v))}%", [f"{r2((p1+p2)/2)}%", f"{p1+p2}%", f"{r2(float(v)+3)}%"], "Weighted by sales.", "std")

def c10_pct(r):
    tot = [r.randint(50, 300) for _ in range(3)]; s = sum(tot); i = r.randrange(3)
    return Q(C10, f"A family spends ₹{tot[0]} on food, ₹{tot[1]} on travel and ₹{tot[2]} on books in a week. In a 100% stacked bar, the {['food','travel','books'][i]} segment is about:", f"{r2(tot[i]/s*100)}%", [f"{r2(tot[(i+1)%3]/s*100)}%", f"{r2(100/3)}%", f"{r2(tot[i]/max(tot)*100) if tot[i]!=max(tot) else r2(tot[i]/s*50)}%"], f"{tot[i]}/{s} × 100.", "easy")

G10 = [c10_two_groups, c10_mix, c10_weights, c10_varna, c10_alloy, c10_new_avg, c10_runrate, c10_profit, c10_pct]

# ---------------- Chapter 11 ----------------
D11 = [
 ("An algorithm is:", "A step-by-step procedure to solve a problem", ["A guess", "A type of graph", "A single number"], "Precise steps.", "easy"),
 ("The word 'algorithm' comes from the name of:", "Al-Khwārizmī", ["Euclid", "Āryabhaṭa", "Algebra"], "Latin form 'Algoritmi'.", "easy"),
 ("Al-Khwārizmī's book, translated as 'Liber Algorismi de numero Indorum', was about:", "Indian numerals and arithmetic", ["Greek geometry", "Chinese calendars", "Roman law"], "It spread Indian arithmetic in Europe.", "std"),
 ("Al-Khwārizmī worked at the House of Wisdom in:", "Baghdad", ["Alexandria", "Ujjain", "Rome"], "c. 780–850 CE.", "std"),
 ("In column addition of two numbers, the carry can never be more than:", "1", ["2", "9", "10"], "Two digits plus carry ≤ 19.", "std"),
 ("Adding digit by digit is faster than counting dots because the work grows with:", "The number of digits", ["The value of the numbers", "The square of the value", "Nothing"], "One more column per extra digit.", "std"),
 ("A list in which we store divisors while running an algorithm is an example of a:", "Data structure", ["Theorem", "Counterexample", "Proposition"], "Organises information.", "easy"),
 ("Euclid's subtraction step uses the fact that, for m ≥ n:", "gcd(m, n) = gcd(n, m – n)", ["gcd(m, n) = m – n", "gcd(m, n) = gcd(m, m + n)", "gcd(m, n) = mn"], "Common divisors stay the same.", "std"),
 ("The stopping rule in Euclid's algorithm is:", "gcd(m, 0) = m", ["gcd(m, 1) = m", "gcd(0, 0) = 1", "Stop after 10 steps"], "When the second number is 0.", "std"),
 ("Why is Euclid's subtraction algorithm slow for gcd(99, 2)?", "It subtracts 2 about 49 times", ["It cannot handle odd numbers", "It needs prime factors", "It always takes one step"], "Steps grow with the value.", "std"),
 ("The 'division' (long division) method for gcd, using remainders, is found in:", "Āryabhaṭa's Āryabhaṭīya (499 CE)", ["Euclid's Elements only", "Fibonacci's Liber Abaci", "Newton's Principia"], "Repeated division by remainder.", "std"),
 ("The improved algorithm reduces gcd(m, n) to:", "gcd(n, m mod n)", ["gcd(n, m + n)", "gcd(m mod n, m)", "gcd(1, n)"], "Remainder replaces repeated subtraction.", "std"),
 ("With the division algorithm, the number of steps grows roughly with:", "The number of digits of the numbers", ["The value of the numbers", "The square of the value", "The number of prime factors"], "Much faster.", "adv"),
 ("To find all divisors of n by pairing (d, n/d), we only need to check numbers up to:", "√n", ["n", "n/2", "n²"], "Each pair has one member ≤ √n.", "adv"),
 ("In the improved common-divisor scan, we only check numbers up to:", "min(m, n)", ["max(m, n)", "m + n", "mn"], "A common divisor cannot exceed the smaller number.", "std"),
 ("A number n is prime exactly when its list of divisors:", "Has exactly two entries, 1 and n", ["Has one entry", "Is empty", "Has an odd number of entries"], "Definition of a prime.", "easy"),
 ("When the divisors of n are found by checking 1, 2, …, n in order, the list obtained is:", "In increasing order", ["In decreasing order", "Random", "Only primes"], "Checked systematically.", "easy"),
 ("If we check common divisors starting from min(m, n) and going down, we can:", "Stop at the first common divisor found — it is the gcd", ["Never find the gcd", "Find only 1", "Must check every number anyway"], "The first one found is the largest.", "adv"),
]

def c11_gcd(r):
    g = r.choice([1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 15, 25, 75])
    a, b = g * r.randint(3, 60), g * r.randint(3, 60)
    G = math.gcd(a, b)
    return Q(C11, f"Using Euclid's division algorithm, gcd({a}, {b}) =", str(G), [str(G * 2), str(abs(a - b)) if abs(a - b) != G else str(G + 1), str(min(a, b)) if min(a, b) != G else str(G * 3)], f"gcd = {G}.", "std")

def c11_mod(r):
    m, n = r.randint(20, 500), r.randint(3, 19)
    return Q(C11, f"{m} mod {n} (the remainder when {m} is divided by {n}) is:", str(m % n), [str(m // n), str((m % n + 1) % n), str(n - m % n) if n - m % n != m % n else str(m % n + 2)], f"{m} = {n}×{m//n} + {m%n}.", "easy")

def c11_steps(r):
    a, b = r.randint(30, 400), r.randint(5, 60)
    m, n = max(a, b), min(a, b); seq = [(m, n)]
    while n: m, n = n, m % n; seq.append((m, n))
    nxt = seq[1]
    return Q(C11, f"In the division algorithm, gcd({max(a,b)}, {min(a,b)}) is first reduced to:", f"gcd{nxt}".replace(" ", " "), [f"gcd({min(a,b)}, {max(a,b)-min(a,b)})", f"gcd({max(a,b)%min(a,b) or 1}, {max(a,b)})", f"gcd({min(a,b)}, {max(a,b)//min(a,b)})"], f"{max(a,b)} mod {min(a,b)} = {max(a,b)%min(a,b)}.", "std")

def c11_ndiv(r):
    n = r.choice([12, 18, 24, 30, 36, 48, 60, 72, 75, 90, 96, 100, 120, 144, 180, 375, 825])
    d = [k for k in range(1, n + 1) if n % k == 0]
    return Q(C11, f"The list of divisors of {n} produced by the algorithm has how many entries?", str(len(d)), [str(len(d) - 1), str(len(d) + 1), str(len(d) // 2)], "Divisors: " + ", ".join(map(str, d)) + ".", "std")

def c11_lcm(r):
    a, b = r.randint(4, 40), r.randint(4, 40)
    l = a * b // math.gcd(a, b)
    return Q(C11, f"Using lcm(a, b) = a × b ÷ gcd(a, b), lcm({a}, {b}) =", str(l), [str(a * b) if a * b != l else str(l * 2), str(math.gcd(a, b)), str(l + a)], f"gcd = {math.gcd(a,b)}; {a}×{b}/{math.gcd(a,b)} = {l}.", "std")

def c11_carry(r):
    a, b = r.randint(1000, 9999), r.randint(1000, 9999)
    carries = 0; c = 0; x, y = a, b
    while x or y:
        s = x % 10 + y % 10 + c; c = 1 if s >= 10 else 0; carries += c; x //= 10; y //= 10
    return Q(C11, f"When {a} and {b} are added column by column, how many times is the carry set to 1?", str(carries), [str((carries + 1) % 5), str((carries + 2) % 5), str((carries + 3) % 5)], f"Sum = {a+b}.", "adv")

G11 = [c11_gcd, c11_gcd, c11_mod, c11_steps, c11_ndiv, c11_lcm, c11_carry]

# ---------------- Chapter 12 ----------------
D12 = [
 ("The sum of the interior angles of any quadrilateral is:", "360°", ["180°", "540°", "270°"], "Split by a diagonal into two triangles.", "easy"),
 ("A convex quadrilateral is one in which:", "Every interior angle is less than 180°", ["One angle is more than 180°", "All sides are equal", "The diagonals do not meet"], "No dent.", "easy"),
 ("In a convex quadrilateral, the diagonals:", "Intersect each other", ["Never meet", "Are always equal", "Are always perpendicular"], "Unlike non-convex ones.", "std"),
 ("The opposite sides of a parallelogram are:", "Equal and parallel", ["Perpendicular", "Unequal", "Equal but not parallel"], "Theorem 1.", "easy"),
 ("The diagonals of a parallelogram:", "Bisect each other", ["Are always equal", "Are always perpendicular", "Bisect the angles always"], "Theorem 1(c).", "easy"),
 ("A quadrilateral with one pair of opposite sides equal and parallel is a:", "Parallelogram", ["Trapezium only", "Kite", "Rhombus always"], "Theorem 5.", "easy"),
 ("A parallelogram with one right angle is a:", "Rectangle", ["Rhombus", "Kite", "Trapezium"], "Adjacent angles are supplementary.", "easy"),
 ("A parallelogram with equal diagonals is a:", "Rectangle", ["Rhombus", "Kite", "General parallelogram"], "Equal diagonals force right angles.", "std"),
 ("A rhombus with perpendicular diagonals is:", "Not necessarily a square", ["Always a square", "Always a rectangle", "Impossible"], "Every rhombus has perpendicular diagonals.", "std"),
 ("A quadrilateral whose diagonals bisect each other at right angles is a:", "Rhombus", ["Rectangle", "Kite only", "Trapezium"], "Diagonals bisect ⇒ parallelogram; ⟂ ⇒ rhombus.", "std"),
 ("A quadrilateral with equal diagonals that is NOT a rectangle is the:", "Isosceles trapezium", ["Square", "General parallelogram", "Rhombus"], "Equal diagonals alone are not enough.", "adv"),
 ("The segment joining the midpoints of two sides of a triangle is:", "Parallel to the third side and half of it", ["Equal to the third side", "Perpendicular to the third side", "Twice the third side"], "Midpoint Theorem.", "easy"),
 ("A line through the midpoint of one side of a triangle, parallel to another side:", "Bisects the third side", ["Trisects the third side", "Is perpendicular to the third side", "Meets the opposite vertex"], "Converse of the Midpoint Theorem.", "easy"),
 ("Joining the midpoints of the sides of a triangle divides it into:", "4 congruent triangles", ["3 congruent triangles", "2 equal triangles", "4 triangles of different sizes"], "Each similar to the original.", "easy"),
 ("The medians of a triangle meet at the centroid, which divides each median in the ratio:", "2 : 1 from the vertex", ["1 : 1", "1 : 2 from the vertex", "3 : 1"], "Centroid Theorem.", "easy"),
 ("The midpoints of the sides of ANY quadrilateral form a:", "Parallelogram", ["Rectangle", "Square", "Kite"], "Varignon's theorem.", "easy"),
 ("If the diagonals of quadrilateral ABCD are equal, its Varignon parallelogram is a:", "Rhombus", ["Rectangle", "Square always", "Trapezium"], "Its sides are halves of the diagonals.", "adv"),
 ("If the diagonals of ABCD are perpendicular, its Varignon parallelogram is a:", "Rectangle", ["Rhombus", "Kite", "Trapezium"], "Its sides are parallel to the diagonals.", "adv"),
 ("A regular pentagon cannot tile the plane because:", "108° does not divide 360°", ["It has 5 sides", "Its sides are unequal", "Its diagonals are equal"], "Angles at a vertex must add to 360°.", "std"),
 ("Which quadrilaterals can tile the plane?", "Every quadrilateral (convex or not)", ["Only squares", "Only parallelograms", "Only rectangles"], "Shown using the Varignon grid.", "std"),
 ("The 'hat', the first aperiodic monotile, was discovered in:", "2023", ["1923", "2015", "1974"], "Smith, Myers, Kaplan and Goodman-Strauss.", "adv"),
 ("A device that makes exact scaled copies of a drawing using parallelograms is the:", "Pantograph", ["Protractor", "Compass", "Astrolabe"], "Also used in Watt's linkage.", "std"),
 ("In a self-intersecting quadrilateral, the sum of the four angles is:", "Less than 360°", ["Exactly 360°", "More than 360°", "Exactly 180°"], "Shown using the crossing point.", "adv"),
 ("The angle bisectors of a parallelogram with unequal adjacent sides form a:", "Rectangle", ["Rhombus", "Square", "Kite"], "Adjacent angles are supplementary, so bisectors meet at 90°.", "adv"),
 ("In parallelogram ABCD, points P and Q on diagonal BD with DP = BQ make APCQ a:", "Parallelogram", ["Rhombus always", "Square", "Kite"], "Its diagonals bisect each other.", "std"),
 ("In ancient Indian geometry, quadrilaterals were first classified according to whether their:", "Diagonals were equal or not", ["Sides were equal", "Angles were right angles", "Areas were equal"], "Then by sides.", "adv"),
]

def c12_angle(r):
    a, b, c = r.randint(50, 130), r.randint(50, 130), r.randint(50, 110)
    d = 360 - a - b - c
    if d <= 20 or d >= 175: return c12_angle(r)
    return Q(C12, f"Three angles of a quadrilateral are {a}°, {b}° and {c}°. The fourth angle is:", f"{d}°", [f"{180-a}°", f"{d+10}°", f"{360-a-b}°"], "Angles add to 360°.", "easy")

def c12_para(r):
    a = r.randint(40, 140)
    which = r.choice(["opposite", "adjacent"])
    v = a if which == "opposite" else 180 - a
    return Q(C12, f"One angle of a parallelogram is {a}°. The angle {which} to it is:", f"{v}°", [f"{180-v}°" if 180 - v != v else f"{v+20}°", f"{360-a}°", f"{a//2}°"], "Opposite angles are equal; adjacent ones are supplementary.", "easy")

def c12_ratio(r):
    p, q = r.choice([(2, 3), (3, 7), (1, 2), (4, 5), (2, 7), (1, 5)]); k = 180 / (p + q)
    if k != int(k): return c12_ratio(r)
    k = int(k)
    return Q(C12, f"Two adjacent angles of a parallelogram are in the ratio {p} : {q}. The larger angle is:", f"{q*k}°", [f"{p*k}°", f"{360*q//(p+q)}°", f"{q*k-10}°"], f"{p}x + {q}x = 180 ⇒ x = {k}.", "std")

def c12_mid(r):
    s = r.randint(6, 40)
    return Q(C12, f"In ΔABC, P and Q are midpoints of AB and AC. If BC = {s} cm, then PQ =", f"{r2(s/2)} cm", [f"{s} cm", f"{2*s} cm", f"{r2(s/3)} cm"], "Midpoint Theorem.", "easy")

def c12_peri(r):
    a, b, c = r.randint(5, 20), r.randint(5, 20), r.randint(5, 20)
    if not (a + b > c and b + c > a and a + c > b): return c12_peri(r)
    return Q(C12, f"A triangle has sides {a} cm, {b} cm and {c} cm. The triangle formed by joining the midpoints of its sides has perimeter:", f"{r2((a+b+c)/2)} cm", [f"{a+b+c} cm", f"{r2((a+b+c)/4)} cm", f"{2*(a+b+c)} cm"], "Each side is half of a side of the original.", "std")

def c12_centroid(r):
    m = r.choice([6, 9, 12, 15, 18, 21, 24, 27, 30])
    part = r.choice(["vertex", "midpoint"])
    v = Fr(2 * m, 3) if part == "vertex" else Fr(m, 3)
    return Q(C12, f"A median of a triangle is {m} cm long. The distance of the centroid from the {'vertex' if part=='vertex' else 'midpoint of the side'} along this median is:", f"{F(v)} cm", [f"{F(Fr(m,3)) if part=='vertex' else F(Fr(2*m,3))} cm", f"{F(Fr(m,2))} cm", f"{m} cm"], "Centroid divides the median 2 : 1.", "std")

def c12_varignon(r):
    d1, d2 = r.randint(6, 30), r.randint(6, 30)
    return Q(C12, f"A quadrilateral has diagonals {d1} cm and {d2} cm. The perimeter of its Varignon parallelogram is:", f"{d1+d2} cm", [f"{2*(d1+d2)} cm", f"{r2((d1+d2)/2)} cm", f"{d1*d2} cm"], "Its sides are half the diagonals, two of each.", "adv")

def c12_rect_diag(r):
    a, b = r.choice([(6, 8), (5, 12), (8, 15), (9, 12), (7, 24), (12, 16), (20, 21)])
    d = int(math.isqrt(a * a + b * b))
    return Q(C12, f"A rectangle has sides {a} cm and {b} cm. Each diagonal is:", f"{d} cm", [f"{a+b} cm", f"{d//2} cm" if d % 2 == 0 else f"{d+1} cm", f"{2*d} cm"], "Diagonals are equal; use the Baudhāyana–Pythagoras theorem.", "easy")

def c12_rhombus(r):
    p, q = r.choice([(6, 8), (10, 24), (16, 30), (12, 16), (18, 24), (14, 48)])
    s = int(math.isqrt((p // 2) ** 2 + (q // 2) ** 2))
    return Q(C12, f"The diagonals of a rhombus are {p} cm and {q} cm. Its side is:", f"{s} cm", [f"{(p+q)//2} cm", f"{s*2} cm", f"{int(math.isqrt(p*p+q*q))} cm"], "Diagonals bisect at right angles.", "std")

G12 = [c12_angle, c12_para, c12_ratio, c12_mid, c12_peri, c12_centroid, c12_varignon, c12_rect_diag, c12_rhombus]

# ---------------- Chapter 13 ----------------
D13 = [
 ("The standard form of a linear equation in two variables is:", "ax + by + c = 0 (a, b not both zero)", ["ax² + bx + c = 0", "y = x²", "a/x + b/y = c"], "Definition.", "easy"),
 ("A linear equation in two variables has:", "Infinitely many solutions", ["Exactly one solution", "No solution", "Exactly two solutions"], "Every point on its line.", "easy"),
 ("The graph of a linear equation in two variables is:", "A straight line", ["A circle", "A parabola", "A single point"], "Hence 'linear'.", "easy"),
 ("Is x = 3 a linear equation in two variables?", "Yes, as x + 0·y – 3 = 0", ["No, it has one variable", "No, it has no solution", "Only if y = 3"], "b may be zero.", "std"),
 ("The slope of a line through (x₁, y₁) and (x₂, y₂) is:", "(y₂ – y₁)/(x₂ – x₁)", ["(x₂ – x₁)/(y₂ – y₁)", "y₂ + y₁", "x₁y₂ – x₂y₁"], "Rise over run.", "easy"),
 ("A horizontal line has slope:", "0", ["1", "Undefined", "–1"], "No rise.", "easy"),
 ("The slope of a vertical line is:", "Undefined", ["0", "1", "Infinite and negative"], "Run is zero.", "std"),
 ("A line with positive slope:", "Rises from left to right", ["Falls from left to right", "Is horizontal", "Is vertical"], "y increases with x.", "easy"),
 ("For a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0, a unique solution exists when:", "a₁/a₂ ≠ b₁/b₂", ["a₁/a₂ = b₁/b₂ = c₁/c₂", "a₁/a₂ = b₁/b₂ ≠ c₁/c₂", "c₁ = c₂"], "The lines intersect.", "std"),
 ("When a₁/a₂ = b₁/b₂ = c₁/c₂, the two lines are:", "Coincident (infinitely many solutions)", ["Parallel (no solution)", "Intersecting at one point", "Perpendicular"], "Same line.", "std"),
 ("When a₁/a₂ = b₁/b₂ ≠ c₁/c₂, the two lines are:", "Parallel (no solution)", ["Coincident", "Intersecting", "Perpendicular"], "Same slope, different intercepts.", "std"),
 ("How many lines have a given slope AND pass through a given point?", "Exactly one", ["None", "Two", "Infinitely many"], "Slope and a point fix the line.", "std"),
 ("How many lines have a given slope?", "Infinitely many (all parallel)", ["Exactly one", "None", "Two"], "Different intercepts.", "easy"),
 ("The x-intercept of y = mx + c (m ≠ 0) is:", "–c/m", ["c/m", "–m/c", "c"], "Put y = 0.", "std"),
 ("A system solved by arranging coefficients in columns of counting rods (fangcheng) appears in:", "The Chinese Nine Chapters on the Mathematical Art", ["Euclid's Elements", "The Āryabhaṭīya", "Babylonian star charts"], "Essentially elimination.", "adv"),
 ("Mahāvīrāchārya's problem: 9 citrons + 7 wood-apples cost 107; 7 citrons + 9 wood-apples cost 101. One citron costs:", "8", ["5", "7", "9"], "Add: x + y = 13; subtract: x – y = 3.", "std"),
 ("Mahāvīrāchārya's Gaṇita Sāra Saṅgraha was written around:", "850 CE", ["499 CE", "1150 CE", "300 BCE"], "Contains the citron problem.", "adv"),
 ("The equations 3x + 4y = 7 and 6x + 8y = 14 have:", "The same set of solutions", ["No common solution", "Exactly one common solution", "Two common solutions"], "One is twice the other.", "easy"),
 ("The temperature numerically the same in °C and °F is:", "–40°", ["0°", "32°", "100°"], "F = 9C/5 + 32 = C ⇒ C = –40.", "std"),
]

def c13_solve(r):
    x, y = r.randint(-8, 10), r.randint(-8, 10)
    a1, b1, a2, b2 = [r.choice([-1, 1]) * r.randint(1, 7) for _ in range(4)]
    if a1 * b2 - a2 * b1 == 0: a2 += 1
    c1, c2 = a1 * x + b1 * y, a2 * x + b2 * y
    return Q(C13, f"Solve: {lin((a1,'x'),(b1,'y'))} = {c1} and {lin((a2,'x'),(b2,'y'))} = {c2}.", f"x = {x}, y = {y}", [f"x = {y}, y = {x}" if x != y else f"x = {x+1}, y = {y}", f"x = {-x}, y = {y}" if x else f"x = 1, y = {y}", f"x = {x}, y = {-y}" if y else f"x = {x}, y = 2"], "Eliminate one variable.", "std")

def c13_slope(r):
    x1, y1 = r.randint(-6, 6), r.randint(-6, 6); x2 = x1 + r.choice([-1, 1]) * r.randint(1, 6); y2 = y1 + r.randint(-8, 8)
    m = Fr(y2 - y1, x2 - x1)
    return Q(C13, f"The slope of the line through ({x1}, {y1}) and ({x2}, {y2}) is:", F(m), [F(1 / m) if m else "1", F(-m) if m else "–1", F(Fr(y2 + y1, x2 + x1)) if x2 + x1 and Fr(y2 + y1, x2 + x1) != m else "2"], f"({y2} – ({y1}))/({x2} – ({x1})).", "easy")

def c13_kind(r):
    a, b, c = r.randint(1, 6), r.randint(1, 6), r.randint(1, 9); k = r.choice([2, 3])
    t = r.choice(["unique", "none", "infinite"])
    if t == "unique": a2, b2, c2 = a * k, b * k + 1, c * k
    elif t == "none": a2, b2, c2 = a * k, b * k, c * k + 1
    else: a2, b2, c2 = a * k, b * k, c * k
    ans = {"unique": "Intersecting lines (unique solution)", "none": "Parallel lines (no solution)", "infinite": "Coincident lines (infinitely many solutions)"}[t]
    return Q(C13, f"The pair {lin((a,'x'),(b,'y'))} = {c} and {lin((a2,'x'),(b2,'y'))} = {c2} represents:", ans, [z for z in ["Intersecting lines (unique solution)", "Parallel lines (no solution)", "Coincident lines (infinitely many solutions)", "Perpendicular lines only"] if z != ans][:3], "Compare a₁/a₂, b₁/b₂, c₁/c₂.", "std")

def c13_check(r):
    a, b = r.choice([-1, 1]) * r.randint(1, 7), r.choice([-1, 1]) * r.randint(1, 7); x, y = r.randint(-5, 6), r.randint(-5, 6)
    c = a * x + b * y; on = r.random() < 0.5
    px, py = (x, y) if on else (x, y + 1)
    return Q(C13, f"Is ({px}, {py}) a solution of {lin((a,'x'),(b,'y'))} = {c}?", "Yes" if on else "No", ["No" if on else "Yes", "Only if x = 0", "Only on the y-axis"], f"LHS = {a*px+b*py}.", "easy")

def c13_param(r):
    x, y = r.randint(1, 4), r.choice([-1, 1]) * r.randint(1, 4); m, n = r.randint(1, 6), r.randint(1, 6)
    c1 = 2 * m * x + 3 * y; c2 = 4 * x + n * y
    return Q(C13, f"If ({x}, {y}) satisfies 2mx + 3y = {c1} and 4x + ny = {c2}, then m and n are:", f"m = {m}, n = {n}", [f"m = {n}, n = {m}" if m != n else f"m = {m+1}, n = {n}", f"m = {2*m}, n = {n}", f"m = {m}, n = {-n}"], "Substitute the point.", "std")

def c13_word(r):
    kind = r.choice(["notes", "pens", "taxi", "age", "fraction"])
    if kind == "notes":
        a, b = r.randint(5, 25), r.randint(5, 25)
        return Q(C13, f"Meena gets {a+b} notes of ₹50 and ₹100 worth ₹{50*a+100*b}. How many ₹50 notes?", str(a), [str(b), str(a + b), str((50 * a + 100 * b) // 100)], f"x + y = {a+b}, 50x + 100y = {50*a+100*b}.", "std")
    if kind == "pens":
        x, y = r.randint(2, 10), r.randint(3, 15); p, q = r.randint(2, 7), r.randint(2, 7)
        if p == q: q += 1
        return Q(C13, f"{p} pencils and {q} pens cost ₹{p*x+q*y}; {q} pencils and {p} pens cost ₹{q*x+p*y}. One pencil costs:", f"₹{x}", [f"₹{y}", f"₹{x+y}", f"₹{abs(x-y) or 1}" if abs(x - y) not in (x, y) else f"₹{x+1}"], "Add and subtract the equations.", "std")
    if kind == "taxi":
        f, k = r.randint(10, 60), r.randint(8, 20); d1, d2 = r.randint(5, 10), r.randint(12, 20)
        return Q(C13, f"A taxi charges a fixed fee plus a rate per km: ₹{f+k*d1} for {d1} km and ₹{f+k*d2} for {d2} km. The fixed fee is:", f"₹{f}", [f"₹{k}", f"₹{f+k}", f"₹{(f+k*d1)//d1}"], f"Rate = {k} per km.", "std")
    if kind == "age":
        s = r.randint(10, 25); n = r.randint(3, 4) * s - 10
        a = r.choice([5, 10])
        # n - a = p(s - a)? keep simple: present ages: n = 2s + c
        c = r.randint(2, 15); n = 2 * s + c
        return Q(C13, f"A father's age is {c} years more than twice his son's age, and their ages add up to {n+s}. The son's age is:", f"{s} years", [f"{n} years", f"{(n+s)//2} years", f"{s+c} years"], f"s + 2s + {c} = {n+s}.", "std")
    p, q = r.randint(2, 9), r.randint(3, 12)
    if math.gcd(p, q) != 1 or p >= q: p, q = 3, 5
    a = r.randint(1, 3)
    v1 = Fr(p + a, q + a)
    return Q(C13, f"A fraction becomes {F(v1)} when {a} is added to both its numerator and denominator, and {F(Fr(p, q + 1))} when 1 is added only to the denominator. The fraction is:", f"{p}/{q}", [f"{p+a}/{q+a}", f"{p}/{q+1}", f"{q}/{p}"], "Set up two linear equations.", "adv")

def c13_plan(r):
    f1, r1, f2, r2_ = r.choice([(50, 0.2, 30, 0.3), (100, 0.5, 60, 1.0), (40, 0.1, 20, 0.2), (80, 0.25, 50, 0.4)])
    t = (f1 - f2) / (r2_ - r1)
    return Q(C13, f"Plan A: ₹{f1} + ₹{r1}/min. Plan B: ₹{f2} + ₹{r2_}/min. Both cost the same at:", f"{t:g} minutes", [f"{(f1+f2)/(r1+r2_):g} minutes", f"{t*2:g} minutes", f"{t/2:g} minutes"], f"{f1} + {r1}t = {f2} + {r2_}t.", "std")

def c13_k(r):
    a, b, c = r.randint(1, 5), r.randint(1, 5), r.randint(1, 9)
    p = r.choice([2, 3, 4]) * a
    excl = Fr(p * b, a)
    return Q(C13, f"For what value of k do {a}x + {b}y = {c} and {p}x + ky = {c*r.choice([1,2])} fail to have a unique solution?", F(excl), [F(excl + 1), F(Fr(a * b, p)), F(-excl)], "Unique iff a₁/a₂ ≠ b₁/b₂.", "adv")

G13 = [c13_solve, c13_solve, c13_slope, c13_kind, c13_check, c13_param, c13_word, c13_word, c13_plan, c13_k]

# ---------------- Chapter 14 ----------------
D14 = [
 ("The total surface area of a cuboid of length l, width w and height h is:", "2(lw + wh + hl)", ["lwh", "lw + wh + hl", "4(l + w + h)"], "Six rectangular faces.", "easy"),
 ("The volume of a cube of side a is:", "a³", ["6a²", "3a", "a²"], "a × a × a.", "easy"),
 ("The curved surface area of a right circular cylinder is:", "2πrh", ["πr²h", "2πr(r + h)", "πrl"], "Unroll into a rectangle.", "easy"),
 ("The total surface area of a closed cylinder is:", "2πr(h + r)", ["2πrh", "πr²h", "πr(2h + r)"], "Curved surface plus two ends.", "easy"),
 ("The surface area of a cylinder open at one end (like a tumbler) is:", "πr(2h + r)", ["2πr(h + r)", "2πrh", "πr²h"], "Curved surface plus one end.", "std"),
 ("The volume of a cone is what fraction of the cylinder with the same base and height?", "1/3", ["1/2", "2/3", "1/4"], "Three cones of salt fill the cylinder.", "easy"),
 ("The slant height l of a cone satisfies:", "l² = h² + r²", ["l = h + r", "l² = h² – r²", "l = 2r"], "Baudhāyana–Pythagoras.", "easy"),
 ("The curved surface area of a cone is:", "πrl", ["2πrh", "πr²", "⅓πr²h"], "Unrolled into a sector.", "easy"),
 ("The surface area of a sphere is:", "4πr²", ["2πr²", "3πr²", "(4/3)πr³"], "Archimedes.", "easy"),
 ("The volume of a sphere is:", "(4/3)πr³", ["4πr²", "(2/3)πr³", "πr³"], "Archimedes.", "easy"),
 ("The total surface area of a solid hemisphere is:", "3πr²", ["2πr²", "4πr²", "πr²"], "Curved 2πr² + base πr².", "easy"),
 ("The volume of a sphere is what fraction of its smallest enclosing cylinder?", "2/3", ["1/3", "1/2", "3/4"], "(4/3)πr³ ÷ 2πr³.", "std"),
 ("Archimedes showed the surface area of a sphere equals the curved surface area of:", "The cylinder that fits tightly around it", ["A cone of the same radius", "A cube of side 2r", "A hemisphere"], "2πr × 2r = 4πr².", "std"),
 ("The volume of any pyramid is:", "⅓ × area of base × height", ["Area of base × height", "½ × base × height", "4 × base area"], "Same as a cone.", "easy"),
 ("A right circular cone is generated by rotating a right triangle about:", "One of its legs", ["Its hypotenuse", "Its median", "A point"], "The other leg becomes the radius.", "easy"),
 ("In a right circular cylinder, the axis is:", "Perpendicular to the base", ["Inclined to the base", "Parallel to the base", "Along a diameter of the base"], "Oblique cylinders have inclined axes.", "easy"),
 ("When a cube is cut into many small cubes, the total volume stays the same but the total surface area:", "Increases", ["Decreases", "Stays the same", "Becomes zero"], "Big change with consequences in biology.", "std"),
 ("For the same volume, which needs less covering material?", "A cube", ["A long thin cuboid", "A flat sheet-like cuboid", "They all need the same"], "Cube has the least surface among cuboids.", "std"),
 ("A string 1 m longer than the equator is raised uniformly above the earth. Its height above the ground is about:", "16 cm (1/(2π) m)", ["1 mm", "1 m", "Depends on the size of the earth"], "Δr = 1/(2π) for any sphere.", "adv"),
 ("The equirectangular (rectangular) world map is most distorted:", "Near the poles", ["Near the equator", "Everywhere equally", "Only over oceans"], "Projection onto a cylinder.", "std"),
 ("Spheres are not used as basic units of volume because:", "They leave gaps when packed", ["They are too small", "They have no volume", "They are irrational"], "Cubes fill space completely.", "std"),
 ("The pyramidal Shivling Peak is in:", "Uttarakhand", ["Himachal Pradesh", "Sikkim", "Ladakh"], "Formed by glacier erosion.", "adv"),
]

PI = Fr(22, 7)

def c14_cube(r):
    a = r.randint(2, 15); kind = r.choice(["tsa", "vol", "side"])
    if kind == "tsa": return Q(C14, f"The total surface area of a cube of side {a} cm is:", f"{6*a*a} cm²", [f"{4*a*a} cm²", f"{a**3} cm²", f"{6*a} cm²"], "6a².", "easy")
    if kind == "vol": return Q(C14, f"The volume of a cube of side {a} cm is:", f"{a**3} cm³", [f"{6*a*a} cm³", f"{3*a} cm³", f"{a*a} cm³"], "a³.", "easy")
    return Q(C14, f"A cube has volume {a**3} cm³. Its total surface area is:", f"{6*a*a} cm²", [f"{a**3} cm²", f"{4*a*a} cm²", f"{6*a} cm²"], f"Side {a} cm.", "std")

def c14_cuboid(r):
    l, w, h = r.randint(2, 20), r.randint(2, 15), r.randint(2, 12)
    k = r.choice(["tsa", "vol"])
    if k == "tsa": return Q(C14, f"The total surface area of a cuboid {l} cm × {w} cm × {h} cm is:", f"{2*(l*w+w*h+h*l)} cm²", [f"{l*w*h} cm²", f"{l*w+w*h+h*l} cm²", f"{4*(l+w+h)} cm²"], "2(lw + wh + hl).", "easy")
    return Q(C14, f"The volume of a cuboid {l} cm × {w} cm × {h} cm is:", f"{l*w*h} cm³", [f"{2*(l*w+w*h+h*l)} cm³", f"{l+w+h} cm³", f"{l*w} cm³"], "lwh.", "easy")

def c14_paint(r):
    n = r.randint(3, 8)
    k = r.choice([3, 2, 1, 0])
    v = {3: 8, 2: 12 * (n - 2), 1: 6 * (n - 2) ** 2, 0: (n - 2) ** 3}[k]
    others = [x for x in {8, 12 * (n - 2), 6 * (n - 2) ** 2, (n - 2) ** 3, n ** 3} if x != v]
    return Q(C14, f"A {n} cm cube painted on all faces is cut into 1 cm cubes. How many small cubes have exactly {k} painted face{'s' if k!=1 else ''}?", str(v), [str(x) for x in others[:3]], "Corners 8, edges 12(n–2), faces 6(n–2)², inside (n–2)³.", "adv")

def c14_pack(r):
    L, s = r.choice([(2, 20), (1, 10), (3, 30), (1, 25), (2, 25)]); n = (L * 100 // s) ** 3
    return Q(C14, f"How many cubes of side {s} cm can be packed in a cubical box of side {L} m?", f"{n:,}".replace(",", ""), [str((L * 100 // s) ** 2), str(L * 100 // s * 6), str(n // 10)], f"({L*100}/{s})³.", "std")

def c14_cyl(r):
    rr, h = r.choice([7, 14, 3.5, 21, 10.5]), r.randint(5, 30)
    R = Fr(rr).limit_denominator(2); k = r.choice(["csa", "tsa", "vol"])
    if k == "csa": v = 2 * PI * R * h; u = "cm²"; f = "2πrh"
    elif k == "tsa": v = 2 * PI * R * (h + R); u = "cm²"; f = "2πr(h + r)"
    else: v = PI * R * R * h; u = "cm³"; f = "πr²h"
    alt = [2 * PI * R * h, 2 * PI * R * (h + R), PI * R * R * h, PI * R * (2 * h + R)]
    w = [f"{r2(float(x))} {u}" for x in alt if x != v][:3]
    return Q(C14, f"For a cylinder with radius {rr} cm and height {h} cm (π = 22/7), the {'curved surface area' if k=='csa' else 'total surface area' if k=='tsa' else 'volume'} is:", f"{r2(float(v))} {u}", w, f"{f}.", "std")

def c14_cone(r):
    rr, h, l = r.choice([(3, 4, 5), (5, 12, 13), (6, 8, 10), (7, 24, 25), (8, 15, 17), (9, 12, 15), (12, 16, 20), (21, 20, 29)])
    k = r.choice(["csa", "tsa", "vol", "slant"])
    if k == "slant": return Q(C14, f"A cone has radius {rr} cm and height {h} cm. Its slant height is:", f"{l} cm", [f"{rr+h} cm", f"{h-rr if h>rr else rr-h} cm", f"{l+1} cm"], "√(r² + h²).", "easy")
    v = {"csa": PI * rr * l, "tsa": PI * rr * (l + rr), "vol": Fr(1, 3) * PI * rr * rr * h}[k]
    u = "cm³" if k == "vol" else "cm²"
    alt = [PI * rr * l, PI * rr * (l + rr), Fr(1, 3) * PI * rr * rr * h, PI * rr * rr * h, PI * rr * h]
    w = [f"{r2(float(x))} {u}" for x in alt if x != v][:3]
    return Q(C14, f"For a cone with radius {rr} cm and height {h} cm (π = 22/7), the {'curved surface area' if k=='csa' else 'total surface area' if k=='tsa' else 'volume'} is:", f"{r2(float(v))} {u}", w, f"Slant height {l} cm.", "std")

def c14_sphere(r):
    rr = r.choice([7, 14, 21, 3.5, 0.7, 10.5]); R = Fr(rr).limit_denominator(10)
    k = r.choice(["sa", "vol", "hcsa", "htsa", "hvol"])
    v = {"sa": 4 * PI * R * R, "vol": Fr(4, 3) * PI * R ** 3, "hcsa": 2 * PI * R * R, "htsa": 3 * PI * R * R, "hvol": Fr(2, 3) * PI * R ** 3}[k]
    name = {"sa": "surface area of a sphere", "vol": "volume of a sphere", "hcsa": "curved surface area of a hemisphere", "htsa": "total surface area of a solid hemisphere", "hvol": "volume of a hemisphere"}[k]
    u = "cm³" if "vol" in k else "cm²"
    alt = [4 * PI * R * R, 2 * PI * R * R, 3 * PI * R * R] if u == "cm²" else [Fr(4, 3) * PI * R ** 3, Fr(2, 3) * PI * R ** 3, PI * R ** 3, 4 * PI * R ** 3]
    w = [f"{r2(float(x))} {u}" for x in alt if x != v][:3]
    if len(w) < 3: w.append(f"{r2(float(v*2))} {u}")
    return Q(C14, f"The {name} of radius {rr} cm (π = 22/7) is:", f"{r2(float(v))} {u}", w, "Use the standard formula.", "std")

def c14_ratio(r):
    k = r.choice([2, 3, 4, Fr(1, 2), Fr(3, 2)])
    what = r.choice(["surface areas", "volumes"])
    v = k ** 2 if what == "surface areas" else k ** 3
    return Q(C14, f"The radius of one sphere is {F(k)} times that of another. The ratio of their {what} is:", f"{F(v)} : 1", [f"{F(k)} : 1", f"{F(k**3 if what=='surface areas' else k**2)} : 1", f"{F(2*k)} : 1"], "SA ∝ r², V ∝ r³.", "std")

def c14_percent(r):
    p = r.choice([10, 20, 50, 30])
    k = r.choice(["volume", "surface area"])
    f = (1 + p / 100) ** (3 if k == "volume" else 2)
    return Q(C14, f"The radius of a sphere increases by {p}%. Its {k} increases by:", f"{r2((f-1)*100)}%", [f"{p*3 if k=='volume' else p*2}%", f"{p}%", f"{r2(((1+p/100)**(2 if k=='volume' else 3)-1)*100)}%"], f"(1 + {p/100})^{3 if k=='volume' else 2} – 1.", "adv")

def c14_recast(r):
    a, rr, h = r.choice([(12, 2, 12), (10, 1, 7), (14, 2, 7), (11, 1, 14)])
    n = int(a ** 3 / float(PI * rr * rr * h))
    return Q(C14, f"A metal cube of side {a} cm is melted into rods of radius {rr} cm and height {h} cm. About how many complete rods are formed? (π = 22/7)", str(n), [str(n + 1), str(n * 2), str(max(1, n - 3))], f"{a**3} ÷ {r2(float(PI*rr*rr*h))}.", "adv")

def c14_crow(r):
    R, rise, m = r.choice([(4, 4, 1), (3, 4, 1), (6, 2, 1), (5, 4, 1), (4, 3, 1), (6, 1, 1)])
    n = Fr(R * R * rise * 3, 4 * m ** 3)
    if n.denominator != 1: return c14_cube(r)
    return Q(C14, f"A cylindrical glass of radius {R} cm has water that must rise by {rise} cm. How many marbles of radius {m} cm must be dropped in?", str(n), [str(n * 2), str(R * R * rise), str(n // 2 or 1)], f"πR²h ÷ (4/3)πr³ = {n}.", "adv")

def c14_two_cubes(r):
    a = r.randint(2, 9)
    return Q(C14, f"Two cubes, each of volume {a**3} cm³, are joined end to end. The surface area of the resulting cuboid is:", f"{10*a*a} cm²", [f"{12*a*a} cm²", f"{8*a*a} cm²", f"{2*a**3} cm²"], f"Cuboid {2*a} × {a} × {a}.", "std")

def c14_faces(r):
    l, w, h = r.randint(2, 9), r.randint(2, 9), r.randint(2, 9)
    return Q(C14, f"Three faces of a cuboid meeting at a corner have areas {l*w}, {w*h} and {h*l} cm². Its volume is:", f"{l*w*h} cm³", [f"{l*w+w*h+h*l} cm³", f"{l*w*w*h*h*l} cm³", f"{2*(l*w+w*h+h*l)} cm³"], "Volume = √(product of the three areas).", "adv")

G14 = [c14_cube, c14_cuboid, c14_paint, c14_pack, c14_cyl, c14_cyl, c14_cone, c14_cone, c14_sphere, c14_sphere, c14_ratio, c14_percent, c14_recast, c14_crow, c14_two_cubes, c14_faces]

CHAPTERS_C = [(C9, D9, G9), (C10, D10, G10), (C11, D11, G11), (C12, D12, G12), (C13, D13, G13), (C14, D14, G14)]
