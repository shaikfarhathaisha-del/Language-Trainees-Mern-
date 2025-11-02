/* Learnova - main script
   - STATIC WEBSITE with optional MongoDB authentication
   - Works without login (guest mode)
   - Login/Signup for showcase and data persistence
   - Multi-language support
   - History & badges synced with server (if logged in)
*/

// API Configuration
const API_URL = window.location.origin;
let authToken = localStorage.getItem('authToken') || null;
let currentUser = null;
let isGuestMode = true; // Default to guest mode (static website)

const lessons = {
  Korean: [
    {
      title: "Lesson 1: Greetings",
      content: [
        "Hello → 안녕하세요 (Annyeonghaseyo)",
        "Goodbye → 안녕히 가세요 (Annyeonghi gaseyo)",
        "Thank you → 감사합니다 (Gamsahamnida)",
        "Yes → 네 (Ne)",
        "No → 아니요 (Aniyo)"
      ]
    },
    {
      title: "Lesson 2: Numbers",
      content: [
        "One → 하나 (Hana)",
        "Two → 둘 (Dul)",
        "Three → 셋 (Set)",
        "Four → 넷 (Net)",
        "Five → 다섯 (Daseot)"
      ]
    },
    {
      title: "Lesson 3: Food",
      content: [
        "Rice → 밥 (Bap)",
        "Water → 물 (Mul)",
        "Tea → 차 (Cha)",
        "Apple → 사과 (Sagwa)",
        "Fish → 생선 (Saengseon)"
      ]
    },
    {
      title: "Lesson 4: Colors",
      content: [
        "Red → 빨강 (Ppalgang)",
        "Blue → 파랑 (Parang)",
        "Green → 초록 (Chorok)",
        "Yellow → 노랑 (Norang)",
        "Black → 검정 (Geomjeong)"
      ]
    },
    {
      title: "Lesson 5: Animals",
      content: [
        "Dog → 개 (Gae)",
        "Cat → 고양이 (Goyangi)",
        "Bird → 새 (Sae)",
        "Cow → 소 (So)",
        "Horse → 말 (Mal)"
      ]
    }
  ],

  Japanese: [
    {
      title: "Lesson 1: Greetings",
      content: [
        "Hello → こんにちは (Konnichiwa)",
        "Goodbye → さようなら (Sayonara)",
        "Thank you → ありがとう (Arigatou)",
        "Yes → はい (Hai)",
        "No → いいえ (Iie)"
      ]
    },
    {
      title: "Lesson 2: Numbers",
      content: [
        "One → 一 (Ichi)",
        "Two → 二 (Ni)",
        "Three → 三 (San)",
        "Four → 四 (Yon)",
        "Five → 五 (Go)"
      ]
    },
    {
      title: "Lesson 3: Food",
      content: [
        "Rice → ご飯 (Gohan)",
        "Water → 水 (Mizu)",
        "Tea → お茶 (Ocha)",
        "Apple → りんご (Ringo)",
        "Fish → 魚 (Sakana)"
      ]
    },
    {
      title: "Lesson 4: Colors",
      content: [
        "Red → 赤 (Aka)",
        "Blue → 青 (Ao)",
        "Green → 緑 (Midori)",
        "Yellow → 黄 (Ki)",
        "Black → 黒 (Kuro)"
      ]
    },
    {
      title: "Lesson 5: Animals",
      content: [
        "Dog → 犬 (Inu)",
        "Cat → 猫 (Neko)",
        "Bird → 鳥 (Tori)",
        "Cow → 牛 (Ushi)",
        "Horse → 馬 (Uma)"
      ]
    }
  ],

  Chinese: [
    {
      title: "Lesson 1: Greetings",
      content: [
        "Hello → 你好 (Nǐ hǎo)",
        "Goodbye → 再见 (Zàijiàn)",
        "Thank you → 谢谢 (Xièxiè)",
        "Yes → 是 (Shì)",
        "No → 不是 (Bù shì)"
      ]
    },
    {
      title: "Lesson 2: Numbers",
      content: [
        "One → 一 (Yī)",
        "Two → 二 (Èr)",
        "Three → 三 (Sān)",
        "Four → 四 (Sì)",
        "Five → 五 (Wǔ)"
      ]
    },
    {
      title: "Lesson 3: Food",
      content: [
        "Rice → 饭 (Fàn)",
        "Water → 水 (Shuǐ)",
        "Tea → 茶 (Chá)",
        "Apple → 苹果 (Píngguǒ)",
        "Fish → 鱼 (Yú)"
      ]
    },
    {
      title: "Lesson 4: Colors",
      content: [
        "Red → 红 (Hóng)",
        "Blue → 蓝 (Lán)",
        "Green → 绿 (Lǜ)",
        "Yellow → 黄 (Huáng)",
        "Black → 黑 (Hēi)"
      ]
    },
    {
      title: "Lesson 5: Animals",
      content: [
        "Dog → 狗 (Gǒu)",
        "Cat → 猫 (Māo)",
        "Bird → 鸟 (Niǎo)",
        "Cow → 牛 (Niú)",
        "Horse → 马 (Mǎ)"
      ]
    }
  ],

  French: [
    {
      title: "Lesson 1: Greetings",
      content: [
        "Hello → Bonjour",
        "Goodbye → Au revoir",
        "Thank you → Merci",
        "Yes → Oui",
        "No → Non"
      ]
    },
    {
      title: "Lesson 2: Numbers",
      content: [
        "One → Un",
        "Two → Deux",
        "Three → Trois",
        "Four → Quatre",
        "Five → Cinq"
      ]
    },
    {
      title: "Lesson 3: Food",
      content: [
        "Rice → Riz",
        "Water → Eau",
        "Tea → Thé",
        "Apple → Pomme",
        "Fish → Poisson"
      ]
    },
    {
      title: "Lesson 4: Colors",
      content: [
        "Red → Rouge",
        "Blue → Bleu",
        "Green → Vert",
        "Yellow → Jaune",
        "Black → Noir"
      ]
    },
    {
      title: "Lesson 5: Animals",
      content: [
        "Dog → Chien",
        "Cat → Chat",
        "Bird → Oiseau",
        "Cow → Vache",
        "Horse → Cheval"
      ]
    }
  ],

  Spanish: [
    {
      title: "Lesson 1: Greetings",
      content: [
        "Hello → Hola",
        "Goodbye → Adiós",
        "Thank you → Gracias",
        "Yes → Sí",
        "No → No"
      ]
    },
    {
      title: "Lesson 2: Numbers",
      content: [
        "One → Uno",
        "Two → Dos",
        "Three → Tres",
        "Four → Cuatro",
        "Five → Cinco"
      ]
    },
    {
      title: "Lesson 3: Food",
      content: [
        "Rice → Arroz",
        "Water → Agua",
        "Tea → Té",
        "Apple → Manzana",
        "Fish → Pescado"
      ]
    },
    {
      title: "Lesson 4: Colors",
      content: [
        "Red → Rojo",
        "Blue → Azul",
        "Green → Verde",
        "Yellow → Amarillo",
        "Black → Negro"
      ]
    },
    {
      title: "Lesson 5: Animals",
      content: [
        "Dog → Perro",
        "Cat → Gato",
        "Bird → Pájaro",
        "Cow → Vaca",
        "Horse → Caballo"
      ]
    }
  ]
};

