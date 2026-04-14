// ✅ Lessons with exact texts
const lessons = {

  basic: {
    30: "The sun is bright and the day feels warm.",
    60: "A small cat runs in the yard and plays with a ball while the sun shines brightly in the clear blue sky.",
    120: "A boy walks to the park every morning and plays with his friends. They laugh, run, and enjoy their time together. After playing, they sit under a tree and talk about their day.",
    180: "A girl wakes up early and helps her mother at home. She cleans her room, eats breakfast, and goes to school with her friends. In the evening, she plays outside and enjoys fresh air. At night, she finishes her homework and listens to a short story before going to sleep happily.",
    300: "A young boy lives in a small village with his family and enjoys a simple life. Every morning, he wakes up early and helps his father in the fields. After that, he goes to school and learns new things with his classmates. In the afternoon, he returns home and plays games with his friends near the river. They laugh, run, and share stories together. In the evening, he sits with his family and eats dinner. At night, he listens to his grandfather’s stories and slowly falls asleep with peaceful thoughts in his mind."
  },

  intermediate: {
    30: "The wind moves through the trees as leaves fall gently, creating a peaceful and calm feeling in the quiet evening.",
    60: "Ali started learning typing to improve his computer skills. At first, he faced difficulty, but with daily practice, his speed improved. He became more confident and began to enjoy typing without looking at the keyboard.",
    120: "A small coffee shop in the city is always full of people who enjoy quiet time. Some come to read books, while others work on their laptops. A writer often sits near the window and types stories. He watches people passing by and finds inspiration in their daily lives. The soft music and warm lights make the place comfortable. Many visitors return again because they feel relaxed and focused in this environment.",
    180: "Learning new skills requires patience, effort, and consistency. Many people expect quick results, but real improvement takes time. Typing is a skill that develops through daily practice and focus. In the beginning, mistakes are common, and progress may feel slow. However, with determination, speed and accuracy gradually improve. As fingers become familiar with the keyboard, typing becomes more natural. This helps save time and increases productivity in both studies and work. People who practice regularly often see noticeable improvement within weeks. Staying motivated and consistent is the key to long-term success in any skill.",
    300: "Technology has changed the way people communicate and perform daily tasks. In the past, writing was mostly done by hand, and sending messages required time and patience. Today, typing allows instant communication across the world. This has made typing an essential skill for students, professionals, and everyday users. Fast and accurate typing can improve productivity and reduce effort in many tasks. However, achieving this level requires consistent practice and focus. Beginners often struggle with speed and accuracy, but gradual improvement builds confidence. Many online tools provide lessons and exercises to support learning. By practicing regularly, users can track their progress and identify weak areas. Over time, typing becomes a natural habit rather than a difficult task. This transformation not only saves time but also improves efficiency in digital communication."
  },

  advanced: {
    30: "The gentle sound of rain combined with cool air creates a calm environment where thoughts flow freely, allowing the mind to focus deeply without distraction.",
    60: "In a rapidly changing world, adaptability has become an essential quality for success. Individuals who accept challenges and remain consistent in their efforts often discover opportunities that others fail to notice, leading to continuous personal and professional growth over time.",
    120: "Mastering any skill requires a combination of patience, discipline, and deliberate practice. Rather than seeking immediate perfection, individuals should focus on gradual improvement over time. Each mistake provides valuable feedback, helping to refine performance and build confidence. Typing, for instance, may appear simple, but it demands coordination between the mind and fingers. As practice continues, muscle memory develops, reducing the need to consciously think about each keystroke. This allows for smoother and faster expression of ideas. Consistency plays a crucial role in this process, as regular effort leads to measurable progress. Those who remain committed to improvement eventually achieve both speed and accuracy, transforming a basic skill into an advanced capability.",
    180: "In modern society, efficiency and clarity are highly valued, especially in digital communication. Typing has evolved into a fundamental skill that supports various professional and personal activities. From writing emails to developing software, the ability to type quickly and accurately significantly enhances productivity. Achieving mastery in typing requires more than simple repetition; it involves focused practice and continuous improvement. Beginners often struggle with coordination and accuracy, but persistence leads to noticeable progress. Over time, the brain adapts, and muscle memory allows for smoother performance. This transformation enables individuals to concentrate on content rather than the mechanics of typing. Furthermore, improved typing skills contribute to better time management and reduced stress in demanding tasks. As technology continues to advance, the importance of efficient typing will only increase, making it a valuable skill for future success.",
    300: "Success in any discipline is rarely the result of sudden effort but instead develops through consistent dedication over an extended period. In the case of typing, beginners often face challenges such as slow speed, frequent errors, and difficulty locating keys. These obstacles can be discouraging, but they are a natural part of the learning process. With regular practice, individuals gradually build muscle memory, allowing their fingers to move more efficiently across the keyboard. This reduces hesitation and improves both speed and accuracy. As the need to consciously think about each keystroke decreases, the mind becomes free to focus entirely on ideas and creativity. This shift marks a significant milestone in skill development. Furthermore, typing becomes an essential tool for communication, enabling users to express thoughts clearly and quickly in a digital environment. Professionals across various fields rely on this ability to complete tasks efficiently and meet deadlines. The journey toward mastery requires patience, discipline, and a willingness to learn from mistakes. Over time, consistent effort transforms typing from a basic mechanical task into a seamless and intuitive process that enhances productivity and creativity in everyday life."
  }

};

