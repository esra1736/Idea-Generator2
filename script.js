const ideas = [
  "a habit tracker",
  "a to-do list app",
  "a weather app",
  "a study planner",
  "a personal portfolio website",
  "a quiz game",
  "a storymode game",
  "an animation",
  "a note-taking app",
  "a mood tracker",
  "a minimalist game",
  "a fake startup landing page",
  "a rock, paper, scissors game",
  "a countdown timer",
  "an annoying password generator",
  "a typing tester",
  "an iq test",
  "a percy jackson cabin test(for all the PJO fans out there)",
  "a fake tetris game",
  "tic tac toe",
  "a hangman game",
  "an overcomplicated way to turn down your brightness level",
  "another idea generator",
  "a calculator",
  "a prison break game"
];

const difficulties = [
  "Beginner",
  "Intermediate",
  "Hard",
  "Impossible",
  "Only for the Legends",
  "For the unemployed"
];

const techStacks = [
  "HTML, CSS, and JavaScript",
  "JavaScript only(good luck)",
  "HTML and CSS",
  "CSS ONLY(you're cooked)",
  "HTML ONLY(it's going to look real boring)"
  
];

const times = [
  "1 day",
  "2 days",
  "a weekend",
  "4 days",
  "a week",
  "a lifetime(probably)",
  "wayyyyy longer than you think",
  "Until you give up"

];

const dares = [
  "without using Google",
  "without copy-pasting any code",
  "using the ugliest colors possible",
  "with dark mode ONLY",
  "as if its a startup MVP",
  "with at least one unnecessary animation",
  "while explaining your code out loud",
  "while limiting yourself to 100 lines of code",
  "but the UI must be intentionally terrible",
  "and it must still somehow work on mobile",
  "with the most jaw-dropping UI and graphics known to man"
];
const button = document.getElementById("generate-btn");
const mainChallenge = document.getElementById("main-challenge");
const timeText = document.getElementById("time-text");
const dareText = document.getElementById("dare-text");
function randomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}
button.addEventListener("click", () => {
  const idea = randomItem(ideas);
  const tech = randomItem(techStacks);
  const difficulty = randomItem(difficulties);
  const time = randomItem(times);
  const dare = randomItem(dares);
  mainChallenge.textContent =
    `Build ${idea} using ${tech}. Difficulty: ${difficulty}.`;
  timeText.textContent = `Estimated time: ${time}`;
  dareText.textContent = ` Dare: Do it ${dare}.`;
});

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    themeToggle.textContent = "Dark mode";
  } else {
    themeToggle.textContent = "Light mode";
  }
});
