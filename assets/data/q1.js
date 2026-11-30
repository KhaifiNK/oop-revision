/* Quiz 1 deck — W02, W03, W04. Every slide cites its lecture page (PDF page number). */
(function(){
const B = (w, src, title, pts, x={}) => Object.assign({t:'bullets', w, src, title, pts}, x);
const C = (w, src, title, code, out, exp, x={}) => Object.assign({t:'code', w, src, title, code, out, exp}, x);
const W = (w, src, title, widget, x={}) => Object.assign({t:'widget', w, src, title, widget}, x);
const P = (w, q, ops, a, why, x={}) => Object.assign({t:'poll', w, q, ops, a, why}, x);
const CMP = (w, src, title, a, b, x={}) => Object.assign({t:'compare', w, src, title, a, b}, x);

/* trace builders */
function whileTrace(){ const t=[{l:3,v:{count:1}}]; for(let c=1;c<=5;c++){ t.push({l:5,v:{'count <= 5':'true'}}); t.push({l:6,o:'Count = '+c}); t.push({l:7,v:{count:c+1}}); } t.push({l:5,v:{'count <= 5':'false'}}); t.push({l:9}); return t; }
function breakTrace(){ const t=[]; for(let i=1;i<=5;i++){ t.push({l:[3,4],v:{i, 'i == 6':'false'}}); t.push({l:7,p:i+' '}); } t.push({l:[3,4],v:{i:6,'i == 6':'true'}}); t.push({l:5}); t.push({l:9}); return t; }
function contTrace(){ const t=[]; for(let i=1;i<=5;i++){ t.push({l:[3,4],v:{i,'i == 3':String(i===3)}}); if(i===3) t.push({l:5}); else t.push({l:7,p:i+' '}); } t.push({l:9}); return t; }
function sumTrace(){ const m=[80,90,70,100]; let s=0; const t=[{l:3,v:{marks:'{80, 90, 70, 100}'}},{l:4,v:{sum:0}}]; m.forEach(x=>{ t.push({l:6,v:{mark:x}}); s+=x; t.push({l:7,v:{sum:s}}); }); t.push({l:[10,11],v:{average:'85.0'}}); t.push({l:13,o:'Sum = 340'}); t.push({l:14,o:'Average = 85.0'}); return t; }
function highTrace(){ const m=[72,88,91,65,84]; let hi=72; const t=[{l:3,v:{marks:'{72, 88, 91, 65, 84}'}},{l:4,v:{highest:72}}]; m.forEach(x=>{ t.push({l:[5,6],v:{mark:x,'mark > highest':String(x>hi)}}); if(x>hi){hi=x; t.push({l:7,v:{highest:hi}});} }); t.push({l:[11,12],o:'Highest mark = 91'}); return t; }

const slides = [
/* ======================= COVER ======================= */
{t:'cover', w:2, kicker:'Object-Oriented Programming · Quiz 1 Revision', title:'From variables<br>to <span class="acc-text">objects.</span>', sub:'Weeks 02 – 04 · Programming Concepts · Classes, Objects &amp; Methods I and II', meta:['Dr. Hani Qusa — lecture source','CAT | NUST · Fall 2026/2027','Use → to build · O for overview'], src:'W02–W04 lecture slides'},

/* ======================= WEEK 02 ======================= */
{t:'section', w:2, title:'Programming Concepts', sub:'Programming foundations required before studying object-oriented concepts.', outline:['01 Variables & Data Types','02 Operators & Expressions','03 Conditions & Loops','04 Branching & Arrays','05 Practice & Review'], src:'W02 · p.1–2 — Cover & Outline'},
B(2,'W02 · p.3 — What Is Programming?','What is programming?',[
  '<b>Programming</b> is the process of writing instructions that a computer can understand and execute to perform a task.',
  'A <b>program</b> is a set of instructions that tells the computer <b>what</b> to do and <b>how</b> to do it.',
  'Programming connects human problem-solving ideas with computer execution.',
  'In Java, source code is organized into <b>classes</b>, and executable applications normally begin in the <code>main</code> method.']),
B(2,'W02 · p.4 — Variables','Variables',[
  'A <b>variable</b> is a named memory location used to store data; its value can change during program execution.',
  'A declaration specifies a <b>data type</b> and a legal identifier: <code>int age;</code>',
  'A variable can be initialized when declared: <code>int age = 20;</code>',
  'Names cannot contain spaces or use Java keywords; meaningful <b>camelCase</b> names are recommended.',
  'A variable has <b>scope</b>: the region of code in which it can be accessed.']),
C(2,'W02 · p.5 — Java Example: Variables','Example · Variables',
`public class VariablesExample {
    public static void main(String[] args) {
        String studentName = "Ali";
        int age = 19;
        double gpa = 3.45;

        age = 20;

        System.out.println("Name: " + studentName);
        System.out.println("Age: " + age);
        System.out.println("GPA: " + gpa);
    }
}`,'Name: Ali\nAge: 20\nGPA: 3.45','Declares variables of different types, initializes them, then changes <b>age</b>. Notice the camelCase name <code>studentName</code>.',
{trace:[{l:3,v:{studentName:'"Ali"'}},{l:4,v:{age:19}},{l:5,v:{gpa:3.45}},{l:7,v:{age:20}},{l:9,o:'Name: Ali'},{l:10,o:'Age: 20'},{l:11,o:'GPA: 3.45'}]}),
B(2,'W02 · p.6 — Java Data Types','Java data types',[
  'Primitive <b>integer</b> types: <code>byte</code>, <code>short</code>, <code>int</code>, <code>long</code>.',
  'Primitive <b>floating-point</b> types: <code>float</code> and <code>double</code>.',
  '<code>char</code> stores a single Unicode character; <code>boolean</code> stores <code>true</code> or <code>false</code>.',
  '<b>Non-primitive / reference</b> types include <code>String</code>, arrays, objects, and classes.',
  'The data type determines what values a variable can hold and which operations are valid.']),
W(2,'W02 · p.6 — Java Data Types','The eight primitives, sorted','types',{sub:'Tap a family to see its members. Everything else — String, arrays, objects, classes — is a reference type.'}),
C(2,'W02 · p.7 — Java Example: Primitive Data Types','Example · Primitive data types',
`public class DataTypesExample {
    public static void main(String[] args) {
        int age = 35;
        long population = 5000000L;
        float price = 9.99F;
        double salary = 5500.75;
        char grade = 'A';
        boolean passed = true;

        System.out.println(age);
        System.out.println(population);
        System.out.println(price);
        System.out.println(salary);
        System.out.println(grade);
        System.out.println(passed);
    }
}`,'35\n5000000\n9.99\n5500.75\nA\ntrue','The suffix <b>F</b> marks a float literal (and <b>L</b> a long). A <code>char</code> value is written in single quotes.'),
B(2,'W02 · p.8 — Expressions and Statements','Expressions and statements',[
  'An <b>expression</b> combines values, variables, operators, and possibly method calls — and <b>evaluates to a value</b>.',
  'Examples: <code>x + 10</code>, <code>x &lt;= 12</code>, <code>(y &gt; 3) &amp;&amp; (y &lt; 10)</code>.',
  'A <b>statement</b> is a complete unit of execution; most Java statements end with a semicolon.',
  '<code>x = x + 10;</code> changes x, while <code>x + 10</code> by itself is only an expression.',
  'Parentheses control evaluation order when it should differ from normal operator precedence.']),
C(2,'W02 · p.9 — Java Example: Printing Output','Example · print vs. println',
`public class OutputExample {
    public static void main(String[] args) {
        System.out.println("Hello Java");
        System.out.print("OOP ");
        System.out.print("Course");
    }
}`,'Hello Java\nOOP Course','<code>println</code> prints and then moves to a new line. <code>print</code> does <b>not</b> move to the next line.',
{trace:[{l:3,o:'Hello Java'},{l:4,p:'OOP '},{l:5,p:'Course'}]}),
B(2,'W02 · p.10 — Operator Categories','Operator categories',[
  '<b>Unary</b> — one operand: <code>+ - ++ -- !</code>',
  '<b>Arithmetic</b> (binary): <code>+ - * / %</code>',
  '<b>Relational</b> — compare two values: <code>== != &gt; &lt; &gt;= &lt;=</code>',
  '<b>Logical</b> — combine or negate booleans: <code>&amp;&amp; || !</code>',
  '<b>Bitwise</b> — integer bit patterns: <code>&amp; | ^ &lt;&lt; &gt;&gt;</code>',
  '<b>Ternary</b> — three operands: <code>condition ? valueIfTrue : valueIfFalse</code>'],{sub:'Performing calculations, comparisons, assignments, and logical operations.',dense:true}),
W(2,'W02 · p.11, 13, 14 — Arithmetic, Relational, Logical','Operator lab','oplab',{sub:'Change <code>a</code> and <code>b</code> — every expression re-evaluates with Java <code>int</code> rules.'}),
C(2,'W02 · p.11 — Java Example: Arithmetic Operators','Example · Arithmetic operators',
`public class ArithmeticExample {
    public static void main(String[] args) {
        int a = 17;
        int b = 5;

        System.out.println("a + b = " + (a + b));
        System.out.println("a - b = " + (a - b));
        System.out.println("a * b = " + (a * b));
        System.out.println("a / b = " + (a / b));
        System.out.println("a % b = " + (a % b));
    }
}`,'a + b = 22\na - b = 12\na * b = 85\na / b = 3\na % b = 2','<b>Integer division</b> removes the fractional part (17 / 5 = 3); <code>%</code> returns the <b>remainder</b> (17 % 5 = 2).'),
C(2,'W02 · p.12 — Java Example: Unary ++ and --','Example · Prefix vs. postfix',
`public class UnaryExample {
    public static void main(String[] args) {
        int x = 5;

        System.out.println("x = " + x);
        System.out.println("++x = " + (++x));
        System.out.println("x++ = " + (x++));
        System.out.println("x = " + x);
        System.out.println("--x = " + (--x));
    }
}`,'x = 5\n++x = 6\nx++ = 6\nx = 7\n--x = 6','<b>Prefix</b> changes the value <b>before</b> it is used; <b>postfix</b> uses the current value first and increments afterward. Same for <code>--</code>.',
{trace:[{l:3,v:{x:5}},{l:5,o:'x = 5'},{l:6,v:{x:6},o:'++x = 6'},{l:7,v:{x:7},o:'x++ = 6'},{l:8,o:'x = 7'},{l:9,v:{x:6},o:'--x = 6'}]}),
C(2,'W02 · p.13 — Java Example: Relational Operators','Example · Relational operators',
`public class RelationalExample {
    public static void main(String[] args) {
        int x = 10;
        int y = 20;

        System.out.println(x == y);
        System.out.println(x != y);
        System.out.println(x < y);
        System.out.println(x >= y);
    }
}`,'false\ntrue\ntrue\nfalse','Relational operators always produce a <b>boolean</b>. <code>==</code> tests equality, <code>!=</code> inequality; the rest compare ordering.'),
C(2,'W02 · p.14 — Java Example: Logical Operators','Example · Logical operators',
`public class LogicalExample {
    public static void main(String[] args) {
        int age = 22;
        boolean hasID = true;

        boolean allowed = age >= 18 && hasID;
        boolean specialCase = age < 18 || !hasID;

        System.out.println("Allowed: " + allowed);
        System.out.println("Special case: " + specialCase);
    }
}`,'Allowed: true\nSpecial case: false','<code>&amp;&amp;</code> is true only when <b>both</b> are true. <code>||</code> is true when <b>at least one</b> is true. <code>!</code> reverses a boolean.',
{trace:[{l:3,v:{age:22}},{l:4,v:{hasID:true}},{l:6,v:{allowed:'true && true → true'}},{l:7,v:{specialCase:'false || false → false'}},{l:9,o:'Allowed: true'},{l:10,o:'Special case: false'}]}),
C(2,'W02 · p.15 — Java Example: Assignment Operators','Example · Compound assignment',
`public class AssignmentExample {
    public static void main(String[] args) {
        int x = 10;

        x += 5;
        System.out.println("After += 5: " + x);

        x -= 3;
        System.out.println("After -= 3: " + x);

        x *= 2;
        System.out.println("After *= 2: " + x);
        x /= 4;
        System.out.println("After /= 4: " + x);
    }
}`,'After += 5: 15\nAfter -= 3: 12\nAfter *= 2: 24\nAfter /= 4: 6','<code>=</code> assigns the right-hand value to the variable on the left. <code>+=</code>, <code>*=</code> … combine an operation with assignment.',
{trace:[{l:3,v:{x:10}},{l:5,v:{x:15}},{l:6,o:'After += 5: 15'},{l:8,v:{x:12}},{l:9,o:'After -= 3: 12'},{l:11,v:{x:24}},{l:12,o:'After *= 2: 24'},{l:13,v:{x:6}},{l:14,o:'After /= 4: 6'}]}),
C(2,'W02 · p.16 — Java Example: Ternary Operator','Example · Ternary operator',
`public class TernaryExample {
    public static void main(String[] args) {
        int mark = 72;

        String result =
            mark >= 50 ? "Pass" : "Fail";

        System.out.println("Result: " + result);
    }
}`,'Result: Pass','Selects one of two values from a boolean condition. Concise for simple selection — but it should not replace complex if/else logic.'),
W(2,'W02 · p.17 — Java Example: Bitwise Operators','Bitwise operators, bit by bit','bits',{sub:'For a = 6 (110) and b = 3 (011), each operator works on the binary digits.'}),
C(2,'W02 · p.17 — Java Example: Bitwise Operators','Example · Bitwise operators',
`public class BitwiseExample {
    public static void main(String[] args) {
        int a = 6;
        int b = 3;

        System.out.println("a & b = " + (a & b));
        System.out.println("a | b = " + (a | b));
        System.out.println("a ^ b = " + (a ^ b));
        System.out.println("a << 1 = " + (a << 1));
        System.out.println("a >> 1 = " + (a >> 1));
    }
}`,'a & b = 2\na | b = 7\na ^ b = 5\na << 1 = 12\na >> 1 = 3','Bitwise operators work directly on the binary representation of integers: AND, OR, XOR and shifts operate bit by bit.'),
P(2,'<code>int x = 5;</code> What does <code>System.out.println(x++ + " " + x);</code> print?',['<code>5 6</code>','<code>6 6</code>','<code>5 5</code>','<code>6 5</code>'],0,'Postfix uses the current value (5) first, then increments; by the time <code>x</code> is read again it is 6. (W02 · p.12)'),

B(2,'W02 · p.18 — Conditional Statements','Conditional statements',[
  '<code>if</code> executes a block only when its boolean condition is <b>true</b>.',
  '<code>if-else</code> chooses between <b>two</b> alternative blocks.',
  'An <b>else-if ladder</b> checks several conditions in sequence; the <b>first true</b> branch is executed.',
  'Use braces to clearly define blocks, even when a block contains one statement.',
  'Conditions commonly use relational and logical operators.']),
C(2,'W02 · p.19 — Java Example: if Statement','Example · if',
`public class IfExample {
    public static void main(String[] args) {
        int temperature = 35;

        if (temperature > 30) {
            System.out.println("It is a hot day.");
        }

        System.out.println("Program finished.");
    }
}`,'It is a hot day.\nProgram finished.','<code>temperature &gt; 30</code> is true, so the message inside the block executes.'),
C(2,'W02 · p.20 — Java Example: if-else','Example · if-else',
`public class IfElseExample {
    public static void main(String[] args) {
        int mark = 47;

        if (mark >= 50) {
            System.out.println("Pass");
        } else {
            System.out.println("Fail");
        }
    }
}`,'Fail','if-else selects <b>exactly one</b> of two branches. mark is 47, so <code>mark &gt;= 50</code> is false and the else block runs.'),
W(2,'W02 · p.21 — Java Example: else-if Ladder','The else-if ladder, live','ladder',{sub:'Drag the mark. Conditions are evaluated top to bottom until one becomes true.'}),
C(2,'W02 · p.22 — Java Example: switch Statement','Example · switch',
`public class SwitchExample {
    public static void main(String[] args) {
        int day = 3;

        switch (day) {
            case 1:
                System.out.println("Sunday");
                break;
            case 2:
                System.out.println("Monday");
                break;
            case 3:
                System.out.println("Tuesday");
                break;
            default:
                System.out.println("Invalid day");
        }
    }
}`,'Tuesday','switch matches one expression against <b>case labels</b>. <code>break</code> prevents execution from continuing into the next case; <code>default</code> handles unmatched values.',{wide:true}),
W(2,'W02 · p.22 — switch & break','What does break really do?','switcher',{sub:'Pick a day, then remove the break statements to see execution continue into the next case.'}),

B(2,'W02 · p.23 — Loop Concepts','Loop concepts',[
  'A <b>loop</b> repeatedly executes a block while a condition or iteration rule allows it.',
  '<code>while</code> checks its condition <b>before</b> every iteration — it may execute <b>zero</b> times.',
  '<code>do-while</code> checks the condition <b>after</b> the body — the body executes <b>at least once</b>.',
  '<code>for</code> is convenient when initialization, condition, and update can be expressed together.',
  '<b>Enhanced for</b> (for-each) is convenient for reading each element of an array or collection.']),
C(2,'W02 · p.24 — Java Example: while Loop','Example · while (step through it)',
`public class WhileExample {
    public static void main(String[] args) {
        int count = 1;

        while (count <= 5) {
            System.out.println("Count = " + count);
            count++;
        }
    }
}`,'Count = 1\nCount = 2\nCount = 3\nCount = 4\nCount = 5','The condition <code>count &lt;= 5</code> is tested <b>before</b> each iteration; incrementing <code>count</code> makes it eventually false.',{trace:whileTrace()}),
C(2,'W02 · p.25 — Java Example: do-while Loop','Example · do-while',
`public class DoWhileExample {
    public static void main(String[] args) {
        int number = 5;

        do {
            System.out.println("Number = " + number);
            number++;
        } while (number < 3);
    }
}`,'Number = 5','The body runs <b>before</b> the check — so it executes once even though <code>number &lt; 3</code> is false.',
{trace:[{l:3,v:{number:5}},{l:6,o:'Number = 5'},{l:7,v:{number:6}},{l:8,v:{'number < 3':'false'}},{l:10}]}),
W(2,'W02 · p.23–25 — while vs. do-while','while vs. do-while: the zero-iteration race','looprace',{sub:'Same start value, same condition <code>number &lt; 3</code>. Which loop runs its body?'}),
C(2,'W02 · p.26 — Java Example: for Loop','Example · for',
`public class ForExample {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            System.out.println("i = " + i);
        }
    }
}`,'i = 1\ni = 2\ni = 3\ni = 4\ni = 5','The for statement places <b>initialization</b>, loop <b>condition</b>, and <b>update</b> together. Prints 1 through 5.'),
C(2,'W02 · p.27 — Java Example: Nested Loops','Example · Nested loops',
`public class NestedLoopExample {
    public static void main(String[] args) {
        for (int row = 1; row <= 3; row++) {
            for (int col = 1; col <= 3; col++) {
                System.out.print("* ");
            }
            System.out.println();
        }
    }
}`,'* * *\n* * *\n* * *','The <b>outer</b> loop controls rows; the <b>inner</b> loop prints three stars for each row.',
{trace:(()=>{const t=[];for(let r=1;r<=3;r++){for(let c=1;c<=3;c++){t.push({l:[4,5],v:{row:r,col:c},p:'* '});}t.push({l:7,o:''});}return t;})()}),

B(2,'W02 · p.28 — Branching Statements','Branching: break, continue, return',[
  'Branching statements change the normal flow of a loop or method.',
  '<code>break</code> immediately <b>terminates</b> the nearest loop or switch statement.',
  '<code>continue</code> <b>skips</b> the remaining statements in the current iteration and proceeds to the next.',
  '<code>return</code> <b>ends</b> the current method; it can also return a value from a non-void method.',
  'Use branching deliberately so that program flow remains easy to understand.']),
C(2,'W02 · p.29 — Java Example: break','Example · break',
`public class BreakExample {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            if (i == 6) {
                break;
            }
            System.out.print(i + " ");
        }
    }
}`,'1 2 3 4 5','The loop would normally run 1 to 10, but <code>break</code> terminates it when i reaches 6.',{trace:breakTrace()}),
C(2,'W02 · p.30 — Java Example: continue','Example · continue',
`public class ContinueExample {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            if (i == 3) {
                continue;
            }
            System.out.print(i + " ");
        }
    }
}`,'1 2 4 5','When i is 3, printing is skipped and the loop continues with i = 4.',{trace:contTrace()}),
C(2,'W02 · p.31 — Java Example: return','Example · return',
`public class ReturnExample {
    static void checkAge(int age) {
        if (age < 0) {
            System.out.println("Invalid age");
            return;
        }
        System.out.println("Age = " + age);
    }

    public static void main(String[] args) {
        checkAge(-2);
        checkAge(20);
    }
}`,'Invalid age\nAge = 20','<code>return</code> exits the method immediately: checkAge returns early for a negative age; otherwise it continues to the final message.',
{trace:[{l:11,v:{call:'checkAge(-2)'}},{l:[2,3],v:{age:-2}},{l:4,o:'Invalid age'},{l:5},{l:12,v:{call:'checkAge(20)'}},{l:[2,3],v:{age:20}},{l:7,o:'Age = 20'}]}),
P(2,'Which loop is guaranteed to execute its body <b>at least once</b>?',['<code>while</code>','<code>for</code>','<code>do-while</code>','Enhanced <code>for</code>'],2,'do-while checks its condition <b>after</b> the body. (W02 · p.23, p.25)'),

B(2,'W02 · p.32 — Array Fundamentals','Array fundamentals',[
  'An <b>array</b> stores a <b>fixed number</b> of values of the <b>same type</b> under one variable name.',
  'Indexes start at <b>0</b>; for length n, valid indexes are <b>0 … n − 1</b>.',
  'Declare: <code>int[] marks;</code> &nbsp; Create: <code>marks = new int[5];</code>',
  'Combined: <code>int[] marks = {90, 85, 78};</code>',
  'The <code>length</code> field reports the number of elements: <code>marks.length</code>'],{sub:'Storing and processing multiple values of the same type.'}),
W(2,'W02 · p.32–34 — Arrays','Inside an array','arraybox',{sub:'<code>int[] marks = {90, 85, 78, 92};</code> — tap an index to read it, or modify an element.'}),
C(2,'W02 · p.33 — Create and Access an Array','Example · Create and access',
`public class ArrayExample {
    public static void main(String[] args) {
        int[] marks = {90, 85, 78, 92};

        System.out.println("First = " + marks[0]);
        System.out.println("Third = " + marks[2]);
        System.out.println("Length = " + marks.length);
    }
}`,'First = 90\nThird = 78\nLength = 4','<code>marks[0]</code> is the <b>first</b> element and <code>marks[2]</code> the <b>third</b>.'),
C(2,'W02 · p.34 — Modify Array Elements','Example · Modify elements',
`public class ModifyArrayExample {
    public static void main(String[] args) {
        int[] values = {10, 20, 30};

        values[1] = 25;

        System.out.println(values[0]);
        System.out.println(values[1]);
        System.out.println(values[2]);
    }
}`,'10\n25\n30','Elements are changed by index: the <b>second</b> element is updated from 20 to 25.'),
C(2,'W02 · p.35 — Loop Through an Array','Example · Loop through an array',
`public class ArrayLoopExample {
    public static void main(String[] args) {
        int[] marks = {90, 85, 78, 92};

        for (int i = 0; i < marks.length; i++) {
            System.out.println(
                "marks[" + i + "] = " + marks[i]);
        }
    }
}`,'marks[0] = 90\nmarks[1] = 85\nmarks[2] = 78\nmarks[3] = 92','Use a standard for loop when the <b>index</b> is needed. <code>i &lt; marks.length</code> keeps every access valid.'),
C(2,'W02 · p.36 — Enhanced for Loop','Example · Enhanced for (for-each)',
`public class ForEachExample {
    public static void main(String[] args) {
        String[] languages =
            {"Java", "Python", "C++"};

        for (String language : languages) {
            System.out.println(language);
        }
    }
}`,'Java\nPython\nC++','Reads each element directly <b>without an index</b> — simple when every value must be processed and the index is not required.'),
C(2,'W02 · p.37 — Sum and Average of an Array','Example · Sum and average',
`public class AverageExample {
    public static void main(String[] args) {
        int[] marks = {80, 90, 70, 100};
        int sum = 0;

        for (int mark : marks) {
            sum += mark;
        }

        double average =
            (double) sum / marks.length;

        System.out.println("Sum = " + sum);
        System.out.println("Average = " + average);
    }
}`,'Sum = 340\nAverage = 85.0','Combines variables, a loop, arithmetic and an array: accumulate the total, then compute the average as a <code>double</code>.',{trace:sumTrace()}),
C(2,'W02 · p.38 — Two-Dimensional Array','Example · Two-dimensional array',
`public class MatrixExample {
    public static void main(String[] args) {
        int[][] matrix = {
            {1, 2, 3},
            {4, 5, 6}
        };

        for (int row = 0; row < matrix.length; row++) {
            for (int col = 0;
                 col < matrix[row].length; col++) {
                System.out.print(
                    matrix[row][col] + " ");
            }
            System.out.println();
        }
    }
}`,'1 2 3 \n4 5 6 ','A 2D array represents <b>rows and columns</b>. Two nested loops visit every element with <code>matrix[row][col]</code>.'),
C(2,'W02 · p.40 — Mini Program: Find the Highest Mark','Mini program · Highest mark',
`public class HighestMark {
    public static void main(String[] args) {
        int[] marks = {72, 88, 91, 65, 84};
        int highest = marks[0];
        for (int mark : marks) {
            if (mark > highest) {
                highest = mark;
            }
        }

        System.out.println(
            "Highest mark = " + highest);
    }
}`,'Highest mark = 91','Scans the array and keeps the largest value found so far: arrays, variables, a loop, an if statement and assignment.',{trace:highTrace()}),
C(2,'W02 · p.41 — Mini Program: Count Pass and Fail','Mini program · Count pass and fail',
`public class PassFailCounter {
    public static void main(String[] args) {
        int[] marks = {45, 67, 81, 39, 50};
        int pass = 0;
        int fail = 0;

        for (int mark : marks) {
            if (mark >= 50) {
                pass++;
            } else {
                fail++;
            }
        }

        System.out.println("Pass = " + pass);
        System.out.println("Fail = " + fail);
    }
}`,'Pass = 3\nFail = 2','The if-else classifies each mark and increments the matching counter. Note: 50 counts as a pass (<code>&gt;=</code>).'),
B(2,'W02 · p.42 — Summary','Week 02 · Summary',[
  'Variables store values; data types determine what kinds of values can be stored.',
  'Operators build expressions for calculations, comparisons, logic, assignment, and bit-level operations.',
  'Conditional statements allow programs to make decisions.',
  'Loops repeat code efficiently; branching statements alter normal control flow.',
  'Arrays store multiple values of the same type and are commonly processed using loops.',
  'These concepts form the foundation for classes, objects, methods, encapsulation, and inheritance.'],{dense:true}),

/* ======================= WEEK 03 ======================= */
{t:'section', w:3, title:'Classes, Objects<br>and Methods I', outline:['Class','Object','Attributes','Methods','Access specifiers','this'], src:'W03 · p.1–3 — Cover, Learning Outcomes, Main Concepts’ Map'},
B(3,'W03 · p.2 — Learning Outcomes','Learning outcomes',[
  'Explain how a Java <b>class</b> defines a programmer-created type and how <b>objects</b> are instances of that type.',
  'Identify suitable <b>attributes</b> and <b>methods</b> from a problem description.',
  'Create multiple objects with <code>new</code> and access permitted members using the <b>dot operator</b>.',
  'Write methods with <b>parameters</b> and <b>return values</b>.',
  'Use <code>public</code>, <code>private</code>, <code>protected</code>, and package/default access appropriately.'],{dense:true}),
B(3,'W03 · p.3 — Main Concepts’ Map','The concept map',[
  '<b>Class</b> → describes the available data and behavior of a group of objects.',
  '<b>Object</b> → an instance created from a class.',
  '<b>Attributes</b> → values that describe the current state of an object.',
  '<b>Methods</b> → operations that an object can perform.',
  '<b>Access specifiers</b> → access-control specification for class members.',
  '<code>this</code> → refers to the current object inside an instance method.'],{dense:true}),
B(3,'W03 · p.4 — Why Do We Need Classes?','Why do we need classes?',[
  'Large programs contain many related pieces of data and behavior.',
  'A class groups related data and operations into a <b>meaningful type</b>.',
  'Instead of separate variables such as <code>Student_Name</code> and <code>Student_ID</code>, we model a <code>StudentProfile</code> object.',
  'Classes improve <b>organization, reuse, readability, and maintenance</b>.',
  'Once a class is defined, <b>many independent objects</b> can be created from it.']),
W(3,'W03 · p.5 — Visual Example: One Design, Many Objects','One design, many objects','blueprint',{sub:'Press <b>new StudentProfile()</b> — same design, different object state.'}),
B(3,'W03 · p.6 — Basic Java Class Structure','Basic class structure',[
  'Use the <code>class</code> keyword followed by the class name.',
  'The class body is placed between <code>{</code> and <code>}</code>.',
  'Attributes and methods are both declared <b>inside</b> the class body.',
  'Class names normally use <b>PascalCase</b>: <code>StudentProfile</code>, <code>CourseEnrollment</code>, <code>StudentAttendance</code>.',
  'Defining a class does <b>not</b> automatically create an object.']),
C(3,'W03 · p.7 — Example 1: A Simple StudentProfile Class','Example 1 · A simple class',
`class StudentProfile {

    String name;
    int gpa;
    boolean active;
}`,'(no output — a class definition alone does not run or create objects)','The class declares three attributes: <code>name</code>, <code>gpa</code>, <code>active</code>. No object exists yet.',{fix:'Slide’s explanation text referred to a “movie” class (copy error); corrected here',cfs:40}),
B(3,'W03 · p.8 — Choosing Good Attributes','Choosing good attributes',[
  'Attributes should describe <b>important properties</b> of the object.',
  'For <code>CourseEnrollment</code>: <code>courseName</code>, <code>studentId</code>, <code>creditHours</code>.',
  'Use a <b>suitable Java data type</b> for each attribute.',
  '<b>Avoid</b> storing information that does not belong to the object.'],{fix:'Other attribute lists on this slide (e.g. calories, trackingNumber, weight) do not match their classes — omitted'}),
W(3,'W03 · p.9 — State Changes Over Time','State changes over time','statetime',{sub:'The object is the same; its attribute value changes as the program runs.',fix:'Slide label “Afternoavailable” read as “Afternoon”'}),
B(3,'W03 · p.10 — What Is an Object?','What is an object?',[
  'Objects are the actual instances that exist <b>while the program runs</b>.',
  'An object is an <b>instance</b> created from a class.',
  '<b>Identity</b> — any object can be distinguished from another.',
  '<b>State</b> — the current values of its attributes.',
  '<b>Behavior</b> — the methods it can execute.',
  'A class describes what objects will contain; <b>each object stores its own values</b>.'],{dense:true}),
C(3,'W03 · p.11 — Example 2: Creating an Object','Example 2 · Creating an object',
`class CourseEnrollment {
    String courseName;
    int studentId;
    double creditHours;
}

public class Demo {
    public static void main(String[] args) {
        CourseEnrollment enrollment1 = new CourseEnrollment();

        enrollment1.courseName = "Object Oriented Programming";
        enrollment1.studentId = 12;
        enrollment1.creditHours = 4.5;

        System.out.println(enrollment1.courseName);
    }
}`,'Object Oriented Programming','<code>new CourseEnrollment()</code> creates the object; <code>enrollment1</code> stores a <b>reference</b> to it.',{wide:true}),
B(3,'W03 · p.12 — Understanding the Creation Statement','Understanding the creation statement',[
  '<code>CourseEnrollment enrollment1;</code> declares a <b>reference variable</b>.',
  '<code>new CourseEnrollment()</code> creates a <b>new object</b>.',
  '<code>CourseEnrollment enrollment1 = new CourseEnrollment();</code> combines both in one statement.',
  'The reference variable and the object are <b>not the same thing</b>.',
  'The reference allows the program to reach the object and use its accessible members.']),
W(3,'W03 · p.13 — Visualizing an Object Reference','Visualizing an object reference','reference',{sub:'enrollment1 points to the object in memory.'}),
C(3,'W03 · p.14 — Example 3: Two Objects from One Class','Example 3 · Two objects, one class',
`class CourseSection {
    String sectionName;
    double capacity;
}

public class Demo {
  public static void main(String[] args) {
    CourseSection section1 = new CourseSection();
    CourseSection section2 = new CourseSection();

    section1.sectionName = "OOP Section A";
    section1.capacity = 22.5;

    section2.sectionName = "OOP Section B";
    section2.capacity = 18.0;

    System.out.println(section1.sectionName + ": " + section1.capacity);
    System.out.println(section2.sectionName + ": " + section2.capacity);
  }
}`,'OOP Section A: 22.5\nOOP Section B: 18.0','section1 and section2 are <b>separate objects</b>. Changing one section’s state does not change the other.',{wide:true,fix:'Slide text said “sensor”; corrected to “section”'}),
B(3,'W03 · p.15 — The Dot Operator','The dot operator',[
  'Use <code>reference.member</code> to access an accessible attribute or method.',
  'Attributes: <code>ticket.creditHours</code>, <code>sensor.capacity</code>, <code>lamp.active</code>, <code>student.gpa</code>.',
  'Methods: <code>wallet.deposit(20)</code>, <code>player.play()</code>, <code>attendance.addMinutes(30)</code>.',
  'The reference (<b>left</b> of the dot) selects the object; the member name (<b>right</b> of the dot) selects what to use.']),
C(3,'W03 · p.16 — Example 4: Updating Object State','Example 4 · Updating object state',
`class StudentAttendance {
    int attendanceCount;
}

public class Demo {
    public static void main(String[] args) {
        StudentAttendance std = new StudentAttendance();

        std.attendanceCount = 30;
        System.out.println(std.attendanceCount);

        std.attendanceCount = 60;
        System.out.println(std.attendanceCount);
    }
}`,'30\n60','The <b>same object</b> remains in use, but its state changes from 30 to 60.',{fix:'Slide text said “studyHours”; the field is attendanceCount',
trace:[{l:7,v:{'std.attendanceCount':0}},{l:9,v:{'std.attendanceCount':30}},{l:10,o:'30'},{l:12,v:{'std.attendanceCount':60}},{l:13,o:'60'}]}),
CMP(3,'W03 · p.17 — Attributes vs. Methods','Attributes vs. methods',
  {title:'Attributes',pts:['Store object <b>data</b>.','Usually nouns or descriptive values.','e.g. <code>tuitionBalance</code>, <code>title</code>, <code>yearLevel</code>, <code>batteryLevel</code>.','Have a data type.','Can change while the program runs.']},
  {title:'Methods',pts:['Perform <b>actions</b> or calculations.','e.g. <code>deposit()</code>, <code>play()</code>, <code>accelerate()</code>, <code>charge()</code>.','Can receive parameters.','Can return a result.']}),
W(3,'W03 · p.18 — Method Anatomy','Method anatomy','anatomy',{sub:'Tap each part of <code>public double calculateFare(int z)</code>.'}),
C(3,'W03 · p.19 — Example 5: Coffee Order Method','Example 5 · A method changes state',
`class CoffeeOrder {
    int cups;

    void addCup() {
        cups++;
        System.out.println("Cup added");
    }
}

public class Demo {
    public static void main(String[] args) {
        CoffeeOrder order = new CoffeeOrder();
        order.addCup();
        order.addCup();
        System.out.println("Cups = " + order.cups);
    }
}`,'Cup added\nCup added\nCups = 2','A simple non-university example: calling a method changes the object’s state.',
{trace:[{l:12,v:{'order.cups':0}},{l:13,v:{call:'order.addCup()'}},{l:5,v:{'order.cups':1}},{l:6,o:'Cup added'},{l:14,v:{call:'order.addCup()'}},{l:5,v:{'order.cups':2}},{l:6,o:'Cup added'},{l:15,o:'Cups = 2'}]}),
C(3,'W03 · p.20 — Example 6: A Method with a Parameter','Example 6 · A parameter',
`class StudentRecord {
    int mark;

    void setMark(int newMark) {
        mark = newMark;
    }
}

public class Demo {
    public static void main(String[] args) {
        StudentRecord record = new StudentRecord();

        record.setMark(65);
        System.out.println("Mark = " + record.mark);
    }
}`,'Mark = 65','The parameter <code>newMark</code> receives the value 65 from the method call.'),
C(3,'W03 · p.21 — Example 7: Method with Two Parameters','Example 7 · Two parameters + return',
`class CourseResults {
    int courseworkMark;
    int examMark;

    void setMarks(int home, int away) {
        courseworkMark = home;
        examMark = away;
    }

    int totalMark() {
        return courseworkMark + examMark;
    }
}

public class Demo {
    public static void main(String[] args) {
        CourseResults board = new CourseResults();
        board.setMarks(3, 2);

        System.out.println(board.totalMark());
    }
}`,'5','One method <b>updates</b> the state; another <b>calculates and returns</b> information from that state.'),
C(3,'W03 · p.22 — Example 8: A Method that Returns a Value','Example 8 · Returning a value',
`class CourseFee {
    double creditHours;
    double feePerCredit;

    double calculateFee() {
        return creditHours * feePerCredit;
    }
}

public class Demo {
    public static void main(String[] args) {
        CourseFee fee = new CourseFee();
        fee.creditHours = 3.5;
        fee.feePerCredit = 1.2;

        System.out.println("Fee = " + fee.calculateFee());
    }
}`,'Fee = 4.2','The method calculates a value from the object’s <b>own attributes</b> and returns the result.'),
C(3,'W03 · p.23 — Example 9: Method with Validation','Example 9 · Validation protects state',
`class StudentProgress {
    int completedCredits;

    void addCredits(int amount) {
        if (amount > 0) {
            completedCredits = completedCredits + amount;
        }
    }
}

public class Demo {
    public static void main(String[] args) {
        StudentProgress progress = new StudentProgress();
        progress.addCredits(30);
        progress.addCredits(-3);
        System.out.println("Completed credits = " + progress.completedCredits);
    }
}`,'Completed credits = 30','The method <b>ignores invalid negative input</b>. Methods can protect object state by checking values.',{wide:true,
trace:[{l:13,v:{completedCredits:0}},{l:14,v:{amount:30}},{l:[5,6],v:{'amount > 0':'true',completedCredits:30}},{l:15,v:{amount:-3}},{l:5,v:{'amount > 0':'false'}},{l:16,o:'Completed credits = 30'}]}),
B(3,'W03 · p.24 — Designing Useful Methods','Designing useful methods',[
  'Give each method a <b>clear responsibility</b>.',
  'Use actionable names: <code>addItem()</code>, <code>calculateTotal()</code>, <code>startTimer()</code>, <code>stopTimer()</code>.',
  'Use <b>parameters</b> when the caller needs to provide information.',
  '<b>Return a value</b> when the caller needs a result.',
  'Keep repeated calculations <b>inside the class</b> instead of duplicating them in <code>main()</code>.',
  '<b>Validate</b> values when invalid input could create an impossible state.'],{dense:true}),
C(3,'W03 · p.25 — Example 10: Methods Working Together','Example 10 · Methods working together',
`class StudyPlan {
    int studyHours;

    void addStudyHours(int hours) {
        if (hours > 0) {
            studyHours += hours;
        }
    }

    boolean reachedWeeklyGoal() {
        return studyHours >= 12;
    }
}

public class Demo {
    public static void main(String[] args) {
        StudyPlan plan = new StudyPlan();
        plan.addStudyHours(5);
        plan.addStudyHours(8);
        System.out.println("Study hours = " + plan.studyHours);
        System.out.println("Goal reached = " + plan.reachedWeeklyGoal());
    }
}`,'Study hours = 13\nGoal reached = true','One method updates the state; another <b>answers a question</b> about that state (13 ≥ 12 → true).',{wide:true}),
B(3,'W03 · p.26 — Why do we need Access Control?','Why access control?',[
  'Direct access to every field makes it easy to place an object in an <b>invalid state</b>.',
  'Access specifiers define <b>visibility boundaries</b>.',
  '<code>private</code> hides implementation details inside the class.',
  '<code>public</code> exposes operations intended for other classes.',
  '<code>protected</code> and package/default support controlled sharing in inheritance or package designs.',
  'Good access control supports <b>encapsulation</b> and secure coding.'],{dense:true}),
{t:'table', w:3, src:'W03 · p.27 — Java Access Specifiers', title:'Java access specifiers', head:['Specifier','Same class','Same package','Subclass','Other package'],
 rows:[['public','Yes','Yes','Yes','Yes'],['protected','Yes','Yes','Yes*','Limited*'],['(default)','Yes','Yes','No','No'],['private','Yes','No','No','No']],
 foot:'<b>*</b> protected also has special subclass access rules across packages. &nbsp;Tap a row to focus it.'},
B(3,'W03 · p.28 — public: The Intended Interface','public — the intended interface',[
  'A public member can be used by other classes when the containing class is accessible.',
  'Public methods commonly form the <b>visible interface</b> of an object.',
  'Examples: <code>withdraw()</code>, <code>printReceipt()</code>, <code>start()</code>, <code>getStatus()</code>.',
  'Making a <b>field</b> public is possible, but it often gives callers too much control.',
  'Prefer public <b>behavior</b> with controlled access to internal data.']),
B(3,'W03 · p.29 — private: Protect Internal State','private — protect internal state',[
  'A private member can be accessed <b>only from inside the same class</b>.',
  'Private fields prevent external code from changing data directly.',
  'The class can provide <b>public methods that validate</b> and manage changes.',
  'Common for attributes such as <code>tuitionBalance</code>, <code>pinAttempts</code>, <code>batteryLevel</code>, <code>stockQuantity</code>.',
  'Private fields are central to basic <b>encapsulation</b>.']),
C(3,'W03 · p.30 — Example 11: private Field with Controlled public Method','Example 11 · private field, public method',
`class StudentAccount {
    private double tuitionBalance;

    public void addPayment(double amount) {
        if (amount > 0) {
            tuitionBalance += amount;
        }
    }

    public void showTuitionBalance() {
        System.out.println("Tuition balance = " + tuitionBalance);
    }
}

public class Demo {
    public static void main(String[] args) {
        StudentAccount account = new StudentAccount();
        account.addPayment(25);
        account.showTuitionBalance();
    }
}`,'Tuition balance = 25.0','External code cannot directly change <code>tuitionBalance</code>. The <b>public method controls</b> how money is added.',{wide:true}),
CMP(3,'W03 · p.31 — protected and Package/Default Access','protected and package/default',
  {title:'protected',pts:['Accessible inside the same package.','Also designed to support <b>subclass</b> access.','Especially useful once inheritance is introduced.','Use deliberately — not as a replacement for public/private design.']},
  {title:'package / default',pts:['Used when <b>no access keyword</b> is written.','Accessible to other classes in the <b>same package</b>.','Not accessible from unrelated classes in another package.','Useful for implementation details shared only within a package.']}),
W(3,'W03 · p.32 — Encapsulation: A Simple Picture','Encapsulation, live','encap',{sub:'Outside code must use the public operation — try both doors.'}),
B(3,'W03 · p.33 — What Does this Refer To?','What does <code>this</code> refer to?',[
  '<code>this</code> is a reference to the object that <b>received the current method call</b>.',
  'Inside an instance method, <code>this</code> can access the current object’s fields and methods.',
  'When names are different, <code>this</code> may be optional.',
  'When a parameter has the <b>same name</b> as a field, <code>this</code> clearly identifies the field.',
  'Example: <code>this.yearLevel = yearLevel;</code>']),
W(3,'W03 · p.34–35 — Examples 12 & 13: this','Name conflict: with and without <code>this</code>','thisdemo',{sub:'Toggle the assignment and run <code>f.setYearLevel(3)</code>.',fix:'Slide typo “paraattendance” read as “parameter”'}),
P(3,'<code>void setYearLevel(int yearLevel) { yearLevel = yearLevel; }</code> — after <code>f.setYearLevel(3)</code>, what is <code>f.yearLevel</code>?',['<code>3</code>','<code>0</code>','<code>null</code>','Compile error'],1,'The parameter is assigned to itself; the field keeps its default value 0. Writing <code>this.yearLevel = yearLevel;</code> fixes it. (W03 · p.34–35)'),
B(3,'W03 · p.36 — Summary','Week 03 · Summary',[
  'A class defines a reusable type; objects are individual instances.',
  'Attributes store object state; methods implement object behavior.',
  '<code>new</code> creates an object, and the dot operator selects accessible members.',
  'Methods can receive parameters, return values, validate data, and update state.',
  'Access specifiers control visibility and support encapsulation.',
  '<code>this</code> refers to the current object and resolves field/parameter naming conflicts.'],{dense:true}),

/* ======================= WEEK 04 ======================= */
{t:'section', w:4, title:'Classes, Objects<br>and Methods II', outline:['Part 1 · Constructors','Part 2 · Method overloading','Part 3 · static','Part 4 · Garbage collection','Part 5 · finalize() (legacy)'], src:'W04 · p.1–3 — Cover, Learning Outcomes, Outline'},
B(4,'W04 · p.2 — Learning Outcomes','Learning outcomes',[
  'Explain why <b>constructors</b> are used when objects are created.',
  'Write default-style and <b>parameterized</b> constructors.',
  'Use <b>constructor overloading</b> to provide multiple ways to initialize an object.',
  'Use <b>method overloading</b> for the same operation with different parameter lists.',
  'Explain class-level data and behavior using <code>static</code>.',
  'Describe automatic <b>garbage collection</b>; recognize <code>finalize()</code> as deprecated legacy.'],{dense:true}),
B(4,'W04 · p.4 — Why Constructors?','Part 1 · Why constructors?',[
  'Objects often need meaningful values <b>immediately</b> after creation.',
  'Without initialization, fields receive Java default values such as <code>0</code>, <code>false</code>, or <code>null</code>.',
  'A constructor runs <b>automatically</b> when <code>new</code> creates an object.',
  'It can assign initial values, validate inputs, and establish a <b>valid starting state</b>.',
  'The constructor’s name <b>must match the class name</b>.',
  'A constructor has <b>no return type — not even void</b>.'],{dense:true}),
W(4,'W04 · p.5 — Object Creation and Constructor Execution','Object creation, step by step','ctorflow',{sub:'<code>Student s = new Student(101, "Maha");</code> — the constructor executes automatically during object creation.'}),
B(4,'W04 · p.6 — Constructor Syntax','Constructor syntax & default values',[
  'Constructor name = class name. <b>No return type</b> is written. Parameters are optional.',
  'The body can assign fields and perform validation: <code>public Student(int id, String name) { … }</code>',
  'Constructors are called with <code>new</code>, not like ordinary methods.',
  'Default field values: <code>int</code> → <b>0</b>, <code>double</code> → <b>0.0</b>, <code>boolean</code> → <b>false</b>, <code>String</code> → <b>null</b>.',
  'A constructor replaces these defaults with meaningful values — reducing the chance of using an incomplete object.'],{dense:true}),
C(4,'W04 · p.7 — Example 1: Simple Constructor','Example 1 · No-argument constructor',
`class Student {
    int id;
    String name;

    Student() {
        id = 100;
        name = "New Student";
    }
}

public class Demo {
    public static void main(String[] args) {
        Student s = new Student();
        System.out.println(s.id);
        System.out.println(s.name);
    }
}`,'100\nNew Student','The no-argument constructor assigns initial values <b>before</b> the object is used.',
{trace:[{l:13,v:{'s.id':0,'s.name':'null'}},{l:[5,6],v:{'s.id':100}},{l:7,v:{'s.name':'"New Student"'}},{l:14,o:'100'},{l:15,o:'New Student'}]}),
C(4,'W04 · p.8 — Example 2: Parameterized Constructor','Example 2 · Parameterized constructor',
`class Student {
    int id;
    String name;

    Student(int studentId, String studentName) {
        id = studentId;
        name = studentName;
    }
}

public class Demo {
    public static void main(String[] args) {
        Student s = new Student(2026, "Aisha");

        System.out.println(s.id + " - " + s.name);
    }
}`,'2026 - Aisha','Constructor parameters allow each Student object to <b>start with different data</b>.'),
C(4,'W04 · p.9 — Example 3: Constructor Using this','Example 3 · Constructor using this',
`class Course {
    String code;
    String title;

    Course(String code, String title) {
        this.code = code;
        this.title = title;
    }

    void printCourse() {
        System.out.println(code + " - " + title);
    }
}

public class Demo {
    public static void main(String[] args) {
        Course c = new Course("COMP220", "OOP");
        c.printCourse();
    }
}`,'COMP220 - OOP','<code>this.code</code> and <code>this.title</code> refer to the <b>fields</b> of the current Course object.'),
C(4,'W04 · p.10 — Example 4: Constructor Validation','Example 4 · Constructor validation',
`class CourseSection {
    int capacity;

    CourseSection(int capacity) {
        if (capacity >= 10) {
            this.capacity = capacity;
        } else {
            this.capacity = 10;
        }
    }
}

public class Demo {
    public static void main(String[] args) {
        CourseSection section = new CourseSection(5);
        System.out.println("Capacity = " + section.capacity);
    }
}`,'Capacity = 10','The constructor prevents an invalid starting capacity by applying a <b>minimum value</b>.',
{trace:[{l:15,v:{capacity:5}},{l:5,v:{'capacity >= 10':'false'}},{l:8,v:{'this.capacity':10}},{l:16,o:'Capacity = 10'}]}),
C(4,'W04 · p.11 — Example 5: Two Objects, Same Constructor','Example 5 · Two objects, same constructor',
`class Lecturer {
    String name;
    String department;

    Lecturer(String name, String department) {
        this.name = name;
        this.department = department;
    }
}

public class Demo {
    public static void main(String[] args) {
        Lecturer l1 = new Lecturer("Dr. Ahmad", "Computing");
        Lecturer l2 = new Lecturer("Dr. Sara", "Engineering");

        System.out.println(l1.name + " - " + l1.department);
        System.out.println(l2.name + " - " + l2.department);
    }
}`,'Dr. Ahmad - Computing\nDr. Sara - Engineering','Each constructor call creates a <b>separate object</b> with its own initial state.',{wide:true}),
P(4,'Which statement about constructors is <b>true</b>?',['A constructor must return <code>void</code>','A constructor’s name must match the class name','A constructor is called like <code>s.Student()</code>','A constructor runs only if you call it explicitly'],1,'Constructors have the class’s name, no return type (not even void), and run automatically when <code>new</code> creates the object. (W04 · p.4, p.6)'),

B(4,'W04 · p.12 — What Is Method Overloading?','Part 2 · Method overloading',[
  'Multiple methods with the <b>same name</b> in one class.',
  'The <b>parameter list must be different</b> — by number, type, or order of parameters.',
  'The <b>return type alone</b> cannot distinguish overloaded methods.',
  'Java chooses the version at <b>compile time</b> from the arguments in the call.',
  'Useful when several operations have the same conceptual meaning.']),
CMP(4,'W04 · p.13 — Constructor vs. Method Overloading','Constructor vs. method overloading',
  {title:'Constructor overloading',pts:['Same <b>class</b> name.','Used during object creation.','No return type.','Called through <code>new</code>.','Different initialization options.']},
  {title:'Method overloading',pts:['Same <b>method</b> name.','Used after an object/class is available.','Has a return type or void.','Called by method invocation.','Different forms of one operation.']}),
W(4,'W04 · p.14 — Example 6: Method Overloading calculateGrade()','Overload resolver','overload',{sub:'Make a call — the compiler picks the version whose parameter list matches the arguments.',fix:'Slide used curly quotes “OOP” in code; straight quotes required to compile'}),
C(4,'W04 · p.14 — Example 6: Method Overloading calculateGrade()','Example 6 · calculateGrade() overloads',
`class GradeTool {
    double calculateGrade(double exam) {
        return exam;
    }

    void calculateGrade(String examName) {
        System.out.println(examName);
    }

    double calculateGrade(double coursework, double exam) {
        return coursework * 0.4 + exam * 0.6;
    }
}

public class Demo {
    public static void main(String[] args) {
        GradeTool g = new GradeTool();
        g.calculateGrade("OOP");
        System.out.println(g.calculateGrade(78));
        System.out.println(g.calculateGrade(80, 70));
    }
}`,'OOP\n78.0\n74.0','Two kinds of overloading here: by <b>parameter type</b> (double vs String) and by <b>number</b> of parameters.',{wide:true}),
C(4,'W04 · p.15 — Example 7: Constructor Overloading','Example 7 · Constructor overloading',
`class Course {
    String code;
    int credits;

    Course(String code) {
        this.code = code;
        credits = 3;
    }

    Course(String code, int credits) {
        this.code = code;
        this.credits = credits;
    }
}

public class Demo {
    public static void main(String[] args) {
        Course c1 = new Course("COMP220");
        Course c2 = new Course("COMP310", 4);

        System.out.println(c1.code + ": " + c1.credits);
        System.out.println(c2.code + ": " + c2.credits);
    }
}`,'COMP220: 3\nCOMP310: 4','The one-argument constructor applies a <b>default of 3 credits</b>; the other accepts an explicit value.'),
C(4,'W04 · p.16 — Example 8: Coffee Example — Overloaded order()','Example 8 · Overloaded order()',
`class CoffeeShop {

    void order(String type) {
        System.out.println(type);
    }

    void order(String type, int cups) {
        System.out.println(cups + " x " + type);
    }
}

public class Demo {
    public static void main(String[] args) {
        CoffeeShop shop = new CoffeeShop();
        shop.order("Latte");
        shop.order("Espresso", 2);
    }
}`,'Latte\n2 x Espresso','The same operation with <b>one or two</b> parameters.'),

B(4,'W04 · p.17 — Instance Members vs. static Members','Part 3 · Instance vs. static members',[
  '<b>Instance fields</b> belong to individual objects — each Student has its own id and name.',
  'A <b>static field</b> is <b>shared by all objects</b> of the class.',
  'A <b>static method</b> is associated with the class.',
  'Static members are commonly accessed using <code>ClassName.member</code>.',
  'Use static when the information or behavior logically belongs to the <b>class as a whole</b>.']),
W(4,'W04 · p.18–19 — Visualizing Shared static Data','One shared class variable','staticdemo',{sub:'Create students. Each gets its own id and name — but all share <code>Student.totalStudents</code>.'}),
C(4,'W04 · p.19 — Example 9: static Student Counter','Example 9 · static counter',
`class Student {
    static int totalStudents = 0;
    String name;
    int id;

    Student(int id, String name) {
         this.id = id;
         this.name = name;
         totalStudents++;
    }
}

public class Demo {
    public static void main(String[] args) {
        new Student(111,"Ahmad");
        new Student(222,"Sara");
        new Student(333,"Ali");

        System.out.println(Student.totalStudents);
    }
}`,'3','All Student objects <b>share one</b> <code>totalStudents</code> field, so each constructor call increments the same value.',
{trace:[{l:2,v:{'Student.totalStudents':0}},{l:15,v:{'new object':'Ahmad'}},{l:9,v:{'Student.totalStudents':1}},{l:16,v:{'new object':'Sara'}},{l:9,v:{'Student.totalStudents':2}},{l:17,v:{'new object':'Ali'}},{l:9,v:{'Student.totalStudents':3}},{l:19,o:'3'}]}),
C(4,'W04 · p.20 — Example 10: static University Name','Example 10 · static university name',
`class Student {
    static String university = "National University";
    String name;

    Student(String name) {
        this.name = name;
    }
    void printInfo() {
        System.out.println(name + " - " + university);
    }
}

public class Demo {
    public static void main(String[] args) {
        Student s1 = new Student("Aisha");
        Student s2 = new Student("Omar");

        s1.printInfo();
        s2.printInfo();
    }
}`,'Aisha - National University\nOmar - National University','The university name is shared because it is the <b>same class-level value</b> for all Student objects.'),

B(4,'W04 · p.21 — Why Garbage Collection?','Part 4 · Garbage collection',[
  'Objects are created in memory while a Java program runs; eventually some are no longer needed.',
  'Java uses <b>automatic garbage collection</b> to reclaim memory from <b>unreachable</b> objects.',
  'The programmer does <b>not</b> manually free ordinary Java objects.',
  'Garbage-collection timing is controlled by the <b>JVM</b>.',
  'Becoming <b>eligible</b> for collection does not mean the object is collected immediately.',
  '<code>System.gc()</code> asks the JVM to consider running GC — the JVM is <b>not required</b> to collect immediately.'],{dense:true}),
W(4,'W04 · p.22–23 — When Does an Object Become Eligible?','When does an object become eligible?','gcdemo',{sub:'No live reference → eligible for garbage collection.'}),
C(4,'W04 · p.23 — Example 11: Object Becomes Unreachable','Example 11 · Object becomes unreachable',
`class Student {
    String name;

    Student(String name) {
        this.name = name;
    }
}

public class Demo {
    public static void main(String[] args) {
        Student s = new Student("Maha");
        System.out.println(s.name);

        s = null;
    }
}`,'Maha','After <code>s = null</code>, the object <b>may become eligible</b> for garbage collection if no other reference points to it.'),
B(4,'W04 · p.24 — What Was finalize()?','Part 5 · finalize() — a legacy concept',[
  'Historically, <code>Object.finalize()</code> could be overridden and <i>might</i> be called before an object was reclaimed.',
  'It was intended as a <b>last-chance cleanup</b> mechanism.',
  'Its execution timing was <b>unpredictable</b> — it might <b>never run</b> before the program terminates.',
  'Because of reliability, performance, and security concerns, finalization was <b>deprecated</b>, and later <b>deprecated for removal</b>.',
  'Treat it as a legacy concept, <b>not</b> a recommended modern technique.'],{dense:true}),
C(4,'W04 · p.25 — Example 12: Legacy finalize() Illustration','Example 12 · Legacy finalize()',
`class LegacyStudent {
    String name;

    LegacyStudent(String name) {
        this.name = name;
    }

    @Override
    protected void finalize() throws Throwable {
        System.out.println("finalize called for " + name);
    }
}

public class Demo {
    public static void main(String[] args) {
        LegacyStudent s = new LegacyStudent("Ali");
        s = null;

        System.out.println("Object is now unreachable");
    }
}`,'Object is now unreachable\n(finalize output is NOT guaranteed)','Only the ordinary print is guaranteed. A finalize() message must <b>never</b> be presented as guaranteed output.'),
P(4,'After <code>s = null;</code> the old Student object has no other references. What is guaranteed?',['It is deleted immediately','<code>finalize()</code> will print a message','It becomes eligible for garbage collection','<code>System.gc()</code> must be called to free it'],2,'Unreachable objects become <b>eligible</b>; timing is decided by the JVM and finalize() is not guaranteed to run. (W04 · p.21–25)'),
B(4,'W04 · p.26 — Summary','Week 04 · Summary',[
  'Constructors establish an object’s initial state and run during object creation.',
  'Constructor overloading provides multiple valid ways to initialize objects.',
  'Method overloading uses one method name with different parameter lists.',
  '<code>static</code> members belong to the class and can be shared across objects.',
  'Garbage collection automatically reclaims memory from unreachable objects.',
  '<code>finalize()</code> is a legacy, deprecated concept and should not be relied upon.'],{dense:true}),
{t:'cover', w:4, kicker:'Quiz 1 · Ready?', title:'Questions &amp;<br><span class="acc-text">discussion.</span>', sub:'Next: practise with the Quiz 1 question bank, then sit the mock exam — 10 MCQs and 5 keyword-marked definitions.', meta:['W02 Programming Concepts','W03 Classes, Objects & Methods I','W04 Classes, Objects & Methods II'], src:'W02–W04 · closing slides'}
];

window.DECKS = window.DECKS || {};
window.DECKS.q1 = {slides};
})();
