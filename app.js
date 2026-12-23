"use strict";

/* Everything stays in this browser: no network requests, cookies or trackers. */
const CATEGORIES = [
  "Core Value & First User",
  "Payment & Delivery Basics",
  "Trust, Legal & Minimum Safety",
  "Distribution & Feedback Loop"
];

/* impact: higher = shown earlier in Top 3 Actions */
const QUESTIONS = [
  { id: 1, cat: 0, tag: "Must", impact: 10,
    q: "Can you name your first user and their problem in one sentence?",
    why: "Without one specific person, every later decision is a guess.",
    action: "Write one sentence: “[Who] struggles to [task] when [situation].”" },
  { id: 2, cat: 0, tag: "Must", impact: 8,
    q: "Does your product complete one core job from start to finish?",
    why: "Buyers pay for a finished result, not a set of half-built features.",
    action: "Run the core job end to end as a new user and fix the first place you get stuck." },
  { id: 3, cat: 0, tag: "Must", impact: 9,
    q: "Has at least one person outside your household tried it or reacted to a demo?",
    why: "One outside reaction catches what you can no longer see.",
    action: "Send a demo to one person who fits your first user and ask what they would do with it." },
  { id: 4, cat: 0, tag: "After", impact: 5,
    q: "Do you have a short written list of what you will not build yet?",
    why: "A “not now” list protects your launch date from new ideas.",
    action: "List five tempting features and label them “after first sale”." },
  { id: 5, cat: 0, tag: "Skip", impact: 1,
    q: "Have you built support for a second audience or use case?",
    why: "A second audience doubles the work before you have proof from the first.",
    action: "" },

  { id: 6, cat: 1, tag: "Must", impact: 10,
    q: "Is there one clear price, visible before checkout?",
    why: "An unclear price makes interested people leave instead of asking.",
    action: "Pick one price and show it next to your buy button." },
  { id: 7, cat: 1, tag: "Must", impact: 9,
    q: "Have you completed a test purchase (or test-mode checkout) yourself?",
    why: "A broken checkout loses the only visitors who were ready to pay.",
    action: "Buy your own product on a phone, in test mode or with a 100% discount code. A 100% code checks delivery, not card payment." },
  { id: 8, cat: 1, tag: "Must", impact: 9,
    q: "Does the buyer receive the product right after paying, without manual work from you?",
    why: "Slow or missed delivery turns a first sale into a first refund.",
    action: "Attach the file or access link to the checkout and confirm it arrives by email." },
  { id: 9, cat: 1, tag: "After", impact: 4,
    q: "Do buyers get a short “start here” message after purchase?",
    why: "A first step reduces confused emails and unused purchases.",
    action: "Write a three-line receipt note: open this, do this first, reply here for help." },
  { id: 10, cat: 1, tag: "Skip", impact: 1,
    q: "Have you set up multiple pricing tiers or a subscription system?",
    why: "Tiers need buyer data you do not have yet.",
    action: "" },

  { id: 11, cat: 2, tag: "Must", impact: 8,
    q: "Is your refund policy written in plain language where buyers can see it?",
    why: "A visible policy lowers hesitation and prevents disputes.",
    action: "Add two sentences on the sales page: who can get a refund, and how to ask." },
  { id: 12, cat: 2, tag: "Must", impact: 8,
    q: "Can a buyer reach you through a working support address?",
    why: "No way to contact you looks like no one is there.",
    action: "Publish one support email and send it a test message." },
  { id: 13, cat: 2, tag: "Must", impact: 7,
    q: "Do you state what data you collect and why (even if the answer is “none”)?",
    why: "People want to know what happens to their information.",
    action: "Write a short privacy note that matches what your product really does." },
  { id: 14, cat: 2, tag: "Must", impact: 10,
    q: "Are passwords, API keys and private files kept out of your public code and downloads?",
    why: "One leaked key can cost money or expose customers on day one.",
    action: "Search your repository, its history and release files for keys, then rotate any that were exposed." },
  { id: 15, cat: 2, tag: "Skip", impact: 1,
    q: "Have you pursued formal certifications or enterprise-grade compliance audits?",
    why: "Small first launches rarely need them unless your buyers or your field require it.",
    action: "" },

  { id: 16, cat: 3, tag: "Must", impact: 9,
    q: "Have you chosen one place where your first users already gather?",
    why: "A product with no route to people gets no signal at all.",
    action: "Pick one community, list or channel, read its rules and draft your post." },
  { id: 17, cat: 3, tag: "After", impact: 7,
    q: "Do you have a free sample, demo or tool that shows the value before payment?",
    why: "Trying first is easier than trusting a stranger’s sales page.",
    action: "Publish one free page, checklist or demo that leads to the paid product." },
  { id: 18, cat: 3, tag: "After", impact: 6,
    q: "Is there a simple way for buyers to send feedback?",
    why: "Early replies tell you what to fix and what to make next.",
    action: "Ask one question in the receipt email: “What almost stopped you from buying?”" },
  { id: 19, cat: 3, tag: "After", impact: 5,
    q: "Have you decided which two numbers you will check after launch?",
    why: "Two numbers are enough to tell a traffic problem from an offer problem.",
    action: "Track visitors and purchases once a week in a plain spreadsheet." },
  { id: 20, cat: 3, tag: "After", impact: 4,
    q: "Have you set a date to review results and decide: keep, change or stop?",
    why: "A review date stops a quiet product from draining your time.",
    action: "Put a review on your calendar 14 days after launch." }
];

