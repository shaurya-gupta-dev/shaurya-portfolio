export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
}

export const posts: Post[] = [
  {
    slug: "why-c-matters",
    title: "Why C Matters (Even Now)",
    excerpt: "Understanding memory makes you dangerous. In a good way.",
    content: `Everyone tells you to start with Python. It's beginner-friendly, they say. You'll be productive faster, they say.

They're not wrong. But here's what they don't tell you: **starting with Python means you'll eventually have to unlearn things**.

## The Memory Problem

When you write Python, you don't think about memory. Variables just... exist. You create a list, append a million items, and trust that everything will be fine.

\`\`\`python
# Python doesn't care
huge_list = [i for i in range(10000000)]
\`\`\`

In C, you can't ignore memory. You *allocate* it. You *free* it. You understand that every variable lives somewhere physical.

\`\`\`c
// C makes you think
int* arr = malloc(10000000 * sizeof(int));
// ... use it
free(arr);  // or face the consequences
\`\`\`

## Why This Matters

1. **You understand performance** - When your Python code is slow, you'll know why
2. **You appreciate abstractions** - Garbage collection isn't magic, it's a tradeoff
3. **You debug better** - Segfaults teach you more than runtime errors ever will
4. **You write better code** - Knowing the cost of operations changes how you think

## The Hard Truth

Yes, C is harder. Yes, you'll spend hours debugging pointer arithmetic. Yes, you'll question your life choices when your program crashes with no helpful error message.

But when you come back to high-level languages, you'll write them differently. Better. With intention.

## My Recommendation

Don't start with C. But don't avoid it forever either. Once you're comfortable programming, spend a month with C. Build something small. Suffer a little.

You'll thank yourself later.

---

*Currently reading: "The C Programming Language" by K&R. Yes, the original. Yes, it's still relevant.*`,
    date: "Dec 15, 2024",
    readTime: "5 min",
    category: "Programming",
  },
  {
    slug: "first-month-cse",
    title: "My First Month in CSE",
    excerpt: "What formal education teaches you that tutorials don't.",
    content: `I've been coding for years. Tutorials, YouTube, building projects. When I started my CS degree, I thought I'd be bored.

I was wrong.

## What I Expected

- Rehashing basics I already knew
- Outdated curriculum
- Theoretical nonsense with no practical application

## What I Got

### Structure

Self-learning is chaotic. You jump from topic to topic based on what seems interesting or what you need for a project. 

Formal education gives you a **path**. Data structures before algorithms. Discrete math before complexity analysis. There's a reason for the order.

### The Gaps

Turns out, I had massive gaps in my knowledge. I could build a web app but couldn't explain how a hash table actually works. I used recursion but didn't understand the call stack.

College filled those gaps.

### The Community

Coding alone is fine. Coding with peers is better. 

- Study groups that push you
- Discussions that challenge your assumptions  
- Friends who get excited about the same nerdy stuff

### The Humility

I walked in thinking I knew things. Then I met people who'd built compilers for fun. People who contributed to open source in high school. People who made me feel like a beginner again.

That's healthy.

## The Tradeoffs

It's not all perfect:

- **Pace is slow** - I still learn more from personal projects
- **Assignments feel arbitrary** - Not everything connects to real-world work
- **Bureaucracy exists** - Attendance, exams, schedules

## The Verdict

Would I recommend CS education? **Yes, with caveats**.

If you're self-taught: formal education won't teach you to code better, but it will teach you to *think* better.

If you're just starting: don't wait for college. Start learning now. But don't skip college either.

---

*One month down, many more to go. Let's see how this evolves.*`,
    date: "Nov 28, 2024",
    readTime: "4 min",
    category: "Personal",
  },
  {
    slug: "building-in-public",
    title: "Building in Public",
    excerpt: "Why I share everything, including the failures.",
    content: `Most people hide their work until it's perfect. I do the opposite.

## What "Building in Public" Means

- Sharing work-in-progress, not just finished products
- Documenting the journey, including mistakes
- Being transparent about what you don't know
- Asking for feedback early and often

## Why I Do It

### Accountability

When you announce you're building something, you feel pressure to finish it. Public commitment > private intention.

### Feedback

The earlier you share, the earlier you can course-correct. I've avoided weeks of wasted work because someone pointed out a flaw in my approach.

### Connection

People relate to struggle more than success. Sharing your failures makes you human. It attracts others on similar journeys.

### Learning

Explaining what you're doing forces you to understand it deeply. Writing about a bug helps you debug it.

## The Fear

"But what if people judge me?"

They will. Some will think you're not good enough. Some will criticize your approach.

Here's the thing: **those people weren't going to help you anyway**.

The people who matter—the ones who'll become collaborators, mentors, friends—they'll appreciate the transparency.

## How I Do It

1. **Twitter/X** - Quick updates, thoughts, screenshots
2. **This blog** - Longer reflections
3. **GitHub** - All code public by default
4. **Discord communities** - Real-time feedback

## The Results

Since I started building in public:

- Met people way more skilled than me
- Got opportunities I wouldn't have found otherwise
- Improved faster than when I was learning alone
- Built a small audience that actually cares about my work

## Start Small

You don't need thousands of followers. Start with one post. Share what you learned today. 

The audience finds you when you're consistent.

---

*This blog is part of my "building in public" practice. Thanks for being here.*`,
    date: "Oct 12, 2024",
    readTime: "3 min",
    category: "Thoughts",
  },
  {
    slug: "clean-code-art",
    title: "The Art of Writing Clean Code",
    excerpt: "Practical tips for writing code that your future self will thank you for.",
    content: `Six months ago, I wrote some code. Yesterday, I had to modify it.

I couldn't understand a single line.

This is a post about not doing that.

## What Is "Clean Code"?

Code that's easy to:
- **Read** - You understand it without comments
- **Modify** - Changes don't break everything
- **Test** - Units are isolated and predictable

## The Rules I Follow

### 1. Names Matter

\`\`\`javascript
// Bad
const d = new Date();
const x = users.filter(u => u.a > 18);

// Good
const currentDate = new Date();
const adultUsers = users.filter(user => user.age > 18);
\`\`\`

Spend time on names. It's worth it.

### 2. Functions Do One Thing

If you can't describe what a function does without using "and", split it.

\`\`\`javascript
// Bad
function processUserData(user) {
  validateEmail(user.email);
  hashPassword(user.password);
  saveToDatabase(user);
  sendWelcomeEmail(user);
}

// Better
function validateUser(user) { /* ... */ }
function securePassword(user) { /* ... */ }
function persistUser(user) { /* ... */ }
function welcomeUser(user) { /* ... */ }
\`\`\`

### 3. Comments Are a Last Resort

If you need a comment to explain what code does, the code is too complex.

\`\`\`javascript
// Bad
// Check if user is eligible for discount
if (user.orders > 10 && user.years > 2 && !user.flagged) 

// Good
const isLoyalCustomer = user.orders > 10 && user.years > 2;
const isInGoodStanding = !user.flagged;
if (isLoyalCustomer && isInGoodStanding)
\`\`\`

### 4. Consistency Over Cleverness

Clever code is fun to write and painful to read. Be boring.

### 5. Delete Dead Code

That function you commented out "just in case"? Delete it. Git remembers.

## The Payoff

Clean code isn't about being perfect. It's about:
- Spending less time debugging
- Onboarding others faster
- Not hating past-you

## Resources

- "Clean Code" by Robert Martin
- "A Philosophy of Software Design" by John Ousterhout
- Code reviews from people better than you

---

*Writing this while refactoring old code. The irony isn't lost on me.*`,
    date: "Sep 5, 2024",
    readTime: "6 min",
    category: "Programming",
  },
];

export const getPostBySlug = (slug: string) => posts.find((p) => p.slug === slug);
