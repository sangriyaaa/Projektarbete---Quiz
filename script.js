
// =====================================
// QUESTIONS
// =====================================

const QUESTIONS = [
  {
    q: "It’s been a draining week and the weekend finally arrives. What’s going through your head?",
    art: "🌤️",
    opts: [
      ["A", "I really need to see my people"],
      ["B", "I just want to get cozy and do absolutely nothing"],
      ["C", "I need to move and burn all this off"],
      ["D", "I need some time completely alone"]
    ]
  },
  {
    q: "You have a free day in a new country. What are you doing?",
    art: "🌍",
    opts: [
      ["A", "Wandering a street market with no plan at all"],
      ["B", "Joining a festival or concert with a huge crowd"],
      ["C", "Signing up for a tough trek or race"],
      ["D", "Sitting in a café, sketching or writing"],
      ["E", "Exploring museums and old districts"],
      ["F", "Doing nothing on a beach or in a park"]
    ]
  },
  {
    q: "You’re offered a big opportunity that scares you a little. What do you think first?",
    art: "🚀",
    opts: [
      ["A", "Good. I’ll push through until it works"],
      ["B", "Who can I talk this over with?"],
      ["C", "Will this turn my life upside down?"],
      ["D", "I’ll only do it if I can do it my way"]
    ]
  },
  {
    q: "Are you easily scared?",
    art: "👻",
    opts: [
      ["Yes", "Yes"],
      ["No", "No"]
    ]
  },
  {
    q: "A group trip is falling apart because everyone wants something different. What are you thinking?",
    art: "🧳",
    opts: [
      ["A", "I’m fine splitting off and doing my own thing"],
      ["B", "Let’s find something that makes everyone happy"],
      ["C", "I just wish this tension would go away"],
      ["D", "Someone needs to decide, and it’s going to be me"]
    ]
  },
  {
    q: "Which experience would you most want to try once in your life?",
    art: "✨",
    opts: [
      ["A", "A cooking class with a handful of new friends"],
      ["B", "Skydiving"],
      ["C", "A week-long silent retreat"],
      ["D", "A solo road trip across a whole country"],
      ["E", "A street carnival that goes all night"],
      ["F", "Building something from scratch"]
    ]
  },
  {
    q: "A friend cancels on you at the last minute, again. How do you react?",
    art: "💬",
    opts: [
      ["A", "Tell them straight that it bothers me"],
      ["B", "Say it’s fine so we stay close"],
      ["C", "Let it go and stay patient"],
      ["D", "Wonder what’s behind it and think it through"]
    ]
  },
  {
    q: "Do you like cold weather or warm weather?",
    art: "🌦️",
    opts: [
      ["Cold", "Cold"],
      ["Warm", "Warm"]
    ]
  },

  // NEW QUESTIONS

  {
    q: "How do you usually react when someone hurts your feelings?",
    art: "❤️",
    opts: [
      ["A", "I tell them exactly how I feel"],
      ["B", "I keep it to myself and need time to process"],
      ["C", "I try to understand their side first"],
      ["D", "I distance myself until I feel better"]
    ]
  },
  {
    q: "What makes you feel the most fulfilled in life?",
    art: "🌱",
    opts: [
      ["A", "Having meaningful relationships with people"],
      ["B", "Feeling free and experiencing new things"],
      ["C", "Achieving my goals and proving myself"],
      ["D", "Having peace, balance and time for myself"]
    ]
  },
  {
    q: "When life suddenly doesn't go according to plan, what do you do?",
    art: "🧭",
    opts: [
      ["A", "Adapt quickly and make the best of it"],
      ["B", "Take control and figure out a solution"],
      ["C", "Take a step back and think things through"],
      ["D", "Go with the flow and see where life takes me"]
    ]
  }
];


// =====================================
// ANIMALS
// =====================================

// Original personality combinations are retained.
// The last three questions have their own scoring
// preferences below.