const GROUPS = [
  ["Must", "Ship-Blocking Must"],
  ["After", "Post-Launch"],
  ["Skip", "Skip for Now"]
];
const KEY = "launch-readiness-check-v1";

let answers = load();

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
    const out = {};
    for (const item of QUESTIONS) {
      if (saved[item.id] === "yes" || saved[item.id] === "no") out[item.id] = saved[item.id];
    }
    return out;
  } catch (e) {
    return {};
  }
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(answers)); } catch (e) { /* private mode */ }
}

const $ = (id) => document.getElementById(id);

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderQuiz() {
  const root = $("questions");
  CATEGORIES.forEach((name, index) => {
    const section = el("section", "category");
    section.appendChild(el("h2", "", (index + 1) + ". " + name));
    QUESTIONS.filter((item) => item.cat === index).forEach((item) => {
      const box = el("fieldset", "question");
      box.id = "q" + item.id;
      const legend = el("legend", "sr-only", item.q);
      const title = el("p", "q-text");
      title.setAttribute("aria-hidden", "true");
      title.appendChild(el("span", "tag tag-" + item.tag.toLowerCase(), item.tag));
      title.appendChild(document.createTextNode(" " + item.id + ". " + item.q));
      const choices = el("div", "choices");
      ["yes", "no"].forEach((value) => {
        const label = el("label", "choice");
        const input = el("input");
        input.type = "radio";
        input.name = "q" + item.id;
        input.value = value;
        input.checked = answers[item.id] === value;
        input.addEventListener("change", () => {
          answers[item.id] = value;
          box.classList.remove("missing");
          save();
          updateProgress();
        });
        label.appendChild(input);
        label.appendChild(el("span", "", value === "yes" ? "Yes" : "No"));
        choices.appendChild(label);
      });
      box.append(legend, title, choices);
      section.appendChild(box);
    });
    root.appendChild(section);
  });
}

function updateProgress() {
  const done = Object.keys(answers).length;
  $("progress-text").textContent = done + " of " + QUESTIONS.length + " answered";
  $("progress-bar").value = done;
}

function evaluate() {
  const unmet = (tag) => QUESTIONS
    .filter((item) => item.tag === tag && answers[item.id] === "no")
    .sort((a, b) => b.impact - a.impact || a.id - b.id);
  const musts = unmet("Must");
  const extrasDone = QUESTIONS.filter((item) => item.tag === "Skip" && item.id !== 15 && answers[item.id] === "yes").length;
  const top = musts.concat(unmet("After")).slice(0, 3);
  let verdict, kind, note;
  if (musts.length) {
    verdict = "Fix " + musts.length + " Must-Item" + (musts.length > 1 ? "s" : "") + " First";
    kind = "fix";
    note = "Close these gaps before you ask anyone to pay.";
  } else if (extrasDone >= 2) {
    verdict = "Over-Polishing (Ship Now)";
    kind = "over";
    note = "Every Must is covered and you have already built extras. Stop adding and launch.";
  } else {
    verdict = "Ready to Ship";
    kind = "ready";
    note = "Every Must is covered. Launch, then work through the Post-Launch list.";
  }
  return { musts, top, verdict, kind, note };
}

