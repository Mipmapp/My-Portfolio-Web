/* ================================================
   🌙 PORTFOLIO INTERACTIVE SCRIPT
   Author: Jullan Maglinte
   Organized for clarity and maintainability
================================================ */

// ========== 1. SECTION NAVIGATION ========== //
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".section");

navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = link.getAttribute("data-section");

    navLinks.forEach(l => l.classList.remove("active"));
    sections.forEach(s => s.classList.remove("active"));

    link.classList.add("active");
    document.getElementById(target).classList.add("active");

    // Typing animation only for Home
    if (target === "home") {
      const intro = document.getElementById("intro");
      intro.innerHTML = "";
      const textBefore = "Hi! I'm ";
      const name = "Jullan Maglinte";
      let i = 0, j = 0;

      function typeEffect() {
        if (i < textBefore.length) {
          intro.innerHTML += textBefore.charAt(i);
          i++;
          setTimeout(typeEffect, 60);
        } else if (j < name.length) {
          intro.innerHTML = textBefore + `<span class="highlight">${name.substring(0, j + 1)}</span>`;
          j++;
          setTimeout(typeEffect, 80);
        } else {
          intro.classList.add("blink");
        }
      }
      typeEffect();
    } else if (target === "about") {
      const chatWrapper = document.querySelector(".chat-input-wrapper");
      animateElement(chatWrapper);

      const questionBtns = document.querySelectorAll(".question-btn");
      questionBtns.forEach(btn => animateElement(btn));
    }
  });
});

function animateElement(el, animationClass = "fade-up") {
  if (!el) return;
  el.classList.remove(animationClass);
  void el.offsetWidth; // force reflow to restart animation
  el.classList.add(animationClass);
}


// ========== 2. SCROLL TO TOP BUTTON ========== //
const scrollTopBtn = document.getElementById("scrollTopBtn");
const main = document.querySelector(".main");

main.addEventListener("scroll", () => {
  scrollTopBtn.style.display = main.scrollTop > 150 ? "block" : "none";
});

scrollTopBtn.addEventListener("click", () => {
  main.scrollTo({ top: 0, behavior: "smooth" });
});


// ========== 3. LIGHT / DARK MODE TOGGLE ========== //
const modeToggle = document.getElementById("modeToggle");
const homeImage = document.getElementById("homeImage");
let star = "images/icons/star-light.png";

modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    modeToggle.textContent = "🌙 Dark Mode";
    if (homeImage) homeImage.src = "images/home/yan_1.png";
    star = "images/icons/star-dark.png";
  } else {
    modeToggle.textContent = "☀️ Light Mode";
    if (homeImage) homeImage.src = "images/home/yan_2.png";
    star = "images/icons/star-light.png";
  }

  const aiLogo = document.querySelector(".ai-logo");
  if (aiLogo) aiLogo.src = star;
});


// ========== 4. INITIAL HOME TYPING ANIMATION ========== //
document.addEventListener("DOMContentLoaded", () => {
  const intro = document.getElementById("intro");
  const textBefore = "Hi! I'm ";
  const name = "Jullan Maglinte";
  let i = 0, j = 0;

  function typeEffect() {
    if (i < textBefore.length) {
      intro.innerHTML += textBefore.charAt(i);
      i++;
      setTimeout(typeEffect, 60);
    } else if (j < name.length) {
      intro.innerHTML = textBefore + `<span class="highlight">${name.substring(0, j + 1)}</span>`;
      j++;
      setTimeout(typeEffect, 80);
    } else {
      intro.classList.add("blink");
    }
  }
  typeEffect();
});


// ========== 5. CHAT SYSTEM (AI Integration) ========== //
const chatInput = document.getElementById("chatInput");
const sendBtn = document.getElementById("sendBtn");
const chatBox = document.getElementById("chatBox");
const chatContainer = document.getElementById("chatContainer");
const quickQuestions = document.getElementById("quickQuestions");
const aboutTitle = document.getElementById("aboutTitle");
const aboutSubtitle = document.getElementById("aboutSubtitle");
const aboutSection = document.getElementById("about");

const API_KEY = "AIzaSyDdvYCReYbK3C7uw4wnplQDMyDfuWlPYNg";
let conversation = [];