let timer;
let timeLeft = 0;

const textDisplay = document.getElementById("textDisplay");
const input = document.getElementById("input");

const correctSound = new Audio("https://www.soundjay.com/buttons/sounds/button-3.mp3");
const wrongSound = new Audio("https://www.soundjay.com/buttons/sounds/button-10.mp3");

// ✅ small fix for sound spam
function playSound(sound){
  sound.currentTime = 0;
  sound.play();
}

function generateText() {
  const level = document.getElementById("level").value;
  const time = document.getElementById("timeSelect").value;

  const text = lessons[level][time];

  textDisplay.innerHTML = text
    .split("")
    .map(c => `<span>${c}</span>`)
    .join("");
}

function startTest() {
  timeLeft = parseInt(document.getElementById("timeSelect").value);
  input.value = "";
  input.disabled = false;
  input.focus();

  generateText();

  clearInterval(timer);
  timer = setInterval(updateTimer, 1000);
}

function updateTimer() {
  timeLeft--;
  let min = Math.floor(timeLeft / 60);
  let sec = timeLeft % 60;
  document.getElementById("time").innerText =
    `${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;
  if (timeLeft <= 0) finishTest();
}

input.addEventListener("input", () => {
  const chars = textDisplay.querySelectorAll("span");
  const typed = input.value.split("");
  let correct = 0;

  chars.forEach((char,i)=>{
    if(typed[i]==null){
      char.classList.remove("correct","wrong");
    } else if(typed[i]===char.innerText){
      if(!char.classList.contains("correct")) playSound(correctSound); // ✅ fix
      char.classList.add("correct");
      char.classList.remove("wrong");
      correct++;
    } else {
      if(!char.classList.contains("wrong")) playSound(wrongSound); // ✅ fix
      char.classList.add("wrong");
      char.classList.remove("correct");
    }
  });

  let accuracy = ((correct/typed.length)*100||0).toFixed(0);
  document.getElementById("accuracy").innerText = accuracy + "%";
  let progress = ((typed.length/chars.length)*100).toFixed(0);
  document.getElementById("progress").innerText = progress + "%";
});

function finishTest(){
  clearInterval(timer);
  input.disabled = true;
}

function resetTest(){
  clearInterval(timer);
  input.value = "";
  textDisplay.innerHTML = "";
  document.getElementById("time").innerText = "00:00";
  document.getElementById("progress").innerText = "0%";
  document.getElementById("accuracy").innerText = "100%";
}

const btn = document.getElementById("themeToggle");

btn.onclick = () => {
  document.body.classList.toggle("dark");
  btn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
};

// ✅ FIXED duplicate without deleting (override properly)
document.getElementById("themeToggle").onclick = btn.onclick;