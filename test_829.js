window.testBank = window.testBank || {};
window.testBank['test_829'] = {
  title: "PreRCT-05 Pre-Test (Mixed Maths: Vectors, 3D, Matrices, Relations, Functions, ITF, LCD, MOD, Complex, AOD, Integration, P&C)",
  category: "Pre-Tests Maths",
  uploadedAt: "2026-11-29T12:30:00Z",
  timeLimitMins: 80,
  examPattern: "main",
  shuffleQuestions: false,
  randomizePoolSize: 0,
  questions: [
    // Q1 | Fresh | Sets and Relations
    {
          "type": "mcq",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 1,
          "text": "<div class='section-instruction'><h3>SECTION - A (Maximum Marks: 80)</h3><ul><li>This section contains <b>20 multiple choice questions</b>. Each question has four options (1), (2), (3) and (4), out of which <b>only one</b> is correct.</li></ul><div class='marking-box'>Correct answer: +4 &nbsp;|&nbsp; Incorrect answer: &minus;1 &nbsp;|&nbsp; Unattempted: 0</div></div>Let $A=\\{1,2,3,4\\}$. The number of relations on $A$ that are reflexive and symmetric but not transitive is:",
          "options": [
                "15",
                "49",
                "64",
                "34"
          ],
          "solution": "A reflexive and symmetric relation is fixed by choosing which of the $\\binom42=6$ unordered pairs $\\{i,j\\}$ ($i\\ne j$) it contains: $2^{6}=64$ relations.<br>Those that are also transitive are exactly the equivalence relations on $A$, i.e. the partitions of $A$: Bell number $B_4=15$.<br>Required number $=64-15=49$.<br><b>Answer: (2)</b>"
    },
    // Q2 | Fresh | Functions
    {
          "type": "mcq",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 2,
          "text": "Let $f(x)=\\dfrac{x}{\\sqrt{1+x^{2}}}$ and let $f_{n}=f\\circ f\\circ\\cdots\\circ f$ ($n$ times). Then $f_{12}(2)$ is equal to:",
          "options": [
                "$\\dfrac17$",
                "$\\dfrac47$",
                "$\\dfrac27$",
                "$\\dfrac{2}{\\sqrt{13}}$"
          ],
          "solution": "$f_{2}(x)=\\dfrac{f(x)}{\\sqrt{1+f(x)^{2}}}=\\dfrac{x}{\\sqrt{1+2x^{2}}}$, and by induction $f_{n}(x)=\\dfrac{x}{\\sqrt{1+nx^{2}}}$.<br>Hence $f_{12}(2)=\\dfrac{2}{\\sqrt{1+12\\cdot4}}=\\dfrac27$.<br><b>Answer: (3)</b>"
    },
    // Q3 | Replica: JEE Main 2022 (24 Jun, S-1) Q61 | Inverse Trigonometric Functions
    {
          "type": "mcq",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 0,
          "text": "The set of all values of $k$ for which $\\left(\\sin^{-1}x\\right)^{3}+\\left(\\cos^{-1}x\\right)^{3}=k\\pi^{3}$ has a solution is the interval:",
          "options": [
                "$\\left[\\dfrac1{32},\\dfrac78\\right]$",
                "$\\left[\\dfrac1{32},\\dfrac78\\right)$",
                "$\\left[\\dfrac18,\\dfrac78\\right]$",
                "$\\left(\\dfrac1{32},\\dfrac78\\right]$"
          ],
          "solution": "Let $a=\\dfrac\\pi2$ and $s=\\sin^{-1}x\\in[-a,a]$; then $\\cos^{-1}x=a-s$.<br>$g(s)=s^{3}+(a-s)^{3}=3as^{2}-3a^{2}s+a^{3}$ is a parabola with vertex at $s=\\dfrac a2\\in[-a,a]$, where $g=\\dfrac{a^{3}}4=\\dfrac{\\pi^{3}}{32}$ (minimum).<br>At $s=-a$: $g=7a^{3}=\\dfrac{7\\pi^{3}}8$ (maximum).<br>So $k\\in\\left[\\dfrac1{32},\\dfrac78\\right]$.<br><b>Answer: (1)</b>"
    },
    // Q4 | Fresh | Vector Algebra
    {
          "type": "mcq",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 2,
          "text": "Let $\\vec a,\\vec b,\\vec c$ be non-coplanar vectors and let $\\vec p=2\\vec a-\\vec b+\\vec c$, $\\vec q=\\vec a+2\\vec b-\\vec c$, $\\vec r=\\vec a+\\vec b-3\\vec c$. If the volume of the tetrahedron with coterminous edges $\\vec p,\\vec q,\\vec r$ is $13$ cubic units, then the volume of the parallelepiped with coterminous edges $\\vec a,\\vec b,\\vec c$ is:",
          "options": [
                "12",
                "9",
                "6",
                "3"
          ],
          "solution": "$[\\vec p\\ \\vec q\\ \\vec r]=\\begin{vmatrix}2&-1&1\\\\1&2&-1\\\\1&1&-3\\end{vmatrix}[\\vec a\\ \\vec b\\ \\vec c]=-13\\,[\\vec a\\ \\vec b\\ \\vec c]$.<br>Volume of the tetrahedron $=\\dfrac16\\left|[\\vec p\\ \\vec q\\ \\vec r]\\right|=\\dfrac{13}{6}\\left|[\\vec a\\ \\vec b\\ \\vec c]\\right|=13$, so $\\left|[\\vec a\\ \\vec b\\ \\vec c]\\right|=6$.<br><b>Answer: (3)</b>"
    },
    // Q5 | Fresh | Limits, Continuity and Differentiability
    {
          "type": "mcq",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 0,
          "text": "Let $f(x)=[x^{2}]-[x]^{2}$, where $[\\cdot]$ denotes the greatest integer function. The number of points in the interval $(0,3)$ at which $f$ is discontinuous is:",
          "options": [
                "7",
                "6",
                "8",
                "9"
          ],
          "solution": "$[x^{2}]$ jumps (by $1$) at $x=\\sqrt k$ for $k=1,2,\\dots,8$, and $[x]^{2}$ jumps at $x=1$ (by $1$) and $x=2$ (by $3$).<br>At $x=1$ both jump by $1$, so the jumps cancel and $f$ is continuous.<br>At $x=2$ the jumps are $1$ and $3$, which do not cancel.<br>At $\\sqrt2,\\sqrt3,\\sqrt5,\\sqrt6,\\sqrt7,\\sqrt8$ only $[x^{2}]$ jumps.<br>Discontinuities: $\\sqrt2,\\sqrt3,2,\\sqrt5,\\sqrt6,\\sqrt7,\\sqrt8$, i.e.<br>$7$ points.<br><b>Answer: (1)</b>"
    },
    // Q6 | Fresh | Three Dimensional Geometry
    {
          "type": "mcq",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 3,
          "text": "Let $L_{1}:\\dfrac{x-2}{1}=\\dfrac{y-1}{-2}=\\dfrac{z}{-1}$ and $L_{2}:\\dfrac{x+2}{1}=\\dfrac{y-3}{1}=\\dfrac{z-2}{1}$. A line through $P(-2,3,1)$ meets $L_{1}$ at $A$ and $L_{2}$ at $B$. Then the length $AB$ is equal to:",
          "options": [
                "9",
                "$3\\sqrt3$",
                "$4\\sqrt2$",
                "6"
          ],
          "solution": "The plane through $P$ and $L_{1}$ has normal $(1,-2,-1)\\times(-4,2,1)=(0,3,-6)\\parallel(0,1,-2)$, so it is $y-2z=1$.<br>$L_{2}$: $(-2+t,\\,3+t,\\,2+t)$ lies in it when $3+t-4-2t=1$, so $t=-2$ and $B=(-4,1,0)$.<br>Line $PB$ has direction $(2,2,1)$: points $(-2+2u,\\,3+2u,\\,1+u)$.<br>Setting this equal to a point $(2+s,\\,1-2s,\\,-s)$ of $L_{1}$ gives $u=1,\\ s=-2$, so $A=(0,5,2)$.<br>$AB=|(-4,-4,-2)|=6$.<br><b>Answer: (4)</b>"
    },
    // Q7 | Fresh | Matrices and Determinants
    {
          "type": "mcq",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 1,
          "text": "Let $A=\\begin{pmatrix}1&0&0\\\\1&1&0\\\\1&1&1\\end{pmatrix}$. The sum of all the elements of the matrix $A^{20}$ is:",
          "options": [
                "210",
                "253",
                "273",
                "240"
          ],
          "solution": "$A=I+N$ with $N=\\begin{pmatrix}0&0&0\\\\1&0&0\\\\1&1&0\\end{pmatrix}$, $N^{2}=\\begin{pmatrix}0&0&0\\\\0&0&0\\\\1&0&0\\end{pmatrix}$ and $N^{3}=O$.<br>Since $I$ and $N$ commute, $A^{n}=I+nN+\\binom n2N^{2}$.<br>Sum of elements: $3+3n+\\binom n2$.<br>For $n=20$: $3+60+190=253$.<br><b>Answer: (2)</b>"
    },
    // Q8 | Fresh | Applications of Derivatives
    {
          "type": "mcq",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 3,
          "text": "Let $f(x)=x^{3}-3x+1$. The number of distinct real roots of the equation $f(f(x))=0$ is:",
          "options": [
                "9",
                "3",
                "5",
                "7"
          ],
          "solution": "$f(-2)=-1,\\ f(-1)=3,\\ f(0)=1,\\ f(1)=-1,\\ f(2)=3$, so $f$ has three real roots $a\\in(-2,-1)$, $b\\in(0,1)$, $c\\in(1,2)$.<br>$f$ has local maximum $3$ at $x=-1$ and local minimum $-1$ at $x=1$, so $f(x)=k$ has three real roots if $-1\\lt k\\lt3$ and exactly one if $k\\lt-1$ or $k\\gt3$.<br>$f(f(x))=0$ means $f(x)\\in\\{a,b,c\\}$.<br>Here $a\\lt-1$ gives $1$ root, while $b,c\\in(-1,3)$ give $3$ roots each.<br>Total $=1+3+3=7$.<br><b>Answer: (4)</b>"
    },
    // Q9 | Replica: JEE Main 2023 (10 Apr, S-1) Q62 | Indefinite Integration
    {
          "type": "mcq",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 0,
          "text": "If $I(x)=\\displaystyle\\int e^{\\cos^{2}x}\\left(\\cos x-\\sin x\\,\\sin2x\\right)dx$ and $I(0)=3$, then $I\\!\\left(\\dfrac\\pi3\\right)$ is equal to:",
          "options": [
                "$3+\\dfrac{\\sqrt3}{2}e^{1/4}$",
                "$3+\\dfrac{\\sqrt3}{2}e^{3/4}$",
                "$3+\\dfrac12e^{1/4}$",
                "$\\dfrac{\\sqrt3}{2}e^{1/4}$"
          ],
          "solution": "$\\dfrac{d}{dx}\\left(e^{\\cos^{2}x}\\sin x\\right)=e^{\\cos^{2}x}\\left(\\cos x-2\\sin^{2}x\\cos x\\right)=e^{\\cos^{2}x}\\left(\\cos x-\\sin x\\sin2x\\right)$.<br>So $I(x)=e^{\\cos^{2}x}\\sin x+C$, and $I(0)=C=3$.<br>$I\\!\\left(\\tfrac\\pi3\\right)=e^{1/4}\\cdot\\tfrac{\\sqrt3}{2}+3$.<br><b>Answer: (1)</b>"
    },
    // Q10 | Fresh | Complex Numbers
    {
          "type": "mcq",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 2,
          "text": "The number of roots of the equation $z^{6}+z^{3}+1=0$ whose real part is positive is:",
          "options": [
                "2",
                "3",
                "4",
                "6"
          ],
          "solution": "$z^{3}=\\omega$ or $\\omega^{2}$, i.e.<br>$z^{3}=e^{\\pm2\\pi i/3}$.<br>Hence $z=e^{i\\theta}$ with $\\theta=\\pm40^\\circ,\\ \\pm80^\\circ,\\ \\pm160^\\circ$ (the six arguments obtained by adding multiples of $120^\\circ$ to $\\pm40^\\circ$).<br>$\\operatorname{Re}z\\gt0$ needs $|\\theta|\\lt90^\\circ$: $\\pm40^\\circ,\\pm80^\\circ$, giving $4$ roots.<br><b>Answer: (3)</b>"
    },
    // Q11 | Fresh | Permutations and Combinations
    {
          "type": "mcq",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 2,
          "text": "The number of ways of selecting three distinct numbers from $\\{1,2,3,\\dots,30\\}$ so that their sum is divisible by $3$ is:",
          "options": [
                "1240",
                "1450",
                "1360",
                "1000"
          ],
          "solution": "Among $1,\\dots,30$ exactly $10$ numbers leave each remainder $0,1,2$ on division by $3$.<br>The sum is divisible by $3$ if all three have the same remainder, $3\\binom{10}{3}=360$ ways, or if the remainders are $0,1,2$ in some order, $10\\cdot10\\cdot10=1000$ ways.<br>Total $=1360$.<br><b>Answer: (3)</b>"
    },
    // Q12 | Replica: JEE Main 2026 (21 Jan, S-1) Q62 | Definite Integration
    {
          "type": "mcq",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 0,
          "text": "The value of $\\displaystyle\\int_{-\\pi/3}^{\\pi/3}\\dfrac{3\\pi+x^{7}\\cos x}{1-\\sin|x|}\\,dx$ is equal to:",
          "options": [
                "$6\\pi\\left(1+\\sqrt3\\right)$",
                "$3\\pi\\left(1+\\sqrt3\\right)$",
                "$6\\pi\\left(2+\\sqrt3\\right)$",
                "$6\\pi\\sqrt3$"
          ],
          "solution": "$x^{7}\\cos x$ is odd while $1-\\sin|x|$ is even, so that part integrates to $0$.<br>The remaining integral is $2\\cdot3\\pi\\displaystyle\\int_{0}^{\\pi/3}\\dfrac{dx}{1-\\sin x}=6\\pi\\left[\\tan x+\\sec x\\right]_{0}^{\\pi/3}=6\\pi\\left[(\\sqrt3+2)-1\\right]=6\\pi(1+\\sqrt3)$.<br><b>Answer: (1)</b>"
    },
    // Q13 | Fresh | Methods of Differentiation
    {
          "type": "mcq",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 2,
          "text": "Let $f(x)=x^{3}+x+1$ and let $g$ be the inverse function of $f$. Then $g''(3)$ is equal to:",
          "options": [
                "$\\dfrac3{32}$",
                "$-\\dfrac3{64}$",
                "$-\\dfrac3{32}$",
                "$-\\dfrac1{16}$"
          ],
          "solution": "$f(1)=3$, so $g(3)=1$.<br>$g'(y)=\\dfrac1{f'(g(y))}$ and $g''(y)=-\\dfrac{f''(g(y))\\,g'(y)}{\\left[f'(g(y))\\right]^{2}}=-\\dfrac{f''(g(y))}{\\left[f'(g(y))\\right]^{3}}$.<br>With $f'(1)=4$ and $f''(1)=6$: $g''(3)=-\\dfrac{6}{64}=-\\dfrac3{32}$.<br><b>Answer: (3)</b>"
    },
    // Q14 | Fresh | Applications of Derivatives
    {
          "type": "mcq",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 3,
          "text": "The tangent at the point $\\left(t,e^{-t}\\right)$, $t\\ge0$, on the curve $y=e^{-x}$ and the coordinate axes enclose a triangle. The maximum possible area of this triangle is:",
          "options": [
                "$\\dfrac1e$",
                "$\\dfrac12$",
                "$\\dfrac{4}{e^{2}}$",
                "$\\dfrac2e$"
          ],
          "solution": "Tangent: $y-e^{-t}=-e^{-t}(x-t)$.<br>Intercepts: $x=t+1$ and $y=e^{-t}(1+t)$.<br>Area $A(t)=\\dfrac12(t+1)^{2}e^{-t}$.<br>$A'(t)=\\dfrac12(t+1)e^{-t}\\left[2-(t+1)\\right]=\\dfrac12(t+1)(1-t)e^{-t}$, which is positive for $0\\le t\\lt1$ and negative for $t\\gt1$.<br>Maximum at $t=1$: $A=\\dfrac12\\cdot4\\cdot e^{-1}=\\dfrac2e$ (compare $A(0)=\\dfrac12$).<br><b>Answer: (4)</b>"
    },
    // Q15 | Replica: JEE Main 2025 (2 Apr, S-1) Q72 | Definite Integration
    {
          "type": "mcq",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 0,
          "text": "The value of $\\displaystyle\\int_{0}^{\\ln5}\\left[e^{x}\\right]dx$, where $[\\cdot]$ denotes the greatest integer function, is:",
          "options": [
                "$\\ln\\dfrac{625}{24}$",
                "$\\ln\\dfrac{625}{12}$",
                "$4\\ln5-\\ln6$",
                "$\\ln120$"
          ],
          "solution": "$[e^{x}]=k$ for $x\\in[\\ln k,\\ln(k+1))$, $k=1,2,3,4$.<br>The integral is $1(\\ln2-0)+2(\\ln3-\\ln2)+3(\\ln4-\\ln3)+4(\\ln5-\\ln4)=4\\ln5-\\ln2-\\ln3-\\ln4=4\\ln5-\\ln24=\\ln\\dfrac{625}{24}$.<br><b>Answer: (1)</b>"
    },
    // Q16 | Replica: JEE Main 2026 (21 Jan, S-1) Q60 | Limits, Continuity and Differentiability
    {
          "type": "mcq",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 0,
          "text": "Let $f:\\mathbb R\\to(0,\\infty)$ be a twice differentiable function with $f(5)=20$, $f'(5)=0$ and $f''(5)=8$. Then $\\displaystyle\\lim_{x\\to2}\\ln\\left(\\dfrac{f(3+x)}{f(5)}\\right)^{\\frac{25}{(x-2)^{2}}}$ is equal to:",
          "options": [
                "5",
                "$\\dfrac52$",
                "10",
                "$e^{5}$"
          ],
          "solution": "Put $h=x-2$.<br>Then $f(5+h)=20+\\dfrac{8}{2}h^{2}+o(h^{2})$, so $\\dfrac{f(5+h)}{f(5)}=1+\\dfrac{h^{2}}5+o(h^{2})$ and $\\ln\\dfrac{f(5+h)}{f(5)}\\sim\\dfrac{h^{2}}5$.<br>The limit is $\\dfrac{25}{h^{2}}\\cdot\\dfrac{h^{2}}{5}=5$.<br><b>Answer: (1)</b>"
    },
    // Q17 | Replica: JEE Main 2023 (10 Apr, S-1) Q71 | Permutations and Combinations
    {
          "type": "mcq",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 0,
          "text": "The number of permutations of the digits $1,2,3,4,5,6$ (without repetition) that contain neither the string $135$ nor the string $246$ is:",
          "options": [
                "674",
                "672",
                "676",
                "648"
          ],
          "solution": "Total $=6!=720$.<br>Permutations containing $135$ (treat as one block): $4!=24$; containing $246$: $4!=24$.<br>Both strings use all six digits: $2!=2$ (135246 and 246135).<br>Required $=720-24-24+2=674$.<br><b>Answer: (1)</b>"
    },
    // Q18 | Fresh | Indefinite Integration
    {
          "type": "mcq",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 0,
          "text": "$\\displaystyle\\int\\dfrac{x+1}{x\\left(1+xe^{x}\\right)}\\,dx$ is equal to (where $C$ is a constant of integration):",
          "options": [
                "$\\ln\\left|\\dfrac{xe^{x}}{1+xe^{x}}\\right|+C$",
                "$\\ln\\left|\\dfrac{1+xe^{x}}{xe^{x}}\\right|+C$",
                "$\\ln\\left|x\\left(1+xe^{x}\\right)\\right|+C$",
                "$\\ln\\left|\\dfrac{x}{1+xe^{x}}\\right|+C$"
          ],
          "solution": "Multiply numerator and denominator by $e^{x}$: $\\displaystyle\\int\\dfrac{(x+1)e^{x}}{xe^{x}\\left(1+xe^{x}\\right)}dx$.<br>Put $t=xe^{x}$, $dt=(x+1)e^{x}dx$: $\\displaystyle\\int\\dfrac{dt}{t(1+t)}=\\ln\\left|\\dfrac{t}{1+t}\\right|+C$.<br><b>Answer: (1)</b>"
    },
    // Q19 | Fresh | Area Under Curves
    {
          "type": "mcq",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 2,
          "text": "The area of the region $\\left\\{(x,y):x^{2}\\le y,\\ x^{2}+y^{2}\\le2\\right\\}$ is:",
          "options": [
                "$\\dfrac\\pi4+\\dfrac13$",
                "$\\dfrac\\pi2-\\dfrac13$",
                "$\\dfrac\\pi2+\\dfrac13$",
                "$\\dfrac\\pi2+\\dfrac23$"
          ],
          "solution": "$y=x^{2}$ meets $x^{2}+y^{2}=2$ where $y^{2}+y-2=0$, i.e.<br>$y=1$, $x=\\pm1$.<br>Area $=\\displaystyle\\int_{-1}^{1}\\left(\\sqrt{2-x^{2}}-x^{2}\\right)dx=2\\left[\\dfrac x2\\sqrt{2-x^{2}}+\\sin^{-1}\\dfrac{x}{\\sqrt2}\\right]_{0}^{1}-\\dfrac23=2\\left(\\dfrac12+\\dfrac\\pi4\\right)-\\dfrac23=\\dfrac\\pi2+\\dfrac13$.<br><b>Answer: (3)</b>"
    },
    // Q20 | Fresh | Complex Numbers
    {
          "type": "mcq",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 1,
          "text": "Let $\\omega$ be a non-real cube root of unity. The number of ordered pairs $(a,b)$ of integers for which $|a+b\\omega|=\\sqrt3$ is:",
          "options": [
                "4",
                "6",
                "8",
                "12"
          ],
          "solution": "$|a+b\\omega|^{2}=a^{2}-ab+b^{2}=3$.<br>Multiplying by $4$: $(2a-b)^{2}+3b^{2}=12$, so $b^{2}\\le4$.<br>$b=0$ gives $(2a)^{2}=12$, impossible.<br>$b=1$: $(2a-1)^{2}=9\\Rightarrow a=2,-1$.<br>$b=-1$: $a=1,-2$.<br>$b=2$: $(2a-2)^{2}=0\\Rightarrow a=1$.<br>$b=-2$: $a=-1$.<br>Pairs: $(2,1),(-1,1),(1,-1),(-2,-1),(1,2),(-1,-2)$: $6$ pairs.<br><b>Answer: (2)</b>"
    },
    // Q21 | Replica: JEE Main 2026 (21 Jan, S-1) Q55 | Vector Algebra
    {
          "type": "numerical",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 90,
          "text": "<div class='section-instruction'><h3>SECTION - B (Maximum Marks: 20)</h3><ul><li>This section contains <b>5 numerical value type questions</b>. The answer to each question is a numerical value (enter the value only).</li></ul><div class='marking-box'>Correct answer: +4 &nbsp;|&nbsp; Incorrect answer: &minus;1 &nbsp;|&nbsp; Unattempted: 0</div></div>Let $\\vec a=\\hat i+2\\hat j+2\\hat k$ and $\\vec b=-6\\hat i+6\\hat j-3\\hat k$. If $\\vec c$ is a vector such that $\\vec a\\times\\vec c=\\vec b$ and $\\vec c\\cdot\\left(\\hat i+\\hat j+\\hat k\\right)=11$, then $\\left|\\vec a+\\vec c\\right|^{2}$ is equal to ____ .",
          "solution": "$\\vec a\\times\\vec b=\\vec a\\times(\\vec a\\times\\vec c)=(\\vec a\\cdot\\vec c)\\vec a-|\\vec a|^{2}\\vec c$ with $|\\vec a|^{2}=9$ and $\\vec a\\times\\vec b=(-18,-9,18)$.<br>With $\\lambda=\\vec a\\cdot\\vec c$: $\\vec c=\\dfrac{\\lambda\\vec a-\\vec a\\times\\vec b}{9}=\\left(\\dfrac\\lambda9+2,\\ \\dfrac{2\\lambda}9+1,\\ \\dfrac{2\\lambda}9-2\\right)$.<br>$\\vec c\\cdot(1,1,1)=\\dfrac{5\\lambda}9+1=11\\Rightarrow\\lambda=18$, so $\\vec c=(4,5,2)$.<br>$\\vec a+\\vec c=(5,7,4)$ and $|\\vec a+\\vec c|^{2}=25+49+16=90$.<br><b>Answer: 90</b>"
    },
    // Q22 | Replica: JEE Main 2026 (21 Jan, S-1) Q64 | Three Dimensional Geometry
    {
          "type": "numerical",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 6,
          "text": "Let $(\\alpha,\\beta,\\gamma)$ be the foot of the perpendicular drawn from the point $P(5,7,1)$ on the line $\\vec r=\\left(\\hat i+2\\hat j-\\hat k\\right)+\\lambda\\left(\\hat i+2\\hat j+2\\hat k\\right)$. Then the length of the projection of the vector $\\alpha\\hat i+\\beta\\hat j+\\gamma\\hat k$ on the vector $2\\hat i+3\\hat j+6\\hat k$ is ____ .",
          "solution": "A point of the line is $(1+\\lambda,\\ 2+2\\lambda,\\ -1+2\\lambda)$.<br>The vector from it to $P$ is $(4-\\lambda,\\ 5-2\\lambda,\\ 2-2\\lambda)$; being perpendicular to $(1,2,2)$ gives $(4-\\lambda)+2(5-2\\lambda)+2(2-2\\lambda)=18-9\\lambda=0$, so $\\lambda=2$ and the foot is $(3,6,3)$.<br>Projection length $=\\dfrac{|(3,6,3)\\cdot(2,3,6)|}{\\sqrt{4+9+36}}=\\dfrac{6+18+18}{7}=6$.<br><b>Answer: 6</b>"
    },
    // Q23 | Replica: JEE Main 2024 (31 Jan, S-2) Q75 | Matrices and Determinants
    {
          "type": "numerical",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 2,
          "text": "Let $A$ be a $3\\times3$ matrix with $\\det A=3$. If $n=\\det\\underbrace{\\left(\\operatorname{adj}\\left(\\operatorname{adj}\\left(\\cdots\\operatorname{adj}(A)\\cdots\\right)\\right)\\right)}_{2025\\text{ times}}$, then the remainder when $n$ is divided by $7$ is ____ .",
          "solution": "For a $3\\times3$ matrix, $\\det(\\operatorname{adj}X)=(\\det X)^{2}$, so after $k$ steps the determinant is $(\\det A)^{2^{k}}$.<br>Hence $n=3^{\\,2^{2025}}$.<br>The powers of $3$ modulo $7$ repeat with period $6$ ($3,2,6,4,5,1$).<br>Since $2^{2025}\\equiv2\\pmod 6$ ($2^{\\text{odd}}\\equiv2$), $n\\equiv3^{2}=9\\equiv2\\pmod7$.<br><b>Answer: 2</b>"
    },
    // Q24 | Fresh | Definite Integration
    {
          "type": "numerical",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 6,
          "text": "The value of $\\dfrac{36\\sqrt3}{\\pi^{2}}\\displaystyle\\int_{-\\pi/4}^{\\pi/4}\\dfrac{x+\\dfrac\\pi4}{2-\\cos2x}\\,dx$ is ____ .",
          "solution": "$\\dfrac{x}{2-\\cos2x}$ is odd and integrates to $0$, so the integral is $\\dfrac\\pi4\\cdot2\\displaystyle\\int_{0}^{\\pi/4}\\dfrac{dx}{2-\\cos2x}$.<br>With $t=\\tan x$: $2-\\cos2x=\\dfrac{1+3t^{2}}{1+t^{2}}$ and $dx=\\dfrac{dt}{1+t^{2}}$, so $\\displaystyle\\int_{0}^{\\pi/4}\\dfrac{dx}{2-\\cos2x}=\\int_{0}^{1}\\dfrac{dt}{1+3t^{2}}=\\dfrac{\\tan^{-1}\\sqrt3}{\\sqrt3}=\\dfrac{\\pi}{3\\sqrt3}$.<br>The integral is $\\dfrac\\pi2\\cdot\\dfrac{\\pi}{3\\sqrt3}=\\dfrac{\\pi^{2}}{6\\sqrt3}$, and $\\dfrac{36\\sqrt3}{\\pi^{2}}\\cdot\\dfrac{\\pi^{2}}{6\\sqrt3}=6$.<br><b>Answer: 6</b>"
    },
    // Q25 | Replica: JEE Main 2024 (6 Apr, S-1) Q52 | Permutations and Combinations
    {
          "type": "numerical",
          "marks": 4,
          "negativeMarks": -1,
          "correctAnswer": 112,
          "text": "The number of triangles whose vertices are at the vertices of a regular $12$-gon but none of whose sides is a side of the $12$-gon is ____ .",
          "solution": "Total triangles $=\\binom{12}{3}=220$.<br>Triangles with two sides on the polygon (three consecutive vertices): $12$.<br>Triangles with exactly one side on the polygon: choose that side ($12$ ways) and a third vertex not adjacent to either end ($12-4=8$ ways): $96$.<br>Required $=220-12-96=112$.<br><b>Answer: 112</b>"
    }
  ]
};
