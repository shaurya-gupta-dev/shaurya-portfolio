export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
}

export const posts: Post[] = [
  {
    id: "1",
    slug: "entropy-before-the-wire",
    title: "We Measured Entropy Before It Left the Browser. Then We Looked at What Followed.",
    excerpt:
      "While stress-testing local client-side scanners against live AI chat editors, one assumption broke immediately—and forced us to rethink what happens right before the wire.",
    content: `When you intercept developer prompts inside a browser before they touch an external model endpoint, everything looks straightforward on paper.

You run pattern matchers for key prefixes. You run Luhn verification on structured digit runs. You measure Shannon entropy across suspicious substrings to catch high-randomness tokens that regex alone misses. In clean unit tests, the pipeline behaves predictably within tens of milliseconds.

Then we started logging real-world edge cases side by side with a secondary cloud classifier benchmark.

## Where intuition breaks

Almost every security checklist assumes that once a suspicious token is replaced inside an editor surface and stripped from serialized state, both client and upstream see identical safety boundaries. On synthetic inputs, that held across our initial test suite.

When we switched from clean test fixtures to real copy-paste workflows across rich-text editors—multiline config blocks, URL-encoded fragments, nested JSON strings, and async RPC envelopes—something unexpected showed up in the comparative telemetry.

A specific class of everyday text passed local deterministic checks cleanly under strict latency caps, yet triggered completely disproportionate behavior downstream depending on *where* in the serialization lifecycle it was evaluated. Conversely, inputs that looked noisy at the character level behaved opposite to what standard entropy thresholds predicted once transport framing stepped in.

## Why I am not publishing the exact threshold yet

We traced the discrepancy down to a narrow interaction between how modern chat interfaces stage edits in memory, how transport hooks re-serialize request bodies, and one statistical artifact hiding inside short-string entropy curves.

Right now, we are still validating whether the pattern holds consistently across multiple editor engines and streaming protocols before releasing the reproducible benchmark write-up and rule tuning notes.

All I will say for now is this: **looking at the string inside the input box is not the same problem as looking at what actually travels down the wire.**`,
    date: "2026-12-18",
    readTime: "4 min read",
    category: "Research",
    tags: ["Research", "Security", "Entropy", "Browser Systems"],
  },
  {
    id: "2",
    slug: "multi-provider-routing-anomaly",
    title: "Why Adding More Providers Made Our Router Fail Differently",
    excerpt:
      "Running burst concurrency experiments across dozens of hosted LLM endpoints uncovered a counterintuitive tail-latency behavior that inverted our original routing assumptions.",
    content: `Common wisdom in multi-provider AI gateway design sounds effortless: pool more keys, configure cascading failover across more endpoints, put rate-limited backends on cooldown, and reliability scales upward.

During controlled gateway stress runs across multiple free-tier pools, cloud providers, and local fallbacks, that assumption held cleanly at moderate request rates. Mean response time stayed low. Zero manual intervention was required when individual accounts hit quota walls.

Then we pushed concurrency past a steady threshold and watched the tail metrics instead of the averages.

## The pattern hidden in the cooldown logs

Under bursty agentic workloads—where single user actions trigger fan-out tool calls and parallel streaming reads—adding *more* fallback targets did not smooth out recovery the way standard round-robin math predicts.

Instead, past a very specific ratio of cooldown duration to upstream timeout variance, failover chains started synchronizing into a self-reinforcing rhythm we never saw in single-provider runs. Latency spikes clustered rather than flattening, and certain recovery windows became harder to predict than clean failures.

Even more interesting: lowering a specific retry parameter didn't fix it uniformly—under two conditions it actually swapped which metric degraded first while making total throughput appear artificially healthy.

## Still under active investigation

We have reproduced the curve across synthetic streaming workloads and captured the exact inflection zone in internal telemetry logs, alongside an experimental dampening heuristic that broke the feedback loop during early replay runs.

I am holding back the exact numbers, phase plots, and mitigation mechanics until we finish testing across both streaming SSE tool calls and mixed local-plus-cloud pools.

If you are building multi-key routers or agentic fan-out pipelines right now, **do not judge your failover policy by average latency alone.** The surprises only start when three healthy fallbacks agree at the worst possible millisecond.`,
    date: "2026-12-09",
    readTime: "4 min read",
    category: "Research",
    tags: ["Research", "LLM Infrastructure", "Failover", "Systems"],
  },
  {
    id: "3",
    slug: "cold-chai-and-2am-debugging",
    title: "Late Nights, Cold Chai, and Debugging at 2 AM",
    excerpt:
      "What a completely ordinary Tuesday night looks like—family chatter winding down, a cup of chai gone room-temperature beside the keyboard, and the quiet clarity of stepping away.",
    content: `Half of what people imagine about building software involves neon dashboards and dramatic breakthroughs. Most actual evenings look much smaller and a lot more ordinary.

Around 10:30 PM at home, the house finally starts slowing down. Dinner plates are cleared, somebody asks if the main gate is locked, and a half-full cup of chai sits right beside my laptop—still warm for the first twenty minutes, completely cold for the next two hours because I forgot it was even there.

## The three-hour stubborn loop

You tell yourself you will fix *one small state edge case* before sleeping. At 11:15 PM, the build looks 98% done. By 1:20 AM, you have tested four theories, added six console logs, and convinced yourself that the browser itself must be caching ghosts.

That is usually the moment I hear an auto-rickshaw honk somewhere down the street outside, look at the clock, realize my chai is stone cold, and decide to just stand up and step out onto the balcony or terrace for five minutes.

## What cool air fixes faster than caffeine

No screen, no syntax highlighting, no documentation tabs. Just cool night air, distant streetlights, and letting your shoulders drop for a few minutes.

Funny enough, almost every time I come back inside, sit down, and look at the exact same file with fresh eyes, the bug takes less than ninety seconds to spot. A stale variable name. A missing condition. Something tiny that fatigue turned into a wall.

Then you commit cleanly, close the lid, rinse the cup in the kitchen quietly so nobody wakes up, and call it a night. Nothing glamorous—just a normal day ending better than it felt an hour earlier.`,
    date: "2026-11-24",
    readTime: "3 min read",
    category: "Life",
    tags: ["Daily Life", "India", "Reflections", "Chai"],
  },
  {
    id: "4",
    slug: "quiet-rhythm-of-small-routines",
    title: "The Quiet Rhythm of Small Routines",
    excerpt:
      "Between morning errands, headphone walks, messy pocket notes, and noisy daytime commutes—how completely non-technical habits keep everything grounded.",
    content: `When you spend months thinking in architectures and systems, it is surprisingly easy to forget how much of your best clarity actually comes from hours when you are not writing code at all.

For me, days feel steadier when they still have ordinary offline texture in them.

## Errands, headphones, and zero hurry

There is something oddly resetting about doing simple household runs in the afternoon—picking up groceries, waiting at a tea stall or crossing a busy market road, listening to an old playlist through half-worn earphones while nobody expects a pull request or status reply for the next forty minutes.

In those gaps, thoughts untangle on their own. You do not force yourself to brainstorm; an idea for a cleaner UI interaction or a better phrasing for a note simply drops into place while you are waiting for change at a counter.

## Keeping a pocket notebook instead of fifty tabs

Over the last year I started jotting random daytime thoughts in plain short lines—sometimes half a sentence about a conversation, sometimes a rough sketch of a daily habit I want to fix, sometimes a reminder to call an old friend back instead of just texting "will call soon."

Re-reading those ordinary notes weeks later reminds me that good work does not live in a vacuum. **Sleep, fresh air, real conversations at the dinner table, and unhurried mornings** quietly decide how patient you stay when things get hard.

Code is just one layer of the day. Living an actual normal day around it is what keeps it enjoyable.`,
    date: "2026-11-10",
    readTime: "3 min read",
    category: "Life",
    tags: ["Daily Life", "Routines", "Personal", "Perspective"],
  },
];

export const getPostBySlug = (slug: string) =>
  posts.find((p) => p.slug === slug);
