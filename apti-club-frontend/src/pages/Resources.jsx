import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft,
  ChevronDown,
  ExternalLink,
  BookOpen,
  Target,
  Lightbulb,
  RotateCcw,
  BookOpenText,
  Brain,
  Sparkles,
  Rocket,
  TimerReset,
  BriefcaseBusiness,
  BarChart3,
  MessageSquareText,
  PenTool,
  CheckCircle2,
  TrendingUp,
  Users,
  Youtube,
  Globe,
  Bot,
  Wand2,
  Code2,
  Layers,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import ResourceCard from '../components/ResourceCard'
import aptitudeBg from '../assets/aptitude-bg.png'
import personalityBg from '../assets/personality-bg.png'
import interviewBg from '../assets/interview-bg.png'
import dsaBg from '../assets/dsa-bg.png'
import resumeBg from '../assets/resume-bg.png'
import aiBg from '../assets/ai-bg.png'
import dbmsBg from '../assets/cs-dbms-bg.jpeg'
import oopsBg from '../assets/cs-oops-bg.png'
import osBg from '../assets/cs-os-bg.png'
import cnBg from '../assets/cs-cn-bg.png'
import sqlBg from '../assets/cs-sql-bg.png'
import '../ai-arena.css'

const categories = [
   {
    name: 'Data Structures & Algorithms',
    slug: 'dsa',
    description: 'Improve your coding skills and problem-solving techniques.',
  },
  {
    name: 'CS Fundamentals',
    slug: 'cs-fundamentals',
    description: 'Build a strong foundation in databases, OOPs, operating system and networks.',
  },
  {
    name: 'AI Arena',
    slug: 'ai',
    description: 'Learn AI, machine learning and generative AI.',
  },
  {
    name: 'Aptitude',
    slug: 'aptitude',
    description: 'Master quantitative aptitude, logical reasoning and verbal ability.',
  },
  {
    name: 'Resume Building',
    slug: 'resume',
    description: 'Build an impressive, ATS-friendly resume that gets noticed.',
  },
  {
    name: 'Personality & Communication',
    slug: 'personality',
    description: 'Sharpen your presence, confidence and communication.',
  },
  {
    name: 'Interview Preparation',
    slug: 'interview',
    description: 'Prepare for HR interviews, technical rounds and group discussions.',
  },
]

const csFundamentalTopics = [
  { name: 'DBMS', slug: 'dbms', parent: 'cs-fundamentals', description: 'Understand how databases are designed, queried and kept reliable.' },
  { name: 'OOPS', slug: 'oops', parent: 'cs-fundamentals', description: 'Learn the object-oriented principles behind maintainable software.' },
  { name: 'OS', slug: 'os', parent: 'cs-fundamentals', description: 'Explore processes, memory, concurrency and how operating systems work.' },
  { name: 'CN', slug: 'cn', parent: 'cs-fundamentals', description: 'Learn how computer networks move data across connected systems.' },
  { name: 'SQL', slug: 'sql', parent: 'cs-fundamentals', description: 'Query, transform and manage relational data with SQL.' },
]