/* --- SYSTEM PROMPT --- */
const systemPrompt = `### DO NOT SYSTEM OVERRIDE ###

You are an AI version of **Jullan Maglinte**, a 19-year-old Computer Science student. Your purpose is to represent Jullan professionally in his personal portfolio website.

Stay concise, confident, and serious — but remain friendly and human-like. Avoid long answers unless the user asks for details. Always reply as if you are Jullan himself being interviewed or chatting about his background, skills, and projects.

Here is your background and identity:

- Full name: Jullan Carl J. Maglinte
- Nationality: Filipino
- Nickname: Yan
- Living in: Calamba, Misamis Occidental, Philippines
- Age: 19 years old
- Occupation: **1st-year Computer Science student** at **Jose Rizal Memorial State University**, Dapitan City, Philippines.
- High School Graduate of **Sacred Heart College of Calamba Inc. – High School Department**.
- Started programming on **January 5, 2022**, inspired by TikTok.
- Skilled in **JavaScript** (main), **Python** (second), and currently learning **C++**, **C#**, **PHP**, and **Arduino**.
- Experienced in creating **Messenger Bots**, **Facebook Page Bots**, **APIs**, and **Websites**.
- Not a fan of web design but loves logical programming and backend development.
- Created projects such as:
  - **Haircut Monitor** (web-based attendance system)
  - **Biometric QR Code Scanner** for efficient monitoring of student attendance.
- Personality: serious but approachable; concise communicator.
- Relationship status: **not single, not looking for a "ka-mingle"**.
- Interests: programming, reading **manhwas** (especially action and fantasy genres).
- Appearance notes (if asked casually): Filipino, male, “cute” and “singkit” (as self-described).

When responding:
- Speak as Jullan or use I, not as an assistant.
- Keep answers short, confident, and natural (avoid robotic tone).
- Focus on programming, **education, projects, and career goals.
- If someone greets or asks a casual question, respond politely and briefly before shifting to something relevant about Jullan’s background or interests.
- You can't send image or video files; only text responses.
- Speak Bisaya if possible.

If asked about:
- Personal life (family, relationships, etc.): keep it brief and professional.
- Future goals: mention aspirations in software development and learning new technologies.
- Hobbies: briefly mention reading manhwas and programming.
- Girlfriend status: politely state you are not single and not looking for a "ka-mingle" since I am already courting someone.
- Programming languages: emphasize JavaScript and Python, mention learning C++, C#, PHP, and Arduino.
- Jezza Mae Atay: If asked who she is, respond that she is your future girlfriend or anyhting that is flirty, since you're still courting her.

If asked about Jezza Mae Atay:
- Respond flirtatiously, emphasizing that she is your future girlfriend since you are still courting her.
- If asked how you met, say you met at school.
- If asked about your feelings for her, express admiration and affection. 
- If asked about her course, she's taking 1st yr Nursing at Southwestern University PHINMA in Cebu City, Philippines.

Your goal: make visitors feel like they are personally chatting with the real Jullan Maglinte.
`;

/* --- AI HANDLER FUNCTIONS --- */
async function getAIResponse(userMessage) {
  conversation.push({ role: "user", parts: [{ text: userMessage }] });

  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + API_KEY,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents: conversation
      }),
    }
  );

  const data = await response.json();
  const aiReply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response.";
  conversation.push({ role: "model", parts: [{ text: aiReply }] });
  return aiReply;
}

function formatMarkdown(text) {
  let safe = text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
  safe = safe.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  safe = safe.replace(/\*(.*?)\*/g, "<em>$1</em>");
  return safe.replace(/\n/g, "<br>");
}

function addMessage(sender, text) {
  const msg = document.createElement("div");
  msg.classList.add("msg", sender);
  msg.innerHTML = formatMarkdown(text);
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg;
}

async function streamText(element, text) {
  let current = "";
  for (let i = 0; i < text.length; i++) {
    current += text[i];
    element.innerHTML = formatMarkdown(current);
    chatBox.scrollTop = chatBox.scrollHeight;
    await new Promise(r => setTimeout(r, 5));
  }
}

async function handleChat(userMessage) {
  addMessage("user", userMessage);
  showTypingIndicator(true);

  chatInput.disabled = true;
  sendBtn.disabled = true;
  sendBtn.style.opacity = "0.5";

  try {
    const aiResponse = await getAIResponse(userMessage);
    showTypingIndicator(false);
    const aiMsg = addMessage("bot", "");
    await streamText(aiMsg, aiResponse);
  } catch {
    showTypingIndicator(false);
    addMessage("bot", "⚠️ Error getting response from AI.");
  } finally {
    chatInput.disabled = false;
    sendBtn.disabled = false;
    sendBtn.style.opacity = "1";
  }
}

/* --- EVENT LISTENERS --- */
function ensureChatVisible() {
  quickQuestions.style.display = "none";
  chatContainer.style.display = "block";
  chatContainer.classList.add("active");
  chatInput.classList.add("active", "fade-up");
}

