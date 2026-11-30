/* Quiz 2 deck — W05, W06, W07. Every slide cites its lecture page (PDF page number). */
(function(){
const B = (w, src, title, pts, x={}) => Object.assign({t:'bullets', w, src, title, pts}, x);
const C = (w, src, title, code, out, exp, x={}) => Object.assign({t:'code', w, src, title, code, out, exp}, x);
const W = (w, src, title, widget, x={}) => Object.assign({t:'widget', w, src, title, widget}, x);
const P = (w, q, ops, a, why, x={}) => Object.assign({t:'poll', w, q, ops, a, why}, x);
const CMP = (w, src, title, a, b, x={}) => Object.assign({t:'compare', w, src, title, a, b}, x);

const slides = [
{t:'cover', w:5, kicker:'Object-Oriented Programming · Quiz 2 Revision', title:'Inherit. Contract.<br><span class="acc-text">Recover.</span>', sub:'Weeks 05 – 07 · Inheritance · Packages &amp; Interfaces · Exception Handling &amp; Multithreading', meta:['Dr. Hani Qusa — lecture source','CAT | NUST · Fall 2026/2027','Use → to build · O for overview'], src:'W05–W07 lecture slides'},

/* ======================= WEEK 05 ======================= */
{t:'section', w:5, title:'Inheritance', outline:['Part 1 · Fundamentals','Part 2 · Types of inheritance','Part 3 · super','Part 4 · final classes & methods','Part 5 · Method overriding'], src:'W05 · p.1–3 — Cover, Learning Outcomes, Topic Roadmap'},
B(5,'W05 · p.2 — Learning Outcomes','Learning outcomes',[
  'Explain inheritance and the relationship between a <b>superclass</b> and <b>subclass</b>.',
  'Create subclasses using the <code>extends</code> keyword.',
  'Distinguish <b>single, multilevel, and hierarchical</b> class inheritance supported by Java.',
  'Explain why Java classes do <b>not</b> support multiple inheritance of classes.',
  'Use <code>super</code> to access superclass constructors, methods, and fields.',
  'Use <code>final</code> to prevent inheritance; <b>override</b> inherited methods.'],{dense:true}),
B(5,'W05 · p.4 — Why Use Inheritance?','Part 1 · Why use inheritance?',[
  'Inheritance allows a new class to <b>reuse and specialize</b> accessible members of an existing class.',
  'Common features go in a more general <b>superclass</b>; a <b>subclass</b> reuses them instead of duplicating.',
  'The subclass can <b>add</b> new attributes and methods, and <b>override</b> inherited methods.',
  'Use inheritance for a genuine <b>“is-a”</b> relationship.',
  '<code>private</code> members belong to the superclass but <b>cannot be accessed directly</b> by the subclass.',
  '<b>Constructors are not inherited.</b> A class cannot extend two or more classes directly.'],{dense:true}),
W(5,'W05 · p.5 — A Simple University Example','A simple university example','unitree',{sub:'Both are Persons, but each adds specialized information. Declared with <code>class Student extends Person { … }</code>'}),
C(5,'W05 · p.6 — Example 1: First Inheritance Program','Example 1 · First inheritance program',
`class Person {
    String name;

    void showName() {
        System.out.println("Name: " + name);
    }
}

class Student extends Person {
    int studentId;

    void registerCourse() {
        System.out.println(name + " registered OOP");
    }
}

public class Demo {
    public static void main(String[] args) {
        Student s = new Student();
        s.name = "Maha";
        s.studentId = 101;
        s.showName();
        System.out.println("ID: " + s.studentId);
        s.registerCourse();
    }
}`,'Name: Maha\nID: 101\nMaha registered OOP','Student <b>inherits</b> the accessible <code>name</code> field and <code>showName()</code> from Person, then <b>adds</b> <code>studentId</code> and its own behavior.'),
C(5,'W05 · p.7 — Example 2: private Superclass Field','Example 2 · private superclass field',
`class Person {
    private String email;

    void setEmail(String email) {
        this.email = email;
    }

    void showEmail() {
        System.out.println(email);
    }
}

class Student extends Person {
}

public class Demo {
    public static void main(String[] args) {
        Student s = new Student();
        s.setEmail("student@nu.edu.om");
        s.showEmail();
    }
}`,'student@nu.edu.om','Student <b>cannot directly access</b> the private <code>email</code> field, but can use inherited accessible methods that manage it.'),
B(5,'W05 · p.8 — Types of Inheritance: Single','Part 2 · Single inheritance',[
  'Java class inheritance supports <b>single, multilevel, and hierarchical</b> patterns.',
  '<b>Single:</b> one subclass directly extends one superclass — e.g. <code>Student extends Person</code>.',
  'This is the simplest class inheritance relationship.',
  'The subclass reuses accessible superclass members and may add specialization.',
  'A Java class can directly extend <b>only one</b> class.']),
W(5,'W05 · p.8, 10, 12 — Types of Inheritance in Java','Types of inheritance in Java','inhtypes',{sub:'Switch between the patterns Java supports — and the one it does not for classes.'}),
C(5,'W05 · p.9 — Example 3: Single Inheritance','Example 3 · Single inheritance',
`class CourseMember {
    String courseCode = "COMP220";
}

class Student extends CourseMember {
    String name = "Noor";
}

public class Demo {
    public static void main(String[] args) {
        Student s = new Student();
        System.out.println(s.name);
        System.out.println(s.courseCode);
    }
}`,'Noor\nCOMP220','Student directly extends <b>one</b> superclass, CourseMember.'),
B(5,'W05 · p.10 — Multilevel Inheritance','Multilevel inheritance',[
  'A subclass can itself become a superclass for another class.',
  'Example chain: <code>Person → Student → PostgraduateStudent</code>.',
  'The lowest class can reuse accessible members from <b>all</b> classes above it.',
  'Keep chains understandable — very deep chains become difficult to maintain.']),
C(5,'W05 · p.11 — Example 4: Multilevel Inheritance','Example 4 · Multilevel inheritance',
`class Person {
    String name = "Sara";
}

class Student extends Person {
    int studentId = 220;
}

class PostgraduateStudent extends Student {
    String researchArea = "Cybersecurity";
}

public class Demo {
    public static void main(String[] args) {
        PostgraduateStudent p = new PostgraduateStudent();
        System.out.println(p.name);
        System.out.println(p.studentId);
        System.out.println(p.researchArea);
    }
}`,'Sara\n220\nCybersecurity','PostgraduateStudent receives accessible features through <b>both</b> the Student and Person levels.'),
B(5,'W05 · p.12 — Hierarchical Inheritance','Hierarchical inheritance',[
  '<b>Multiple subclasses</b> extend the <b>same</b> superclass.',
  'Example: Student and Lecturer both extend Person.',
  'Shared features remain in the superclass.',
  'Each subclass adds behavior relevant to its own role.',
  'This reduces duplication among related classes.']),
C(5,'W05 · p.13 — Example 6: Hierarchical Inheritance','Example 6 · Hierarchical inheritance',
`class Person {
    String university = "National University";
}

class Student extends Person {
    String role = "Student";
}

class Lecturer extends Person {
    String role = "Lecturer";
}

public class Demo {
    public static void main(String[] args) {
        Student s = new Student();
        Lecturer l = new Lecturer();

        System.out.println(s.role + " - " + s.university);
        System.out.println(l.role + " - " + l.university);
    }
}`,'Student - National University\nLecturer - National University','Student and Lecturer share the same superclass but provide their own role data.'),
B(5,'W05 · p.4 + Oracle Java Tutorials — Multiple Inheritance of State','Why no multiple inheritance of classes?',[
  'W05: <b>Java does not allow a class to extend two or more classes directly.</b> <code>class A extends B, C</code> does not compile.',
  'Oracle’s Java Tutorials give one reason: to avoid the issues of <b>multiple inheritance of state</b> — inheriting <b>fields</b> from multiple classes.',
  'Java still supports multiple inheritance of <b>type</b>: a class can <b>implement</b> several interfaces (see W06).'],{fix:'Learning outcome not explained on the slides — reason taken from Oracle, “Multiple Inheritance of State, Implementation, and Type”'}),
P(5,'<code>Person → Student → PostgraduateStudent</code> is an example of which inheritance type?',['Single','Multilevel','Hierarchical','Multiple'],1,'A subclass (Student) becomes the superclass of another class — a chain. (W05 · p.10–11)'),

B(5,'W05 · p.14 — Three Common Uses of super','Part 3 · Three uses of <code>super</code>',[
  '<code>super(...)</code> invokes a <b>superclass constructor</b>.',
  '<code>super.field</code> accesses an accessible superclass field <b>hidden</b> by a subclass field.',
  '<code>super.method()</code> invokes the <b>superclass implementation</b> of an overridden method.',
  'A <code>super(...)</code> call must be the <b>first statement</b> in a subclass constructor.',
  '<code>super</code> is used inside instance context — not as an independent object.']),
B(5,'W05 · p.14 — Constructor Execution Order','Constructor execution order',[
  'When a subclass object is created, <b>superclass construction occurs first</b>.',
  'If the subclass constructor does not explicitly call <code>super(...)</code>, Java may insert <code>super()</code> automatically.',
  'That automatic call requires an <b>accessible no-argument</b> superclass constructor.',
  'Initialization then continues in the subclass constructor.']),
C(5,'W05 · p.15 — Example 7: Calling a Superclass Constructor','Example 7 · super(name)',
`class Person {
    String name;

    Person(String name) {
        this.name = name;
    }
}

class Student extends Person {
    int id;

    Student(String name, int id) {
        super(name);
        this.id = id;
    }
}

public class Demo {
    public static void main(String[] args) {
        Student s = new Student("Huda", 310);
        System.out.println(s.name + " - " + s.id);
    }
}`,'Huda - 310','<code>super(name)</code> invokes Person’s constructor <b>before</b> the Student constructor finishes initialization.',
{trace:[{l:20,v:{call:'new Student("Huda", 310)'}},{l:[12,13],v:{name:'"Huda"',id:310}},{l:[4,5],v:{'s.name':'"Huda"'}},{l:14,v:{'s.id':310}},{l:21,o:'Huda - 310'}]}),
W(5,'W05 · p.16 — Example 10: Constructor Execution Order','Who is constructed first?','ctorchain',{sub:'Create a <code>Student</code> and watch the call stack: superclass construction happens first.'}),
C(5,'W05 · p.16 — Example 10: Constructor Execution Order','Example 10 · Order + super.field',
`class Person {
    String title = "Member";
    Person() {
        System.out.println("Person constructor");
    }
}

class Student extends Person {
    String title = "Lecturer";

    Student() {
        System.out.println("Student constructor");
    }
    void printTitles() {
        System.out.println(title);
        System.out.println(super.title);
    }
}

public class Demo {
    public static void main(String[] args) {
        Student s = new Student();
        s.printTitles();
    }
}`,'Person constructor\nStudent constructor\nLecturer\nMember','The superclass constructor runs first. Unqualified <code>title</code> selects the <b>subclass</b> field; <code>super.title</code> selects the <b>superclass</b> field.',
{trace:[{l:22,v:{call:'new Student()'}},{l:11,v:{note:'implicit super()'}},{l:[3,4],o:'Person constructor'},{l:12,o:'Student constructor'},{l:23,v:{call:'s.printTitles()'}},{l:15,o:'Lecturer'},{l:16,o:'Member'}]}),

B(5,'W05 · p.17 — final Class','Part 4 · final class',[
  '<code>final</code> can prevent further inheritance, or prevent an inherited method from being overridden.',
  'A <b>final class cannot be extended</b>: <code>final class UniversityPolicy { … }</code>',
  'Use final when the design should not allow subclass specialization.',
  'Extending a final class causes a <b>compile-time error</b> — checked by the compiler.',
  'A final class may still contain normal fields and methods, and can still be instantiated.'],{dense:true}),
W(5,'W05 · p.17–19 — final class & final method','Try to break the rules','finallock',{sub:'The compiler enforces <code>final</code>. Pick an attempt and compile it.'}),
C(5,'W05 · p.18 — Example 11: final Class','Example 11 · final class',
`final class UniversityPolicy {
    void showPolicy() {
        System.out.println("Academic integrity policy");
    }
}

/////////////////// NOT Allowed
//class DepartmentPolicy extends UniversityPolicy {
//}
///////////////////

public class Demo {
    public static void main(String[] args) {
        UniversityPolicy p = new UniversityPolicy();
        p.showPolicy();
    }
}`,'Academic integrity policy','The class can be <b>instantiated normally</b>, but another class cannot extend UniversityPolicy.'),
C(5,'W05 · p.19 — Example 12: final Method','Example 12 · final method',
`class Student {
    final void showUniversity() {
        System.out.println("National University");
    }
}

class PostgraduateStudent extends Student {
    void showResearch() {
        System.out.println("Research student");
    }
}

public class Demo {
    public static void main(String[] args) {
        PostgraduateStudent p = new PostgraduateStudent();
        p.showUniversity();
        p.showResearch();
    }
}`,'National University\nResearch student','A final method is <b>inherited and can be used</b>, but the subclass cannot override it.'),
CMP(5,'W05 · p.20 — final Class vs. final Method','final class vs. final method',
  {title:'final class',pts:['Prevents the class from being extended.','Closes the <b>entire class</b> to subclassing.','Objects of the class can still be created.','Useful when specialization should not be permitted.']},
  {title:'final method',pts:['Allows the class itself to be extended.','Prevents <b>only that method</b> from being overridden.','Other non-final methods may still be overridden.','Useful when one behavior must remain unchanged.']}),

B(5,'W05 · p.21 — What Is Method Overriding?','Part 5 · Method overriding',[
  'The subclass defines a method with the <b>same signature</b> as an inherited method.',
  'The subclass implementation is used for subclass objects.',
  'The return type must be <b>compatible</b> with Java overriding rules.',
  'The overriding method <b>cannot reduce access visibility</b>.',
  'Use <code>@Override</code> to let the compiler check your intention.',
  'Overriding supports <b>runtime polymorphic</b> behavior.'],{dense:true}),
B(5,'W05 · p.21 — Overriding Rules to Remember','Overriding rules to remember',[
  'Method <b>name and parameter list</b> must match the inherited method.',
  'Use <code>@Override</code> whenever possible.',
  'A <code>private</code> method is not overridden — it is not inherited as an accessible subclass method.',
  'A <code>final</code> method cannot be overridden.',
  '<code>static</code> methods are <b>hidden</b> rather than overridden in the runtime-polymorphism sense.',
  '<b>Constructors are never overridden.</b>'],{dense:true}),
C(5,'W05 · p.22 — Example 13: Basic Method Overriding','Example 13 · Basic overriding',
`class Person {
    void showRole() {
        System.out.println("University member");
    }
}

class Student extends Person {
    @Override
    void showRole() {
        System.out.println("Student");
    }
}

public class Demo {
    public static void main(String[] args) {
        Student s = new Student();
        s.showRole();
    }
}`,'Student','Student <b>replaces</b> the inherited <code>showRole()</code> behavior with a more specific implementation.'),
C(5,'W05 · p.23 — Example 15: Override and Reuse with super','Example 15 · Override and reuse with super',
`class Course {
    void showDetails() {
        System.out.println("Course details");
    }
}

class OnlineCourse extends Course {
    @Override
    void showDetails() {
        super.showDetails();
        System.out.println("Delivery: Online");
    }
}

public class Demo {
    public static void main(String[] args) {
        OnlineCourse c = new OnlineCourse();
        c.showDetails();
    }
}`,'Course details\nDelivery: Online','An override can <b>preserve</b> superclass behavior (<code>super.showDetails()</code>) and then add specialized behavior.',
{trace:[{l:17,v:{object:'OnlineCourse'}},{l:18},{l:9},{l:10},{l:[2,3],o:'Course details'},{l:11,o:'Delivery: Online'}]}),
W(5,'W05 · p.24 — Example 17: Two Subclasses Override Differently','Same call, different behavior','dispatch',{sub:'<code>accessPortal()</code> is called the same way — the object decides which version runs.'}),
C(5,'W05 · p.24 — Example 17: Two Subclasses Override Differently','Example 17 · Two subclasses override differently',
`class UniversityMember {
    void accessPortal() {
        System.out.println("General portal");
    }
}
class Student extends UniversityMember {
    @Override
    void accessPortal() {
        System.out.println("Student portal");
    }
}

class Lecturer extends UniversityMember {
    @Override
    void accessPortal() {
        System.out.println("Lecturer portal");
    }
}

public class Demo {
    public static void main(String[] args) {
        new Student().accessPortal();
        new Lecturer().accessPortal();
    }
}`,'Student portal\nLecturer portal','Different subclasses can specialize the <b>same inherited operation</b> in different ways.'),
CMP(5,'W05 · p.25 — Overloading vs. Overriding','Overloading vs. overriding',
  {title:'Overloading',pts:['Usually within the same class.','Same method name.','<b>Different</b> parameter lists.','Selected from arguments at <b>compile time</b>.','No inheritance is required.']},
  {title:'Overriding',pts:['<b>Requires inheritance.</b>','<b>Same</b> method signature.','Subclass provides a new implementation.','Relevant to <b>runtime</b> polymorphism.','<code>@Override</code> is recommended.']}),
C(5,'W05 · p.26 — Example 20: Integrated University Example','Example 20 · Everything together',
`class Person {
    String name;

    Person(String name) {
        this.name = name;
    }

    void showInfo() {
        System.out.println("Name: " + name);
    }
}

class Student extends Person {
    int id;

    Student(String name, int id) {
        super(name);
        this.id = id;
    }

    @Override
    void showInfo() {
        super.showInfo();
        System.out.println("Student ID: " + id);
    }
}

public class Demo {
    public static void main(String[] args) {
        Student s = new Student("Mariam", 550);
        s.showInfo();
    }
}`,'Name: Mariam\nStudent ID: 550','Combines inheritance, superclass construction, overriding, and reuse of superclass behavior.',{cols:2,wide:true}),
B(5,'W05 · p.27 — When Should You Use Inheritance?','When should you use inheritance?',[
  'When the subclass genuinely <b>“is a”</b> specialized form of the superclass.',
  'Place truly common behavior in the superclass.',
  'Avoid inheritance only to reuse a few lines of code.',
  'Do not create unnecessarily deep inheritance chains.',
  'Keep superclass responsibilities clear and stable.',
  'Later, <b>composition</b> can provide an alternative when the relationship is <b>“has-a”</b> rather than “is-a”.'],{dense:true}),
P(5,'Which statement about <code>super(...)</code> is correct?',['It can appear anywhere in a constructor','It must be the first statement in a subclass constructor','It calls the subclass constructor','It is required in every method'],1,'A super(...) constructor call must be the first statement in a subclass constructor. (W05 · p.14)'),
B(5,'W05 · p.28 — Summary','Week 05 · Summary',[
  'Superclass = general reusable behavior; subclass = specialized behavior.',
  '<code>extends</code> establishes class inheritance.',
  'Single, multilevel, and hierarchical class inheritance are supported.',
  '<code>super</code> accesses superclass constructors, methods, or accessible fields.',
  'final classes cannot be extended; final methods cannot be overridden.',
  'Overriding replaces inherited behavior for subclass objects.'],{dense:true}),

/* ======================= WEEK 06 ======================= */
{t:'section', w:6, title:'Packages and Interfaces', outline:['Part 1 · Packages','Part 2 · import','Part 3 · Interface features','Part 4 · Implementing & extending','Part 5 · Classes vs. interfaces','Part 6 · final'], src:'W06 · p.1–3 — Cover, Learning Outcomes, Topic Roadmap'},
B(6,'W06 · p.2 — Learning Outcomes','Learning outcomes',[
  'Explain why Java <b>packages</b> organize related classes and interfaces.',
  'Create a named package and use classes from another package.',
  'Use <code>import</code> statements and <b>fully qualified</b> class names.',
  'Describe the main features of Java <b>interfaces</b>; implement and extend them.',
  'Compare classes and interfaces in purpose and capabilities.',
  'Use <code>final</code> variables and final methods appropriately.'],{dense:true}),
B(6,'W06 · p.4 — What Is a Java Package?','Part 1 · What is a package?',[
  'A <b>package</b> is a <b>namespace</b> used to organize related classes and interfaces.',
  'Packages reduce <b>naming conflicts</b> between classes with the same simple name.',
  'They structure larger programs into meaningful modules.',
  'Package names are commonly written in <b>lowercase</b>.',
  'A package declaration normally appears as the <b>first non-comment statement</b> in a source file.',
  'Example: <code>package university.students;</code>'],{dense:true}),
B(6,'W06 · p.4 — Why package matter','Why packages matter',[
  '<b>Organization</b> — related classes can be grouped together.',
  '<b>Namespace control</b> — identical simple class names can exist in different packages.',
  '<b>Access control</b> — package-level access can restrict use to types in the same package.',
  '<b>Maintainability</b> — package names make large codebases easier to navigate.',
  '<b>Reuse</b> — packages can contain components used by multiple parts of an application.']),
W(6,'W06 · p.5 — Organizing a University Application','Organizing a university application','pkgtree',{sub:'Tap a class: see its fully qualified name, its folder, and the import that reaches it.'}),
B(6,'W06 · p.6 — Package Declaration','Package declaration',[
  'Syntax: <code>package packageName;</code> — applies to the source file in which it appears.',
  'The <b>directory structure</b> normally corresponds to the package name: <code>university.students</code> → <code>university/students/</code>.',
  'Only <b>one</b> package declaration can appear in a source file.',
  'If no package is declared, the class belongs to the <b>unnamed package</b>.']),
B(6,'W06 · p.6 — Package Naming Guidelines','Package naming guidelines',[
  'Use meaningful lowercase names such as <code>university.students</code> or <code>university.courses</code>.',
  'Organizations often use <b>reversed domain-style</b> names for globally unique packages.',
  'Avoid spaces and hyphens in package names.',
  'Keep related responsibilities together; do not place every class in one large package.',
  'Choose a structure that helps readers understand where each class belongs.']),
C(6,'W06 · p.7 — Example 1: Declaring a Package','Example 1 · Declaring a package',
`// File: university/students/Student.java
package university.students;

public class Student {
    public void showRole() {
        System.out.println("University student");
    }
}`,'(no output — the file defines a class but has no main() method)','This source file declares <code>Student</code> inside <code>university.students</code>.',{cfs:34}),
C(6,'W06 · p.7 — Example 1 (cont.): Same-package access','Example 1 · Classes in the same package',
`package university.courses;

class Course {
    String code = "COMP220";
}

public class Demo {
    public static void main(String[] args) {
        Course c = new Course();
        System.out.println(c.code);
    }
}`,'COMP220','Classes in the <b>same package</b> refer to each other by simple class name when access permits — no import needed.',{cfs:34}),
B(6,'W06 · p.8 — Using import','Part 2 · Using import',[
  'Syntax: <code>import packageName.ClassName;</code> — written after the package declaration, before class declarations.',
  'Importing does <b>not copy</b> a class into your program; it lets the compiler resolve a <b>simple name</b>.',
  'Types in <code>java.lang</code> (e.g. <code>String</code>, <code>System</code>) and in the <b>same package</b> need no import.',
  '<code>import university.students.Student;</code> imports one named type; <code>import university.students.*;</code> makes that package’s accessible types available.',
  'The wildcard does <b>not recursively</b> import subpackages. Both forms are compile-time conveniences.'],{dense:true}),
C(6,'W06 · p.9 — Example 3: Importing a Student Class','Example 3 · Importing a class',
`// Student.java
package university.students;

public class Student {
    public String name = "Maha";
}
// Demo.java
import university.students.Student;

public class Demo {
    public static void main(String[] args) {
        Student s = new Student();
        System.out.println(s.name);
    }
}`,'Maha','Demo imports <code>university.students.Student</code>, so it can use the simple name <code>Student</code>.',{cfs:32}),
C(6,'W06 · p.9 — Fully qualified class name','Example · Fully qualified name, no import',
`public class Demo {
    public static void main(String[] args) {
        java.util.ArrayList<String> courses =
            new java.util.ArrayList<String>();

        courses.add("OOP");
        courses.add("Web Development");

        System.out.println(courses.size());
    }
}`,'2','A <b>fully qualified class name</b> includes the package and class name, so no import statement is required.'),
P(6,'Which type can be used <b>without</b> an import statement?',['<code>java.util.ArrayList</code> by simple name','<code>String</code>','A public class in another package','Every class in <code>university.*</code> subpackages'],1,'Types in java.lang (String, System) are available without an explicit import. (W06 · p.8)'),

B(6,'W06 · p.10 — What Is an Interface?','Part 3 · What is an interface?',[
  'An <b>interface</b> describes behavior that implementing classes <b>must support</b>.',
  'Declared with the <code>interface</code> keyword; a class uses <code>implements</code> to adopt the contract.',
  'Interfaces support <b>abstraction</b> and <b>polymorphism</b>.',
  'A class can implement <b>more than one</b> interface.',
  'Especially useful when <b>unrelated classes</b> need to provide the same capability.']),
B(6,'W06 · p.10 — Core Interface Features','Core interface features',[
  'Interface methods are <b>public</b> by contract; abstract instance methods have <b>no body</b>.',
  'Interface fields are implicitly <code>public static final</code> <b>constants</b>.',
  'Interfaces can declare <b>default</b> methods with implementations, and <b>static</b> methods.',
  'Modern Java also permits <b>private</b> interface methods for code reuse inside the interface.',
  'An interface <b>cannot be instantiated</b> directly.']),
W(6,'W06 · p.11 — Interface as a Common Contract','Interface as a common contract','contract',{sub:'Different classes can promise the same behavior without sharing a superclass implementation.'}),
C(6,'W06 · p.12 — Example 7: Interface Reference','Example 7 · Interface reference + constant',
`interface Registrable {
    int PASS_MARK = 50;
    void register();
}
class CourseRegistration implements Registrable {
    public void register() {
        System.out.println("Course registered");
        System.out.println("Pass Mark: "+PASS_MARK);
    }
}

public class Demo {
    public static void main(String[] args) {
        Registrable r = new CourseRegistration();
        r.register();
    }
}`,'Course registered\nPass Mark: 50','The <b>interface type</b> can be used as a reference to an object of an implementing class. <code>PASS_MARK</code> is a public static final constant.'),
C(6,'W06 · p.13 — Example 9: Static & default Methods in an Interface','Example 9 · default & static interface methods',
`interface UniversityUser {
    void login();

    default void showUniversity() {
        System.out.println("National University");
    }

    static boolean isPass(double mark) {
        return mark >= 50;
    }
}

class Student implements UniversityUser {
    public void login() {
        System.out.println("Student login");
    }
}

public class Demo {
    public static void main(String[] args) {
        Student s = new Student();
        s.login();
        s.showUniversity();
        System.out.println(UniversityUser.isPass(72));
    }
}`,'Student login\nNational University\ntrue','A <b>default</b> method provides reusable behavior. A <b>static</b> interface method belongs to the interface and is called using the <b>interface name</b>.',
{cfs:25,fix:'Slide calls s.isPass(72), which does not compile (static interface methods are not inherited — JLS §8.4.8); corrected to UniversityUser.isPass(72)'}),
B(6,'W06 · p.14 — Implementing an Interface','Part 4 · Implementing an interface',[
  'Syntax: <code>class Student implements Registrable { … }</code>',
  'A <b>concrete class</b> must implement <b>all</b> required abstract interface methods.',
  'Implemented interface methods must be <code>public</code>.',
  'A class can <b>extend one class</b> and <b>implement one or more interfaces</b>.',
  'Interfaces describe capabilities; the class supplies object state and implementation.',
  '<code>@Override</code> is recommended when implementing interface methods.'],{dense:true}),
B(6,'W06 · p.14 — An Interface Can Extend Multiple Interfaces','An interface can extend multiple interfaces',[
  'Java does <b>not</b> support multiple inheritance of <b>classes</b>.',
  'However, an <b>interface can extend more than one interface</b>.',
  'Example: <code>interface SmartService extends Registrable, Payable { … }</code>',
  'This combines several behavioral contracts.',
  'A class implementing the child interface must satisfy <b>all inherited abstract methods</b>.']),
C(6,'W06 · p.15 — Example 13: Interface Extends Two Interfaces','Example 13 · Interface extends two interfaces',
`interface Printable {
    void print();
}

interface Downloadable {
    void download();
}
interface ReportService extends Printable, Downloadable {
}

class GradeReport implements ReportService {
    public void print() {
        System.out.println("Report printed");
    }

    public void download() {
        System.out.println("Report downloaded");
    }
}

public class Demo {
    public static void main(String[] args) {
        GradeReport r = new GradeReport();
        r.print();
        r.download();
    }
}`,'Report printed\nReport downloaded','ReportService <b>combines two contracts</b>; GradeReport implements both required methods.',{cfs:26}),
CMP(6,'W06 · p.16 — Classes vs. Interfaces','Part 5 · Classes vs. interfaces',
  {title:'Class',pts:['Can be instantiated if concrete.','Can have <b>instance fields</b>.','Can have <b>constructors</b>.','Can contain implemented methods.','Can directly extend <b>only one</b> class.','Represents <b>state plus behavior</b>.']},
  {title:'Interface',pts:['Cannot be instantiated directly.','Fields are constants: <code>public static final</code>.','Has <b>no constructors</b>.','Abstract, default, static, and private methods.','Can extend <b>multiple</b> interfaces.','Primarily a <b>contract / capability</b>.']},{dense:true}),
C(6,'W06 · p.17 — Example 16: Same Interface, Unrelated Classes','Example 16 · Same interface, unrelated classes',
`interface Printable {
    void print();
}

class StudentCard implements Printable {
    public void print() {
        System.out.println("Student card");
    }
}

class CourseReport implements Printable {
    public void print() {
        System.out.println("Course report");
    }
}

public class Demo {
    public static void main(String[] args) {
        Printable p1 = new StudentCard();
        Printable p2 = new CourseReport();
        p1.print();
        p2.print();
    }
}`,'Student card\nCourse report','StudentCard and CourseReport are different kinds of objects, but <b>both provide the Printable capability</b>.'),
B(6,'W06 · p.3 (Part 6) · W05 · p.17–20 · JLS §4.12.4','Part 6 · final variables and methods',[
  'A <code>final</code> <b>variable</b> can be assigned <b>only once</b> (Java Language Specification §4.12.4).',
  'Interface fields are implicitly <code>public static final</code> — constants such as <code>PASS_MARK</code> (W06 · p.10, p.12).',
  'A <code>final</code> <b>method</b> is inherited but cannot be overridden (W05 · p.19).',
  'A <code>final</code> <b>class</b> cannot be extended (W05 · p.17).',
  'Example: <code>private final String name;</code> in W07’s NamedTask is set once in the constructor.'],{fix:'Part 6 is listed in the roadmap but has no dedicated slide; content assembled from W05/W06/W07 and the JLS'}),
P(6,'A class must declare implemented interface methods as…',['<code>private</code>','<code>protected</code>','package/default','<code>public</code>'],3,'Interface methods are public by contract, so implementations must be public. (W06 · p.10, p.14)'),
B(6,'W06 · p.18 — Summary','Week 06 · Summary',[
  'Packages structure code and help prevent naming conflicts.',
  '<code>import</code> simplifies the use of types from other packages.',
  'Interfaces define capabilities that classes agree to implement.',
  'A class can implement multiple interfaces; an interface can extend multiple interfaces.',
  'Classes provide object state and implementation; interfaces primarily provide contracts.']),

/* ======================= WEEK 07 ======================= */
{t:'section', w:7, title:'Exception Handling<br>and Multithreading', outline:['Exceptions','try · catch · finally','throw · throws','Checked · unchecked · errors','Process vs. thread','Thread states','Thread & Runnable'], src:'W07 · p.1–2 — Cover, Learning Outcomes'},
B(7,'W07 · p.2 — Learning outcomes','Learning outcomes',[
  'Explain Java <b>exceptions</b> and the need for exception handling.',
  'Distinguish <b>checked</b> exceptions, <b>unchecked</b> exceptions, and <b>errors</b>.',
  'Apply <code>try</code>, <code>catch</code>, <code>finally</code>, <code>throw</code>, and <code>throws</code>.',
  'Compare <b>processes</b> with <b>threads</b> and describe thread states.',
  'Create threads using <code>Thread</code> and <code>Runnable</code>.']),
B(7,'W07 · p.3 — Why exception handling?','Why exception handling?',[
  'An <b>exception</b> represents an exceptional condition during program execution.',
  'Java represents exceptions as <b>objects</b> that can be thrown and caught.',
  'An uncaught exception may <b>terminate the current thread</b>.',
  'Handling predictable failures allows an application to <b>respond gracefully</b>.']),
B(7,'W07 · p.4 — The five exception-handling keywords','The five keywords',[
  '<code>try</code> — encloses code that may throw an exception.',
  '<code>catch</code> — handles a matching exception.',
  '<code>finally</code> — runs cleanup code after try/catch in normal circumstances.',
  '<code>throw</code> — explicitly throws an exception <b>object</b>.',
  '<code>throws</code> — declares possible exceptions in a <b>method signature</b>.']),
C(7,'W07 · p.5 — Example 1 — ArithmeticException','Example 1 · ArithmeticException',
`public class DivideDemo {
    public static void main(String[] args) {
        try {
            int a = 42;
            int b = 0;
            System.out.println(a / b);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        }
        System.out.println("Program continues");
    }
}`,'Cannot divide by zero\nProgram continues','The catch block prevents the arithmetic exception from ending the program abruptly.',
{outLabel:'Expected output',trace:[{l:4,v:{a:42}},{l:5,v:{b:0}},{l:6,v:{thrown:'ArithmeticException'}},{l:7},{l:8,o:'Cannot divide by zero'},{l:10,o:'Program continues'}]}),
B(7,'W07 · p.6 — try–catch–finally: execution flow','try–catch–finally: execution flow',[
  'Statements execute inside <code>try</code> until completion or an exception.',
  'A <b>matching</b> catch block runs when an exception is thrown.',
  '<code>finally</code> normally runs <b>whether an exception occurs or not</b>.',
  'Place cleanup operations in finally; prefer <b>try-with-resources</b> for closable resources.']),
W(7,'W07 · p.6–7 — Execution flow + Example 2','Execution-flow simulator','excflow',{sub:'Example 2 with <code>int[] marks = {75, 88};</code> — choose the index and watch the path.'}),
C(7,'W07 · p.7 — Example 2 — finally','Example 2 · finally',
`public class FinallyDemo {
    public static void main(String[] args) {
        try {
            int[] marks = {75, 88};
            System.out.println(marks[3]);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Invalid array index");
        } finally {
            System.out.println("Finally executed");
        }
        System.out.println("After the block");
    }
}`,'Invalid array index\nFinally executed\nAfter the block','Index 3 is invalid for a 2-element array; the catch runs, then <b>finally</b>, then execution continues after the block.',
{outLabel:'Expected output',trace:[{l:4,v:{marks:'{75, 88}'}},{l:5,v:{thrown:'ArrayIndexOutOfBoundsException'}},{l:6},{l:7,o:'Invalid array index'},{l:9,o:'Finally executed'},{l:11,o:'After the block'}]}),
B(7,'W07 · p.8 — Java exception categories','Java exception categories',[
  '<b>Checked</b> exceptions: the compiler requires handling or declaration — e.g. <code>IOException</code>, <code>SQLException</code>.',
  '<b>Unchecked</b> exceptions: <code>RuntimeException</code> subclasses — e.g. <code>ArithmeticException</code>, <code>NullPointerException</code>.',
  '<b>Errors</b>: serious conditions — e.g. <code>OutOfMemoryError</code>, <code>StackOverflowError</code>.',
  '<code>Throwable</code> is the common parent of <code>Exception</code> and <code>Error</code>.']),
W(7,'W07 · p.8, p.10 + Java SE API — Throwable hierarchy','The Throwable family tree','exctree',{sub:'Tap a class to see its category.',fix:'Intermediate parents (IndexOutOfBounds, IllegalArgument) from the Java SE API documentation'}),
C(7,'W07 · p.9 — Example 3 — Multiple catch blocks','Example 3 · Multiple catch blocks',
`public class MultipleCatch {
    public static void main(String[] args) {
        String value = "abc";
        try {
            int number = Integer.parseInt(value);
            System.out.println(100 / number);
        } catch (NumberFormatException e) {
            System.out.println("Not a valid number");
        } catch (ArithmeticException e) {
            System.out.println("Division error");
        }
    }
}`,'Not a valid number','<code>"abc"</code> is not numeric text, so <code>parseInt</code> throws <b>NumberFormatException</b>; the first matching catch runs and the division never happens.',
{outLabel:'Expected output',trace:[{l:3,v:{value:'"abc"'}},{l:5,v:{thrown:'NumberFormatException'}},{l:7},{l:8,o:'Not a valid number'}]}),
B(7,'W07 · p.10 — Common runtime exceptions','Common runtime exceptions',[
  '<code>ArithmeticException</code> — illegal arithmetic, such as integer division by zero.',
  '<code>ArrayIndexOutOfBoundsException</code> — invalid array index.',
  '<code>NullPointerException</code> — use of <code>null</code> where an object is required.',
  '<code>NumberFormatException</code> — invalid numeric text.',
  '<code>IllegalArgumentException</code> — invalid method argument.']),
C(7,'W07 · p.11 — Example 4 — throw','Example 4 · throw',
`public class AgeCheck {
    public static void main(String[] args) {
        try {
            int age = 15;
            if (age < 18) {
                throw new IllegalArgumentException(
                    "Not eligible to vote");
            }
            System.out.println("Eligible");
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}`,'Not eligible to vote','<code>throw</code> <b>creates and raises</b> an exception explicitly; <code>getMessage()</code> returns its message.',
{outLabel:'Expected output',trace:[{l:4,v:{age:15}},{l:5,v:{'age < 18':'true'}},{l:[6,7],v:{thrown:'IllegalArgumentException'}},{l:10},{l:11,o:'Not eligible to vote'}]}),
C(7,'W07 · p.12 — Example 5 — throws','Example 5 · throws',
`public class ThrowsDemo {
    static void checkAge(int age)
            throws IllegalArgumentException {
        if (age < 18) {
            throw new IllegalArgumentException(
                "Age must be at least 18");
        }
    }
    public static void main(String[] args) {
        try { checkAge(16); }
        catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}`,'Age must be at least 18','<code>throws</code> <b>declares</b> a potential exception; it does not throw one itself.',{outLabel:'Expected output'}),
CMP(7,'W07 · p.13 — throw vs. throws','throw vs. throws',
  {title:'<code>throw</code>',pts:['Used within <b>executable code</b>.','Followed by an exception <b>object</b>: <code>throw new …</code>','Actually raises the exception.']},
  {title:'<code>throws</code>',pts:['Appears in a <b>method declaration</b>.','Lists exception <b>types</b>.','Declaring an <b>unchecked</b> exception with throws is optional.','A method may use both keywords.']}),
C(7,'W07 · p.14 — Example 6 — Checked exception','Example 6 · Checked exception',
`import java.io.IOException;

public class CheckedDemo {
    static void loadFile() throws IOException {
        throw new IOException("File unavailable");
    }
    public static void main(String[] args) {
        try {
            loadFile();
        } catch (IOException e) {
            System.out.println(e.getMessage());
        }
    }
}`,'File unavailable','IOException is <b>checked</b>: <code>loadFile</code> must declare it with <code>throws</code>, and the caller must handle (or declare) it.',{outLabel:'Expected output'}),
B(7,'W07 · p.15 — Practice — exception handling','Practice · exception handling',[
  'Modify Example 1 to read two integers using <code>Scanner</code>.',
  'Handle <b>invalid numeric input</b> and <b>division by zero</b> separately.',
  'Add a <code>finally</code> block that prints “Calculation finished”.',
  '<b>Predict the output before running the program.</b>']),
P(7,'Which exception is <b>checked</b>?',['<code>ArithmeticException</code>','<code>NullPointerException</code>','<code>IOException</code>','<code>NumberFormatException</code>'],2,'IOException must be handled or declared — the compiler checks it. The others are RuntimeException subclasses. (W07 · p.8, p.14)'),

B(7,'W07 · p.16 — Introduction to multithreading','Introduction to multithreading',[
  'Java provides built-in support for <b>concurrent execution</b>.',
  'A <b>thread</b> is an independent execution path within a process.',
  'Multithreading allows a program to perform multiple activities concurrently.',
  'Threads in one process <b>share heap memory</b>; each has its <b>own execution stack</b>.']),
CMP(7,'W07 · p.17 — Process vs. thread','Process vs. thread',
  {title:'Process',pts:['An independently running program.','Has its <b>own address space</b>.']},
  {title:'Thread',pts:['An execution unit <b>within</b> a process.','Typically <b>lower</b> creation and communication overhead.','Shared data makes <b>synchronization</b> and thread safety important.']}),
B(7,'W07 · p.18 — Thread life cycle — Java states','Thread life cycle — Java states',[
  '<code>NEW</code> — Thread object created but not started.',
  '<code>RUNNABLE</code> — eligible to execute or currently executing.',
  '<code>BLOCKED</code> — waiting to acquire an intrinsic monitor lock.',
  '<code>WAITING</code> / <code>TIMED_WAITING</code> — waiting indefinitely or for a limited time.',
  '<code>TERMINATED</code> — <code>run()</code> has completed.']),
W(7,'W07 · p.18–19 — Thread life cycle & key methods','Drive a thread through its life cycle','threadstates',{sub:'Call the methods — <code>getState()</code> reports the current <code>Thread.State</code>.'}),
B(7,'W07 · p.19 — Thread life cycle — key methods','Key thread methods',[
  '<code>start()</code> schedules a new thread to execute <code>run()</code>.',
  '<code>run()</code> contains the work; <b>calling it directly does not create a new thread</b>.',
  '<code>sleep(milliseconds)</code> pauses the current thread temporarily.',
  '<code>join()</code> waits for another thread to terminate.',
  '<code>getState()</code> returns the current <code>Thread.State</code> value.']),
C(7,'W07 · p.20 — Example 7 — Extend Thread','Example 7 · Extend Thread',
`class CounterThread extends Thread {
    @Override
    public void run() {
        for (int i = 1; i <= 3; i++) {
            System.out.println("Worker: " + i);
        }
    }
}
public class ThreadDemo {
    public static void main(String[] args)
            throws InterruptedException {
        CounterThread worker = new CounterThread();
        worker.start();
        worker.join();
        System.out.println("Finished");
    }
}`,'Worker: 1\nWorker: 2\nWorker: 3\nFinished','Override <code>run()</code> in a Thread subclass. <code>join()</code> makes main wait, so “Finished” prints last.',{outLabel:'Expected output'}),
C(7,'W07 · p.21 — Example 8 — Implement Runnable','Example 8 · Implement Runnable',
`class PrintTask implements Runnable {
    public void run() {
        for (int i = 1; i <= 3; i++) {
            System.out.println("Task: " + i);
        }
    }
}
public class RunnableDemo {
    public static void main(String[] args)
            throws InterruptedException {
        Thread t = new Thread(new PrintTask());
        t.start();
        t.join();
        System.out.println("Done");
    }
}`,'Task: 1\nTask: 2\nTask: 3\nDone','Define the task in a Runnable and <b>pass it to a Thread</b> object.',{outLabel:'Expected output'}),
CMP(7,'W07 · p.22 — Extending Thread vs. implementing Runnable','Extending Thread vs. implementing Runnable',
  {title:'extends Thread',pts:['Override <code>run()</code> in a Thread subclass.','The class has used up its one superclass.']},
  {title:'implements Runnable',pts:['Define the task, pass it to a Thread object.','Separates <b>task logic</b> from the thread mechanism.','The class <b>may still extend another class</b>.']}),
W(7,'W07 · p.23 — Example 9 — Two concurrent threads','Two threads, one console','interleave',{sub:'Run it several times. The order of A and B lines can change between runs — “Both finished” cannot move.'}),
C(7,'W07 · p.23 — Example 9 — Two concurrent threads','Example 9 · Two concurrent threads',
`class NamedTask implements Runnable {
    private final String name;
    NamedTask(String name) { this.name = name; }
    public void run() {
        for (int i = 1; i <= 3; i++) {
            System.out.println(name + ": " + i);
        }
    }
}
public class TwoThreads {
    public static void main(String[] args)
            throws InterruptedException {
        Thread a = new Thread(new NamedTask("A"));
        Thread b = new Thread(new NamedTask("B"));
        a.start(); b.start();
        a.join(); b.join();
        System.out.println("Both finished");
    }
}`,'A: 1\nB: 1\nA: 2\nB: 2\nA: 3\nB: 3\nBoth finished','<b>Illustrative output</b>: the order of A and B lines can change between runs. Both joins guarantee “Both finished” is last.',{outLabel:'Illustrative output'}),
C(7,'W07 · p.24 — Example 10 — sleep()','Example 10 · sleep()',
`public class SleepDemo {
    public static void main(String[] args) {
        Thread worker = new Thread(() -> {
            for (int i = 1; i <= 3; i++) {
                System.out.println("Step " + i);
                try {
                    Thread.sleep(500);
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                    return;
                }
            }
        });
        worker.start();
    }
}`,'Step 1\nStep 2\nStep 3','The worker pauses <b>500 ms</b> after each step. InterruptedException is handled by restoring the interrupt flag and returning.',
{outLabel:'Expected output',trace:[{l:14,v:{worker:'started'}},{l:[4,5],v:{i:1},o:'Step 1'},{l:7,v:{state:'TIMED_WAITING (500 ms)'}},{l:[4,5],v:{i:2,state:'RUNNABLE'},o:'Step 2'},{l:7,v:{state:'TIMED_WAITING (500 ms)'}},{l:[4,5],v:{i:3,state:'RUNNABLE'},o:'Step 3'},{l:7,v:{state:'TIMED_WAITING (500 ms)'}},{l:13,v:{state:'TERMINATED'}}]}),
B(7,'W07 · p.25 — Multithreading: important cautions','Multithreading: important cautions',[
  'Thread scheduling is <b>not deterministic</b>; output can interleave.',
  '<code>start()</code> begins a new thread; calling <code>run()</code> directly does <b>not</b>.',
  'Shared mutable data may cause <b>race conditions</b>.',
  'Use appropriate <b>synchronization</b> when multiple threads update shared state.',
  'Handle <code>InterruptedException</code> carefully.']),
P(7,'What happens if you call <code>worker.run()</code> instead of <code>worker.start()</code>?',['A new thread is created twice','run() executes in the current thread — no new thread','The thread enters TERMINATED immediately','It does not compile'],1,'run() contains the work; calling it directly does not create a new thread. (W07 · p.19, p.25)'),
B(7,'W07 · p.26 — Summary','Week 07 · Summary',[
  'Exceptions are objects that signal exceptional conditions.',
  '<code>try</code>, <code>catch</code>, <code>finally</code>, <code>throw</code>, and <code>throws</code> support exception management.',
  'Java distinguishes checked exceptions, unchecked exceptions, and errors.',
  'Threads provide concurrent execution within a process.',
  'Use Thread or Runnable and understand the thread life cycle.']),
{t:'cover', w:7, kicker:'Quiz 2 · Ready?', title:'Questions &amp;<br><span class="acc-text">discussion.</span>', sub:'Next: practise with the Quiz 2 question bank, then sit the mock exam — 10 MCQs and 5 keyword-marked definitions.', meta:['W05 Inheritance','W06 Packages & Interfaces','W07 Exceptions & Multithreading'], src:'W05–W07 · closing slides'}
];

window.DECKS = window.DECKS || {};
window.DECKS.q2 = {slides};
})();
