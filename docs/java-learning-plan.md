# A Java Learning Plan, from Basics to DSA

**Reference:** *Java: The Complete Reference, 13th Ed.* (Herbert Schildt, covers Java SE 21)
**Pace:** About 10–12 hours a week for 26 weeks. If you have more time each week, you can compress it.
**Setup:** JDK 21 (Temurin), IntelliJ IDEA Community or VS Code with the Java Extension Pack, and `jshell` for quick experiments (Appendix B of the book).

> Chapter numbers below follow the 13th edition's layout. If your printing numbers them differently, use the chapter titles.

---

## Progress tracker

- [ ] Phase 0: Foundations (Weeks 1–3)
- [ ] Phase 1: Object-Oriented Java (Weeks 4–8)
- [ ] Phase 2: Core DSA I, Linear Structures (Weeks 9–13)
- [ ] Phase 3: The Java Library in Depth (Weeks 14–16)
- [ ] Phase 4: Core DSA II, Non-Linear Structures (Weeks 17–21)
- [ ] Phase 5: Algorithms (Weeks 22–24)
- [ ] Phase 6: Concurrency, Modern Java and Capstone (Weeks 25–26)

---

## How each week works

| Activity | Share of time | What you do |
|---|---|---|
| Read | 25% | The assigned Schildt chapters. Type out every example; don't copy-paste. |
| Drill | 35% | Small exercises on that week's concept, in `jshell` or small files. |
| DSA | 30% | Starting in Phase 2: implement the structure yourself, then solve problems with it. |
| Review | 10% | Re-solve one old problem from memory and write a 5-line summary of the week. |

**Rule:** Implement each data structure yourself before you use the `java.util` version.

---

## Phase 0: Foundations (Weeks 1–3)

**Goal:** Write, compile and debug small programs comfortably.

