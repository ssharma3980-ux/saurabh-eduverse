/* CUET UG practice test: original Saurabh Eduverse questions (11 Dec 2026). */
const CUET_CS_TEST_1 = {
 "status": "Original – Saurabh Eduverse questions; teacher review pending",
 "title": "CUET UG Computer Science (308) · Practice Test 1",
 "exam": "CUET UG – Computer Science domain test, 2026 pattern",
 "structure": "50 MCQs, all compulsory, 60 minutes, +5 for a correct answer and −1 for a wrong one (CUET UG 2026 bulletin).",
 "note": "Original questions written by Saurabh Eduverse for CUET Computer Science: Python (each code output checked by running it), computer networks, and databases with SQL. Not an NTA paper; for the official syllabus see cuet.nta.nic.in.",
 "questions": [
  {
   "id": "cuetcs_001",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "What is the output of this Python code?\n\nx = [1, 2, 3]\ny = x\ny.append(4)\nprint(len(x))",
   "o": [
    "3",
    "4",
    "5",
    "Error"
   ],
   "a": 1,
   "ex": "Answer: 4. x and y name the same list, so appending through y changes x."
  },
  {
   "id": "cuetcs_002",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "What is the output of this Python code?\n\nprint(7 // 2, 7 % 2)",
   "o": [
    "3 1",
    "3.5 1",
    "3 0",
    "4 1"
   ],
   "a": 0,
   "ex": "Answer: 3 1. // is floor division and % gives the remainder."
  },
  {
   "id": "cuetcs_003",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "What is the output of this Python code?\n\ns = 'COMPUTER'\nprint(s[1:4])",
   "o": [
    "MPU",
    "COM",
    "OMPU",
    "OMP"
   ],
   "a": 3,
   "ex": "Answer: OMP. Slicing takes indices 1, 2 and 3."
  },
  {
   "id": "cuetcs_004",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "What is the output of this Python code?\n\ns = 'Python'\nprint(s[::-1])",
   "o": [
    "Pytho",
    "Python",
    "nohtyP",
    "nohty"
   ],
   "a": 2,
   "ex": "Answer: nohtyP. A step of −1 reverses the string."
  },
  {
   "id": "cuetcs_005",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "What is the output of this Python code?\n\nd = {'a': 1, 'b': 2}\nd['c'] = 3\nprint(len(d))",
   "o": [
    "2",
    "3",
    "4",
    "Error"
   ],
   "a": 1,
   "ex": "Answer: 3. Assigning to a new key adds an item."
  },
  {
   "id": "cuetcs_006",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "What is the output of this Python code?\n\nt = (1, 2, 3)\nprint(t * 2)",
   "o": [
    "(1, 2, 3, 1, 2, 3)",
    "(2, 4, 6)",
    "(1, 2, 3, 2)",
    "Error"
   ],
   "a": 0,
   "ex": "Answer: (1, 2, 3, 1, 2, 3). * repeats a tuple."
  },
  {
   "id": "cuetcs_007",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "What is the output of this Python code?\n\ndef f(a, b=5):\n    return a + b\nprint(f(3))",
   "o": [
    "Error",
    "3",
    "5",
    "8"
   ],
   "a": 3,
   "ex": "Answer: 8. b takes its default value 5."
  },
  {
   "id": "cuetcs_008",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "What is the output of this Python code?\n\nL = [5, 3, 8, 1]\nL.sort()\nprint(L[-1])",
   "o": [
    "5",
    "1",
    "8",
    "3"
   ],
   "a": 2,
   "ex": "Answer: 8. After sorting, the last element is the largest."
  },
  {
   "id": "cuetcs_009",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "What is the output of this Python code?\n\nx = 10\ndef g():\n    global x\n    x = x + 5\ng()\nprint(x)",
   "o": [
    "10",
    "15",
    "5",
    "Error"
   ],
   "a": 1,
   "ex": "Answer: 15. global lets the function change the module-level x."
  },
  {
   "id": "cuetcs_010",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "What is the output of this Python code?\n\nprint(list(range(2, 11, 3)))",
   "o": [
    "[2, 5, 8]",
    "[2, 5, 8, 11]",
    "[3, 6, 9]",
    "[2, 4, 6, 8, 10]"
   ],
   "a": 0,
   "ex": "Answer: [2, 5, 8]. range stops before 11."
  },
  {
   "id": "cuetcs_011",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "What is the output of this Python code?\n\nprint(type(10 / 2))",
   "o": [
    "<class 'complex'>",
    "<class 'int'>",
    "<class 'str'>",
    "<class 'float'>"
   ],
   "a": 3,
   "ex": "Answer: <class 'float'>. / always gives a float in Python 3."
  },
  {
   "id": "cuetcs_012",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "What is the output of this Python code?\n\nstack = []\nstack.append(1)\nstack.append(2)\nstack.append(3)\nstack.pop()\nprint(stack)",
   "o": [
    "[1, 2, 3]",
    "[2, 3]",
    "[1, 2]",
    "[1]"
   ],
   "a": 2,
   "ex": "Answer: [1, 2]. A stack removes the last item pushed (LIFO)."
  },
  {
   "id": "cuetcs_013",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "What is the output of this Python code?\n\ntry:\n    print(1 / 0)\nexcept ZeroDivisionError:\n    print('error')\nfinally:\n    print('done')",
   "o": [
    "done",
    "error\ndone",
    "error",
    "1\ndone"
   ],
   "a": 1,
   "ex": "Answer: error\ndone. The except block runs, then finally always runs."
  },
  {
   "id": "cuetcs_014",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "What is the output of this Python code?\n\nprint('abc'.upper().find('C'))",
   "o": [
    "2",
    "3",
    "-1",
    "1"
   ],
   "a": 0,
   "ex": "Answer: 2. 'ABC'.find('C') gives index 2."
  },
  {
   "id": "cuetcs_015",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "What is the output of this Python code?\n\na, b = 3, 4\na, b = b, a\nprint(a, b)",
   "o": [
    "3 3",
    "3 4",
    "4 4",
    "4 3"
   ],
   "a": 3,
   "ex": "Answer: 4 3. Tuple assignment swaps the values."
  },
  {
   "id": "cuetcs_016",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "Which Python keyword is used to handle an exception?",
   "o": [
    "error",
    "catch",
    "except",
    "handle"
   ],
   "a": 2,
   "ex": "Answer: except. Python uses try–except blocks."
  },
  {
   "id": "cuetcs_017",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "Which file mode opens a text file for appending?",
   "o": [
    "'w'",
    "'a'",
    "'r'",
    "'x'"
   ],
   "a": 1,
   "ex": "Answer: 'a'. 'w' overwrites; 'a' adds to the end."
  },
  {
   "id": "cuetcs_018",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "Which module is used to write Python objects to binary files?",
   "o": [
    "pickle",
    "csv",
    "math",
    "random"
   ],
   "a": 0,
   "ex": "Answer: pickle. pickle.dump() and pickle.load() work with binary files."
  },
  {
   "id": "cuetcs_019",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "The method that reads all lines of a text file into a list is:",
   "o": [
    "seek()",
    "read()",
    "readline()",
    "readlines()"
   ],
   "a": 3,
   "ex": "Answer: readlines(). readline() reads just one line."
  },
  {
   "id": "cuetcs_020",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "The function that returns the current position of the file pointer is:",
   "o": [
    "flush()",
    "seek()",
    "tell()",
    "pos()"
   ],
   "a": 2,
   "ex": "Answer: tell(). seek() moves the pointer."
  },
  {
   "id": "cuetcs_021",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "In a stack, the operation that adds an element is called:",
   "o": [
    "pop",
    "push",
    "peek",
    "enqueue"
   ],
   "a": 1,
   "ex": "Answer: push. Pop removes the top element."
  },
  {
   "id": "cuetcs_022",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "Trying to pop from an empty stack is called:",
   "o": [
    "underflow",
    "overflow",
    "recursion",
    "exception handling"
   ],
   "a": 0,
   "ex": "Answer: underflow. Overflow is pushing into a full stack."
  },
  {
   "id": "cuetcs_023",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "Which of these is an immutable data type in Python?",
   "o": [
    "set",
    "list",
    "dictionary",
    "tuple"
   ],
   "a": 3,
   "ex": "Answer: tuple. Tuples cannot be changed after creation."
  },
  {
   "id": "cuetcs_024",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Computer Networks",
   "q": "A network that spans a city is a:",
   "o": [
    "PAN",
    "LAN",
    "MAN",
    "WAN only"
   ],
   "a": 2,
   "ex": "Answer: MAN. Metropolitan Area Network."
  },
  {
   "id": "cuetcs_025",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Computer Networks",
   "q": "The device that connects different networks and forwards packets by IP address is a:",
   "o": [
    "hub",
    "router",
    "repeater",
    "modem only"
   ],
   "a": 1,
   "ex": "Answer: router. A switch forwards frames by MAC address within a LAN."
  },
  {
   "id": "cuetcs_026",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Computer Networks",
   "q": "In a star topology, all nodes are connected to a:",
   "o": [
    "central hub or switch",
    "single backbone cable",
    "ring",
    "tree of hubs only"
   ],
   "a": 0,
   "ex": "Answer: central hub or switch. Failure of the centre stops the whole network."
  },
  {
   "id": "cuetcs_027",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Computer Networks",
   "q": "The protocol used to send email from a client to a server is:",
   "o": [
    "POP3",
    "FTP",
    "HTTP",
    "SMTP"
   ],
   "a": 3,
   "ex": "Answer: SMTP. POP3 and IMAP are used to receive mail."
  },
  {
   "id": "cuetcs_028",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Computer Networks",
   "q": "HTTPS differs from HTTP because it:",
   "o": [
    "uses no protocol",
    "is faster always",
    "encrypts data using TLS/SSL",
    "works only offline"
   ],
   "a": 2,
   "ex": "Answer: encrypts data using TLS/SSL. Encryption protects data in transit."
  },
  {
   "id": "cuetcs_029",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Computer Networks",
   "q": "A MAC address is:",
   "o": [
    "an IP address",
    "a 48-bit hardware address of a network card",
    "a website address",
    "a password"
   ],
   "a": 1,
   "ex": "Answer: a 48-bit hardware address of a network card. It is usually written in hexadecimal."
  },
  {
   "id": "cuetcs_030",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Computer Networks",
   "q": "Optical fibre transmits data using:",
   "o": [
    "light",
    "radio waves",
    "electric current only",
    "sound"
   ],
   "a": 0,
   "ex": "Answer: light. It offers high bandwidth and low interference."
  },
  {
   "id": "cuetcs_031",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Computer Networks",
   "q": "The transmission medium used by Bluetooth is:",
   "o": [
    "coaxial cable",
    "infrared",
    "optical fibre",
    "radio waves"
   ],
   "a": 3,
   "ex": "Answer: radio waves. It is a short-range wireless technology."
  },
  {
   "id": "cuetcs_032",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Computer Networks",
   "q": "The domain name system (DNS) converts:",
   "o": [
    "files into packets",
    "IP addresses into MAC addresses",
    "domain names into IP addresses",
    "text into binary"
   ],
   "a": 2,
   "ex": "Answer: domain names into IP addresses. It works like an address book for the internet."
  },
  {
   "id": "cuetcs_033",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Computer Networks",
   "q": "Data transfer rate is measured in:",
   "o": [
    "hertz",
    "bits per second",
    "bytes only",
    "metres per second"
   ],
   "a": 1,
   "ex": "Answer: bits per second. For example Mbps."
  },
  {
   "id": "cuetcs_034",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Database Concepts and SQL",
   "q": "In a relational table, a row is also called a:",
   "o": [
    "tuple",
    "attribute",
    "domain",
    "degree"
   ],
   "a": 0,
   "ex": "Answer: tuple. A column is an attribute."
  },
  {
   "id": "cuetcs_035",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Database Concepts and SQL",
   "q": "The number of rows in a relation is its:",
   "o": [
    "key",
    "degree",
    "domain",
    "cardinality"
   ],
   "a": 3,
   "ex": "Answer: cardinality. Degree is the number of columns."
  },
  {
   "id": "cuetcs_036",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Database Concepts and SQL",
   "q": "An attribute that uniquely identifies each row is the:",
   "o": [
    "alternate key only",
    "foreign key",
    "primary key",
    "composite column"
   ],
   "a": 2,
   "ex": "Answer: primary key. It cannot be NULL."
  },
  {
   "id": "cuetcs_037",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Database Concepts and SQL",
   "q": "A key in one table that refers to the primary key of another table is a:",
   "o": [
    "candidate key",
    "foreign key",
    "super key",
    "unique key"
   ],
   "a": 1,
   "ex": "Answer: foreign key. It links tables."
  },
  {
   "id": "cuetcs_038",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Database Concepts and SQL",
   "q": "Which SQL command removes all rows from a table but keeps its structure?",
   "o": [
    "DELETE FROM table (without WHERE)",
    "DROP TABLE",
    "ALTER TABLE",
    "CREATE TABLE"
   ],
   "a": 0,
   "ex": "Answer: DELETE FROM table (without WHERE). DROP removes the table itself."
  },
  {
   "id": "cuetcs_039",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Database Concepts and SQL",
   "q": "Which SQL clause filters groups after GROUP BY?",
   "o": [
    "DISTINCT",
    "WHERE",
    "ORDER BY",
    "HAVING"
   ],
   "a": 3,
   "ex": "Answer: HAVING. WHERE filters rows before grouping."
  },
  {
   "id": "cuetcs_040",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Database Concepts and SQL",
   "q": "SELECT COUNT(*) FROM Student; returns:",
   "o": [
    "the sum of all marks",
    "the number of columns",
    "the number of rows in Student",
    "the first row"
   ],
   "a": 2,
   "ex": "Answer: the number of rows in Student. COUNT(*) counts all rows, including those with NULLs."
  },
  {
   "id": "cuetcs_041",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Database Concepts and SQL",
   "q": "Which command is a DDL (data definition) command?",
   "o": [
    "INSERT",
    "CREATE",
    "UPDATE",
    "SELECT"
   ],
   "a": 1,
   "ex": "Answer: CREATE. INSERT, UPDATE and DELETE are DML."
  },
  {
   "id": "cuetcs_042",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Database Concepts and SQL",
   "q": "To sort results in descending order, SQL uses:",
   "o": [
    "ORDER BY column DESC",
    "SORT DESC",
    "GROUP BY DESC",
    "ORDER DOWN"
   ],
   "a": 0,
   "ex": "Answer: ORDER BY column DESC. ASC is the default."
  },
  {
   "id": "cuetcs_043",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Database Concepts and SQL",
   "q": "The SQL operator used to match a pattern is:",
   "o": [
    "IS",
    "IN",
    "BETWEEN",
    "LIKE"
   ],
   "a": 3,
   "ex": "Answer: LIKE. % matches any sequence and _ one character."
  },
  {
   "id": "cuetcs_044",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Database Concepts and SQL",
   "q": "Joining two tables on equal values of a common column is an:",
   "o": [
    "cross join",
    "outer join only",
    "equi-join",
    "self union"
   ],
   "a": 2,
   "ex": "Answer: equi-join. A natural join also removes the repeated column."
  },
  {
   "id": "cuetcs_045",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Database Concepts and SQL",
   "q": "In Python, the module commonly used to connect to a MySQL database is:",
   "o": [
    "pickle",
    "mysql.connector",
    "os",
    "turtle"
   ],
   "a": 1,
   "ex": "Answer: mysql.connector. cursor.execute() then runs SQL queries."
  },
  {
   "id": "cuetcs_046",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Database Concepts and SQL",
   "q": "Which aggregate function returns the highest value in a column?",
   "o": [
    "MAX()",
    "TOP()",
    "HIGH()",
    "SUM()"
   ],
   "a": 0,
   "ex": "Answer: MAX(). MIN() returns the lowest."
  },
  {
   "id": "cuetcs_047",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Computer Networks",
   "q": "Which of these is a network security threat that floods a server with traffic to make it unavailable?",
   "o": [
    "Encryption",
    "Phishing",
    "Spam filtering",
    "Denial of service (DoS)"
   ],
   "a": 3,
   "ex": "Answer: Denial of service (DoS). Distributed DoS uses many machines at once."
  },
  {
   "id": "cuetcs_048",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Computer Networks",
   "q": "The communication mode in which data flows in both directions but only one way at a time is:",
   "o": [
    "simplex",
    "full-duplex",
    "half-duplex",
    "multiplex"
   ],
   "a": 2,
   "ex": "Answer: half-duplex. A walkie-talkie is an example."
  },
  {
   "id": "cuetcs_049",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Python Programming",
   "q": "What is the output of this Python code?\n\nn = 5\nf = 1\nwhile n > 1:\n    f *= n\n    n -= 1\nprint(f)",
   "o": [
    "24",
    "120",
    "5",
    "60"
   ],
   "a": 1,
   "ex": "Answer: 120. The loop computes 5 × 4 × 3 × 2 = 120."
  },
  {
   "id": "cuetcs_050",
   "type": "MCQ",
   "section": "Computer Science",
   "chapter": "Database Concepts and SQL",
   "q": "In SQL, which keyword removes duplicate rows from the result?",
   "o": [
    "DISTINCT",
    "UNIQUE",
    "DELETE",
    "DROP"
   ],
   "a": 0,
   "ex": "Answer: DISTINCT. SELECT DISTINCT shows each value once."
  }
 ]
};
