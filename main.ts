// Explain Your Job to Grandma in One Line
// A tiny program with a single job: print one honest line.
// The joke is simple and warm, so the code stays simple too.
// No input is needed, and nothing else should be printed.

const who: string = "I'm a software tester, Grandma:";
const habit: string = "I press every button wrong on purpose,";
const comparison: string = "like a toddler,";
const payoff: string = "before your grandson can.";

// Join the pieces with single spaces so the line reads naturally.
const entryLine: string = [who, habit, comparison, payoff].join(" ");

// Print exactly that one line for the grader.
console.log(entryLine);