const ANIMALS = [
  {
    name: "Panda",
    emoji: "🐼",

    text: "Calm, gentle and quietly content. You protect your peace and rarely rush for anyone.",

    combos: [
      {
        label: "The Cozy Hermit",
        blueprint: "B/D|D/F|C/D|Yes|C|A/C|C/D|Cold"
      },
      {
        label: "The Quiet Wanderer",
        blueprint: "D|E/F|D|No|A/C|C/D|C/D|Warm"
      },
      {
        label: "The Gentle Friend",
        blueprint: "A/B|B/F|C|Yes|C|A/C|B/C|Cold"
      }
    ],

    extra: [
      ["B/D", "D", "D"],
      ["D", "D", "C"],
      ["A/C", "D", "C"]
    ]
  },

  {
    name: "Lion",
    emoji: "🦁",

    text: "Bold, confident and a natural leader. You step up first, and people follow because they trust you.",

    combos: [
      {
        label: "The Born Leader",
        blueprint: "A/C|A/C|A/B|No|D|B/F|A|Warm"
      },
      {
        label: "The Lone Alpha",
        blueprint: "C|C/E|A/D|No|A/D|B/F|A/D|Warm"
      },
      {
        label: "The Social Captain",
        blueprint: "A/C|A/B|B|No|B/D|B/E|A/B|Cold"
      }
    ],

    extra: [
      ["A", "A/C", "B"],
      ["A", "C", "B"],
      ["A", "C", "B"]
    ]
  },

  {
    name: "Eagle",
    emoji: "🦅",

    text: "Independent, focused and far-sighted. You see the big picture while others are still looking at the ground.",

    combos: [
      {
        label: "The High Flyer",
        blueprint: "C/D|C/E|A/D|No|A/D|D/F|D|Cold"
      },
      {
        label: "The Free Spirit",
        blueprint: "A/D|A/E|B/D|No|A/B|D/F|B/D|Warm"
      },
      {
        label: "The Night Owl Eagle",
        blueprint: "B/D|D/E|C/D|Yes|A|C/D|A/D|Cold"
      }
    ],

    extra: [
      ["B/D", "B/D", "C"],
      ["D", "B", "D"],
      ["D", "B", "C"]
    ]
  },

  {
    name: "Dolphin",
    emoji: "🐬",

    text: "Playful, social and quick to connect. You bring warmth and fun wherever you go.",

    combos: [
      {
        label: "The Life of the Party",
        blueprint: "A/C|A/B|B|No|B|E/F|B|Warm"
      },
      {
        label: "The Easy Charmer",
        blueprint: "A/B|A/F|B/C|Yes|B/C|A/E|B|Warm"
      },
      {
        label: "The Deep Thinker",
        blueprint: "A/D|B/E|B/D|Yes|A/B|A/E|B/D|Cold"
      }
    ],

    extra: [
      ["A/C", "A", "A/D"],
      ["A/C", "A", "A/D"],
      ["B/C", "A", "C/D"]
    ]
  }
];


// =====================================
// ELEMENTS AND STATE
// =====================================

const app = document.getElementById("app");

let step = 0;
let answers = [];


// =====================================
// START SCREEN
// =====================================

function start() {
  step = 0;
  answers = [];

  app.innerHTML = `
    <div class="pop">

      <div class="faces">
        ${ANIMALS.map(a => `<span>${a.emoji}</span>`).join("")}
      </div>

      <h1>Which animal are you?</h1>

      <p>
        11 personal questions.
        One animal that matches your personality.
      </p>

      <button class="primary" id="go">
        Let's go!
      </button>

    </div>
  `;

  document.getElementById("go").onclick = render;
}


// =====================================
// QUESTION SCREEN
// =====================================

function render() {
  const Q = QUESTIONS[step];

  const two = Q.opts.length === 2;

  app.innerHTML = `
    <div class="pop">

      <div class="dots">
        ${QUESTIONS.map((_, i) => `
          <i class="${i < step ? "done" : i === step ? "now" : ""}"></i>
        `).join("")}
      </div>

      <span class="qn">
        Question ${step + 1} of ${QUESTIONS.length}
      </span>

      <div class="art">${Q.art}</div>

      <h2 id="question"></h2>

      <div class="opts ${two ? "two" : ""}"></div>

      ${step > 0
        ? '<button class="ghost-back" id="back">← Back</button>'
        : ""
      }

    </div>
  `;

  app.querySelector("#question").textContent = Q.q;

  const box = app.querySelector(".opts");

  Q.opts.forEach(([key, label], index) => {
    const button = document.createElement("button");

    button.className = "opt o" + ((index % 6) + 1);

    if (two) {
      button.textContent = label;
    } else {
      button.innerHTML = "<b></b><span></span>";

      button.querySelector("b").textContent = key;
      button.querySelector("span").textContent = label;
    }

    button.onclick = () => {
      answers[step] = key;

      step++;

      if (step < QUESTIONS.length) {
        render();
      } else {
        result();
      }
    };

    box.appendChild(button);
  });

  const back = document.getElementById("back");

  if (back) {
    back.onclick = () => {
      step--;
      render();
    };
  }
}