function statusText(item) {
  const yes = answers[item.id] === "yes";
  if (item.id === 15) return "Optional unless your buyers or field require it";
  if (item.tag === "Skip") return yes ? "Already built — don’t polish it further" : "Not built — that’s fine";
  return yes ? "Done" : "Not yet";
}

function renderResult() {
  const result = evaluate();
  const badge = $("verdict");
  badge.textContent = result.verdict;
  badge.className = "badge badge-" + result.kind;
  $("verdict-note").textContent = result.note;

  const top = $("top-actions");
  top.textContent = "";
  if (!result.top.length) {
    top.appendChild(el("li", "", "Publish your sales page today and share it in the one channel you chose."));
  }
  result.top.forEach((item) => {
    const li = el("li");
    li.appendChild(el("span", "tag tag-" + item.tag.toLowerCase(), item.tag));
    li.appendChild(document.createTextNode(" " + item.action));
    top.appendChild(li);
  });

  const groups = $("groups");
  groups.textContent = "";
  GROUPS.forEach(([tag, name]) => {
    const items = QUESTIONS.filter((item) => item.tag === tag);
    const yes = items.filter((item) => answers[item.id] === "yes").length;
    const section = el("section", "group");
    section.appendChild(el("h3", "", name + " — " + yes + " of " + items.length + " answered Yes"));
    const list = el("ul");
    items.forEach((item) => {
      const li = el("li");
      const gap = item.tag !== "Skip" && answers[item.id] === "no";
      li.appendChild(el("p", "item-q", item.id + ". " + item.q));
      li.appendChild(el("p", "item-status" + (gap ? " gap" : ""), statusText(item)));
      li.appendChild(el("p", "item-why", item.why));
      list.appendChild(li);
    });
    section.appendChild(list);
    groups.appendChild(section);
  });
}

function summaryText() {
  const result = evaluate();
  const lines = ["Launch Readiness Check", "Verdict: " + result.verdict, "", "Top actions for today:"];
  if (!result.top.length) lines.push("1. Publish your sales page and share it.");
  result.top.forEach((item, i) => lines.push((i + 1) + ". [" + item.tag + "] " + item.action));
  GROUPS.forEach(([tag, name]) => {
    lines.push("", name + ":");
    QUESTIONS.filter((item) => item.tag === tag).forEach((item) => {
      lines.push("- " + item.id + ". " + item.q + " → " + statusText(item));
    });
  });
  return lines.join("\n");
}

function show(view) {
  $("quiz").hidden = view !== "quiz";
  $("result").hidden = view !== "result";
  window.scrollTo(0, 0);
}

function submit(event) {
  event.preventDefault();
  const missing = QUESTIONS.filter((item) => !answers[item.id]);
  if (missing.length) {
    missing.forEach((item) => $("q" + item.id).classList.add("missing"));
    $("form-message").textContent = "Please answer the " + missing.length + " highlighted question(s).";
    const first = $("q" + missing[0].id);
    first.scrollIntoView({ block: "center" });
    first.querySelector("input").focus({ preventScroll: true });
    return;
  }
  $("form-message").textContent = "";
  renderResult();
  show("result");
  $("verdict").focus({ preventScroll: true });
}

async function copySummary() {
  const text = summaryText();
  const box = $("copy-fallback");
  let copied = false;
  try {
    await navigator.clipboard.writeText(text);
    copied = true;
  } catch (e) {
    box.hidden = false;
    box.value = text;
    box.select();
    try { copied = document.execCommand("copy"); } catch (err) { copied = false; }
    if (copied) box.hidden = true;
  }
  $("copy-status").textContent = copied ? "Summary copied." : "Copy the text in the box below.";
}

function retake() {
  answers = {};
  try { localStorage.removeItem(KEY); } catch (e) { /* private mode */ }
  $("quiz-form").reset();
  document.querySelectorAll("input[type=radio]").forEach((input) => { input.checked = false; });
  document.querySelectorAll(".missing").forEach((node) => node.classList.remove("missing"));
  $("copy-status").textContent = "";
  $("copy-fallback").hidden = true;
  updateProgress();
  show("quiz");
}

renderQuiz();
updateProgress();
$("quiz-form").addEventListener("submit", submit);
$("copy").addEventListener("click", copySummary);
$("retake").addEventListener("click", retake);