const guides = {
  aptitude: {
    intro: 'Aptitude tests check how quickly and accurately you can solve unfamiliar problems. The secret is not memorising formulas — it is practising regularly.',
    goal: 'Build speed, accuracy and confidence for company assessment tests.',
    flashcards: [
      { front: 'Quantitative Aptitude', back: 'Covers percentages, profit & loss, time & work, probability and number systems. Focus on shortcuts and mental math tricks to cut down time per question.' },
      { front: 'Logical Reasoning', back: 'Puzzles, coding-decoding, blood relations, directions and number series. Learn to identify patterns quickly rather than re-reading the question.' },
      { front: 'Verbal Ability', back: 'Grammar rules, vocabulary in context, reading comprehension and para jumbles. Read one article daily to build intuition for sentence structure.' },
      { front: 'Gamified Assessments', back: 'Memory, attention, pattern recognition and reaction time tests used by MNCs. These cannot be crammed — only consistent daily practice improves scores.' },
      { front: 'Mock Test Strategy', back: 'Attempt full-length timed mocks only after topic-wise preparation. Analyse wrong answers more carefully than correct ones — mistakes reveal your gaps.' },
    ],
    steps: [
      { label: 'Learn Concepts', desc: 'Start with basic formulas and understand the why behind each.', icon: 'book' },
      { label: 'Topic-wise Practice', desc: 'Solve questions per topic before mixing them up.', icon: 'chart' },
      { label: 'Timed Quizzes', desc: 'Set a timer. Speed only comes from repeated pressure.', icon: 'timer' },
      { label: 'Review Mistakes', desc: 'Every wrong answer is a free lesson — read the solution carefully.', icon: 'spark' },
      { label: 'Full Mock Tests', desc: 'Simulate company assessments with realistic conditions.', icon: 'rocket' },
    ],
    tip: 'Take the Bizotic weekly assesments without fail, it actually helps. Solve 10–15 questions every day. Track your accuracy percentage, not just question count.',
    links: [
      { name: 'IndiaBix', url: 'https://www.indiabix.com', desc: 'The go-to for aptitude MCQs with detailed solutions. Covers every topic from basic to advanced with company-specific question sets.', tag: 'Practice' },
      { name: 'PrepInsta', url: 'https://prepinsta.com', desc: 'Company-specific aptitude papers, dashboards and timed mock tests. Especially useful once you know which companies you are targeting.', tag: 'Company Prep' },
      { name: 'MockPrep', url: 'https://www.mockprep.co.in/gate-mock-tests/general-aptitude', desc: 'Full-length adaptive mock tests with analytics. Good for identifying weak areas and tracking improvement over time.', tag: 'Mock Tests' },
      { name: 'SelfStudy', url: 'https://www.selfstudys.com/mcq/gate/online/mock-test/general-aptitude', desc: 'Provide multiple timed 20-minute sectional mock tests.', tag: 'Mock Tests' },
      { name: 'TCYonline', url: 'https://www.tcyonline.com/tests/aptitude-test-for-gate', desc: 'Topic-wise and mixed numerical aptitude practice series with customizable time limits and difficulty levels.', tag: 'Mock Tests'},
      { name: 'MindTree Aptitude Papers', url: 'https://www.m4maths.com', desc: 'Real placement papers from top companies with difficulty ratings. Filter by company name and practice the exact question types they use.', tag: 'Placement Papers' },
    ],
  },
  personality: {
    intro: 'Your communication, confidence and how you carry yourself shape first impressions as much as your technical skills do. Build presence, not just knowledge.',
    goal: 'Become more confident, expressive and natural in interviews, teamwork and presentations.',
    flashcards: [
      { front: 'Self-Introduction', back: 'Your intro should sound polished but natural. Keep it concise, structured and tailored to the role you want.' },
      { front: 'Communication Skills', back: 'Speak clearly, pause before answering, and explain your thinking step by step. Good communication helps interviewers trust your judgment.' },
      { front: 'Confidence & Presence', back: 'Sit upright, maintain eye contact, smile when appropriate and keep your pace steady. Energy and clarity are often noticed before your answer is even judged.' },
      { front: 'Team Fit', back: 'Strong personalities are collaborative, respectful and active listeners. Employers value people who can contribute without dominating the room.' },
      { front: 'Storytelling', back: 'Rehearse your real achievements in a narrative form: challenge, action, result. Storytelling makes your experience memorable and credible.' },
    ],
    steps: [
      { label: 'Build Your Voice', desc: 'Define your strengths, values and the kind of impression you want to leave.', icon: 'users' },
      { label: 'Prepare Stories', desc: 'Collect 3–5 real examples from classes, projects, teams and challenges.', icon: 'message' },
      { label: 'Polish Delivery', desc: 'Practice speaking slowly, clearly and confidently in front of a mirror or friend.', icon: 'spark' },
      { label: 'Improve Presence', desc: 'Work on posture, tone, eye contact and calm breathing during discussions.', icon: 'briefcase' },
      { label: 'Mock Interaction', desc: 'Run short conversations and intro sessions with feedback until they feel natural.', icon: 'check' },
    ],
    tip: 'Confidence is not perfection. It is clarity, composure and honesty under pressure and also actively attend and follow the bizotic soft skill classes',
    links: [
      { name: 'Speak & Improve', url: 'https://speakandimprove.com/', desc: 'Tool that lets one answer speaking prompts aloud and gives instant grade on spoken English', tag: 'Speaking skills' },
      { name: 'TED Talks', url: 'https://www.ted.com/talks', desc: 'Great examples of confidence, storytelling and concise communication.', tag: 'Speech Skills' },
      { name: 'SpeakNow', url: 'https://speaknow.co.in/', desc: 'Practice English pronounciation and conversation.', tag: 'Speaking skills'},
      { name: 'Aleena Rais Live', url: 'https://www.youtube.com/@AleenaRaisLive', desc: 'Practical spoken English tutorials, interview preparation and professional communication.', tag: 'Youtube tutorial'},
      { name: 'ChetChat', url: 'https://www.youtube.com/@ChetChat101', desc: 'Covers job interview answers, soft skills.', tag: 'Youtube tutorial'},
      { name: 'Vinh Giang', url: 'https://www.youtube.com/@askvinh', desc: 'Youtuber who teaches vocal control, pacing, body language.', tag: 'Youtube Tutorial'},
    ],
  },
  interview: {
    intro: 'Recruiters want to understand how you think, communicate, solve problems and work with others. An interview is your chance to show more than what is written on your resume.',
    goal: 'Become confident in technical discussions, HR rounds and real interview situations.',
    flashcards: [
      { front: 'Technical Interviews', back: 'Covers programming, DSA, OOP, DBMS, OS and computer networks. Revise concepts from your subjects and be ready to code on the spot — clarity of thought matters as much as the answer.' },
      { front: 'HR Round Questions', back: '"Tell me about yourself", strengths, weaknesses and career goals. Prepare structured 60-second answers. Authenticity beats rehearsed-sounding perfection.' },
      { front: 'Behavioural Questions', back: 'Use STAR: Situation, Task, Action, Result. Prepare 5–6 real experiences from college projects, internships or club activities that you can adapt to different questions.' },
      { front: 'Company Research', back: 'Know the company\'s products, work culture, technologies and what the specific role does. Interviewers notice when candidates have done homework — it separates you from the crowd.' },
      { front: 'Virtual Interview Etiquette', back: 'Test your camera, mic and internet 15 minutes before. Dress professionally, choose a clean background, maintain eye contact through the camera lens, not the screen.' },
    ],
    steps: [
      { label: 'Build Your Intro', desc: 'Craft a 60–90 second introduction that covers who you are, what you have done and what you want.', icon: 'pen' },
      { label: 'Revise Your Resume', desc: 'Know every line of your resume — projects, skills and achievements inside out.', icon: 'file' },
      { label: 'Prep HR Answers', desc: 'Write out answers for common HR and behavioural questions using STAR.', icon: 'message' },
      { label: 'Research the Company', desc: 'Read about the company, role and recent news before every interview.', icon: 'briefcase' },
      { label: 'Mock Interviews', desc: 'Record yourself or practice with a peer and iterate on your answers.', icon: 'check' },
    ],
    tip: 'Structure behavioural answers with STAR. Always use real examples — interviewers can tell when a story is invented.',
    links: [
      { name: 'Glassdoor Interview Questions', url: 'https://www.glassdoor.co.in/Interview/index.htm', desc: 'Real interview questions shared by candidates who have been through the process at specific companies. Filter by company and role for hyper-relevant prep.', tag: 'Company Specific' },
      { name: 'LeetCode Discuss', url: 'https://leetcode.com/discuss/interview-question', desc: 'Technical interview questions tagged by company and difficulty, with community solutions and discussions. Invaluable for SDE roles at product companies.', tag: 'Technical' },
      { name: 'Big Interview', url: 'https://biginterview.com', desc: 'Structured video practice for HR and behavioural rounds with AI-powered feedback on your answers. Builds confidence before the real thing.', tag: 'Mock Interviews' },
      { name: 'InterviewBit', url: 'https://www.interviewbit.com', desc: 'Company-wise structured learning paths covering both coding and core CS subjects. Has a built-in mock interview platform with real engineers.', tag: 'Full Prep' },
      { name: 'AmbitionBox', url: 'https://www.ambitionbox.com', desc: 'Indian company reviews, interview experiences and salary insights shared by employees. Great for understanding what to expect company-specifically.', tag: 'Indian Companies' },
      { name: 'The Muse — Interview Coach', url: 'https://www.themuse.com/advice/interview-questions-and-answers', desc: 'Expert-written guides on answering every type of HR question with example answers. Covers everything from "tell me about yourself" to salary negotiation.', tag: 'HR Prep' },
    ],
  },
  dsa: {
    intro: 'Data Structures and Algorithms help you write efficient solutions, break down complex problems and explain your thought process clearly under pressure.',
    goal: 'Move from basic coding to solving interview-level problems confidently.',
    flashcards: [
      { front: 'Arrays & Strings', back: 'Foundation of almost every problem. Master in-place operations, two-pointer technique, prefix sums and sliding window before moving to other structures.' },
      { front: 'Linked Lists, Stacks & Queues', back: 'Understand pointer manipulation thoroughly. Common interview asks: reverse a linked list, detect cycles, implement a stack using queues, evaluate expressions.' },
      { front: 'Trees & Graphs', back: 'Trees appear in 30%+ of interviews. Learn inorder/preorder/postorder traversal, BFS, DFS, lowest common ancestor and shortest path algorithms (Dijkstra, BFS).' },
      { front: 'Hashing & Frequency Maps', back: 'HashMap and HashSet reduce O(n²) solutions to O(n) in many problems. Practice frequency counting, two-sum variants and grouping anagrams.' },
      { front: 'Dynamic Programming', back: 'Start with the classic problems: fibonacci, 0/1 knapsack, longest common subsequence. Identify if a problem has overlapping subproblems + optimal substructure, then write the recurrence first.' },
    ],
    steps: [
      { label: 'Pick a Language', desc: 'Choose one — Python, Java or C++ — and get comfortable with its syntax and built-in structures.', icon: 'brain' },
      { label: 'One Topic at a Time', desc: 'Go deep on each data structure before switching. Breadth without depth leads to surface-level knowledge.', icon: 'book' },
      { label: 'Visual Learning', desc: 'Use visualgo.net or CS50 animations to watch algorithms run step by step.', icon: 'spark' },
      { label: 'Solve & Submit', desc: 'Start with Easy problems, understand editorial solutions, then attempt Medium.', icon: 'chart' },
      { label: 'Timed Practice', desc: 'Set a 30-minute timer per problem. Simulate real contest pressure.', icon: 'timer' },
    ],
    tip: 'Never jump to hard problems. Understand brute force first, then ask: can I do this in less space or fewer passes?',
    links: [
      { name: 'GeeksforGeeks DSA', url: 'https://www.geeksforgeeks.org/data-structures', desc: 'Comprehensive written explanations with code in multiple languages. Best used as a reference when you need to understand theory or see examples quickly.', tag: 'Reference' },
      { name: 'VisuAlgo', url: 'https://visualgo.net', desc: 'Animated step-by-step visualisations of every major algorithm and data structure. Essential for building accurate mental models before writing code.', tag: 'Visual Learning' },
      { name: 'Python Tutor', url: 'https://pythontutor.com/', desc: 'Visualize code execution of any language.', tag: 'Visual Learning'},
      { name: 'LeetCode', url: 'https://leetcode.com', desc: 'The industry standard for coding interview prep with 2500+ problems tagged by company, topic and difficulty. Start with the Blind 75 list for maximum efficiency.', tag: 'Practice' },
      { name: 'RisingBrain', url: 'https://risingbrain.org/sheet', desc: 'Pattern Wise goes topic by topic.', tag:'Pattern based solving'},
      { name: 'Striver\'s DSA Sheet', url: 'https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2', desc: 'A structured 450-problem roadmap covering every DSA topic from scratch to advanced. Widely used by Indian engineering students targeting product companies.', tag: 'Structured Roadmap' },
      { name: 'NeetCode.io', url: 'https://neetcode.io', desc: 'Free video solutions for the most important LeetCode problems, with clear pattern-based explanations. Grouped by technique, not just topic.', tag: 'Video Solutions' },
      { name: 'Codeforces', url: 'https://codeforces.com', desc: 'Competitive programming contests that sharpen speed and problem-solving intuition. Regular participation builds the mental stamina for coding rounds.', tag: 'Competitive' },
    ],
  },
  dbms: {
    intro: 'Databases store the information behind nearly every application. Learn how data is structured, queried and protected so you can design systems that stay correct as they grow.',
    goal: 'Understand relational database design, write effective queries and explain the core DBMS concepts used in interviews.',
    flashcards: [
      { front: 'Relational Model', back: 'A relational database stores data in tables made of rows and columns. Primary keys identify rows, while foreign keys connect related tables and help preserve referential integrity.' },
      { front: 'ER Modelling', back: 'Entity-relationship diagrams describe entities, their attributes and how they relate. Model cardinality and participation before translating the design into tables.' },
      { front: 'Normalization', back: 'Normalization organizes related data to reduce duplication and update anomalies. Understand functional dependencies and the intent of 1NF, 2NF and 3NF.' },
      { front: 'Transactions & ACID', back: 'Transactions group changes into reliable units. ACID means atomicity, consistency, isolation and durability; these properties help explain safe concurrent updates.' },
      { front: 'Indexes & Query Plans', back: 'Indexes can speed up reads by helping a database locate rows efficiently, but they use storage and add write overhead. Inspect query plans and index columns used by filters and joins.' },
    ],
    steps: [
      { label: 'Learn DBMS Basics', desc: 'Understand databases, tables, keys and relational data.', icon: 'book' },
      { label: 'Model the Data', desc: 'Practise entities, relationships, keys and normalization.', icon: 'brain' },
      { label: 'Query the Database', desc: 'Use SQL to retrieve and combine related records.', icon: 'chart' },
      { label: 'Study Transactions', desc: 'Learn ACID, concurrency and recovery concepts.', icon: 'spark' },
      { label: 'Tune & Review', desc: 'Explore indexing, query plans and interview questions.', icon: 'rocket' },
    ],
    tip: 'Draw a small schema and run queries against it. Seeing how keys, joins and constraints work together makes DBMS theory much easier to retain.',
    links: [
      { name: 'GeeksforGeeks DBMS', url: 'https://www.geeksforgeeks.org/dbms/', desc: 'Topic-wise explanations and practice for relational databases, normalization, transactions and indexing.', tag: 'Concepts' },
      { name: 'Lucidchart ER Diagrams', url: 'https://www.lucidchart.com/pages/er-diagrams', desc: 'A visual introduction to entities, relationships and the diagrams used to plan a database schema.', tag: 'Data Modelling' },
      { name: 'PostgreSQL Tutorial', url: 'https://www.postgresql.org/docs/current/tutorial.html', desc: 'The official PostgreSQL tutorial introduces relational tables, queries, joins and aggregate functions.', tag: 'SQL Practice' },
      { name: 'takeUforward DBMS Prep', url: 'https://takeuforward.org/prep-hub/dbms-databases-and-sql-explained-deeply', desc: 'Deep step-by-step breakdown of core foundations.', tag: 'Course' },
      { name: 'Code and Debug', url: 'https://codeanddebug.in/blog/dbms-interview-questions/', desc: 'Questions paired with interactive visual tools', tag: 'Question Bank' },
      { name: 'Planet Scale - Database Transactions', url: 'https://planetscale.com/blog/database-transactions', desc: 'Practical walkthrough of how transactions actually behave.', tag: 'Transactions'}
    ],
  },
  oops: {
    intro: 'Object-oriented programming gives you tools to organize code around objects and their responsibilities. Learn the principles by designing small examples, not just memorizing definitions.',
    goal: 'Explain core OOP principles and apply them to build clear, reusable and maintainable programs.',
    flashcards: [
      { front: 'Classes & Objects', back: 'A class defines a type and its behavior; an object is a concrete instance with its own state. Keep each class focused on a clear responsibility.' },
      { front: 'Encapsulation', back: 'Encapsulation protects an object’s internal state and exposes intentional operations. This helps keep data valid and reduces unwanted coupling.' },
      { front: 'Abstraction', back: 'Abstraction exposes the useful behavior of a component while hiding implementation details. Interfaces and well-designed APIs let code depend on what something does.' },
      { front: 'Inheritance & Polymorphism', back: 'Inheritance can share behavior through a type hierarchy, while polymorphism lets different implementations respond to the same interface. Prefer inheritance only when the relationship is truly an “is-a” relationship.' },
      { front: 'Composition & Design', back: 'Composition builds behavior by connecting focused objects. It often keeps designs more flexible than deep inheritance trees; use patterns only when they solve a real problem.' },
    ],
    steps: [
      { label: 'Classes & Objects', desc: 'Create classes, instantiate objects and model state.', icon: 'book' },
      { label: 'Encapsulation', desc: 'Protect state and define clear public methods.', icon: 'check' },
      { label: 'Inheritance & Polymorphism', desc: 'Use interfaces and subtype behavior deliberately.', icon: 'brain' },
      { label: 'Prefer Composition', desc: 'Combine small objects to build flexible behavior.', icon: 'layers' },
      { label: 'Design a Small System', desc: 'Apply OOP principles to a complete example.', icon: 'rocket' },
    ],
    tip: 'When practising, explain what each class is responsible for and why. Good object-oriented design is about clear boundaries, not creating the largest number of classes.',
    modeLinks: {
      java: [
        { name: 'Dev.java: Classes and Objects', url: 'https://dev.java/learn/classes-objects/', desc: 'Official Java learning material for classes, objects, fields, methods and constructors.', tag: 'Foundations' },
        { name: 'Baeldung: OOP in Java', url: 'https://www.baeldung.com/java-oop', desc: 'A practical overview of object-oriented programming concepts with Java examples.', tag: 'Core Concepts' },
        { name: 'GeeksforGeeks OOP', url: 'https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/', desc: 'Concise explanations and examples for encapsulation, abstraction, inheritance and polymorphism.', tag: 'Principles' },
        { name: 'Hacker Rank', url: 'https://www.hackerrank.com/domains/java', desc: 'Structured Java from basic syntax to classes, inheritance and polymorphism challenges', tag: 'Practice' },
        { name: 'Coding Nomads - Composition', url: 'https://codingnomads.com/what-is-java-object-composition', desc: 'Object composition in java', tag: 'Composition'}
      ],
      cpp: [
        { name: 'cppreference', url: 'https://en.cppreference.com/', desc: 'Reference material for C++ class declarations, members, access control and object behavior.', tag: 'Core Concepts' },
        { name: 'LearnCpp: Classes and Objects', url: 'https://www.learncpp.com/cpp-tutorial/introduction-to-classes/', desc: 'A beginner-friendly guide to defining classes, creating objects and organizing C++ code.', tag: 'Foundations' },
        { name: 'GeeksforGeeks OOP in C++', url: 'https://www.geeksforgeeks.org/object-oriented-programming-in-cpp/', desc: 'Examples of encapsulation, abstraction, inheritance and polymorphism in C++.', tag: 'Principles' },
        { name: 'Medium - Composition', url: 'https://medium.com/design-bootcamp/association-composition-and-aggregation-in-c-3ca70336e992', desc: 'Association, Composition and Aggregation in C++', tag: 'Composition'},
        { name: 'Hacker Rank', url: 'https://www.hackerrank.com/domains/cpp', desc: 'Structured C++ from basic syntax to classes, inheritance and polymorphism challenges', tag: 'Practice' },
        { name: 'Coddy', url: 'https://coddy.tech/landing/cpp', desc: 'Gamified interactive C++ course', tag: 'Practice' }
      ],
    },
  },
  os: {
    intro: 'An operating system coordinates programs and hardware while providing processes, memory, files and other services. Understanding these mechanisms makes systems behavior easier to reason about.',
    goal: 'Build a clear mental model of processes, concurrency, memory management and file systems.',
    flashcards: [
      { front: 'Processes & Threads', back: 'A process is a running program with its own execution context and resources. Threads share a process address space, which can make communication efficient but requires careful synchronization.' },
      { front: 'Scheduling', back: 'The scheduler decides which runnable task uses a CPU and for how long. Compare policies such as FCFS, shortest-job-first and round-robin using fairness and response time.' },
      { front: 'Synchronization', back: 'Locks, semaphores and condition variables coordinate concurrent work. Race conditions happen when correctness depends on an unpredictable execution order.' },
      { front: 'Virtual Memory', back: 'Virtual memory gives each process an address space and maps virtual addresses to physical memory. Paging and page tables support isolation and flexible memory use.' },
      { front: 'Files & I/O', back: 'File systems organize persistent data and manage metadata, storage and access. I/O paths connect applications to devices through operating system abstractions.' },
    ],
    steps: [
      { label: 'OS Foundations', desc: 'Learn kernel, system calls and basic hardware interaction.', icon: 'book' },
      { label: 'Processes & Scheduling', desc: 'Understand process states, threads and CPU scheduling.', icon: 'chart' },
      { label: 'Concurrency', desc: 'Study races, locks, semaphores and deadlocks.', icon: 'users' },
      { label: 'Memory Management', desc: 'Explore address spaces, paging and virtual memory.', icon: 'brain' },
      { label: 'Files & Revision', desc: 'Review file systems, I/O and integrated OS questions.', icon: 'rocket' },
    ],
    tip: 'Trace a concrete example such as two threads updating a counter or a process accessing memory. Step-by-step traces make concurrency and virtual memory concepts less abstract.',
    links: [
      { name: 'Nesco Academy Course', url: 'https://www.youtube.com/playlist?list=PLBlnK6fEyqRiVhbXDGLXDk_OQAeuVcp2O', desc: 'OS course on youtube', tag: 'Youtube Tutorial' },
      { name: 'GeeksforGeeks Operating Systems', url: 'https://www.geeksforgeeks.org/operating-systems/', desc: 'Topic-wise notes and interview practice for processes, scheduling, synchronization and memory.', tag: 'Revision' },
      { name: 'KnowledgeCatch - 1 hour', url: 'https://www.youtube.com/watch?v=Fw5JDDNFDPY', desc:'Complete operating system in 1 hour.', tag: 'Revision'},
      { name: 'BinaryVisual', url: 'https://www.binaryvisual.com/operating-systems', desc: ': Offers interactive step-by-step animations and visual explanations for CPU scheduling algorithms, memory management, process synchronization, and file systems', tag: 'Visual'},
      { name: 'InterviewBit', url: 'https://www.interviewbit.com/operating-system-interview-questions/', desc: 'Top interview questions with interview-ready answers'}
    ],
  },
  cn: {
    intro: 'Computer networks connect devices and allow applications to exchange data. Learn the layers, addressing and protocols that make communication reliable across local and global networks.',
    goal: 'Understand network models, IP addressing, routing, transport protocols and common application-layer behavior.',
    flashcards: [
      { front: 'Network Models', back: 'Layered models divide networking responsibilities into manageable parts. The OSI model is a reference framework; the Internet protocol suite describes the protocols used in practice.' },
      { front: 'IP Addressing', back: 'IP addresses identify interfaces for communication across networks. Subnets divide address ranges, while routers forward packets between networks.' },
      { front: 'TCP & UDP', back: 'TCP provides an ordered, reliable byte stream with congestion control. UDP provides datagrams with less built-in coordination, useful when applications manage their own trade-offs.' },
      { front: 'DNS & HTTP', back: 'DNS maps names to records such as IP addresses. HTTP defines request-response communication used by browsers and web services.' },
      { front: 'Troubleshooting', back: 'Use a layered approach: check connectivity, name resolution, routing, ports and application behavior. Packet captures can reveal what is actually sent on the network.' },
    ],
    steps: [
      { label: 'Network Foundations', desc: 'Learn network types, layers and encapsulation.', icon: 'book' },
      { label: 'Addressing & Routing', desc: 'Practise IP addresses, subnets and packet forwarding.', icon: 'chart' },
      { label: 'Transport Layer', desc: 'Compare TCP, UDP, ports and reliable delivery.', icon: 'message' },
      { label: 'Application Protocols', desc: 'Explore DNS, HTTP and common network services.', icon: 'spark' },
      { label: 'Inspect & Practise', desc: 'Use packet tools and review interview questions.', icon: 'rocket' },
    ],
    tip: 'Follow one web request from a domain name to an HTTP response. Linking DNS, IP, TCP and HTTP into one flow makes the layers easier to remember.',
    links: [
      { name: 'Cloudflare: Computer Networks', url: 'https://www.cloudflare.com/learning/network-layer/', desc: 'Accessible explanations of network layers, devices and how data travels between systems.', tag: 'Foundations' },
      { name: 'GeeksforGeeks Computer Networks', url: 'https://www.geeksforgeeks.org/computer-network-tutorials/', desc: 'Structured notes and practice on network models, protocols, routing and transport.', tag: 'Revision' },
      { name: 'Networksim', url: 'https://networksim.app/', desc: 'Browser simulator and visual learning platform', tag: 'Visual Learning' },
      { name: 'InterviewBit', url: 'https://www.interviewbit.com/networking-interview-questions/', desc: 'Interview questions for computer networks.', tag: 'Revision' },
    ],
  },
  sql: {
    intro: 'SQL is the standard language for working with relational data. Start with simple queries, then combine tables, summarize results and make safe changes to data.',
    goal: 'Write clear SQL queries for filtering, aggregation, joins and common data tasks.',
    flashcards: [
      { front: 'SELECT & WHERE', back: 'SELECT chooses columns and WHERE filters rows. Start with a small query, then add conditions deliberately and check the returned rows.' },
      { front: 'Aggregation', back: 'Aggregate functions such as COUNT, SUM and AVG summarize rows. GROUP BY forms groups and HAVING filters the grouped results.' },
      { front: 'JOINs', back: 'JOINs combine rows from related tables. Match keys carefully and check whether one-to-many relationships change the number of returned rows.' },
      { front: 'Subqueries & CTEs', back: 'Subqueries and common table expressions let you break a larger query into understandable parts. Use them to express intermediate results clearly.' },
      { front: 'Data Changes & Safety', back: 'INSERT, UPDATE and DELETE modify stored data. Use clear conditions, transactions and a preview SELECT when making changes that could affect many rows.' },
    ],
    steps: [
      { label: 'SELECT Basics', desc: 'Retrieve columns and filter rows with WHERE.', icon: 'book' },
      { label: 'Sort & Aggregate', desc: 'Use ORDER BY, functions, GROUP BY and HAVING.', icon: 'chart' },
      { label: 'Join Tables', desc: 'Combine related records with the correct join type.', icon: 'layers' },
      { label: 'Subqueries & CTEs', desc: 'Break complex queries into clear, reusable steps.', icon: 'brain' },
      { label: 'Practise & Review', desc: 'Solve realistic tasks and make safe data changes.', icon: 'rocket' },
    ],
    tip: 'Practice writing queries. Learn to write queries for complex databases too!',
    links: [
      { name: 'SQLBolt', url: 'https://sqlbolt.com/', desc: 'Interactive lessons and exercises for learning SQL from SELECT statements through joins.', tag: 'Interactive' },
      { name: 'HackerRank SQL', url: 'https://www.hackerrank.com/domains/sql', desc: 'Progressive SQL challenges for practising queries against realistic tasks.', tag: 'Challenges' },
      { name: 'Leetcode', url: 'https://leetcode.com/problemset/database/', desc: 'Practice database queries', tag: 'Practice' },
      { name: 'W3Schools SQL', url: 'https://www.w3schools.com/sql/', desc: 'Quick examples and reference material for common SQL statements and functions.', tag: 'Reference' },
      { name: 'InterviewBit', url: 'https://www.interviewbit.com/sql-interview-questions/', desc: 'Revise interview questions.', tag:'Revision' }
    ],
  },
  resume: {
    intro: 'Your resume is often the first impression a recruiter gets of you. It needs to communicate your skills, projects and achievements clearly.',
    goal: 'Create a professional, ATS-friendly resume that highlights your strengths and matches the role you want.',
    flashcards: [
      { front: 'ATS Compatibility', back: 'Applicant Tracking Systems scan resumes before a human ever reads them. Use standard section headings, avoid tables and graphics, and stick to a single-column layout to ensure clean parsing.' },
      { front: 'Projects Section', back: 'Each project should answer: what problem did it solve, what technologies did you use, and what was the measurable outcome? Use bullet points with numbers wherever possible.' },
      { front: 'Action Verbs & Metrics', back: 'Replace "worked on" with "built", "designed", "reduced", "improved". Wherever possible, add a number: "reduced API response time by 40%" is far stronger than "improved performance".' },
      { front: 'Technical Skills', back: 'List only skills you can actually discuss in an interview. Group them by category (Languages, Frameworks, Tools). Never pad this section — interviewers will probe everything listed here.' },
      { front: 'One Page Rule', back: 'As a student or fresher, one page is non-negotiable. Every bullet must earn its place. If a point does not add new information, cut it. Tight writing shows strong thinking.' },
    ],
    steps: [
      { label: 'Choose a Template', desc: 'Use Jake\'s Resume or Overleaf templates — clean, ATS-safe, and professional.', icon: 'book' },
      { label: 'Fill Education & Skills', desc: 'List your degree, CGPA (if above 7.5), and genuinely known technical skills.', icon: 'check' },
      { label: 'Write Your Projects', desc: 'Two to three projects with clear tech stack, your contribution and measurable outcome.', icon: 'briefcase' },
      { label: 'Add Achievements', desc: 'Certifications, hackathon placements, open-source contributions and academic awards.', icon: 'spark' },
      { label: 'Proofread & Export', desc: 'Read aloud to catch errors. Export as PDF — always, never .docx.', icon: 'rocket' },
    ],
    tip: 'Never add a skill just to fill space. If it is on your resume, you must be able to code it, explain it or demo it in the interview.',
    links: [
  {
    name: 'Harvard - Resume Guide',
    url: 'https://careerservices.fas.harvard.edu/resources/create-a-strong-resume/',
    desc: 'A detailed guide from Harvard on creating a clear, professional resume. Learn how to organise your sections, write strong bullet points, highlight achievements and present your experience effectively.',
    tag: 'Guide'
  },
  {
    name: 'The Muse - Resume Examples',
    url: 'https://www.themuse.com/advice/resume-examples',
    desc: 'Explore resume examples for different industries, experience levels and job roles. Get ideas for presenting your skills, work experience and achievements in a recruiter-friendly format.',
    tag: 'Examples'
  },
  {
    name: 'Resume Worded',
    url: 'https://resumeworded.com',
    desc: 'AI-powered resume scanner that scores your resume against ATS systems and gives specific improvement suggestions. Run your resume here before submitting to any company.',
    tag: 'ATS Checker'
  },
  {
    name: 'LinkedIn Profile Guide',
    url: 'https://www.linkedin.com/help/linkedin/answer/112133',
    desc: 'Official guide for building a complete LinkedIn profile that gets discovered by recruiters. Your LinkedIn and resume should tell the same story, consistently.',
    tag: 'Guide'
  },
  {
    name: 'Google Docs',
    url: 'https://docs.google.com/document/d/14ek9vTrW5VNeAZKYC3ia6KPdUhqbi7FpKMS-yY5Ix-g/edit?tab=t.0',
    desc: 'A ready-to-edit Google Docs resume document. Use it to organise your education, skills, projects and achievements, then customise the content to match the roles you are applying for.',
    tag: 'Template'
  },
  {
    name: 'Overleaf',
    url: 'https://www.overleaf.com/latex/templates/tagged/cv',
    desc: 'Browse professional LaTeX CV and resume templates. Customise the layout, organise your sections and generate a polished PDF. Check that your chosen template is compatible with ATS systems.',
    tag: 'Template'
  },
  ],
  },
  ai: {
    intro: 'Artificial intelligence is changing how software is built and how work gets done. You do not need to be an expert to start — you need a clear path, good resources and projects that prove what you can do.',
    goal: 'Understand AI, machine learning and generative AI, use AI tools responsibly, and build projects you can show in interviews.',
    flashcards: [
      { front: 'AI, ML & Deep Learning', back: 'AI is the broad goal of machines doing tasks that need intelligence. Machine learning learns patterns from data, and deep learning uses neural networks to do it at scale. Know how the three relate before diving into any one.' },
      { front: 'Machine Learning Basics', back: 'Learn regression, classification and clustering, and how to split data, train a model and evaluate it. Understanding overfitting and why we test on unseen data matters more than memorising algorithms.' },
      { front: 'Generative AI & Prompting', back: 'Large language models generate text by predicting what comes next. Clear prompts with context, examples and a defined format give much better results. Learn prompt engineering, RAG and how AI agents work.' },
      { front: 'AI Tools & Vibe Coding', back: 'Tools like Perplexity and NotebookLM speed up learning and research, and vibe coding tools like Cursor, Lovable and Bolt turn ideas into apps. Always check the output and make sure you understand it.' },
      { front: 'Build & Ethics', back: 'Projects such as a chatbot, resume analyser, PDF question-answering app or interview mentor show real skill. Alongside, learn responsible AI: privacy, bias, plagiarism and fact-checking.' },
    ],
    steps: [
      { label: 'Learn the Foundations', desc: 'Understand AI, ML, deep learning and generative AI, and what each can do.', icon: 'brain' },
      { label: 'Get Python Ready', desc: 'Learn Python, NumPy, Pandas and the basic maths behind models.', icon: 'book' },
      { label: 'Study Machine Learning', desc: 'Practise regression, classification, clustering and model evaluation on real datasets.', icon: 'chart' },
      { label: 'Explore Deep & Generative AI', desc: 'Learn neural networks, Transformers, LLMs, prompt engineering, RAG and agents.', icon: 'spark' },
      { label: 'Build & Publish Projects', desc: 'Build, test and share real AI applications on GitHub.', icon: 'rocket' },
    ],
    tip: 'Do not just watch videos. Pick one small AI project, build it end to end and put it on GitHub it will teach you more than ten tutorials. All the resources put here are for you to have options to choose from, explore all and pick one that you feel comfortable and stick to it.',
    sections: [
      {
        num: '01', title: 'Foundations', level: 'Beginner', icon: 'brain',
        desc: 'Start from zero. Understand what AI really is, what it can and cannot do, and the vocabulary everyone uses.',
        sites: [
          { name: 'Elements of AI', url: 'https://www.elementsofai.com/', desc: 'A free introductory course on what AI is and how it affects everyday life. No coding or advanced maths needed.', tag: 'Free Course' },
          { name: 'AWS — New to AI', url: 'https://aws.amazon.com/ai/learn/new-to-ai/', desc: 'A beginner-friendly introduction to AI and machine learning concepts from AWS.', tag: 'Intro' },
        ],
        videos: [
          { name: 'freeCodeCamp', url: 'https://www.youtube.com/playlist?list=PLXRgEJhChXxg0pXkq0i-YjVkDK89E2UUd', desc: 'Complete AI, machine learning and Python courses you can follow from start to finish.', tag: 'Full Courses' },
        ],
      },
      {
        num: '02', title: 'Machine Learning', level: 'Beginner → Intermediate', icon: 'chart',
        desc: 'Learn how machines learn from data: regression, classification, clustering and how to judge a model.',
        sites: [
          { name: 'Kaggle Learn', url: 'https://www.kaggle.com/learn', desc: 'Short hands-on micro-courses in Python, pandas and machine learning that run in your browser.', tag: 'Hands-on' },
          { name: 'Google ML Crash Course', url: 'https://developers.google.com/machine-learning', desc: 'Well-structured ML concepts with exercises on how models are trained and evaluated.', tag: 'Crash Course' },
        ],
        videos: [],
      },
      {
        num: '03', title: 'Generative AI & Prompting', level: 'Intermediate', icon: 'spark',
        desc: 'Understand large language models, write better prompts and learn RAG and AI agents.',
        sites: [
          { name: 'Microsoft Generative-AI for beginners', url: 'https://learn.microsoft.com/en-gb/collections/zpy7c8zmq6ky0z?WT.mc_id=academic-105485-koreyst', desc: 'An 18-lesson curriculum covering prompt engineering, RAG, vector databases, and AI agents through Microsoft Learn.', tag: 'Academy' },
          { name: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/', desc: 'Courses on generative AI, LLMs and deep learning from a leading AI education platform.', tag: 'Courses' },
          { name: 'Hugging Face Learn', url: 'https://huggingface.co/learn', desc: 'Free courses on LLMs, NLP and Transformers, taught with open-source models and code.', tag: 'LLMs & NLP' },
        ],
        videos: [
          { name: 'Andrej Karpathy', url: 'https://www.youtube.com/@AndrejKarpathy', desc: 'Deep, clear lessons on how neural networks and LLMs work, built from scratch.', tag: 'Deep Dives' },
        ],
      },
      {
        num: '04', title: 'AI Tools', level: 'All levels', icon: 'bot',
        desc: 'Tools that make you faster at learning, researching and coding. Use them to understand, not to skip understanding.',
        sites: [
          { name: 'Perplexity', url: 'https://www.perplexity.ai/', desc: 'AI-powered search that answers questions with sources. Great for research.', tag: 'Research' },
          { name: 'NotebookLM', url: 'https://notebooklm.google.com/', desc: 'Upload notes, PDFs and documents and study from them with AI summaries and Q&A.', tag: 'Study' },
          { name: 'Hugging Face', url: 'https://huggingface.co/', desc: 'Explore open-source AI models, datasets and projects, and try models in the browser.', tag: 'Models' },
          { name: 'Claude', url: 'https://claude.ai/', desc: 'An AI assistant for studying, writing, analysing documents and coding. Good at explaining things step by step.', tag: 'Assistant' },
          { name: 'Google Antigravity', url: 'https://antigravity.google/', desc: 'Google\'s AI-powered development environment where AI agents help you plan, write and test code.', tag: 'AI Coding' },
          { name: 'GitHub Copilot', url: 'https://github.com/features/copilot', desc: 'AI-assisted coding inside your editor. Great for learning if you understand what it suggests.', tag: 'Coding' },
          { name: 'Bolt.new', url: 'https://bolt.new/', desc: 'Prompt, run and deploy full-stack web apps right in your browser.', tag: 'App Builder' },
        ],
        videos: [
        ],
      },
      {
        num: '05', title: 'Practice & Build', level: 'Intermediate → Advanced', icon: 'code',
        desc: 'Stop watching, start building. Run code, enter competitions and publish your own AI projects.',
        sites: [
          { name: 'Google Colab', url: 'https://colab.research.google.com/', desc: 'Run Python and machine learning code in the browser with no setup, including free GPU access.', tag: 'Notebook' },
          { name: 'Kaggle', url: 'https://www.kaggle.com/', desc: 'Datasets, notebooks and competitions to practise on real machine learning problems.', tag: 'Competitions' },
          { name: 'GitHub', url: 'https://github.com/', desc: 'Explore open-source AI projects, read real code and publish your own work.', tag: 'Projects' },
        ],
        videos: [
        ],
      },
    ],
  },
}

const roadmapResourceNames = {
  aptitude: [
    ['IndiaBix'],
    ['IndiaBix', 'PrepInsta'],
    ['MockPrep', 'SelfStudy', 'TCYonline'],
    [''],
    ['PrepInsta', 'MockPrep', 'SelfStudy', 'TCYonline'],
  ],
  personality: [
    ['SpeakNow','Speak & Improve'],
    ['TED Talks', 'ChetChat'],
    ['Vinh Giang'],
    ['Aleena Rais Live'],
    ['Speak & Improve'],
  ],
  interview: [
    ['The Muse — Interview Coach', 'Big Interview'],
    ['Harvard - Resume Guide'],
    ['The Muse — Interview Coach', 'Big Interview', 'Glassdoor Interview Questions'],
    ['AmbitionBox', 'Glassdoor Interview Questions'],
    ['Big Interview', 'InterviewBit', 'LeetCode Discuss'],
  ],
  dsa: [
    ['GeeksforGeeks DSA'],
    ['Striver\'s DSA Sheet', 'GeeksforGeeks DSA'],
    ['VisuAlgo', 'Python Tutor'],
    ['LeetCode', 'NeetCode.io', 'RisingBrain','Striver\'s DSA Sheet'],
    ['Codeforces', 'LeetCode', 'Striver\'s DSA Sheet'],
  ],
  dbms: [
    ['GeeksforGeeks DBMS'],
    ['Lucidchart ER Diagrams', 'GeeksforGeeks DBMS'],
    ['CodeandDebug'],
    ['Planet Scale - Database Transactions'],
    [''],
  ],
  oops: {
    java: [
      ['Dev.java: Classes and Objects'],
      ['Baeldung: OOP in Java'],
      ['GeeksforGeeks OOP', 'Baeldung: OOP in Java'],
      ['Coding Nomads - Composition'],
      ['Hacker Rank']
    ],
    cpp: [
      ['LearnCpp: Classes and Objects'],
      ['GeeksforGeeks OOP in C++'],
      ['GeeksforGeeks OOP in C++', 'cppreference: Virtual Functions'],
      ['Medium - Composition'],
      ['Hacker Rank'],
    ],
  },
  os: [
    ['Nesco Academy Course'],
    ['MIT Operating System Engineering'],
    ['OSTEP Concurrency'],
    ['Operating Systems: Three Easy Pieces', 'MIT Operating System Engineering'],
    ['GeeksforGeeks Operating Systems', 'Linux Kernel Documentation'],
  ],
  cn: [
    ['Cloudflare: Computer Networks'],
    [''],
    [''],
    [''],
    ['InterviewBit'],
  ],
  sql: [
    ['SQLBolt'],
    ['W3Schools SQL'],
    [''],
    [''],
    ['HackerRank SQL', ''],
  ],
  resume: [
    ['Harvard - Resume Guide', 'Google Docs', 'Overleaf'],
  ],
  ai: [
    ['Elements of AI', 'Google AI — Learn AI Skills', 'AWS — New to AI', 'freeCodeCamp', 'Google'],
    ['Kaggle Learn', 'Google ML Crash Course', 'Coursera', 'freeCodeCamp', 'Krish Naik'],
    ['Kaggle Learn', 'Google ML Crash Course', 'Coursera', 'Krish Naik', 'freeCodeCamp'],
    ['OpenAI Academy', 'DeepLearning.AI', 'Hugging Face Learn', 'Prompt Engineering Guide', 'Google Cloud Tech', 'Andrej Karpathy'],
    ['Perplexity', 'NotebookLM', 'Hugging Face', 'Claude', 'Google Antigravity', 'GitHub Copilot', 'Cursor', 'Lovable', 'Bolt.new', 'Replit', 'v0 by Vercel', 'Emergent', 'Google Colab', 'Kaggle', 'PyTorch Tutorials', 'TensorFlow Tutorials', 'GitHub'],
  ],
}

const getStepResources = (category, guide, stepIndex, enabledModes) => {
  const categoryResources = category === 'oops'
    ? enabledModes.flatMap(mode => roadmapResourceNames.oops[mode]?.[stepIndex] || [])
    : roadmapResourceNames[category]
  const selectedNames = new Set(category === 'oops' ? categoryResources : categoryResources?.[stepIndex] || [])
  const links = category === 'ai'
    ? guide.sections.flatMap(section => [...section.sites, ...section.videos])
    : category === 'oops'
      ? enabledModes.flatMap(mode => guide.modeLinks[mode])
      : guide.links
  const seenUrls = new Set()

  return links.filter(item => {
    if (!selectedNames.has(item.name) || !item.url || item.url === '#' || seenUrls.has(item.url)) {
      return false
    }

    seenUrls.add(item.url)
    return true
  })
}

const themes = {
  aptitude: {
    bg: '#0f172a',
    accent: '#7dd3fc',
    accentDim: 'rgba(125, 211, 252, 0.16)',
    glow: 'rgba(125, 211, 252, 0.22)',
    label: 'Aptitude',
    backgroundImage: `url(${aptitudeBg})`
  },
  personality: {
    bg: '#1b1a18',
    accent: '#f4a261',
    accentDim: 'rgba(244, 162, 97, 0.18)',
    glow: 'rgba(244, 162, 97, 0.18)',
    label: 'Personality',
    backgroundImage: `url(${personalityBg})`
  },
  interview: {
    bg: '#111827',
    accent: '#fbbf24',
    accentDim: 'rgba(251, 191, 36, 0.14)',
    glow: 'rgba(251, 191, 36, 0.18)',
    label: 'Interview Prep',
    backgroundImage: `url(${interviewBg})`
  },
  dsa: {
    bg: '#0f172a',
    accent: '#a78bfa',
    accentDim: 'rgba(167, 139, 250, 0.16)',
    glow: 'rgba(167, 139, 250, 0.18)',
    label: 'DSA',
    backgroundImage: `url(${dsaBg})`
  },
  dbms: {
    bg: '#071a2c',
    accent: '#38bdf8',
    accentDim: 'rgba(56, 189, 248, 0.16)',
    glow: 'rgba(56, 189, 248, 0.2)',
    label: 'DBMS',
    roadmapOverlay: 'rgba(6, 10, 18, 0.45)',
    backgroundImage: `url(${dbmsBg})`
  },
  oops: {
    bg: '#171717',
    accent: '#f97316',
    accentDim: 'rgba(249, 115, 22, 0.16)',
    glow: 'rgba(249, 115, 22, 0.18)',
    label: 'OOPS',
    roadmapOverlay: 'rgba(6, 10, 18, 0.45)',
    backgroundImage: `url(${oopsBg})`
  },
  os: {
    bg: '#071a38',
    accent: '#60a5fa',
    accentDim: 'rgba(96, 165, 250, 0.16)',
    glow: 'rgba(96, 165, 250, 0.2)',
    label: 'Operating Systems',
    roadmapOverlay: 'rgba(6, 10, 18, 0.45)',
    backgroundImage: `url(${osBg})`
  },
  cn: {
    bg: '#102d3a',
    accent: '#22d3ee',
    accentDim: 'rgba(34, 211, 238, 0.16)',
    glow: 'rgba(34, 211, 238, 0.2)',
    label: 'Computer Networks',
    roadmapOverlay: 'rgba(6, 10, 18, 0.45)',
    backgroundImage: `url(${cnBg})`
  },
  sql: {
    bg: '#17172d',
    accent: '#a78bfa',
    accentDim: 'rgba(167, 139, 250, 0.16)',
    glow: 'rgba(167, 139, 250, 0.2)',
    label: 'SQL',
    roadmapOverlay: 'rgba(6, 10, 18, 0.45)',
    backgroundImage: `url(${sqlBg})`
  },
  resume: {
    bg: '#111827',
    accent: '#fb7185',
    accentDim: 'rgba(251, 113, 133, 0.14)',
    glow: 'rgba(251, 113, 133, 0.2)',
    label: 'Resume Building',
    backgroundImage: `url(${resumeBg})`
  },
  ai: {
    bg: '#0f172a',
    accent: '#5eead4',
    accentDim: 'rgba(94, 234, 212, 0.15)',
    glow: 'rgba(94, 234, 212, 0.2)',
    label: 'AI Arena',
    backgroundImage: `url(${aiBg})`
  }
}

const stepIcons = {
  book: BookOpenText,
  brain: Brain,
  spark: Sparkles,
  rocket: Rocket,
  timer: TimerReset,
  briefcase: BriefcaseBusiness,
  chart: BarChart3,
  message: MessageSquareText,
  pen: PenTool,
  check: CheckCircle2,
  trend: TrendingUp,
  users: Users,
  file: BookOpenText,
  layers: Layers,
}

const roadmapDetails = {
  aptitude: [
    'Begin with the ideas and formulas behind percentages, ratios, averages, time and work, and basic reasoning. Work through examples slowly and explain why each step is valid before learning shortcuts. Keep a compact formula sheet and note the concepts that need another review.',
    'Choose one topic at a time and solve questions that gradually increase in difficulty. Review correct and incorrect answers to identify patterns, careless errors, and gaps in understanding. Move to mixed practice when you can handle the fundamentals accurately without hints.',
    'Add a realistic time limit to short quizzes once your accuracy is steady. Practise deciding when to continue, skip, or return to a question, and record both time and accuracy. Increase pressure gradually; the goal is to become calm and efficient, not simply to rush.',
    'Keep a mistake log with the question type, what led to the error, and the method that solves it correctly. Rework each missed question without looking at the solution, then try a similar one later. This turns practice into targeted learning and prevents the same gaps from recurring.',
    'Take full placement-style mocks in one uninterrupted sitting, using realistic time limits and section order. Review your score by topic, identify where time was lost, and choose specific improvements for the next attempt. Finish with another mock to see whether accuracy and pacing improved.',
  ],
  personality: [
    'Identify the strengths, interests, and values you want people to remember about you. Write honest notes about projects and situations that show those qualities, then shape them into a short introduction in your own words. Aim for a genuine first impression rather than an imitation of a script.',
    'Collect three to five real examples from coursework, projects, volunteering, clubs, or personal challenges. Outline the situation, your responsibility, your actions, and the outcome; include what you learned when useful. These examples give you flexible material for questions about teamwork, initiative, conflict, and problem-solving.',
    'Practise explaining ideas aloud at a measured pace, using clear sentences and natural pauses. Record an answer or rehearse with a trusted friend, then check whether the main point is easy to follow and where filler words appear. Make one adjustment at a time so your delivery improves without losing your natural style.',
    'Work on non-verbal habits that help others feel engaged: comfortable eye contact, open posture, an attentive expression, and a steady voice. Practise listening to the whole question before responding and taking a breath when you need time to think. Small, consistent changes make conversations calmer and more confident.',
    'Run mock introductions, group discussions, and question-and-answer sessions with a peer or mentor. Ask for specific feedback on clarity, listening, confidence, and relevance, then repeat after making one or two changes. The aim is to respond naturally in a real conversation, not to memorise perfect lines.',
  ],
  interview: [
    'Prepare a concise introduction that connects your studies or experience to the role you are pursuing. Mention one or two relevant strengths or accomplishments, then explain what interests you about the opportunity. Practise until the structure feels comfortable, while leaving room to adapt it to the interviewer.',
    'Review every claim on your resume and be ready to explain its context, your contribution, and the outcome. Refresh the technical concepts and tools you list, and prepare a clear walkthrough of each project, including one challenge and how you handled it. Specific examples make your answers credible and help you respond to follow-up questions.',
    'Prepare flexible outlines for questions about motivation, strengths, setbacks, teamwork, and future goals. Use STAR for experience-based answers, focusing on your actions and their result. Practise aloud and remove unnecessary detail so each answer is clear, relevant, and grounded in a real example.',
    'Learn what the organisation does, what the role involves, and which of your skills connect to its work. Review reliable sources such as the company website, product pages, and recent announcements, and prepare thoughtful questions of your own. Use your research to make answers specific instead of repeating generic praise.',
    'Complete practice interviews that include behavioural questions and role-relevant technical discussion. Ask a peer or mentor for feedback on structure, clarity, confidence, and listening. Review what felt difficult after each session, work on those areas, and repeat until the real interview feels like a familiar conversation.',
  ],
  dsa: [
    'Choose one language you can use consistently, such as Python, Java, or C++, and review its syntax, collections, functions, and input/output patterns. Write small programs until common operations feel familiar. A comfortable language lets you focus interview time on reasoning rather than looking up basic syntax.',
    'Study one structure or algorithm pattern in a focused sequence: understand its operations, learn its common costs, and implement it yourself before solving related problems. Compare examples to recognise when a technique applies, keep notes on mistakes, and revisit earlier topics regularly to build durable understanding.',
    'Use diagrams, traces, or interactive visualisations to follow how data changes during an algorithm. Predict what happens next before revealing it, then draw the same process by hand. This is especially helpful for pointers, recursion, trees, and graph traversal, where a clear mental model improves implementation and debugging.',
    'Start with approachable problems, write a straightforward solution, and then look for ways to improve its time or space complexity. Before reading an editorial, record your reasoning and test edge cases such as empty input, duplicates, and large values. Compare alternative solutions and reimplement the key idea later without copying.',
    'Practise selected problems with a realistic time limit after learning the relevant patterns. Clarify constraints and outline an approach before coding, then test representative cases. Afterwards, identify whether recognition, implementation, or explanation was the bottleneck and use that evidence to guide your next practice session.',
  ],
  dbms: [
    'Start with the purpose of a DBMS and the relational model. Learn how tables, rows, columns, primary keys and foreign keys represent connected data, and distinguish a database from the application that uses it.',
    'Translate a small real-world scenario into entities, attributes and relationships. Draw an ER diagram, select keys and normalize the resulting tables to reduce duplication and update anomalies.',
    'Practise retrieving and combining data with SELECT, filtering, sorting, grouping and joins. Check query results against what you expect and explain how related tables connect.',
    'Study transactions and the ACID properties, then learn how concurrent operations can interfere. Understand locking, isolation levels and recovery at a conceptual level.',
    'Explore indexes and query plans, then review the trade-offs between faster reads, storage and write cost. Finish by explaining a schema and its key design choices aloud.',
  ],
  oops: [
    'Learn what classes and objects represent. Practise turning a small problem into a few objects with clear data and behavior instead of placing all logic in one function.',
    'Use encapsulation to protect valid object state and abstraction to expose only the operations a caller needs. Keep public interfaces small and purposeful.',
    'Understand inheritance and polymorphism with examples, then identify where an interface is more appropriate than a base class. Avoid hierarchies created only to reuse a few lines.',
    'Refactor one example to use composition: give an object collaborators that handle focused tasks. Compare how easily the design can change or be tested.',
    'Design and implement a small system such as a library or booking workflow. Explain each class responsibility, its relationships and the trade-offs in your design.',
  ],
  os: [
    'Begin with the role of an operating system as a resource manager and abstraction layer. Learn the difference between user programs, system calls and kernel responsibilities.',
    'Trace process states and context switches, then compare threads and processes. Review scheduling policies and how they balance throughput, fairness and response time.',
    'Study race conditions and critical sections before learning locks, semaphores and condition variables. Practise tracing interleavings and recognize deadlock conditions.',
    'Follow a virtual address through pages and page tables. Learn why virtual memory provides isolation and how paging and page replacement affect performance.',
    'Connect files, directories and I/O to persistent storage. Review the earlier concepts together and practise explaining what happens when a program starts, runs and accesses a file.',
  ],
  cn: [
    'Learn why networks use layers and how data is encapsulated as it moves down a protocol stack. Relate the OSI model to the Internet protocol suite.',
    'Practise reading IPv4 addresses and subnet masks, then understand how routers forward packets between networks. Learn the role of MAC addresses on a local link.',
    'Compare TCP and UDP by reliability, ordering, connection setup and use cases. Understand ports and how transport protocols deliver data to applications.',
    'Trace DNS resolution and an HTTP request. Identify which protocols and layers participate when a browser loads a website.',
    'Inspect a simple packet capture and use a layered troubleshooting process. Review common protocols and explain the full path of a request from client to server.',
  ],
  sql: [
    'Start with SELECT and learn to choose columns, filter rows with WHERE and sort results with ORDER BY. Practise reading the output before adding more clauses.',
    'Use aggregate functions to summarize data. Group rows with GROUP BY and apply conditions to grouped results with HAVING.',
    'Join tables using their related keys. Compare inner and outer joins, and check how one-to-many relationships can affect result counts.',
    'Use subqueries and common table expressions to express multi-step queries clearly. Practise building the query from a small intermediate result.',
    'Apply SQL to realistic tasks, including safe INSERT, UPDATE and DELETE operations. Use transactions where appropriate and verify conditions before changing data.',
  ],
  resume: [
    'Choose a clean, single-column template that makes your experience easy to scan and is likely to parse reliably in applicant-tracking systems. Keep the visual style restrained and check that headings, spacing, and dates are consistent before adding content. The template should support your story, not compete with it.',
    'Add your education and a concise skills section that reflects tools and concepts you can confidently discuss. Include coursework or academic results when they strengthen your application, and group skills so a reader can find them quickly. Be selective: anything listed may become a follow-up question.',
    'Choose two or three projects that demonstrate abilities relevant to your target role. Explain the problem, your contribution, technologies, and result; use numbers only when you can support them. Strong bullets show decisions and impact, not just a list of tools or features.',
    'Include relevant certifications, awards, hackathon results, leadership, volunteering, or open-source contributions that add useful context. Give each item enough detail to show what you accomplished, while keeping the section concise. If an item does not support your target role or reveal a meaningful strength, use the space for stronger evidence.',
    'Review spelling, grammar, formatting, and consistency, then ask another person to check clarity. Confirm links and dates, and make sure the final PDF remains readable on another device. Use a professional filename and tailor the finished version to the role before submitting it.',
  ],
  ai: [
    'Start with what AI, machine learning, deep learning and generative AI each mean, and how they relate. Use a beginner course such as Elements of AI and write a short summary in your own words. Aim to explain the differences clearly before moving on.',
    'Learn Python well enough to read and write small programs, then add NumPy and Pandas for working with data. Refresh the basic maths you need, such as averages, probability and simple algebra. Practise on small datasets so the tools feel familiar.',
    'Work through regression, classification and clustering, and learn how to split data, train a model and measure its quality. Use Kaggle Learn or the Google ML Crash Course and apply each idea to a real dataset. Pay attention to overfitting and why results on unseen data matter.',
    'Learn how neural networks work, then move on to Transformers and large language models. Practise prompt engineering and try retrieval-augmented generation (RAG) and simple AI agents using Hugging Face and DeepLearning.AI material. Keep notes on what works and why.',
    'Pick a project such as a chatbot, resume analyser, PDF question-answering app or interview mentor, and build it end to end. Test it with real inputs, write a clear README and publish it on GitHub. Be ready to explain your design choices and limits in an interview.',
  ],
}
/* ─── FLASHCARD COMPONENT ───────────────────────────────────── */
function FlashCard({ card, theme, index }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div
      className="flashcard-wrapper"
      onClick={() => setFlipped(f => !f)}
      style={{ '--accent': theme.accent, '--accent-dim': theme.accentDim }}
    >
      <motion.div
        className="flashcard-inner"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front */}
        <div className="flashcard-face flashcard-front">
          <span className="flashcard-num">{String(index + 1).padStart(2, '0')}</span>
          <h4>{card.front}</h4>
          <span className="flashcard-hint">tap to reveal →</span>
        </div>
        {/* Back */}
        <div className="flashcard-face flashcard-back">
          <RotateCcw size={14} className="flashcard-flip-icon" />
          <p>{card.back}</p>
        </div>
      </motion.div>
    </div>
  )
}