// =====================================
// MATCHING LOGIC
// =====================================

function slots(combo) {
  return combo.blueprint.split("|").map(
    slot => slot.split("/")
  );
}

function result() {

  const ranked = ANIMALS.map(animal => {

    const best = animal.combos.map((combo, comboIndex) => {

      let matches = 0;
      let score = 0;

      const blueprintSlots = slots(combo);

      // Original 8 questions

      blueprintSlots.forEach((slot, i) => {

        if (slot.includes(answers[i])) {

          matches++;

          score +=
            1 +
            0.3 * (1 - slot.length / QUESTIONS[i].opts.length) +
            (QUESTIONS.length - i) * 0.0005;
        }

      });

      // New personal questions (9, 10 and 11)

      animal.extra[comboIndex].forEach((slot, i) => {

        const questionIndex = i + 8;
        const acceptedAnswers = slot.split("/");

        if (acceptedAnswers.includes(answers[questionIndex])) {

          matches++;

          score += 1.15;
        }

      });

      return {
        combo,
        matches,
        score
      };

    }).sort((a, b) => b.score - a.score);

    return {
      animal,
      ...best[0]
    };

  }).sort((a, b) => b.score - a.score);


  // =====================================
  // WINNER
  // =====================================

  const top = ranked[0];
  const second = ranked[1];

  const exact = top.matches === QUESTIONS.length;

  // =====================================
  // RESULT SCREEN
  // =====================================

  app.innerHTML = `
    <div class="pop">

      <div class="dots">
        ${QUESTIONS.map(() => '<i class="done"></i>').join("")}
      </div>

      <div class="big">${top.animal.emoji}</div>

      <p class="muted" style="margin-bottom:4px">
        Your animal is...
      </p>

      <h1>${top.animal.name}!</h1>

      <div class="pills">

        <span class="pill hl">
          ${top.combo.label}
        </span>

        <span class="pill">
          ${
            exact
              ? "Perfect combination"
              : top.matches + " of " + QUESTIONS.length + " answers matched"
          }
        </span>

        ${
          !exact && second.matches > 0
            ? `
              <span class="pill">
                Runner-up: ${second.animal.emoji} ${second.animal.name}
              </span>
            `
            : ""
        }

      </div>

      <p>${top.animal.text}</p>

      <p class="muted" style="margin-bottom:6px">
        Your answers
      </p>

      <div class="combo">
        ${answers.map(x => `<i>${x}</i>`).join("")}
      </div>

      <p class="muted">
        Closest personality combination:
        ${top.combo.label}
      </p>

      <button class="primary" id="again">
        Try again
      </button>

    </div>
  `;

  document.getElementById("again").onclick = start;
}


// =====================================
// DARK MODE
// =====================================

const root = document.documentElement;
const themeBtn = document.getElementById("theme");

function applyTheme(theme, save = false) {

  root.setAttribute("data-theme", theme);

  themeBtn.setAttribute(
    "aria-checked",
    theme === "dark"
  );

  if (save) {
    try {
      localStorage.setItem("quiz-theme", theme);
    } catch (e) {
      // Storage may be unavailable.
    }
  }
}

let savedTheme = null;

try {
  savedTheme = localStorage.getItem("quiz-theme");
} catch (e) {
  // Use system preference if storage is unavailable.
}

const systemDark = window.matchMedia(
  "(prefers-color-scheme: dark)"
).matches;

applyTheme(
  savedTheme || (systemDark ? "dark" : "light")
);

themeBtn.onclick = () => {

  const current =
    root.getAttribute("data-theme");

  applyTheme(
    current === "dark" ? "light" : "dark",
    true
  );

};


// =====================================
// INITIALIZE
// =====================================

start();
