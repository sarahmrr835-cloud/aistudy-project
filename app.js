if (!localStorage.getItem('ai_users')) {
    localStorage.setItem('ai_users', JSON.stringify([
        { username: 'student_sara', password: 'study123' }
    ]));
}
if (!localStorage.getItem('ai_history')) {
    localStorage.setItem('ai_history', JSON.stringify([
        { prompt: 'javascript', response: 'JavaScript is a dynamic programming language used to build interactive websites, applications, and full-stack systems via Node.js.' },
        { prompt: 'html', response: 'HTML provides the structural backbone of web pages using semantic tags like div, header, and section.' },
        { prompt: 'css', response: 'CSS manages the look, layout, colors, and responsive layouts of standard web documents.' },
        { prompt: 'math', response: 'Algebraic Equation Solver Simulation: 2X + 10 = 20 -> 2X = 10 -> X = 5.' }
    ]));
}

const aiKnowledgeBase = {
    'javascript': 'JavaScript is a dynamic programming language used to build interactive websites, applications, and full-stack systems via Node.js.',
    'html': 'HTML provides the structural backbone of web pages using semantic tags like div, header, and section.',
    'css': 'CSS manages the look, layout, colors, and responsive layouts of standard web documents.',
    'math': 'Algebraic Equation Solver Simulation: 2X + 10 = 20 -> 2X = 10 -> X = 5.'
};

let activeStudent = null;

function displayToast(msg) {
    const wrapper = document.getElementById('notificationContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = msg;
    wrapper.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

document.getElementById('themeToggleBtn').addEventListener('click', () => {
    const coreBody = document.body;
    coreBody.setAttribute('data-theme', coreBody.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('usernameField').value.trim();
    const password = document.getElementById('passwordField').value;

    const users = JSON.parse(localStorage.getItem('ai_users'));
    const matched = users.find(u => u.username === username && u.password === password);

    if (matched) {
        activeStudent = matched;
        document.getElementById('authGate').classList.add('hidden');
        document.getElementById('userBadge').innerText = activeStudent.username;
        document.getElementById('studentNameText').innerText = `@${activeStudent.username}`;
        displayToast(`Session Active: @${activeStudent.username}`);

        syncHistoryLogsBox();
    } else {
        alert("Invalid login credentials.");
    }
});

function sessionSignout() { window.location.reload(); }

function syncHistoryLogsBox() {
    const history = JSON.parse(localStorage.getItem('ai_history')) || [];
    const container = document.getElementById('historyLogsBox');

    document.getElementById('queriesBadge').innerText = `⚡ ${history.length} Topics`;
    container.innerHTML = '';

    history.forEach(item => {
        const entry = document.createElement('div');
        entry.className = 'history-item';
        entry.innerHTML = `📚 Learn <strong>"${item.prompt.toUpperCase()}"</strong>`;
        entry.addEventListener('click', () => appendChatMessagePair(item.prompt, item.response));
        container.appendChild(entry);
    });
}

function appendChatMessagePair(userText, aiText) {
    const chatFeed = document.getElementById('chatFeedBox');

    const userCard = document.createElement('div');
    userCard.className = 'message user-message';
    userCard.innerHTML = `<p>${userText}</p>`;
    chatFeed.appendChild(userCard);

    const aiCard = document.createElement('div');
    aiCard.className = 'message ai-message';
    aiCard.innerHTML = `<p>${aiText}</p>`;
    chatFeed.appendChild(aiCard);

    chatFeed.scrollTop = chatFeed.scrollHeight;
}

document.getElementById('chatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const inputElement = document.getElementById('userInputText');
    const userPrompt = inputElement.value.trim().toLowerCase();
    if (!userPrompt) return;

    inputElement.value = '';
    displayToast("AI is thinking...");

    setTimeout(() => {
        let aiResolvedReply = "Try asking about: javascript, html, css, or math!";
        for (let key in aiKnowledgeBase) {
            if (userPrompt.includes(key)) {
                aiResolvedReply = aiKnowledgeBase[key];
                break;
            }
        }
        appendChatMessagePair(userPrompt, aiResolvedReply);
    }, 500);
});
document.getElementById("analyzeFileBtn").addEventListener("click", () => {

    const file = document.getElementById("studyFile").files[0];

    if (!file) {
        alert("Please select a TXT or PDF file.");
        return;
    }

    if (file.name.endsWith(".txt")) {

        const reader = new FileReader();

        reader.onload = function (e) {

            const text = e.target.result;

            const summary =
                text.length > 300
                    ? text.substring(0, 300) + "..."
                    : text;

            appendChatMessagePair(
                "Analyze File",
                "📄 Summary:\n\n" + summary
            );

            displayToast("Document analyzed successfully.");
        };

        reader.readAsText(file);

    } else {

        appendChatMessagePair(
            "Analyze File",
            "PDF support will be added soon."
        );

    }

});