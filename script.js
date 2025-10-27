const questions = [
  { q: "2 + 2 = ?", opts: ["3", "4", "5", "6"], ans: 1 },
  { q: "भारत की राजधानी क्या है?", opts: ["दिल्ली", "मुंबई", "कोलकाता", "चेन्नई"], ans: 0 }
];

let current = 0;
let timerValue = 10;
let interval;
const circle = document.querySelector('.progress-ring__circle');
const radius = circle.r.baseVal.value;
const circumference = 2 * Math.PI * radius;
circle.style.strokeDasharray = `${circumference} ${circumference}`;
circle.style.strokeDashoffset = 0;

function setProgress(percent) {
  const offset = circumference - percent / 100 * circumference;
  circle.style.strokeDashoffset = offset;
}

function startTimer() {
  clearInterval(interval);
  let time = timerValue;
  document.getElementById("timer").innerText = time;
  setProgress(100);
  interval = setInterval(() => {
    time--;
    document.getElementById("timer").innerText = time;
    setProgress((time / timerValue) * 100);
    if (time <= 0) {
      clearInterval(interval);
      nextQuestion();
    }
  }, 1000);
}

function loadQuestion() {
  const q = questions[current];
  document.getElementById("question").innerText = q.q;
  const optsDiv = document.getElementById("options");
  optsDiv.innerHTML = "";
  q.opts.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(i);
    optsDiv.appendChild(btn);
  });
  startTimer();
}

function checkAnswer(i) {
  clearInterval(interval);
  const q = questions[current];
  if (i === q.ans) alert("✅ सही उत्तर!");
  else alert(`❌ गलत! सही उत्तर: ${q.opts[q.ans]}`);
  nextQuestion();
}

function nextQuestion() {
  current++;
  if (current < questions.length) loadQuestion();
  else alert("✅ क्विज़ समाप्त!");
}

loadQuestion();