// app state
let selectedLanguage = "";
let selectedLevel = "";
let currentLesson = 0;
let flashIndex = 0;
let quizIndex = 0;
let score = 0;
let username = "";

// persisted arrays (now synced with server)
let history = [];
let badges = [];

/* ========== AUTHENTICATION FUNCTIONS ========== */

// API Helper Function
async function apiCall(endpoint, method = 'GET', body = null) {
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json'
    }
  };

  if (authToken) {
    options.headers['Authorization'] = `Bearer ${authToken}`;
  }

  if (body) {
    options.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${API_URL}${endpoint}`, options);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Request failed');
    }

    return data;
  } catch (error) {
    throw error;
  }
}

// Guest Mode - Start without login
function startAsGuest() {
  isGuestMode = true;
  username = "Guest";
  showPage('languagePage');
  updateHeaderInfo();
  updateNavAuth();
}

// Show Auth Modals
function showLoginModal() {
  document.getElementById('loginModal').style.display = 'flex';
  document.getElementById('loginError').classList.remove('show');
  document.getElementById('loginEmail').value = '';
  document.getElementById('loginPassword').value = '';
}

function closeLoginModal() {
  document.getElementById('loginModal').style.display = 'none';
}

function showSignupModal() {
  document.getElementById('signupModal').style.display = 'flex';
  document.getElementById('signupError').classList.remove('show');
  document.getElementById('signupUsername').value = '';
  document.getElementById('signupEmail').value = '';
  document.getElementById('signupPassword').value = '';
  document.getElementById('signupConfirmPassword').value = '';
}

function closeSignupModal() {
  document.getElementById('signupModal').style.display = 'none';
}

function openProfileModal() {
  if (isGuestMode) {
    alert('Please login to view your profile');
    return;
  }
  document.getElementById('profileUsername').textContent = username;
  document.getElementById('profileEmail').textContent = currentUser?.email || 'N/A';
  document.getElementById('profileLessons').textContent = history.length;
  document.getElementById('profileBadges').textContent = badges.length;
  document.getElementById('profileModal').style.display = 'flex';
}

function closeProfileModal() {
  document.getElementById('profileModal').style.display = 'none';
}

function toggleUserMenu() {
  const menu = document.querySelector('.user-menu');
  menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
}

// Update navbar based on auth status
function updateNavAuth() {
  const authButtons = document.getElementById('authNavButtons');
  const userSection = document.getElementById('userNavSection');
  
  if (isGuestMode) {
    authButtons.style.display = 'flex';
    userSection.style.display = 'none';
  } else {
    authButtons.style.display = 'none';
    userSection.style.display = 'block';
    document.getElementById('navUsername').textContent = username;
  }
}

// Handle Signup
async function handleSignup() {
  const usernameInput = document.getElementById('signupUsername').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value;
  const confirmPassword = document.getElementById('signupConfirmPassword').value;
  const errorDiv = document.getElementById('signupError');

  // Clear previous errors
  errorDiv.classList.remove('show');
  errorDiv.textContent = '';

  // Validation
  if (!usernameInput || !email || !password || !confirmPassword) {
    errorDiv.textContent = 'All fields are required';
    errorDiv.classList.add('show');
    return;
  }

  if (password !== confirmPassword) {
    errorDiv.textContent = 'Passwords do not match';
    errorDiv.classList.add('show');
    return;
  }

  if (password.length < 6) {
    errorDiv.textContent = 'Password must be at least 6 characters';
    errorDiv.classList.add('show');
    return;
  }

  try {
    const data = await apiCall('/api/auth/signup', 'POST', {
      username: usernameInput,
      email,
      password
    });

    // Save token and user data
    authToken = data.token;
    localStorage.setItem('authToken', authToken);
    currentUser = data.user;
    username = data.user.username;
    isGuestMode = false;

    // Load user data
    history = [];
    badges = [];

    // Close modal and update UI
    closeSignupModal();
    updateHeaderInfo();
    updateNavAuth();
    
    // Navigate to language selection if on welcome page
    if (document.getElementById('welcomePage').style.display !== 'none') {
      showPage('languagePage');
    }
    
    alert('Account created successfully! Welcome to Learnova! 🎉');
  } catch (error) {
    errorDiv.textContent = error.message;
    errorDiv.classList.add('show');
  }
}

// Handle Login
async function handleLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const errorDiv = document.getElementById('loginError');

  // Clear previous errors
  errorDiv.classList.remove('show');
  errorDiv.textContent = '';

  // Validation
  if (!email || !password) {
    errorDiv.textContent = 'Email and password are required';
    errorDiv.classList.add('show');
    return;
  }

  try {
    const data = await apiCall('/api/auth/login', 'POST', {
      email,
      password
    });

    // Save token and user data
    authToken = data.token;
    localStorage.setItem('authToken', authToken);
    currentUser = data.user;
    username = data.user.username;
    isGuestMode = false;

    // Load user history and badges from server
    history = data.user.history || [];
    badges = data.user.badges || [];

    // Close modal and update UI
    closeLoginModal();
    updateHeaderInfo();
    updateNavAuth();
    
    // Navigate to language selection if on welcome page
    if (document.getElementById('welcomePage').style.display !== 'none') {
      showPage('languagePage');
    }
    
    alert(`Welcome back, ${username}! 🌸`);
  } catch (error) {
    errorDiv.textContent = error.message;
    errorDiv.classList.add('show');
  }
}

// Save history to server (only if logged in)
async function saveHistoryToServer(historyEntry) {
  if (isGuestMode) return; // Skip if guest
  try {
    await apiCall('/api/user/history', 'POST', historyEntry);
  } catch (error) {
    console.error('Failed to save history:', error);
  }
}

// Save badge to server (only if logged in)
async function saveBadgeToServer(badge) {
  if (isGuestMode) return; // Skip if guest
  try {
    await apiCall('/api/user/badges', 'POST', { badge });
  } catch (error) {
    console.error('Failed to save badge:', error);
  }
}

/* ---------- UI helpers ---------- */
function showPage(pageId) {
  document.querySelectorAll("#app > section").forEach(s => s.style.display = "none");
  const el = document.getElementById(pageId);
  if (el) el.style.display = "block";
}

function updateHeaderInfo() {
  document.getElementById("displayUser").innerText = username ? `User: ${username}` : "";
  document.getElementById("displayLanguage").innerText = selectedLanguage ? `Language: ${selectedLanguage}` : "";
  document.getElementById("displayLevel").innerText = selectedLevel ? `Level: ${selectedLevel}` : "";
}

/* ---------- Login / navigation ---------- */

function goToLevel() {
  const sel = document.getElementById("language").value;
  if (!sel) { alert("Please choose a language."); return; }
  selectedLanguage = sel;
  updateHeaderInfo();
  showPage("levelPage");
}

function startLesson() {
  const lev = document.getElementById("level").value;
  if (!lev) { alert("Please choose a level."); return; }
  selectedLevel = lev;
  currentLesson = 0;
  flashIndex = 0;
  updateHeaderInfo();
  renderLesson();
  showPage("lessonPage");
}

/* ---------- Lesson flow ---------- */
function renderLesson() {
  const lessonData = lessons[selectedLanguage][currentLesson];
  document.getElementById("lessonTitle").innerText = `${selectedLanguage} - ${lessonData.title}`;
  document.getElementById("lessonContent").innerHTML = `<p>${lessonData.content[flashIndex]}</p>`;

  document.getElementById("nextQBtn").style.display = (flashIndex < lessonData.content.length - 1) ? "inline-block" : "none";
  document.getElementById("quizBtn").style.display = (flashIndex === lessonData.content.length - 1) ? "inline-block" : "none";

  // clear quiz UI
  document.getElementById("question").innerText = "";
  document.getElementById("options").innerHTML = "";
  document.getElementById("score").innerHTML = "";
  document.getElementById("nextLessonBtn").style.display = "none";
}

function nextQuestion() {
  const lessonData = lessons[selectedLanguage][currentLesson];
  if (flashIndex < lessonData.content.length - 1) {
    flashIndex++;
    renderLesson();
  }
}

/* ---------- Quiz flow ---------- */
function startQuiz() {
  quizIndex = 0;
  score = 0;
  showPage("quizPage");
  showQuestion();
}

function showQuestion() {
  const lessonData = lessons[selectedLanguage][currentLesson];
  if (quizIndex < lessonData.content.length) {
    const q = lessonData.content[quizIndex];
    const parts = q.split("→");
    document.getElementById("question").innerText = `What is "${parts[0].trim()}" in ${selectedLanguage}?`;

    // options
    const opts = lessonData.content.map(i => i.split("→")[1].trim());
    // shuffle
    const shuffled = opts.slice().sort(() => Math.random() - 0.5);
    const optDiv = document.getElementById("options");
    optDiv.innerHTML = "";
    shuffled.forEach(opt => {
      const btn = document.createElement("button");
      btn.innerText = opt;
      btn.onclick = () => checkAnswer(opt, parts[1].trim());
      optDiv.appendChild(btn);
    });
  } else {
    showResult();
  }
}

function checkAnswer(selected, correct) {
  if (selected === correct) score++;
  quizIndex++;
  showQuestion();
}

function showResult() {
  document.getElementById("question").innerText = "Lesson Completed!";
  document.getElementById("options").innerHTML = "";
  const lessonLen = lessons[selectedLanguage][currentLesson].content.length;
  const emoji = score >= lessonLen - 1 ? "🎉😃" : "🙂📖";
  document.getElementById("score").innerHTML = `<span class="emoji">${emoji}</span><br>Your Score: ${score}/${lessonLen}`;
  document.getElementById("nextLessonBtn").style.display = "inline-block";

  // record history (with language) and save to server
  const historyEntry = {
    language: selectedLanguage,
    level: selectedLevel,
    lesson: lessons[selectedLanguage][currentLesson].title,
    score
  };
  
  history.push({
    ...historyEntry,
    user: username,
    timestamp: new Date().toISOString()
  });

  // Save to server
  saveHistoryToServer(historyEntry);

  // award badge if score good
  if (score >= lessonLen - 1) {
    const badgeLabel = `${selectedLanguage} - ${lessons[selectedLanguage][currentLesson].title}`;
    // avoid duplicates of same badge for same lesson
    if (!badges.includes(badgeLabel)) {
      badges.push(badgeLabel);
      // Save badge to server
      saveBadgeToServer(badgeLabel);
    }
  }
}

/* ---------- next lesson ---------- */
function nextLesson() {
  currentLesson++;
  flashIndex = 0;
  if (currentLesson < lessons[selectedLanguage].length) {
    renderLesson();
    showPage("lessonPage");
  } else {
    // finished all lessons for the selected language
    document.getElementById("app").innerHTML = `<div class="container"><h2>🏆 ${username}, you completed all lessons for ${selectedLanguage}! Great job!</h2></div>`;
  }
}

/* ---------- history & badges UI ---------- */
function openHistoryModal() {
  populateHistory();
  document.getElementById("historyModal").style.display = "flex";
}
function closeHistoryModal() { document.getElementById("historyModal").style.display = "none"; }

function openBadgesModal() {
  populateBadges();
  document.getElementById("badgesModal").style.display = "flex";
}
function closeBadgesModal() { document.getElementById("badgesModal").style.display = "none"; }

function populateHistory() {
  const list = document.getElementById("historyList");
  if (!history.length) { list.innerHTML = "<p>No history yet!</p>"; return; }
  list.innerHTML = history.slice().reverse().map(h => {
    const when = new Date(h.timestamp).toLocaleString();
    return `<li><strong>${h.language}</strong> — ${h.lesson} — ${h.score} — <small>${when}</small></li>`;
  }).join("");
}

function populateBadges() {
  const container = document.getElementById("badgeContainer");
  if (!badges.length) { container.innerHTML = "<p>No badges yet!</p>"; return; }
  container.innerHTML = badges.map(b => `<div class="badge">🏅 ${b}</div>`).join("");
}

async function clearHistory() {
  if (!confirm("Clear learning history?")) return;
  
  if (isGuestMode) {
    // Guest mode - just clear local data
    history = [];
    populateHistory();
    alert('History cleared!');
    return;
  }
  
  try {
    await apiCall('/api/user/history', 'DELETE');
    history = [];
    populateHistory();
    alert('History cleared successfully!');
  } catch (error) {
    alert('Failed to clear history: ' + error.message);
  }
}

async function clearBadges() {
  if (!confirm("Clear badges?")) return;
  
  if (isGuestMode) {
    // Guest mode - just clear local data
    badges = [];
    populateBadges();
    alert('Badges cleared!');
    return;
  }
  
  try {
    await apiCall('/api/user/badges', 'DELETE');
    badges = [];
    populateBadges();
    alert('Badges cleared successfully!');
  } catch (error) {
    alert('Failed to clear badges: ' + error.message);
  }
}

/* ---------- language switching (navbar) ---------- */
function switchLanguage(lang) {
  selectedLanguage = lang;
  // keep currentLesson/index if possible; clamp if out of range
  if (!lessons[selectedLanguage]) {
    alert("Language data not found.");
    return;
  }
  if (currentLesson >= lessons[selectedLanguage].length) currentLesson = 0;
  flashIndex = 0;
  updateHeaderInfo();
  // if logged in & in lesson flow, update lesson content live
  const visibleLesson = document.getElementById("lessonPage").style.display !== "none";
  if (visibleLesson) {
    renderLesson();
    showPage("lessonPage");
  } else {
    // change only header if not in lesson
    showPage("languagePage");
    // ensure language select shows current selection
    const sel = document.getElementById("language");
    if (sel) {
      sel.value = selectedLanguage;
    }
  }
  // friendly toast
  alert(`Switched to ${lang}. You can continue learning without losing progress.`);
}

/* ---------- logout ---------- */
function logout() {
  if (confirm("Logout and return to welcome page?")) {
    // Clear auth token
    localStorage.removeItem('authToken');
    authToken = null;
    currentUser = null;
    username = "";
    history = [];
    badges = [];
    isGuestMode = true;
    
    // Reset state
    selectedLanguage = "";
    selectedLevel = "";
    currentLesson = 0;
    flashIndex = 0;
    
    // Return to welcome page
    showPage('welcomePage');
    updateHeaderInfo();
    updateNavAuth();
  }
}

/* ---------- startup: check authentication ---------- */
(async function init() {
  // Check if user is already logged in
  if (authToken) {
    try {
      const userData = await apiCall('/api/user/profile');
      currentUser = userData;
      username = userData.username;
      history = userData.history || [];
      badges = userData.badges || [];
      isGuestMode = false;
      updateHeaderInfo();
      updateNavAuth();
      showPage('languagePage');
    } catch (error) {
      // Token invalid or expired, clear it and show welcome
      localStorage.removeItem('authToken');
      authToken = null;
      isGuestMode = true;
      showPage('welcomePage');
      updateNavAuth();
    }
  } else {
    // No token - show welcome page (static mode)
    isGuestMode = true;
    showPage('welcomePage');
    updateNavAuth();
  }
})();