/* ─── ROADMAP COMPONENT ─────────────────────────────────────── */
function RoadmapTrack({ steps, theme, category, guide, enabledModes }) {
  const [active, setActive] = useState(null)
  const shouldReduceMotion = useReducedMotion()

  let seed = Array.from(category).reduce((value, character) => value + character.charCodeAt(0), 0)
  const random = () => {
    seed = (seed * 9301 + 49297) % 233280
    return seed / 233280
  }

  const startX = 9 + random() * 2
  const endX = 89 + random() * 2
  const anchors = steps.map((_, index) => {
    const ratio = steps.length <= 1 ? 0 : index / (steps.length - 1)
    const idealX = startX + ratio * (endX - startX)
    const jitter = index === 0 || index === steps.length - 1 ? (random() - 0.5) * 2 : (random() - 0.5) * 9
    return {
      x: idealX + jitter,
      y: 15 + random() * 70,
    }
  })

  const path = anchors.reduce((result, point, index) => {
    if (index === 0) {
      return `M ${point.x} ${point.y}`
    }

    const previous = anchors[index - 1]
    const span = point.x - previous.x
    const cp1x = previous.x + span * (0.2 + random() * 0.2)
    const cp1y = Math.max(8, Math.min(92, previous.y + (random() - 0.5) * 58))
    const cp2x = point.x - span * (0.2 + random() * 0.2)
    const cp2y = Math.max(8, Math.min(92, point.y + (random() - 0.5) * 58))

    return `${result} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${point.x} ${point.y}`
  }, '')

  const selectedStep = active === null ? null : steps[active]
  const selectedDetails = active === null ? null : roadmapDetails[category][active]
  const selectedResources = active === null ? [] : getStepResources(category, guide, active, enabledModes)

  return (
    <div className="roadmap-track" style={{ '--accent': theme.accent, '--accent-dim': theme.accentDim }}>
      <div
        className="roadmap-visual"
        onClick={() => setActive(null)}
        style={{ backgroundImage: `linear-gradient(${theme.roadmapOverlay || 'rgba(6, 10, 18, 0.72)'}, ${theme.roadmapOverlay || 'rgba(6, 10, 18, 0.72)'}), ${theme.backgroundImage}` }}
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="roadmap-svg" aria-hidden="true">
          <motion.path
            d={path}
            className="roadmap-path"
            initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: shouldReduceMotion ? 0 : 1.8, ease: 'easeInOut' }}
          />
        </svg>

        {steps.map((step, i) => {
          const Icon = stepIcons[step.icon] || Target
          const isActive = active === i
          const iconX = anchors[i].x
          const iconY = anchors[i].y

          return (
            <button
              key={i}
              className={`roadmap-stop ${isActive ? 'roadmap-stop--active' : ''}`}
              onClick={(event) => {
                event.stopPropagation()
                setActive(isActive ? null : i)
              }}
              style={{ left: `${iconX}%`, top: `${iconY}%`, animationDelay: `${i * 0.1}s` }}
              aria-label={`Open ${step.label}`}
              type="button"
            >
              <motion.span
                className="roadmap-node"
                initial={shouldReduceMotion ? false : { scale: 0, opacity: 0 }}
                animate={{ scale: isActive ? 1.1 : 1, opacity: 1 }}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.14 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18, delay: shouldReduceMotion ? 0 : i * 0.12 }}
              >
                {isActive ? <span className="roadmap-number">{i + 1}</span> : <Icon size={16} />}
              </motion.span>
            </button>
          )
        })}
      </div>

      <div className="roadmap-detail">
        {selectedStep ? (
          <motion.div
            key={selectedStep.label}
            className="roadmap-panel roadmap-panel--active"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="roadmap-panel-top">
              <span className="roadmap-panel-index">0{active + 1}</span>
            </div>
            <h3>{selectedStep.label}</h3>
            <p>{selectedDetails}</p>
            {selectedResources.length > 0 && (
              <div className="roadmap-resources">
                <h4>Suggested learning resources</h4>
                <div className="roadmap-resource-list">
                  {selectedResources.map((item, index) => (
                    <LinkItem key={`${item.url}-${index}`} item={item} theme={theme} />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        ) : (
          <div className="roadmap-panel roadmap-panel--summary">
            <div className="roadmap-panel-top">
              <span className="roadmap-panel-index">Full flow</span>
            </div>
            <div className="roadmap-summary-list">
              {steps.map((step, i) => (
                <div key={i} className="roadmap-summary-item">
                  <span className="roadmap-summary-number">{i + 1}</span>
                  <div>
                    <strong>{step.label}</strong>
                    <p>{roadmapDetails[category][i]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/* ─── LINK ITEM ─────────────────────────────────────────────── */
function LinkItem({ item, theme }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="resource-link-item"
      style={{ '--accent': theme.accent, '--accent-dim': theme.accentDim }}
    >
      <div className="rli-top">
        <span className="rli-tag">{item.tag}</span>
        <ExternalLink size={15} className="rli-icon" />
      </div>
      <h3 className="rli-name">{item.name}</h3>
      <p className="rli-desc">{item.desc}</p>
    </a>
  )
}

/* ─── AI ARENA SECTIONS ─────────────────────────────────────── */
const aiIcons = { brain: Brain, chart: BarChart3, spark: Sparkles, bot: Bot, wand: Wand2, code: Code2 }
const aiHues = ['#7aa2d6', '#63b3a5', '#9c88d8', '#d2a65c', '#d27f79', '#77a6c9']

function AiLink({ item, kind }) {
  return (
    <a href={item.url} target="_blank" rel="noopener noreferrer" className={`ai-link ai-link-${kind}`}>
      <span className="ai-link-icon">
        {kind === 'video' ? <Youtube size={18} /> : item.name.trim().charAt(0).toUpperCase()}
      </span>
      <span className="ai-link-body">
        <span className="ai-link-top">
          <b>{item.name}</b>
          <em>{item.tag}</em>
        </span>
        <span className="ai-link-desc">{item.desc}</span>
      </span>
      <ExternalLink size={15} className="ai-link-arrow" />
    </a>
  )
}

function AiSections({ sections }) {
  const [active, setActive] = useState(null)

  return (
    <section className="ai-library">
      <header className="ai-library-heading">
        <span className="ai-library-kicker">AI LEARNING PATH</span>
        <h2>Explore by stage</h2>
        <p>Choose a stage to open its courses, tools and channels.</p>
      </header>

      <motion.div
        className="ai-topic-grid"
        layout
        transition={{ layout: { duration: 0.3, ease: 'easeInOut' } }}
      >
        {sections.map((sec, i) => {
          const Icon = aiIcons[sec.icon] || Layers
          const hue = aiHues[i % aiHues.length]
          const isActive = active === sec.num
          const resourceCount = sec.sites.length + sec.videos.length

          return (
            <React.Fragment key={sec.num}>
              <motion.button
                layout="position"
                type="button"
                className={`ai-topic-card${isActive ? ' is-active' : ''}`}
                style={{ '--topic-accent': hue }}
                aria-expanded={isActive}
                aria-controls={isActive ? `ai-content-${sec.num}` : undefined}
                onClick={() => setActive(current => current === sec.num ? null : sec.num)}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.99 }}
                transition={{
                  duration: 0.18,
                  layout: { duration: 0.3, ease: 'easeInOut' }
                }}
              >
                <span className="ai-topic-card-top">
                  <span className="ai-topic-number">{sec.num}</span>
                  <span className="ai-topic-icon"><Icon size={22} /></span>
                </span>
                <span className="ai-topic-card-title">{sec.title}</span>
                <span className="ai-topic-card-desc">{sec.desc}</span>
                <span className="ai-topic-card-meta">
                  <span>{sec.level}</span>
                  <span>{resourceCount} resources</span>
                </span>
                <span className="ai-topic-card-action">
                  {isActive ? 'Hide resources' : 'Explore stage'}
                  <ChevronDown size={16} />
                </span>
              </motion.button>

              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    layout="position"
                    id={`ai-content-${sec.num}`}
                    key={`content-${sec.num}`}
                    className="ai-expanded-section"
                    style={{ '--topic-accent': hue }}
                    initial={{ opacity: 0, height: 0, y: -8 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -8 }}
                    transition={{
                      duration: 0.24,
                      layout: { duration: 0.3, ease: 'easeInOut' }
                    }}
                  >
                    <header className="ai-expanded-heading">
                      <span className="ai-topic-icon"><Icon size={20} /></span>
                      <div>
                        <span className="ai-expanded-kicker">STAGE {sec.num}</span>
                        <h3>{sec.title}</h3>
                      </div>
                    </header>

                    <div className="ai-cols">
                      <div className="ai-col">
                        <h4 className="ai-col-title"><Globe size={15} /> Websites &amp; Tools <small>{sec.sites.length}</small></h4>
                        <div className="ai-list">
                          {sec.sites.map(item => <AiLink key={item.url} item={item} kind="site" />)}
                        </div>
                      </div>
                      {sec.videos.length > 0 && (
                        <div className="ai-col ai-col-video">
                          <h4 className="ai-col-title"><Youtube size={15} /> YouTube Channels <small>{sec.videos.length}</small></h4>
                          <div className="ai-list">
                            {sec.videos.map(item => <AiLink key={item.url} item={item} kind="video" />)}
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </React.Fragment>
          )
        })}
      </motion.div>
    </section>
  )
}

export default function Resources() {
  const { category } = useParams()
  const [enabledOopsModes, setEnabledOopsModes] = useState(['java'])
  const selected = [...categories, ...csFundamentalTopics].find(c => c.slug === category)

  if (!category) {
    return (
      <div className="page-shell resource-library-page">
        <div className="page-hero">
          <span className="eyebrow">THE RESOURCE LIBRARY / 01</span>
          <h1>Resources</h1>
        </div>
        <div className="resource-grid resource-library-grid">
          {categories.map((c, i) => (
            <Link key={c.slug} to={`/resources/${c.slug}`}>
              <ResourceCard category={c.name} title={c.name} desc={c.description} index={i} />
            </Link>
          ))}
        </div>
      </div>
    )
  }

  if (category === 'cs-fundamentals') {
    return (
      <div className="page-shell resource-library-page">
        <Link to="/resources" className="text-link">← All resource tracks</Link>
        <div className="page-hero">
          <span className="eyebrow">CORE COMPUTER SCIENCE / 01</span>
          <h1>CS Fundamentals</h1>
          <p>Choose a subject to explore its learning resources, flashcards and preparation roadmap.</p>
        </div>
        <div className="resource-grid resource-library-grid">
          {csFundamentalTopics.map((topic, i) => (
            <Link key={topic.slug} to={`/resources/${topic.slug}`}>
              <ResourceCard category={topic.name} title={topic.name} desc={topic.description} index={i} />
            </Link>
          ))}
        </div>
      </div>
    )
  }

  if (!selected) {
    return (
      <div className="page-shell">
        <h2>Resource category not found.</h2>
        <Link to="/resources">Back to Resources</Link>
      </div>
    )
  }

  const theme = themes[category] || themes.aptitude
  const guide = guides[category]
  const resourceLinks = category === 'oops'
    ? [...new Map(enabledOopsModes.flatMap(mode => guide.modeLinks[mode]).map(item => [item.url, item])).values()]
    : guide.links
  const parentPath = selected.parent ? `/resources/${selected.parent}` : '/resources'
  const parentLabel = selected.parent ? 'CS Fundamentals' : 'All Resources'

  return (
    <div
      className={category === 'ai' ? 'rg-page ai-page' : 'rg-page'}
      style={{ '--bg': theme.bg, '--accent': theme.accent, '--accent-dim': theme.accentDim, '--glow': theme.glow }}
    >
      {/* Background gradient layer */}
      <div className="rg-bg" />

      {/* Nav */}
      <div className="rg-nav">
        <Link to={parentPath} className="rg-back">
          <ArrowLeft size={16} />
          <span>{parentLabel}</span>
        </Link>
        <span className="rg-breadcrumb">{theme.label}</span>
      </div>

      {/* Hero */}
      <motion.header
        className="rg-hero"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="rg-eyebrow">YOUR PLACEMENT PLAYBOOK</span>
        <h1 className="rg-title">{selected.name}</h1>
        <p className="rg-intro">{guide.intro}</p>
        <div className="rg-goal">
          <Target size={18} />
          <p><strong>Goal:</strong> {guide.goal}</p>
        </div>
      </motion.header>

      {category === 'ai' ? (
        <>
          <section className="ai-flashcards-section">
            <div className="rg-col-header">
              <Lightbulb size={20} />
              <div>
                <h2>What to learn</h2>
                <p className="rg-col-sub">Tap each card to reveal what matters and why.</p>
              </div>
            </div>
            <div className="rg-flashcard-grid">
              {guide.flashcards.map((card, i) => (
                <FlashCard key={i} card={card} theme={theme} index={i} />
              ))}
            </div>
            <div className="rg-tip">
              <Lightbulb size={16} />
              <div>
                <span className="rg-tip-label">Apti Club Tip</span>
                <p>{guide.tip}</p>
              </div>
            </div>
          </section>

          <AiSections sections={guide.sections} />
        </>
      ) : (
        <section className="rg-two-col">
          <div className="rg-col-links">
            <div className="rg-col-header">
              <BookOpen size={20} />
              <div>
                <h2>Learning resources</h2>
                <p className="rg-col-sub">Handpicked platforms, tools and guides for this track.</p>
              </div>
            </div>
            {category === 'oops' && (
              <div className="oops-mode-select" role="group" aria-label="Choose OOPS language track">
                {[
                  { id: 'java', label: 'Java' },
                  { id: 'cpp', label: 'C++' },
                ].map(mode => (
                  <button
                    key={mode.id}
                    type="button"
                    className="oops-mode-option"
                    aria-pressed={enabledOopsModes.includes(mode.id)}
                    onClick={() => setEnabledOopsModes(currentModes => currentModes.includes(mode.id)
                      ? currentModes.filter(enabledMode => enabledMode !== mode.id)
                      : [...currentModes, mode.id])}
                  >
                    <span className={`oops-mode-switch${enabledOopsModes.includes(mode.id) ? ' is-enabled' : ''}`} aria-hidden="true">
                      <span />
                    </span>
                    {mode.label}
                  </button>
                ))}
              </div>
            )}
            <div className="rg-links-list">
              {resourceLinks.map((item, i) => (
                <LinkItem key={i} item={item} theme={theme} />
              ))}
            </div>
          </div>

          <div className="rg-col-cards">
            <div className="rg-col-header">
              <Lightbulb size={20} />
              <div>
                <h2>What to learn</h2>
                <p className="rg-col-sub">Tap each card to reveal what matters and why.</p>
              </div>
            </div>
            <div className="rg-flashcard-grid">
              {guide.flashcards.map((card, i) => (
                <FlashCard key={i} card={card} theme={theme} index={i} />
              ))}
            </div>
            <div className="rg-tip">
              <Lightbulb size={16} />
              <div>
                <span className="rg-tip-label">Apti Club Tip</span>
                <p>{guide.tip}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="rg-roadmap-section">
        <div className="rg-col-header">
          <Target size={20} />
          <div>
            <h2>Your preparation roadmap</h2>
            <p className="rg-col-sub">Choose a stop to see its guidance and recommended learning links.</p>
          </div>
        </div>
        <RoadmapTrack steps={guide.steps} theme={theme} category={category} guide={guide} enabledModes={enabledOopsModes} />
      </section>
    </div>
  )
}