| Week | Schildt chapters | Concepts | Exercises |
|---|---|---|---|
| 1 | Ch 1 History & Evolution, Ch 2 Overview, App. B JShell, App. C single-file launch | JVM/JRE/JDK, bytecode, `main`, `javac`/`java` | Hello World three ways (javac, single-file `java X.java`, jshell) |
| 2 | Ch 3 Data Types, Variables, Arrays; Ch 4 Operators | Primitives, type promotion, casting, `var`, 1D/2D arrays, arithmetic/relational/logical/ternary operators and precedence, bitwise operators | Swap two numbers without a temp variable (XOR), reverse an array, matrix transpose, count set bits |
| 3 | Ch 5 Control Statements | if/switch, loops, labeled break/continue | FizzBuzz, prime sieve, print patterns (pyramid, Pascal's triangle), digit sum, palindrome number |

**Checkpoint:** A CLI calculator and number-guessing game using only static methods and arrays.

---

## Phase 1: Object-Oriented Java (Weeks 4–8)

**Goal:** Think in classes, interfaces and contracts.

| Week | Chapters | Concepts | Exercises |
|---|---|---|---|
| 4 | Ch 6 Introducing Classes, Ch 7 A Closer Look at Methods & Classes | Classes, objects and the four pillars of OOP, encapsulation, constructors, `this`, overloading, `static`, access control, nested/inner classes, varargs, recursion | `BankAccount`, `Stack` backed by an array, recursive factorial/fib/power |
| 5 | Ch 8 Inheritance | `super`, overriding, dynamic dispatch, abstract classes, `final`, `Object` methods, stack vs heap memory, garbage collection | Shape hierarchy with `area()`; override `equals`/`hashCode`/`toString` correctly |
| 6 | Ch 9 Packages & Interfaces | Default, static and private interface methods; packages | `Comparable` and `Comparator` on a `Student` class; a plugin-style `PaymentMethod` interface |
| 7 | Ch 10 Exception Handling; Ch 12 Enumerations, Autoboxing, Annotations | Checked vs unchecked exceptions, custom exceptions, try/catch/finally, multi-catch, enums with fields/methods, wrapper caching pitfalls, annotations (`@Override`, `@FunctionalInterface`, custom annotations) | Custom `InsufficientFundsException`; a `TrafficLight` enum state machine; explain why `Integer a=1000,b=1000; a==b` is false |
| 8 | Ch 14 Generics | Generic classes and methods, bounded types, wildcards (`? extends` / `? super`), erasure | Generic `Pair<K,V>`, generic `Box<T extends Comparable<T>>`, a `max(List<? extends T>)` method |

**Checkpoint project:** A **Library Management System** (books, members, loans) with an interface-driven design, custom exceptions and enums. No collections yet: use your own generic `DynamicArray<T>`.

---

## Phase 2: Core DSA I, Linear Structures (Weeks 9–13)

From here, each week pairs a Java topic with a DSA topic.

### Week 9: Complexity Analysis and Arrays
- **Theory:** Big-O, Θ and Ω; best, average and worst case; amortized analysis (using dynamic array growth as the example); space complexity.
- **Implement:** `DynamicArray<T>` with resizing.
- **Patterns:** Two pointers, sliding window, prefix sums, Kadane's algorithm.
- **Problems:** Two Sum (sorted), Max Subarray, Move Zeroes, Longest Substring Without Repeating Chars, Product of Array Except Self, Rotate Array.

### Week 10: Strings
- **Book:** Ch 18 String Handling; Ch 19 Exploring java.lang (`StringBuilder`, `Character`, `Math`).
- **Concepts:** Immutability, the string pool, why `+` in a loop is O(n²), `StringBuilder`.
- **Problems:** Valid Anagram, Valid Palindrome, Longest Common Prefix, String Compression, Group Anagrams. Stretch goal: KMP pattern matching.

### Week 11: Linked Lists
- **Implement:** Singly, doubly and circular linked lists, each `Iterable<T>` (implement `Iterator`).
- **Problems:** Reverse a list (iteratively and recursively), detect a cycle (Floyd), merge two sorted lists, find the middle node, remove the Nth node from the end, LRU cache (doubly linked list plus a map, revisited in Week 14).

### Week 12: Stacks and Queues
- **Implement:** A stack (array and linked versions), a queue (circular array), and a deque.
- **Problems:** Valid Parentheses, Min Stack, Evaluate Reverse Polish Notation, Next Greater Element (monotonic stack), Daily Temperatures, a queue built from two stacks, Sliding Window Maximum (monotonic deque).

### Week 13: Recursion and Backtracking
- **Theory:** Call stack, base cases, recursion trees, the "choose / explore / un-choose" backtracking template.
- **Problems:** Subsets, Permutations, Combination Sum, N-Queens, Sudoku Solver, Word Search, Tower of Hanoi.

**Checkpoint:** A **Text editor engine** with undo/redo (two stacks) and a cursor (doubly linked list).

---

## Phase 3: The Java Library in Depth (Weeks 14–16)

| Week | Chapters | Focus |
|---|---|---|
| 14 | Ch 20 java.util Part 1: The Collections Framework | `List`/`Set`/`Map`/`Queue`/`Deque` hierarchy; `ArrayList` vs `LinkedList`; `HashMap` internals (buckets, load factor, treeification); `HashSet`/`LinkedHashSet`/`TreeSet`; `TreeMap`; `PriorityQueue`; `Collections` and `Arrays` utilities; fail-fast iterators. Rebuild the LRU cache using `LinkedHashMap` (`removeEldestEntry`). |
| 15 | Ch 15 Lambda Expressions, Ch 30 The Stream API | Functional interfaces, method references, `Optional`, `map`/`filter`/`reduce`, `Collectors.groupingBy`, parallel streams and their pitfalls. Rewrite five earlier loop-based solutions as streams, and compare readability and speed. |
| 16 | Ch 17 Switch Expressions, Records & Recent Features; Ch 13 I/O & try-with-resources; Ch 21 java.util Part 2 | Records, sealed classes, pattern matching for `instanceof` and `switch`, record patterns, text blocks, file handling with `java.io` and `Path`/`Files`, `Scanner`/`Random`/`BitSet`/`java.time`. Model an expression tree with `sealed interface Expr permits Num, Add, Mul` and evaluate it with a pattern-matching switch. |

**Hashing for DSA, done in Week 14:** Implement your own `HashMap<K,V>` (separate chaining, then open addressing). Then solve Two Sum, Subarray Sum Equals K, Longest Consecutive Sequence, Top K Frequent Elements, and Isomorphic Strings.

---

## Phase 4: Core DSA II, Non-Linear Structures (Weeks 17–21)

### Week 17: Trees and Binary Search Trees
- **Implement:** A BST with insert, delete (all 3 cases), search, and min/max; pre/in/post-order traversal both recursively and iteratively; level-order traversal.
- **Problems:** Max Depth, Same Tree, Invert Tree, Validate BST, Lowest Common Ancestor, Level Order Traversal, Serialize/Deserialize Tree, Kth Smallest in BST, Diameter of a Tree.

### Week 18: Heaps and Balanced Trees
- **Implement:** A binary min-heap (sift up/down, heapify in O(n)). Read about AVL rotations and implement them; understand red-black trees conceptually (Java's `TreeMap` is one).
- **Problems:** Kth Largest Element, Merge K Sorted Lists, Find Median from Data Stream (two heaps), Task Scheduler, K Closest Points.

### Week 19: Tries, Union-Find and Segment Trees
- **Implement:** A trie (insert/search/startsWith), Disjoint Set Union with path compression and union by rank, and a segment tree or Fenwick tree for range sums.
- **Problems:** Implement Trie, Word Search II, Number of Provinces, Redundant Connection, Range Sum Query (Mutable).

### Weeks 20–21: Graphs
- **Representations:** Adjacency matrix vs adjacency list (`List<List<Integer>>`, `Map<Integer, List<Edge>>`).
- **Algorithms:** BFS, DFS, topological sort (Kahn's algorithm and DFS), cycle detection (directed and undirected), Dijkstra (with a `PriorityQueue`), Bellman-Ford, Floyd-Warshall, MST with Prim's and Kruskal's (reusing your DSU), bipartite check. Reading a graph from a file for the checkpoint.
- **Problems:** Number of Islands, Clone Graph, Course Schedule I & II, Rotting Oranges, Network Delay Time, Cheapest Flights Within K Stops, Word Ladder, Pacific Atlantic Water Flow.

**Checkpoint project:** A **Metro route planner** that reads stations and edges from a file (Ch 22 java.io / Ch 23 NIO `Files.readAllLines`) and finds the shortest path (Dijkstra), the fewest transfers (BFS), and autocomplete for station names (trie).

---

## Phase 5: Algorithms (Weeks 22–24)

### Week 22: Sorting and Searching
- **Implement, then compare:** Bubble, selection, insertion, merge, quick (Lomuto and Hoare partitions; random pivot), heap, counting and radix sort. Also learn what stability means, and why `Arrays.sort` uses Dual-Pivot Quicksort for primitives but TimSort for objects.
- **Binary search patterns:** Exact match, lower/upper bound, rotated sorted arrays, and "binary search on the answer".
- **Problems:** Search in Rotated Sorted Array, Find Peak Element, Koko Eating Bananas, Median of Two Sorted Arrays, Merge Intervals, Sort Colors (Dutch national flag).

### Week 23: Greedy and Divide & Conquer
- **Greedy:** Activity selection, Jump Game I/II, Gas Station, Huffman coding (with a `PriorityQueue`), Non-overlapping Intervals.
- **Divide & conquer:** Merge sort's recurrence, the Master theorem, counting inversions, quickselect, fast exponentiation.

### Week 24: Dynamic Programming
- **Method:** Recursion, then memoization (top-down), then tabulation (bottom-up), then space optimization. Always write out the state, the transition and the base case.
- **1D problems:** Climbing Stairs, House Robber, Coin Change, Longest Increasing Subsequence (O(n log n) version too), Word Break.
- **2D problems:** Unique Paths, Longest Common Subsequence, Edit Distance, 0/1 Knapsack, Partition Equal Subset Sum, Longest Palindromic Substring.
- **Advanced (optional):** Interval DP (Burst Balloons), bitmask DP (TSP on small inputs), DP on trees.

---

## Phase 6: Concurrency, Modern Java and Capstone (Weeks 25–26)

| Week | Chapters | Focus |
|---|---|---|
| 25 | Ch 11 Multithreaded Programming, Ch 29 The Concurrency Utilities | `Thread`/`Runnable`, `synchronized`, `wait`/`notify`, `ExecutorService`, `Future`/`CompletableFuture`, `ConcurrentHashMap`, `CountDownLatch`, `ReentrantLock`, **virtual threads (Java 21)**. Build a producer-consumer with a `BlockingQueue`, a thread-safe bounded buffer, and a parallel merge sort with `ForkJoinPool`. |
| 26 | Ch 16 Modules, Ch 24 Networking, Ch 31 Regular Expressions; JDBC (Oracle tutorial) | JDBC (`PreparedStatement`, transactions, SQL injection), then the capstone (below), plus a review of weak spots. |

**Capstone (pick one):**
1. **In-memory key-value store** with TTL expiry, a custom hash map, LRU eviction, a TCP server (Ch 24) and a thread pool. This covers hashing, linked lists, heaps and concurrency.
2. **Job scheduler** with a DAG of tasks, topological ordering, a priority queue, and parallel execution on virtual threads.

Use Maven or Gradle, write JUnit 5 tests, and put it on GitHub.

**Skip unless you need them:** AWT and Swing (Parts III–IV), Images, Java Beans and Servlets. They're legacy for most career paths. Learn Spring Boot instead when you're ready for backend work.

---

## Weekly problem targets

| Phase | Easy | Medium | Hard | Platform |
|---|---|---|---|---|
| 2 | 15/wk | 3/wk | 0 | LeetCode / HackerRank |
| 3–4 | 5/wk | 8/wk | 1/wk | LeetCode (NeetCode 150 list is a good spine) |
| 5–6 | 2/wk | 8/wk | 2/wk | LeetCode + timed contests |

**By the end:** About 250–300 problems, roughly half of them mediums.

---

## How the tutoring works

For each topic, the tutor can:
1. **Explain** the concept and tie it to the matching Schildt section.
2. **Give exercises** graded from easy to hard, without solutions.
3. **Review code** for correctness, complexity, Java idioms and edge cases.
4. **Quiz** with "predict the output" questions on tricky semantics (autoboxing, `String` equality, overloading vs overriding, generics erasure, `finally` with `return`).
5. **Draw TypeScript parallels** where they help, such as interfaces vs structural typing, generics, and `Comparator` vs sort callbacks, so the JS/TS side reinforces the Java side.

**To start:** Install JDK 21, read Chapters 1–2, then report "Week 1 done" with your Hello World to get the Week 2 drill set.