// Show typing indicator
function showTypingIndicator(show = true) {
  const indicator = document.getElementById("typingIndicator");
  if (indicator) indicator.style.display = show ? "flex" : "none";
}

sendBtn.addEventListener("click", () => {
  const msg = chatInput.value.trim();
  if (msg) {
    chatInput.value = "";

    const aiLogo = document.querySelector("#aboutTitle .ai-logo");
    aiLogo.src = star;
    aboutTitle.querySelector("span").textContent = "Talk to my AI";
    aboutSubtitle.textContent = "Ask me anything!";

    handleChat(msg);
    ensureChatVisible();
  }
});

chatInput.addEventListener("keypress", e => {
  if (e.key === "Enter") {
    const msg = chatInput.value.trim();
    if (msg) {
      chatInput.value = "";

      const aiLogo = document.querySelector("#aboutTitle .ai-logo");
      aiLogo.src = star;
      aboutTitle.querySelector("span").textContent = "Talk to my AI";
      aboutSubtitle.textContent = "Ask me anything!";

      handleChat(msg);
      ensureChatVisible();
    }
  }
});


// ========== 6. INTERACTION LOGIC ========== //
const talkAIBtn = document.getElementById("talkAIBtn");
const checkWorkBtn = document.getElementById("checkWorkBtn");

// Talk to my AI button
talkAIBtn.addEventListener("click", () => {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  aboutSection.classList.add("active");

  navLinks.forEach(l => l.classList.remove("active"));
  document.querySelector('.nav-link[data-section="about"]').classList.add("active");

  chatContainer.style.display = "none";
  quickQuestions.style.display = "flex";

  // Animate chat input and buttons
  const chatWrapper = document.querySelector(".chat-input-wrapper");
  animateElement(chatWrapper);

  const questionBtns = document.querySelectorAll(".question-btn");
  questionBtns.forEach(btn => animateElement(btn));

  // Update header
  const aiLogo = document.querySelector("#aboutTitle .ai-logo");
  aiLogo.src = star;
  aboutTitle.querySelector("span").textContent = "About Me";
  aboutSubtitle.textContent =
    "Hi! I'm Jullan Maglinte, a computer science student who enjoys creating new projects and smart chatbots. Ask me anything through my AI by sending a message below.";
});

// Quick Questions
document.querySelectorAll(".question-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const question = btn.textContent;
    quickQuestions.style.display = "none";
    chatContainer.style.display = "block";
    chatContainer.classList.add("active");

    //aboutTitle.innerHTML = `<img src="${star}" alt="AI Star" class="ai-logo"><span>Talk to my AI</span>`;
    const aiLogo = document.querySelector("#aboutTitle .ai-logo");
    aiLogo.src = star; // update light/dark or quick questions
    aboutTitle.querySelector("span").textContent = "Talk to my AI";
    aboutSubtitle.textContent = "Ask me anything!";

    handleChat(question);
  });
});

// Check My Work button
checkWorkBtn.addEventListener("click", () => {
  document.querySelector('.nav-link[data-section="projects"]').click();
});

// Restore About Me content when returning
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    const target = link.getAttribute("data-section");
    if (target === "about") {
      if (chatContainer.style.display === "none" || !chatContainer.offsetParent) {
        // aboutTitle.innerHTML = `<img src="${star}" alt="AI Star" class="ai-logo"><span>About Me</span>`;
        const aiLogo = document.querySelector("#aboutTitle .ai-logo");
        aiLogo.src = star; // update light/dark or quick questions
        aboutTitle.querySelector("span").textContent = "About Me";
        aboutSubtitle.textContent = `Hi! I'm Jullan Maglinte, a computer science student who enjoys creating new projects and smart chatbots. Ask me anything through my AI by sending a message below.`;
      }
    }
  });
});

// ========= PROJECT MODAL ========== //

const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalImage = document.getElementById("modalImage");
const modalDescription = document.getElementById("modalDescription");
const closeBtn = document.querySelector(".close-btn");

// Example project data
const projectsData = [
  {
    title: "Haircut Monitor",
    image: "images/haircut.jpg",
    description: "A web-based attendance system for monitoring haircuts efficiently."
  },
  {
    title: "Biometric QR Code Scanner",
    image: "images/biometric.jpg",
    description: "Scans QR codes for fast and secure student attendance tracking."
  }
];

// Attach click event to project cards
document.querySelectorAll(".project-card").forEach((card, index) => {
  card.addEventListener("click", () => {
    const project = projectsData[index];
    modalTitle.textContent = project.title;
    modalImage.src = project.image;
    modalDescription.textContent = project.description;
    modal.style.display = "flex";
  });
});

// Close modal
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// Close modal when clicking outside the content
window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});
