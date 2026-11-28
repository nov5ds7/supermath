window.testBank = window.testBank || {};
window.testBank['test_828'] = {
  title: "MPT-10 (30-11-2026) Pre-Test (Relations & Functions, Inverse Trigonometry)",
  category: "Pre-Tests Maths",
  uploadedAt: "2026-11-28T12:30:00Z",
  timeLimitMins: 80,
  examPattern: "main",
  shuffleQuestions: false,
  randomizePoolSize: 0,
  questions: [
    // Q1 | MPT-07 (10-11-2025) Q56 | Relations
    {
      "type": "mcq",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 0,
      "text": "<div class='section-instruction'><h3>SECTION - A (Maximum Marks: 80)</h3><ul><li>This section contains <b>20 multiple choice questions</b>. Each question has four options (1), (2), (3) and (4), out of which <b>only one</b> is correct.</li></ul><div class='marking-box'>Correct answer: +4 &nbsp;|&nbsp; Incorrect answer: &minus;1 &nbsp;|&nbsp; Unattempted: 0</div></div>The relation $R$ is defined on $A=\\{1,2,3\\}$ by $a\\,R\\,b$ if $-5\\le a^{2}-b^{2}\\le5$. Which of the following is <b>false</b>?",
      "options": [
        "$R=\\{(1,2),(2,2),(3,3),(2,1),(2,3),(3,2)\\}$",
        "Co-domain of $R=\\{1,2,3\\}$",
        "Domain of $R=\\{1,2,3\\}$",
        "Range of $R=\\{1,2,3\\}$"
      ],
      "solution": "Check every pair $(a,b)$: $(1,1),(2,2),(3,3)$ give $0$; $(1,2)$: $-3$; $(2,1)$: $3$; $(2,3)$: $-5$; $(3,2)$: $5$ all lie in $[-5,5]$; $(1,3)$: $-8$ and $(3,1)$: $8$ do not.<br>So $R=\\{(1,1),(1,2),(2,1),(2,2),(2,3),(3,2),(3,3)\\}$.<br>The set in (1) is missing $(1,1)$, so (1) is false. Domain and range are both $\\{1,2,3\\}$ and the co-domain is $A$, so (2), (3), (4) are true.<br><b>Answer: (1)</b>"
    },
    // Q2 | Fresh | Domain (logarithm with variable base)
    {
      "type": "mcq",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 1,
      "text": "The domain of the function $f(x)=\\log_{(x-1)}\\left(x^{2}-5x+6\\right)$ is:",
      "options": [
        "$(1,\\infty)-\\{2,3\\}$",
        "$(1,2)\\cup(3,\\infty)$",
        "$(-\\infty,2)\\cup(3,\\infty)$",
        "$(1,2)\\cup(2,3)$"
      ],
      "solution": "For $\\log_b N$ we need $b\\gt0,\\ b\\ne1,\\ N\\gt0$.<br>Base: $x-1\\gt0$ and $x-1\\ne1$, so $x\\gt1$ and $x\\ne2$.<br>Argument: $x^{2}-5x+6=(x-2)(x-3)\\gt0\\Rightarrow x\\lt2$ or $x\\gt3$.<br>Combining: $x\\in(1,2)\\cup(3,\\infty)$.<br><b>Answer: (2)</b>"
    },
    // Q3 | Fresh | Inequality with ITF
    {
      "type": "mcq",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 1,
      "text": "The set of all real $x$ satisfying $\\sin^{-1}x\\gt\\cos^{-1}x$ is:",
      "options": [
        "$\\left[-1,\\dfrac1{\\sqrt2}\\right)$",
        "$\\left(\\dfrac1{\\sqrt2},1\\right]$",
        "$(0,1]$",
        "$\\left[\\dfrac1{\\sqrt2},1\\right)$"
      ],
      "solution": "$\\cos^{-1}x=\\dfrac\\pi2-\\sin^{-1}x$, so the inequality becomes $2\\sin^{-1}x\\gt\\dfrac\\pi2$, i.e. $\\sin^{-1}x\\gt\\dfrac\\pi4$.<br>$\\sin^{-1}$ is increasing on $[-1,1]$, hence $x\\gt\\sin\\dfrac\\pi4=\\dfrac1{\\sqrt2}$. With $x\\le1$: $\\left(\\dfrac1{\\sqrt2},1\\right]$.<br><b>Answer: (2)</b>"
    },
    // Q4 | Fresh | Range
    {
      "type": "mcq",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 2,
      "text": "The range of the function $f(x)=\\dfrac{x^{2}+x+1}{x^{2}-x+1}$, $x\\in\\mathbb R$, is:",
      "options": [
        "$\\left(\\dfrac13,3\\right)$",
        "$[0,3]$",
        "$\\left[\\dfrac13,3\\right]$",
        "$\\left(-\\infty,\\dfrac13\\right]\\cup[3,\\infty)$"
      ],
      "solution": "$x^{2}-x+1\\gt0$ always. Put $y=f(x)$: $(y-1)x^{2}-(y+1)x+(y-1)=0$.<br>$y=1$ is attained at $x=0$. For $y\\ne1$, $D\\ge0$: $(y+1)^{2}-4(y-1)^{2}\\ge0\\Rightarrow(3-y)(3y-1)\\ge0\\Rightarrow\\dfrac13\\le y\\le3$.<br>Range $=\\left[\\dfrac13,3\\right]$ (both end values are attained, at $x=-1$ and $x=1$).<br><b>Answer: (3)</b>"
    },
    // Q5 | Fresh | Types of relations (count)
    {
      "type": "mcq",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 2,
      "text": "The number of relations on the set $A=\\{1,2,3\\}$ that are symmetric but <b>not</b> reflexive is:",
      "options": [
        "48",
        "64",
        "56",
        "8"
      ],
      "solution": "A symmetric relation is fixed by deciding, independently, whether to include each of the $3$ diagonal pairs $(a,a)$ and each of the $\\binom32=3$ unordered pairs $\\{a,b\\}$, $a\\ne b$ (which brings in both $(a,b)$ and $(b,a)$). That is $3+3=6$ yes/no choices, so there are $2^{6}=64$ symmetric relations.<br>A symmetric relation that is also reflexive must contain all $3$ diagonal pairs, leaving only the $3$ off-diagonal choices free: $2^{3}=8$.<br>Symmetric but not reflexive $=64-8=56$.<br><b>Answer: (3)</b>"
    },
    // Q6 | Fresh | Domain of an ITF
    {
      "type": "mcq",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 3,
      "text": "The domain of the function $f(x)=\\sin^{-1}\\left(\\dfrac{x-3}{2}\\right)+\\log_{10}(4-x)$ is:",
      "options": [
        "$[1,5]$",
        "$(1,4)$",
        "$[1,4]$",
        "$[1,4)$"
      ],
      "solution": "$\\sin^{-1}$: $-1\\le\\dfrac{x-3}2\\le1\\Rightarrow1\\le x\\le5$.<br>$\\log_{10}(4-x)$: $4-x\\gt0\\Rightarrow x\\lt4$.<br>Intersection: $[1,4)$.<br><b>Answer: (4)</b>"
    },
    // Q7 | Fresh | Composition of functions
    {
      "type": "mcq",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 3,
      "text": "If $f(x)=\\dfrac{x}{\\sqrt{1+x^{2}}}$, then $(f\\circ f\\circ f)(x)$ is equal to:",
      "options": [
        "$\\dfrac{x}{\\sqrt{3+x^{2}}}$",
        "$\\dfrac{3x}{\\sqrt{1+x^{2}}}$",
        "$\\dfrac{x}{\\sqrt{1+x^{2}}}$",
        "$\\dfrac{x}{\\sqrt{1+3x^{2}}}$"
      ],
      "solution": "$f(f(x))=\\dfrac{f(x)}{\\sqrt{1+f(x)^{2}}}=\\dfrac{x/\\sqrt{1+x^{2}}}{\\sqrt{(1+2x^{2})/(1+x^{2})}}=\\dfrac{x}{\\sqrt{1+2x^{2}}}$.<br>Repeating the step with $f(f(x))$ in place of $f(x)$ gives $\\dfrac{x}{\\sqrt{1+3x^{2}}}$. (Pattern: $f^{n}(x)=\\dfrac{x}{\\sqrt{1+nx^{2}}}$.)<br><b>Answer: (4)</b>"
    },
    // Q8 | MPT-07 (10-11-2025) Q53 | One-one / onto
    {
      "type": "mcq",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 3,
      "text": "Let $A=\\{x\\in\\mathbb R: x \\text{ is not a positive integer}\\}$. Define $f:A\\to\\mathbb R$ by $f(x)=\\dfrac{2x}{x-1}$. Then $f$ is:",
      "options": [
        "not injective",
        "neither injective nor surjective",
        "surjective but not injective",
        "injective but not surjective"
      ],
      "solution": "$f(x)=2+\\dfrac{2}{x-1}$. If $f(x_1)=f(x_2)$ then $\\dfrac{2}{x_1-1}=\\dfrac{2}{x_2-1}\\Rightarrow x_1=x_2$, so $f$ is injective.<br>$f(x)=2$ would need $\\dfrac2{x-1}=0$, which is impossible, so $2$ is not in the range and $f$ is not onto $\\mathbb R$.<br><b>Answer: (4)</b>"
    },
    // Q9 | Fresh | Value of an ITF expression
    {
      "type": "mcq",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 3,
      "text": "The value of $\\cos\\left(2\\cos^{-1}\\dfrac15+\\sin^{-1}\\dfrac15\\right)$ is:",
      "options": [
        "$\\dfrac{2\\sqrt6}5$",
        "$-\\dfrac{\\sqrt6}5$",
        "$-\\dfrac{24}{25}$",
        "$-\\dfrac{2\\sqrt6}5$"
      ],
      "solution": "Let $c=\\cos^{-1}\\frac15$. Then $\\sin^{-1}\\frac15=\\frac\\pi2-c$, so the angle is $2c+\\frac\\pi2-c=c+\\frac\\pi2$.<br>$\\cos\\left(c+\\frac\\pi2\\right)=-\\sin c=-\\sqrt{1-\\frac1{25}}=-\\dfrac{2\\sqrt6}5$.<br><b>Answer: (4)</b>"
    },
    // Q10 | Fresh | Equivalence relations (count)
    {
      "type": "mcq",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 1,
      "text": "The number of equivalence relations that can be defined on a set containing $4$ elements is:",
      "options": [
        "14",
        "15",
        "16",
        "24"
      ],
      "solution": "Equivalence relations on a set correspond one-to-one with partitions of the set into equivalence classes.<br>Partitions of a $4$-element set by number of blocks: $1$ block: $1$; $2$ blocks: $4$ (sizes $1,3$) $+\\,3$ (sizes $2,2$) $=7$; $3$ blocks: $\\binom42=6$ (one pair, two singletons); $4$ blocks: $1$.<br>Total $=1+7+6+1=15$ (the Bell number $B_4$).<br><b>Answer: (2)</b>"
    },
    // Q11 | Fresh | Many-one / onto
    {
      "type": "mcq",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 1,
      "text": "Let $f:\\mathbb R\\to\\mathbb R$ be defined by $f(x)=x^{3}-3x$. Then $f$ is:",
      "options": [
        "one-one and onto",
        "many-one and onto",
        "one-one and into",
        "many-one and into"
      ],
      "solution": "$f(-1)=2=f(2)$, so $f$ is many-one.<br>$f$ is a cubic polynomial; $f(x)\\to\\pm\\infty$ as $x\\to\\pm\\infty$ and $f$ is continuous, so it takes every real value: onto.<br><b>Answer: (2)</b>"
    },
    // Q12 | Fresh | Domain of sec^-1 + sin^-1
    {
      "type": "mcq",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 3,
      "text": "The domain of the function $f(x)=\\sec^{-1}(2x+1)+\\sin^{-1}(3-x)$ is:",
      "options": [
        "$[0,4]$",
        "$(-\\infty,-1]\\cup[2,4]$",
        "$[1,5]$",
        "$[2,4]$"
      ],
      "solution": "$\\sec^{-1}(2x+1)$ needs $|2x+1|\\ge1$: $2x+1\\ge1\\Rightarrow x\\ge0$, or $2x+1\\le-1\\Rightarrow x\\le-1$. So $x\\in(-\\infty,-1]\\cup[0,\\infty)$.<br>$\\sin^{-1}(3-x)$ needs $-1\\le3-x\\le1\\Rightarrow2\\le x\\le4$.<br>Intersection: $[2,4]$ (this lies entirely inside $[0,\\infty)$).<br><b>Answer: (4)</b>"
    },
    // Q13 | MPT-07 (10-11-2025) Q59 | Range
    {
      "type": "mcq",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 0,
      "text": "The range of the function $f(x)=\\ln\\left(3x^{2}-4x+5\\right)$ is:",
      "options": [
        "$\\left[\\ln\\dfrac{11}{3},\\infty\\right)$",
        "$[\\ln10,\\infty)$",
        "$\\left[\\ln\\dfrac{11}{6},\\infty\\right)$",
        "$\\left[\\ln\\dfrac{11}{12},\\infty\\right)$"
      ],
      "solution": "$3x^{2}-4x+5$ has its minimum at $x=\\dfrac23$: $3\\cdot\\dfrac49-\\dfrac83+5=\\dfrac{11}{3}$, and it increases without bound.<br>So $3x^{2}-4x+5\\in\\left[\\dfrac{11}3,\\infty\\right)$ and, $\\ln$ being increasing, $f(x)\\in\\left[\\ln\\dfrac{11}3,\\infty\\right)$.<br><b>Answer: (1)</b>"
    },
    // Q14 | MPT-07 (10-11-2025) Q58 | Types of relations
    {
      "type": "mcq",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 1,
      "text": "Let $S$ be the set of all real numbers. The relation $R=\\{(a,b):1+ab\\gt0\\}$ on $S$ is:",
      "options": [
        "reflexive, transitive but not symmetric",
        "reflexive and symmetric but not transitive",
        "symmetric, transitive but not reflexive",
        "reflexive, symmetric and transitive"
      ],
      "solution": "Reflexive: $1+a\\cdot a=1+a^{2}\\gt0$ for all $a$.<br>Symmetric: $1+ab=1+ba$, so $(a,b)\\in R\\Rightarrow(b,a)\\in R$.<br>Transitive fails: take $a=2,\\ b=-\\tfrac14,\\ c=-5$. Then $1+ab=\\tfrac12\\gt0$ and $1+bc=\\tfrac94\\gt0$, but $1+ac=-9\\lt0$.<br><b>Answer: (2)</b>"
    },
    // Q15 | Fresh | Principal value
    {
      "type": "mcq",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 0,
      "text": "The value of $\\sin^{-1}(\\sin10)+\\cos^{-1}(\\cos15)+\\tan^{-1}(\\tan20)$ is:",
      "options": [
        "$25-7\\pi$",
        "$7\\pi-25$",
        "$45-13\\pi$",
        "$45$"
      ],
      "solution": "Reduce each angle into the principal range of its function.<br>$\\sin^{-1}(\\sin10)$: range $\\left[-\\frac\\pi2,\\frac\\pi2\\right]$. $\\sin(3\\pi-10)=\\sin10$ and $3\\pi-10\\approx-0.575$ is in range, so the value is $3\\pi-10$.<br>$\\cos^{-1}(\\cos15)$: range $[0,\\pi]$. $15-4\\pi\\approx2.434\\in[0,\\pi]$ and $\\cos(15-4\\pi)=\\cos15$, so the value is $15-4\\pi$.<br>$\\tan^{-1}(\\tan20)$: range $\\left(-\\frac\\pi2,\\frac\\pi2\\right)$. $20-6\\pi\\approx1.150$ is in range and $\\tan(20-6\\pi)=\\tan20$, so the value is $20-6\\pi$.<br>Sum $=(3\\pi-10)+(15-4\\pi)+(20-6\\pi)=25-7\\pi$ ($\\approx3.01$).<br><b>Answer: (1)</b>"
    },
    // Q16 | Fresh | Period
    {
      "type": "mcq",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 1,
      "text": "The fundamental period of the function $f(x)=\\sin\\dfrac{\\pi x}{2}+\\cos\\dfrac{\\pi x}{3}$ is:",
      "options": [
        "6",
        "12",
        "24",
        "4"
      ],
      "solution": "Period of $\\sin\\frac{\\pi x}2$ is $\\frac{2\\pi}{\\pi/2}=4$; period of $\\cos\\frac{\\pi x}3$ is $\\frac{2\\pi}{\\pi/3}=6$.<br>The sum of two such terms has fundamental period $\\mathrm{LCM}(4,6)=12$ (e.g. $T=4$ or $6$ alone fails because the other term changes).<br><b>Answer: (2)</b>"
    },
    // Q17 | Fresh | Inverse of a function
    {
      "type": "mcq",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 1,
      "text": "Let $f:[1,\\infty)\\to[2,\\infty)$ be defined by $f(x)=x+\\dfrac1x$. Then $f^{-1}(x)$ is equal to:",
      "options": [
        "$\\dfrac{x-\\sqrt{x^{2}-4}}{2}$",
        "$\\dfrac{x+\\sqrt{x^{2}-4}}{2}$",
        "$\\dfrac{x}{1+x^{2}}$",
        "$1+\\sqrt{x^{2}-4}$"
      ],
      "solution": "$f$ is strictly increasing on $[1,\\infty)$ ($f'(x)=1-\\frac1{x^{2}}\\ge0$) with range $[2,\\infty)$, so it is a bijection.<br>Put $y=x+\\frac1x\\Rightarrow x^{2}-yx+1=0\\Rightarrow x=\\dfrac{y\\pm\\sqrt{y^{2}-4}}{2}$. Since $x\\ge1$ we take the $+$ sign.<br>$f^{-1}(x)=\\dfrac{x+\\sqrt{x^{2}-4}}{2}$.<br><b>Answer: (2)</b>"
    },
    // Q18 | Fresh | Range of an ITF expression
    {
      "type": "mcq",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 3,
      "text": "If $f(x)=\\sin^{-1}x+\\cos^{-1}x+\\tan^{-1}x$, then the range of $f$ is:",
      "options": [
        "$[0,\\pi]$",
        "$\\left[\\dfrac\\pi2,\\dfrac{3\\pi}4\\right]$",
        "$\\left[-\\dfrac\\pi4,\\dfrac\\pi4\\right]$",
        "$\\left[\\dfrac\\pi4,\\dfrac{3\\pi}4\\right]$"
      ],
      "solution": "The domain is $[-1,1]$ (needed for $\\sin^{-1}x,\\cos^{-1}x$). There $\\sin^{-1}x+\\cos^{-1}x=\\dfrac\\pi2$, so $f(x)=\\dfrac\\pi2+\\tan^{-1}x$.<br>For $x\\in[-1,1]$, $\\tan^{-1}x\\in\\left[-\\frac\\pi4,\\frac\\pi4\\right]$, so $f(x)\\in\\left[\\dfrac\\pi4,\\dfrac{3\\pi}4\\right]$.<br><b>Answer: (4)</b>"
    },
    // Q19 | MPT-07 (10-11-2025) Q68 | One-one / onto
    {
      "type": "mcq",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 0,
      "text": "The function $f:(-\\infty,\\infty)\\to(-\\infty,1)$ defined by $f(x)=\\dfrac{2^{2x}-1}{2^{2x}+1}$ is:",
      "options": [
        "one-one but not onto",
        "onto but not one-one",
        "both one-one and onto",
        "neither one-one nor onto"
      ],
      "solution": "$f(x)=1-\\dfrac{2}{4^{x}+1}$. Since $4^{x}$ is strictly increasing, $f$ is strictly increasing, hence one-one.<br>As $x\\to-\\infty$, $f\\to-1$; as $x\\to\\infty$, $f\\to1$. So the range is $(-1,1)\\ne(-\\infty,1)$: not onto.<br><b>Answer: (1)</b>"
    },
    // Q20 | Fresh | Range of an ITF function
    {
      "type": "mcq",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 2,
      "text": "The range of the function $f(x)=\\cos^{-1}\\sqrt{x^{2}+x+1}$ is:",
      "options": [
        "$\\left[\\dfrac\\pi6,\\dfrac\\pi2\\right]$",
        "$\\left[0,\\dfrac\\pi3\\right]$",
        "$\\left[0,\\dfrac\\pi6\\right]$",
        "$\\left[\\dfrac\\pi6,\\dfrac\\pi3\\right]$"
      ],
      "solution": "Need $\\sqrt{x^{2}+x+1}\\le1\\Rightarrow x^{2}+x\\le0\\Rightarrow x\\in[-1,0]$.<br>On $[-1,0]$, $x^{2}+x+1$ has minimum $\\dfrac34$ (at $x=-\\frac12$) and maximum $1$ (at the ends), so $\\sqrt{x^{2}+x+1}\\in\\left[\\dfrac{\\sqrt3}2,1\\right]$.<br>$\\cos^{-1}$ is decreasing: $f(x)\\in\\left[\\cos^{-1}1,\\cos^{-1}\\dfrac{\\sqrt3}2\\right]=\\left[0,\\dfrac\\pi6\\right]$.<br><b>Answer: (3)</b>"
    },
    // Q21 | Fresh | Types of relations (smallest equivalence relation)
    {
      "type": "numerical",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 7,
      "text": "<div class='section-instruction'><h3>SECTION - B (Maximum Marks: 20)</h3><ul><li>This section contains <b>5 numerical value type questions</b>. The answer to each question is a numerical value (enter the value only).</li></ul><div class='marking-box'>Correct answer: +4 &nbsp;|&nbsp; Incorrect answer: &minus;1 &nbsp;|&nbsp; Unattempted: 0</div></div>Let $A=\\{1,2,3\\}$ and $R=\\{(1,2),(2,3)\\}$. The minimum number of ordered pairs that must be added to $R$ so that it becomes an equivalence relation on $A$ is ____ .",
      "solution": "Reflexivity forces $(1,1),(2,2),(3,3)$; symmetry forces $(2,1),(3,2)$; then transitivity forces $(1,3)$ and (by symmetry) $(3,1)$. Now $1,2,3$ are all related, so the smallest equivalence relation is $A\\times A$ with $9$ pairs.<br>Pairs to add $=9-2=7$.<br><b>Answer: 7</b>"
    },
    // Q22 | Fresh | Functional equation
    {
      "type": "numerical",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 9,
      "text": "Let $f:\\mathbb R\\to\\mathbb R$ satisfy $f(x)+2f(1-x)=x^{2}+2$ for all real $x$. Then $3f(5)$ is equal to ____ .",
      "solution": "Replace $x$ by $1-x$: $f(1-x)+2f(x)=(1-x)^{2}+2=x^{2}-2x+3$.<br>Let $A=f(x)$, $B=f(1-x)$: $A+2B=x^{2}+2$ and $2A+B=x^{2}-2x+3$. Eliminating $B$ (take twice the second minus the first): $3A=x^{2}-4x+4$, so $f(x)=\\dfrac{(x-2)^{2}}3$.<br>$3f(5)=(5-2)^{2}=9$.<br><b>Answer: 9</b>"
    },
    // Q23 | Fresh | Counting strictly increasing functions
    {
      "type": "numerical",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 35,
      "text": "The number of strictly increasing functions $f:\\{1,2,3,4\\}\\to\\{1,2,3,4,5,6,7\\}$ is ____ .",
      "solution": "A strictly increasing function is completely determined by the set of its $4$ values, because once the $4$ distinct values are chosen they must be assigned in increasing order to $1,2,3,4$.<br>Number of ways to choose $4$ distinct values from $7$: $\\binom74=35$.<br><b>Answer: 35</b>"
    },
    // Q24 | Fresh | Graph of sin^-1(sin x)
    {
      "type": "numerical",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 3,
      "text": "The number of real solutions of the equation $\\sin^{-1}(\\sin x)=\\dfrac x\\pi$ is ____ .",
      "solution": "$g(x)=\\sin^{-1}(\\sin x)$ is a periodic zig-zag: $g=x$ on $\\left[-\\frac\\pi2,\\frac\\pi2\\right]$, $g=\\pi-x$ on $\\left[\\frac\\pi2,\\frac{3\\pi}2\\right]$, $g=x-2\\pi$ on $\\left[\\frac{3\\pi}2,\\frac{5\\pi}2\\right]$, and it is odd. Since $|g|\\le\\frac\\pi2$, solutions need $\\left|\\frac x\\pi\\right|\\le\\frac\\pi2$, i.e. $|x|\\le\\frac{\\pi^{2}}2\\approx4.93$.<br>On $\\left[-\\frac\\pi2,\\frac\\pi2\\right]$: $x=\\frac x\\pi\\Rightarrow x=0$.<br>On $\\left[\\frac\\pi2,\\frac{3\\pi}2\\right]$: $\\pi-x=\\frac x\\pi\\Rightarrow x=\\frac{\\pi^{2}}{\\pi+1}\\approx2.38$, which lies in the interval. On $\\left[\\frac{3\\pi}2,\\frac{5\\pi}2\\right]$: $x-2\\pi=\\frac x\\pi\\Rightarrow x=\\frac{2\\pi^{2}}{\\pi-1}\\approx9.2\\gt\\frac{\\pi^{2}}2$, which is out of range; beyond that the line stays above $\\frac\\pi2$, so there are no more roots.<br>By oddness $x=-2.38$ is also a root. Total $=3$.<br><b>Answer: 3</b>"
    },
    // Q25 | Fresh | Domain of an ITF (integers)
    {
      "type": "numerical",
      "marks": 4,
      "negativeMarks": -1,
      "correctAnswer": 6,
      "text": "The number of integers in the domain of the function $f(x)=\\sin^{-1}\\left(\\dfrac{x^{2}-10}{6}\\right)$ is ____ .",
      "solution": "Need $-1\\le\\dfrac{x^{2}-10}6\\le1\\Rightarrow4\\le x^{2}\\le16\\Rightarrow x\\in[-4,-2]\\cup[2,4]$.<br>Integers: $-4,-3,-2,2,3,4$, i.e. $6$ integers.<br><b>Answer: 6</b>"
    }
  ]
};
