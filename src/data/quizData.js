// Quiz database for EduMentor AI
// Subjects: Mathematics, Science & Physics, Computer Science, World History
// Difficulties: Easy, Medium, Hard
// Each category has 10 multiple-choice questions

export const quizData = {
  "Mathematics": {
    "Easy": [
      {
        question: "What is the value of 8 + 3 * 4?",
        options: ["44", "20", "32", "24"],
        correctIndex: 1,
        explanation: "By order of operations (PEMDAS/BODMAS), multiplication is performed before addition. So, 3 * 4 = 12, and 8 + 12 = 20."
      },
      {
        question: "Solve for x: 2x - 5 = 11.",
        options: ["x = 3", "x = 5", "x = 8", "x = 6"],
        correctIndex: 2,
        explanation: "Add 5 to both sides: 2x = 16. Divide by 2: x = 8."
      },
      {
        question: "What is the square root of 144?",
        options: ["11", "12", "13", "14"],
        correctIndex: 1,
        explanation: "12 * 12 = 144, so the square root of 144 is 12."
      },
      {
        question: "How many sides does a regular hexagon have?",
        options: ["5", "6", "7", "8"],
        correctIndex: 1,
        explanation: "A hexagon is a polygon with 6 sides."
      },
      {
        question: "What is 15% of 200?",
        options: ["15", "20", "30", "45"],
        correctIndex: 2,
        explanation: "15% of 200 is calculated as (15/100) * 200 = 15 * 2 = 30."
      },
      {
        question: "What is the area of a rectangle with length 7 cm and width 4 cm?",
        options: ["11 cm²", "22 cm²", "28 cm²", "14 cm²"],
        correctIndex: 2,
        explanation: "Area of a rectangle = length * width. So, 7 * 4 = 28 cm²."
      },
      {
        question: "What is the next number in the sequence: 2, 4, 8, 16, ...?",
        options: ["20", "24", "32", "30"],
        correctIndex: 2,
        explanation: "Each number in the sequence is doubled to get the next term. 16 * 2 = 32."
      },
      {
        question: "If a triangle has angles 50° and 60°, what is the third angle?",
        options: ["70°", "80°", "90°", "50°"],
        correctIndex: 0,
        explanation: "The sum of angles in a triangle is always 180°. So, 180° - (50° + 60°) = 180° - 110° = 70°."
      },
      {
        question: "What is 2/5 written as a decimal?",
        options: ["0.2", "0.4", "0.25", "0.5"],
        correctIndex: 1,
        explanation: "2 divided by 5 equals 0.4."
      },
      {
        question: "What is the value of 5³ (five cubed)?",
        options: ["15", "25", "75", "125"],
        correctIndex: 3,
        explanation: "5³ = 5 * 5 * 5 = 25 * 5 = 125."
      }
    ],
    "Medium": [
      {
        question: "What is the slope of the line passing through (2, 3) and (5, 9)?",
        options: ["2", "3", "4", "1/2"],
        correctIndex: 0,
        explanation: "Slope (m) = (y₂ - y₁) / (x₂ - x₁). So, m = (9 - 3) / (5 - 2) = 6 / 3 = 2."
      },
      {
        question: "Solve for x: x² - 5x + 6 = 0.",
        options: ["x = 2, 3", "x = -2, -3", "x = 1, 5", "x = -1, 6"],
        correctIndex: 0,
        explanation: "Factor the quadratic equation: (x - 2)(x - 3) = 0. Therefore, x = 2 or x = 3."
      },
      {
        question: "What is the value of log₁₀(1000)?",
        options: ["2", "3", "4", "10"],
        correctIndex: 1,
        explanation: "Logarithm base 10 of 1000 is the exponent to which 10 must be raised to get 1000. Since 10³ = 1000, the answer is 3."
      },
      {
        question: "In a right-angled triangle, if base = 3 and height = 4, what is the hypotenuse?",
        options: ["5", "6", "7", "25"],
        correctIndex: 0,
        explanation: "By Pythagorean theorem: c² = a² + b² = 3² + 4² = 9 + 16 = 25. Thus, c = √25 = 5."
      },
      {
        question: "What is the sum of the first 10 positive integers?",
        options: ["45", "50", "55", "65"],
        correctIndex: 2,
        explanation: "The sum of first n positive integers is n(n + 1)/2. For n = 10, it is 10 * 11 / 2 = 55."
      },
      {
        question: "What is the probability of rolling a prime number on a standard 6-sided die?",
        options: ["1/6", "1/3", "1/2", "2/3"],
        correctIndex: 2,
        explanation: "The prime numbers on a die are 2, 3, and 5 (3 numbers). The probability is 3/6 = 1/2."
      },
      {
        question: "If 3x + 2y = 12 and y = 3, what is x?",
        options: ["1", "2", "3", "0"],
        correctIndex: 1,
        explanation: "Substitute y = 3: 3x + 2(3) = 12 => 3x + 6 = 12 => 3x = 6 => x = 2."
      },
      {
        question: "Find the median of the dataset: 5, 8, 3, 10, 12, 7, 2.",
        options: ["5", "7", "8", "10"],
        correctIndex: 1,
        explanation: "First sort the data: 2, 3, 5, 7, 8, 10, 12. The middle (4th) value is 7."
      },
      {
        question: "What is the value of 0! (zero factorial)?",
        options: ["0", "1", "undefined", "10"],
        correctIndex: 1,
        explanation: "By convention and mathematical definition, 0! is equal to 1."
      },
      {
        question: "What is the perimeter of a circle with a radius of 7 cm? (Use π ≈ 22/7)",
        options: ["22 cm", "44 cm", "88 cm", "154 cm"],
        correctIndex: 1,
        explanation: "Perimeter (Circumference) = 2πr. So, 2 * (22/7) * 7 = 44 cm."
      }
    ],
    "Hard": [
      {
        question: "What is the derivative of f(x) = 3x² + 5x - 7 with respect to x?",
        options: ["6x + 5", "3x + 5", "6x", "6x - 7"],
        correctIndex: 0,
        explanation: "Using the power rule: d/dx (3x²) = 6x, and d/dx (5x) = 5. So, f'(x) = 6x + 5."
      },
      {
        question: "Evaluate the integral: ∫ (2x + 3) dx from x=0 to x=2.",
        options: ["4", "6", "10", "12"],
        correctIndex: 2,
        explanation: "The antiderivative is x² + 3x. Evaluating from 0 to 2 gives: (2² + 3*2) - (0² + 3*0) = (4 + 6) - 0 = 10."
      },
      {
        question: "What is the limit of (sin x) / x as x approaches 0?",
        options: ["0", "1", "Infinity", "Undefined"],
        correctIndex: 1,
        explanation: "This is a fundamental trigonometric limit. As x approaches 0, sin(x)/x approaches 1 (can also be shown via L'Hôpital's Rule)."
      },
      {
        question: "In how many ways can a committee of 3 members be selected from 7 people?",
        options: ["210", "35", "21", "84"],
        correctIndex: 1,
        explanation: "This is a combination problem: 7C3 = 7! / (3! * 4!) = (7 * 6 * 5) / (3 * 2 * 1) = 35."
      },
      {
        question: "What is the value of the complex number i⁴⁹?",
        options: ["i", "-i", "1", "-1"],
        correctIndex: 0,
        explanation: "Since i⁴ = 1, we divide the exponent 49 by 4, leaving a remainder of 1. So, i⁴⁹ = (i⁴)¹² * i¹ = 1 * i = i."
      },
      {
        question: "What is the product of the eigenvalues of the matrix [[2, 3], [1, 5]]?",
        options: ["5", "7", "10", "13"],
        correctIndex: 1,
        explanation: "The product of the eigenvalues of a matrix is equal to its determinant. Det = (2 * 5) - (3 * 1) = 10 - 3 = 7."
      },
      {
        question: "Which of the following is the sum of the infinite geometric series: 1 + 1/2 + 1/4 + 1/8 + ...?",
        options: ["1.5", "2", "3", "Infinite"],
        correctIndex: 1,
        explanation: "The formula for the sum of an infinite geometric series is S = a / (1 - r). Here, a = 1, and r = 1/2. So S = 1 / (1 - 1/2) = 2."
      },
      {
        question: "What is the coefficient of x³ in the expansion of (x + 2)⁵?",
        options: ["10", "20", "40", "80"],
        correctIndex: 2,
        explanation: "By Binomial Theorem, the term containing x³ is 5C2 * x³ * 2² = 10 * x³ * 4 = 40x³. The coefficient is 40."
      },
      {
        question: "What is the coordinate of the vertex of the parabola y = x² - 4x + 7?",
        options: ["(2, 3)", "(2, 7)", "(-2, 19)", "(4, 7)"],
        correctIndex: 0,
        explanation: "The x-coordinate of the vertex is -b/2a = 4/(2*1) = 2. Substituting x = 2 into the equation gives y = 2² - 4(2) + 7 = 4 - 8 + 7 = 3. So vertex is (2, 3)."
      },
      {
        question: "Solve the differential equation: dy/dx = 3y, with y(0) = 5.",
        options: ["y = 5e³ˣ", "y = 3e⁵ˣ", "y = 5eˣ", "y = e³ˣ + 4"],
        correctIndex: 0,
        explanation: "Separating variables: dy/y = 3dx => ln(y) = 3x + C => y = Ce³ˣ. Given y(0) = 5, C must be 5. So, y = 5e³ˣ."
      }
    ]
  },
  "Science & Physics": {
    "Easy": [
      {
        question: "What is the chemical symbol for Water?",
        options: ["H2O", "CO2", "O2", "HO2"],
        correctIndex: 0,
        explanation: "Water is composed of two hydrogen atoms and one oxygen atom, chemical formula H2O."
      },
      {
        question: "What planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correctIndex: 1,
        explanation: "Mars is called the Red Planet because iron minerals in its soil oxidize (rust), causing the soil and atmosphere to look red."
      },
      {
        question: "What gas do humans need to breathe to survive?",
        options: ["Carbon Dioxide", "Nitrogen", "Oxygen", "Hydrogen"],
        correctIndex: 2,
        explanation: "Oxygen is critical for cellular respiration in human bodies."
      },
      {
        question: "What is the force that pulls objects toward the center of the Earth?",
        options: ["Friction", "Magnetism", "Gravity", "Inertia"],
        correctIndex: 2,
        explanation: "Gravity is the attractive force exerted by the Earth's mass on all objects."
      },
      {
        question: "What is the primary source of energy for Earth's climate system?",
        options: ["The Wind", "The Sun", "Volcanoes", "Fossil Fuels"],
        correctIndex: 1,
        explanation: "The Sun supplies light and warmth, driving the Earth's weather, climate, and ecosystems."
      },
      {
        question: "Which of the following is a liquid metal at room temperature?",
        options: ["Iron", "Mercury", "Copper", "Aluminum"],
        correctIndex: 1,
        explanation: "Mercury has a very low melting point (-39°C), meaning it is liquid at standard room temperature."
      },
      {
        question: "What is the powerhouse of the cell?",
        options: ["Nucleus", "Mitochondria", "Ribosome", "Chloroplast"],
        correctIndex: 1,
        explanation: "Mitochondria generate most of the cell's supply of adenosine triphosphate (ATP), used as chemical energy."
      },
      {
        question: "Which of the following is a non-renewable source of energy?",
        options: ["Solar", "Wind", "Coal", "Hydroelectric"],
        correctIndex: 2,
        explanation: "Coal is a fossil fuel that takes millions of years to form, making it non-renewable."
      },
      {
        question: "What is the freezing point of water in Celsius?",
        options: ["0°C", "32°C", "100°C", "-10°C"],
        correctIndex: 0,
        explanation: "Water freezes at 0°C under standard atmospheric conditions."
      },
      {
        question: "Which organ in the human body pumps blood?",
        options: ["Lungs", "Brain", "Heart", "Liver"],
        correctIndex: 2,
        explanation: "The heart is a muscular organ that pumps blood throughout the circulatory system."
      }
    ],
    "Medium": [
      {
        question: "What is Newton's Second Law of Motion?",
        options: ["F = mv", "F = ma", "E = mc²", "p = mv"],
        correctIndex: 1,
        explanation: "Newton's second law states that force equals mass times acceleration (F = ma)."
      },
      {
        question: "What is the speed of light in a vacuum (approximate)?",
        options: ["300,000 km/s", "150,000 km/s", "30,000 km/s", "3,000,000 km/s"],
        correctIndex: 0,
        explanation: "The speed of light in a vacuum is approximately 299,792 kilometers per second, usually rounded to 300,000 km/s (or 3 * 10⁸ m/s)."
      },
      {
        question: "Which gland in the human body regulates metabolism?",
        options: ["Adrenal Gland", "Pancreas", "Thyroid Gland", "Pituitary Gland"],
        correctIndex: 2,
        explanation: "The thyroid gland releases hormones (thyroxine) that regulate the body's metabolic rate."
      },
      {
        question: "What type of lens is used to correct myopia (near-sightedness)?",
        options: ["Convex Lens", "Concave Lens", "Bifocal Lens", "Cylindrical Lens"],
        correctIndex: 1,
        explanation: "Concave (diverging) lenses spread out light rays before they hit the eye, correcting near-sightedness."
      },
      {
        question: "What is the pH level of pure water?",
        options: ["5.5", "7.0", "8.5", "1.0"],
        correctIndex: 1,
        explanation: "Pure water is neutral and has a pH of 7.0."
      },
      {
        question: "Which gas is most abundant in Earth's atmosphere?",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
        correctIndex: 2,
        explanation: "Nitrogen makes up about 78% of the Earth's atmosphere, followed by oxygen at 21%."
      },
      {
        question: "What element does organic chemistry study?",
        options: ["Silicon", "Carbon", "Oxygen", "Hydrogen"],
        correctIndex: 1,
        explanation: "Organic chemistry is defined as the chemistry of carbon compounds."
      },
      {
        question: "What is the term for a substance that speeds up a chemical reaction without being consumed?",
        options: ["Reactant", "Solvent", "Catalyst", "Inhibitor"],
        correctIndex: 2,
        explanation: "A catalyst speeds up chemical reactions by lowering the activation energy barrier."
      },
      {
        question: "What type of wave is sound?",
        options: ["Transverse", "Electromagnetic", "Longitudinal", "Radio"],
        correctIndex: 2,
        explanation: "Sound is a mechanical, longitudinal wave where particles oscillate back and forth parallel to the direction of wave travel."
      },
      {
        question: "What structure in plants is responsible for photosynthesis?",
        options: ["Mitochondria", "Chloroplasts", "Vacuoles", "Cell Wall"],
        correctIndex: 1,
        explanation: "Chloroplasts contain chlorophyll, which absorbs sunlight and converts carbon dioxide and water into sugars."
      }
    ],
    "Hard": [
      {
        question: "What is the core postulate of Einstein's Special Theory of Relativity?",
        options: [
          "Gravity is the curvature of spacetime",
          "The speed of light in a vacuum is constant for all inertial observers",
          "Energy and mass are completely independent",
          "Time flows at the same speed everywhere in the universe"
        ],
        correctIndex: 1,
        explanation: "The Special Theory of Relativity postulates that the laws of physics are the same in all inertial frames, and the speed of light in a vacuum is constant regardless of the motion of the source or observer."
      },
      {
        question: "Which particles make up a proton?",
        options: ["Two up quarks and one down quark", "One up quark and two down quarks", "Three up quarks", "Three down quarks"],
        correctIndex: 0,
        explanation: "A proton is composed of three valence quarks: two up quarks (charge +2/3 each) and one down quark (charge -1/3), giving a total charge of +1."
      },
      {
        question: "What does the Heisenberg Uncertainty Principle state?",
        options: [
          "Energy is always conserved in quantum states",
          "It is impossible to simultaneously measure both the position and momentum of a particle with absolute precision",
          "Particles behave exactly like waves in all scenarios",
          "No two electrons can occupy the same quantum state"
        ],
        correctIndex: 1,
        explanation: "Heisenberg's Uncertainty Principle states that the product of the uncertainty of a particle's position (Δx) and momentum (Δp) is greater than or equal to h-bar divided by 2."
      },
      {
        question: "What is the main radioactive fuel used in standard commercial nuclear reactors?",
        options: ["Uranium-238", "Uranium-235", "Plutonium-238", "Thorium-232"],
        correctIndex: 1,
        explanation: "Uranium-235 is fissile, meaning its nuclei can be split by thermal neutrons to sustain a chain reaction, unlike U-238 which is fertile."
      },
      {
        question: "What is the definition of Entropy in thermodynamics?",
        options: [
          "The measure of thermal energy per unit temperature that is unavailable for doing useful work",
          "The total energy content of a system",
          "The temperature difference between two systems",
          "The rate of heat transfer through conduction"
        ],
        correctIndex: 0,
        explanation: "Entropy is a thermodynamic property that measures the disorder or randomness of a system, representing energy that cannot be converted to mechanical work."
      },
      {
        question: "What type of chemical bond involves the sharing of electron pairs between atoms?",
        options: ["Ionic Bond", "Covalent Bond", "Hydrogen Bond", "Metallic Bond"],
        correctIndex: 1,
        explanation: "Covalent bonding involves the mutual sharing of one or more pairs of electrons between atoms to satisfy the octet rule."
      },
      {
        question: "What is the half-life of a radioactive isotope?",
        options: [
          "The time taken for the isotope to completely decay",
          "The time taken for half of the radioactive nuclei in a sample to decay",
          "The age of the radioactive material",
          "The time taken for the mass of the sample to double"
        ],
        correctIndex: 1,
        explanation: "Half-life is the characteristic time required for half the atoms in a sample of radioactive isotope to undergo decay."
      },
      {
        question: "In physics, what is the term for the minimum velocity required for an object to escape the gravitational field of a celestial body?",
        options: ["Terminal Velocity", "Orbital Velocity", "Escape Velocity", "Mach 1"],
        correctIndex: 2,
        explanation: "Escape velocity is the speed at which the kinetic energy plus the gravitational potential energy of an object is zero."
      },
      {
        question: "Which law states that the total current entering a junction must equal the total current leaving it?",
        options: ["Ohm's Law", "Kirchhoff's Current Law", "Faraday's Law", "Lenz's Law"],
        correctIndex: 1,
        explanation: "Kirchhoff's Current Law (KCL) is a statement of the conservation of electric charge."
      },
      {
        question: "What is the biological function of DNA polymerase?",
        options: [
          "To transcribe RNA from a DNA template",
          "To synthesize new DNA strands by adding nucleotides matching a template",
          "To break down damaged proteins in the cytoplasm",
          "To translate mRNA codons into amino acids"
        ],
        correctIndex: 1,
        explanation: "DNA polymerase is an enzyme that synthesizes new DNA molecules by assembling nucleotides, crucial for DNA replication."
      }
    ]
  },
  "Computer Science": {
    "Easy": [
      {
        question: "What does HTML stand for?",
        options: [
          "Hyper Text Markup Language",
          "High Tech Modern Language",
          "Hyper Transfer Markup Language",
          "Home Tool Markup Language"
        ],
        correctIndex: 0,
        explanation: "HTML stands for Hyper Text Markup Language, the standard formatting language for creating web pages."
      },
      {
        question: "Which of the following is an operating system?",
        options: ["Google Chrome", "Python", "Windows 11", "Intel Core i7"],
        correctIndex: 2,
        explanation: "Windows 11 is an operating system. Chrome is a browser, Python is a programming language, and Intel i7 is a processor."
      },
      {
        question: "What is the binary representation of the decimal number 5?",
        options: ["100", "101", "110", "111"],
        correctIndex: 1,
        explanation: "In binary, 5 is represented as 101 (which is 1*4 + 0*2 + 1*1 = 5)."
      },
      {
        question: "What does CPU stand for?",
        options: [
          "Computer Processing Unit",
          "Central Processing Unit",
          "Central Programming Utility",
          "Core Processing Unit"
        ],
        correctIndex: 1,
        explanation: "CPU stands for Central Processing Unit, the main chip executing commands in a computer."
      },
      {
        question: "Which symbol is used for comments in Python?",
        options: ["//", "/*", "#", "<!--"],
        correctIndex: 2,
        explanation: "Python uses the hash symbol '#' for single-line comments."
      },
      {
        question: "What is the primary function of RAM?",
        options: [
          "To store files permanently",
          "To provide temporary, fast-access memory for active programs",
          "To process graphical calculations",
          "To manage internet network packets"
        ],
        correctIndex: 1,
        explanation: "Random Access Memory (RAM) provides high-speed volatile storage for data the CPU currently needs."
      },
      {
        question: "Which programming language is mainly used for adding interactivity to websites?",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        correctIndex: 2,
        explanation: "JavaScript is the programming language that enables dynamic, interactive behaviors on client-side web pages."
      },
      {
        question: "What is the name of a variable that can only hold True or False?",
        options: ["Integer", "String", "Float", "Boolean"],
        correctIndex: 3,
        explanation: "A Boolean data type can only represent one of two values: true or false."
      },
      {
        question: "What does SQL stand for?",
        options: [
          "Simple Query Language",
          "Structured Query Language",
          "System Query Loop",
          "Standard Queue Layout"
        ],
        correctIndex: 1,
        explanation: "SQL stands for Structured Query Language, used to query and manage relational databases."
      },
      {
        question: "Which device connects local computers to the broader internet?",
        options: ["Monitor", "Keyboard", "Router", "Hard Drive"],
        correctIndex: 2,
        explanation: "A router forwards data packets between computer networks, connecting devices to the internet."
      }
    ],
    "Medium": [
      {
        question: "What is the time complexity of searching in a balanced Binary Search Tree (BST) of size N?",
        options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
        correctIndex: 1,
        explanation: "In a balanced BST, half the search space is eliminated at each step, yielding a logarithmic time complexity of O(log N)."
      },
      {
        question: "What is HTTP status code 404?",
        options: ["Success", "Internal Server Error", "Forbidden", "Not Found"],
        correctIndex: 3,
        explanation: "HTTP 404 is a standard client error code indicating that the server cannot find the requested resource."
      },
      {
        question: "Which data structure operates on a Last-In, First-Out (LIFO) basis?",
        options: ["Queue", "Stack", "Linked List", "Hash Map"],
        correctIndex: 1,
        explanation: "A Stack pushes elements on top and pops them from the top, meaning the last added element is the first one removed (LIFO)."
      },
      {
        question: "What is the purpose of an Index in a database?",
        options: [
          "To encrypt sensitive table columns",
          "To enforce primary key relationships",
          "To speed up the retrieval of rows from tables",
          "To audit database user operations"
        ],
        correctIndex: 2,
        explanation: "An index is a pointer structure that speeds up database lookups, reducing query processing time."
      },
      {
        question: "What is the term for a function that calls itself?",
        options: ["Recursive Function", "Looping Function", "Callback Function", "Closure"],
        correctIndex: 0,
        explanation: "Recursion is a programming pattern where a function calls itself directly or indirectly to solve smaller instances of the same problem."
      },
      {
        question: "In git, what command registers changes from the working directory to the staging area?",
        options: ["git commit", "git push", "git add", "git status"],
        correctIndex: 2,
        explanation: "`git add` adds file modifications from the working directory to the staging area, preparing them for a commit."
      },
      {
        question: "What does REST stand for in web development?",
        options: [
          "Representational State Transfer",
          "Remote Encryption Standard Technology",
          "Response Execution Session Timer",
          "Relational Storage Engine Tool"
        ],
        correctIndex: 0,
        explanation: "REST stands for Representational State Transfer, an architectural style for building networked web APIs."
      },
      {
        question: "Which protocol is used to securely transfer files over a network?",
        options: ["HTTP", "FTP", "SFTP", "SMTP"],
        correctIndex: 2,
        explanation: "SFTP (SSH File Transfer Protocol) provides secure file access, transfer, and management over a secure shell data stream."
      },
      {
        question: "What is the main difference between a Compiler and an Interpreter?",
        options: [
          "A compiler is only used for web apps, interpreters for mobile apps",
          "A compiler translates the entire source code into machine code before execution, while an interpreter translates and executes line-by-line",
          "A compiler is slower at runtime than an interpreter",
          "An interpreter requires no source files to run"
        ],
        correctIndex: 1,
        explanation: "Compilers translate code in one go (like C++), producing executable binaries. Interpreters (like Python) translate and execute statements line-by-line during runtime."
      },
      {
        question: "What is the decimal value of the hexadecimal number 'A'?",
        options: ["9", "10", "11", "15"],
        correctIndex: 1,
        explanation: "Hexadecimal numbers count 0-9 as decimals, and then use A=10, B=11, C=12, D=13, E=14, F=15."
      }
    ],
    "Hard": [
      {
        question: "Which of the following sorting algorithms has a guaranteed worst-case time complexity of O(N log N)?",
        options: ["Quick Sort", "Bubble Sort", "Merge Sort", "Insertion Sort"],
        correctIndex: 2,
        explanation: "Merge Sort consistently divides the array in half and merges them back in linear time, guaranteeing O(N log N) time complexity for all cases, unlike Quick Sort which degrades to O(N²) on poorly chosen pivots."
      },
      {
        question: "What is the primary function of a Semaphore in operating systems?",
        options: [
          "To schedule CPU processes",
          "To synchronize access to shared resources by multiple processes",
          "To map virtual memory addresses to physical RAM",
          "To cache incoming network packets"
        ],
        correctIndex: 1,
        explanation: "A semaphore is a synchronization variable used to coordinate process access to critical sections, avoiding race conditions."
      },
      {
        question: "What is the P vs NP problem in computer science?",
        options: [
          "A question about whether compile-time languages are faster than runtime ones",
          "A question about whether every problem whose solution can be verified quickly can also be solved quickly",
          "A debate about relational vs non-relational database speeds",
          "An encryption protocol validation challenge"
        ],
        correctIndex: 1,
        explanation: "P vs NP asks if problems that can be verified in polynomial time (NP) can also be solved in polynomial time (P)."
      },
      {
        question: "What is a Closure in JavaScript?",
        options: [
          "A method that terminates a script execution immediately",
          "The combination of a function bundled together with references to its surrounding state (lexical environment)",
          "An object that cannot be modified (frozen)",
          "A system callback that runs when the database connection shuts down"
        ],
        correctIndex: 1,
        explanation: "A closure gives an inner function access to the outer function's scope even after the outer function has returned."
      },
      {
        question: "What does ACID stand for in database management systems?",
        options: [
          "Atomicity, Consistency, Isolation, Durability",
          "Access, Control, Indexing, Delivery",
          "Active, Compiled, Integrated, Delayed",
          "Aggregate, Compute, Iterate, Distribute"
        ],
        correctIndex: 0,
        explanation: "ACID represents the core properties of database transactions: Atomicity (all-or-nothing), Consistency (integrity rules), Isolation (independent transactions), and Durability (persistence)."
      },
      {
        question: "What is the purpose of the Address Resolution Protocol (ARP)?",
        options: [
          "To translate domain names to IP addresses",
          "To map a dynamic IP address to a physical MAC address on a local area network",
          "To route packets across different internet gateways",
          "To establish a secure SSL handshake between client and server"
        ],
        correctIndex: 1,
        explanation: "ARP operates at the link layer to map IPv4 addresses to the MAC hardware addresses of local network cards."
      },
      {
        question: "Which of the following describes a deadlock in concurrent programming?",
        options: [
          "A state where a thread is running an infinite loop, consuming CPU",
          "A situation where two or more threads are blocked forever, each waiting for a resource held by another",
          "An out-of-memory error caused by recursive threads",
          "A security exception thrown when invalid threads access private memory"
        ],
        correctIndex: 1,
        explanation: "Deadlock is a synchronization failure where threads form a circular waiting chain for locks/resources, halting execution."
      },
      {
        question: "What is the time complexity of inserting an item at the beginning of a singly linked list of size N?",
        options: ["O(1)", "O(log N)", "O(N)", "O(N²)"],
        correctIndex: 0,
        explanation: "Inserting at the head of a linked list only requires creating a node and updating its pointer to the old head, which is a constant-time O(1) operation."
      },
      {
        question: "What is the primary difference between Symmetric and Asymmetric encryption?",
        options: [
          "Symmetric encryption is only used for web databases, Asymmetric for files",
          "Symmetric encryption uses the same key for both encryption and decryption; Asymmetric uses a public key to encrypt and a private key to decrypt",
          "Asymmetric encryption is significantly faster than Symmetric encryption",
          "Symmetric encryption keys are automatically distributed by default browser settings"
        ],
        correctIndex: 1,
        explanation: "Symmetric uses a shared secret key (like AES). Asymmetric uses mathematically linked keypairs (like RSA) where public keys encrypt and private keys decrypt."
      },
      {
        question: "What design pattern is used to restrict a class to instantiate only one single instance?",
        options: ["Factory Pattern", "Observer Pattern", "Singleton Pattern", "Decorator Pattern"],
        correctIndex: 2,
        explanation: "The Singleton pattern ensures a class has only one instance and provides a global point of access to it."
      }
    ]
  },
  "World History": {
    "Easy": [
      {
        question: "Who was the first President of the United States?",
        options: ["Thomas Jefferson", "Abraham Lincoln", "George Washington", "Benjamin Franklin"],
        correctIndex: 2,
        explanation: "George Washington served as the first US President from 1789 to 1797."
      },
      {
        question: "Which empire built the Colosseum in Rome?",
        options: ["Greek Empire", "Roman Empire", "Persian Empire", "Egyptian Empire"],
        correctIndex: 1,
        explanation: "The Colosseum was built by the Roman Empire, completed in 80 AD under Emperor Titus."
      },
      {
        question: "In which country did the Renaissance begin?",
        options: ["France", "England", "Germany", "Italy"],
        correctIndex: 3,
        explanation: "The Renaissance began in Italy during the 14th century, particularly in Florence."
      },
      {
        question: "Who was the leader of the French forces during the Napoleonic Wars?",
        options: ["Louis XIV", "Charles de Gaulle", "Napoleon Bonaparte", "Maximilien Robespierre"],
        correctIndex: 2,
        explanation: "Napoleon Bonaparte was a military commander who rose to power and crowned himself Emperor of France."
      },
      {
        question: "What ancient civilization built the Great Pyramid of Giza?",
        options: ["The Aztecs", "The Greeks", "The Egyptians", "The Romans"],
        correctIndex: 2,
        explanation: "The Egyptians built the Pyramids as tombs for their Pharaohs."
      },
      {
        question: "Which historical event began on July 14, 1789, with the storming of the Bastille?",
        options: ["The American Revolution", "The French Revolution", "The Russian Revolution", "World War I"],
        correctIndex: 1,
        explanation: "The storming of the Bastille prison in Paris marked the start of the French Revolution."
      },
      {
        question: "Who wrote the famous 'I Have a Dream' speech?",
        options: ["Abraham Lincoln", "Nelson Mandela", "Malcolm X", "Martin Luther King Jr."],
        correctIndex: 3,
        explanation: "Martin Luther King Jr. delivered this historic speech during the March on Washington for Jobs and Freedom in 1963."
      },
      {
        question: "Which country was divided into East and West regions by a wall until 1989?",
        options: ["Germany", "Vietnam", "Korea", "Austria"],
        correctIndex: 0,
        explanation: "Germany was divided after WWII. The Berlin Wall separated East and West Berlin until it fell in 1989."
      },
      {
        question: "Which explorer is credited with initiating European contact with the Americas in 1492?",
        options: ["Vasco da Gama", "Ferdinand Magellan", "Christopher Columbus", "Marco Polo"],
        correctIndex: 2,
        explanation: "Christopher Columbus sailed across the Atlantic in 1492 under the Spanish flag, reaching the Caribbean."
      },
      {
        question: "Which of the following is considered the longest river in the world, central to ancient civilization?",
        options: ["Amazon River", "Nile River", "Yangtze River", "Mississippi River"],
        correctIndex: 1,
        explanation: "The Nile River is historically considered the longest river, serving as the cradle of ancient Egyptian civilization."
      }
    ],
    "Medium": [
      {
        question: "In what year did World War I begin?",
        options: ["1912", "1914", "1918", "1939"],
        correctIndex: 1,
        explanation: "World War I began in 1914, triggered by the assassination of Archduke Franz Ferdinand of Austria."
      },
      {
        question: "Who was the main author of the American Declaration of Independence?",
        options: ["George Washington", "Thomas Jefferson", "John Adams", "Alexander Hamilton"],
        correctIndex: 1,
        explanation: "Thomas Jefferson was the primary draftsman of the Declaration of Independence in 1776."
      },
      {
        question: "Which treaty formally ended World War I?",
        options: ["Treaty of Paris", "Treaty of Versailles", "Treaty of Ghent", "Treaty of Utrecht"],
        correctIndex: 1,
        explanation: "The Treaty of Versailles, signed in 1919, officially concluded World War I and imposed strict conditions on Germany."
      },
      {
        question: "Who was the famous Queen of Ancient Egypt who allied with Julius Caesar and Mark Antony?",
        options: ["Nefertiti", "Cleopatra VII", "Hatshepsut", "Sobekneferu"],
        correctIndex: 1,
        explanation: "Cleopatra VII was the last active ruler of the Ptolemaic Kingdom of Egypt, famous for her political alliances with Rome."
      },
      {
        question: "The Magna Carta was signed by which English king in 1215?",
        options: ["King Henry VIII", "King Richard the Lionheart", "King John", "King George III"],
        correctIndex: 2,
        explanation: "King John signed the Magna Carta at Runnymede, limiting the powers of the monarchy."
      },
      {
        question: "Which merchant traveler wrote a book that introduced Europeans to Central Asia and China?",
        options: ["Ibn Battuta", "Marco Polo", "Ferdinand Magellan", "Amerigo Vespucci"],
        correctIndex: 1,
        explanation: "Marco Polo traveled the Silk Road to China and wrote 'The Travels of Marco Polo', popularizing Asian geography in Europe."
      },
      {
        question: "What was the name of the trade route that connected China to the Mediterranean Sea?",
        options: ["The Spice Route", "The Amber Road", "The Silk Road", "The Tea Route"],
        correctIndex: 2,
        explanation: "The Silk Road was an ancient network of trade routes facilitating cultural and commercial exchanges between East and West."
      },
      {
        question: "Who was the first human to travel into outer space in 1961?",
        options: ["Neil Armstrong", "Yuri Gagarin", "Buzz Aldrin", "John Glenn"],
        correctIndex: 1,
        explanation: "Soviet cosmonaut Yuri Gagarin completed a single orbit of Earth in Vostok 1 on April 12, 1961."
      },
      {
        question: "Which document begins with the words 'We the People of the United States'?",
        options: ["Declaration of Independence", "Constitution of the United States", "The Bill of Rights", "The Articles of Confederation"],
        correctIndex: 1,
        explanation: "The US Constitution begins with this famous preamble, drafted in 1787."
      },
      {
        question: "Who was the prime minister of Great Britain for most of World War II?",
        options: ["Neville Chamberlain", "Winston Churchill", "Clement Attlee", "Margaret Thatcher"],
        correctIndex: 1,
        explanation: "Winston Churchill served as British Prime Minister from 1940 to 1945, leading the nation through the war."
      }
    ],
    "Hard": [
      {
        question: "Which battle in 1815 marked the final defeat of Napoleon Bonaparte?",
        options: ["Battle of Waterloo", "Battle of Leipzig", "Battle of Austerlitz", "Battle of Trafalgar"],
        correctIndex: 0,
        explanation: "The Battle of Waterloo in Belgium ended Napoleon's rule as Emperor of the French and forced his final exile to Saint Helena."
      },
      {
        question: "Who was the founder of the Mongol Empire in 1206?",
        options: ["Kublai Khan", "Genghis Khan", "Tamerlane", "Batu Khan"],
        correctIndex: 1,
        explanation: "Genghis Khan unified the nomadic tribes of Northeast Asia and founded the Mongol Empire, which became the largest contiguous empire in history."
      },
      {
        question: "The Peloponnesian War was fought between which two ancient Greek city-states?",
        options: ["Athens and Sparta", "Athens and Thebes", "Sparta and Corinth", "Macedon and Athens"],
        correctIndex: 0,
        explanation: "The Peloponnesian War (431–404 BC) was fought between Athens (and the Delian League) and Sparta (and the Peloponnesian League), resulting in a Spartan victory."
      },
      {
        question: "Which Byzantine Emperor codified Roman Law in the 'Corpus Juris Civilis'?",
        options: ["Constantine the Great", "Justinian I", "Heraclius", "Basil II"],
        correctIndex: 1,
        explanation: "Emperor Justinian I ordered the compilation of legal reviews that formed the foundation of civil law systems in continental Europe."
      },
      {
        question: "What peace agreement in 1648 ended the Thirty Years' War in Europe?",
        options: ["Peace of Westphalia", "Treaty of Utrecht", "Peace of Augsburg", "Treaty of Vienna"],
        correctIndex: 0,
        explanation: "The Peace of Westphalia established the modern system of sovereign nation-states and diplomatic relations in Europe."
      },
      {
        question: "Which civilization created the ancient writing script known as Cuneiform?",
        options: ["Sumerians", "Phoenicians", "Assyrians", "Babylonians"],
        correctIndex: 0,
        explanation: "Sumerians of Mesopotamia developed Cuneiform writing around 3200 BC, using wedge-shaped marks on clay tablets."
      },
      {
        question: "Who was the ruler of Spain during the launch of the Spanish Armada against England in 1588?",
        options: ["Charles V", "Ferdinand II", "Philip II", "Philip IV"],
        correctIndex: 2,
        explanation: "King Philip II of Spain launched the Armada in an attempt to overthrow Queen Elizabeth I and restore Catholicism in England."
      },
      {
        question: "The Code of Hammurabi is associated with which ancient empire?",
        options: ["Sumerian Empire", "Babylonian Empire", "Assyrian Empire", "Egyptian Empire"],
        correctIndex: 1,
        explanation: "Hammurabi was the sixth king of the First Babylonian Dynasty, famous for his legal code inscribed on a stone stele."
      },
      {
        question: "Which conflict was fought between the Houses of Lancaster and York for the throne of England?",
        options: ["The Hundred Years' War", "The English Civil War", "The Wars of the Roses", "The War of the Spanish Succession"],
        correctIndex: 2,
        explanation: "The Wars of the Roses (1455–1487) was a series of civil wars for control of the throne of England, symbolized by the Red Rose (Lancaster) and White Rose (York)."
      },
      {
        question: "Which Roman general crossed the Rubicon River in 49 BC, prompting a civil war?",
        options: ["Mark Antony", "Julius Caesar", "Pompey the Great", "Scipio Africanus"],
        correctIndex: 1,
        explanation: "Julius Caesar's crossing of the Rubicon was an illegal act of defiance against the Senate, leading directly to his dictatorship."
      }
    ]
  }
};
