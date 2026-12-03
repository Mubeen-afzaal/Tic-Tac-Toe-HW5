CISC 3130 Homework 5 — Tic-Tac-Toe with BFS & DFS

Three features -->
Feature 5: Scoreboard with Reset Scores.
Feature 6: Highlight the winning line.
Feature 8: Polish the page.

Part 1B questions
Q1. BFS and DFS visit the same number of states. What is different about the order they
visit them in? 
BFS basically visits the boards level by level, it startis with boards closest to the starting board. Whereas DFS follows one branch like first the node, then parent and then the child as far as possible before going back to explore another branch(parent).

Q2. Why does the code keep a visited Set, and what is stored in it?
The visited Set prevents the same board from being processed more than once. It stores JSON strings representing the flat board arrays.

"Open index.html in a web browser for the game to work."
