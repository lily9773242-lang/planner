import { db } from './firebase-config.js';
import { doc, getDoc, updateDoc } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

// --- THE BRAIN: User Session Management ---
// Instead of Firebase Auth (which requires more setup), 
// we use the userRoll we saved during Login/Register.
function checkUserSession() {
    const userRoll = localStorage.getItem("userRoll");
    
    if (userRoll) {
        console.log("Active Session for:", userRoll);
        // If a welcome message exists on the page, update it
        const welcome = document.getElementById('welcomeUser');
        if (welcome) welcome.innerText = `Hi, ${userRoll.toUpperCase()}! 👋`;
    } else {
        // If no one is logged in and they aren't on login/reg pages, redirect
        const path = window.location.pathname;
        if (!path.includes("login.html") && !path.includes("register.html")) {
            window.location.href = "login.html";
        }
    }
}

// --- MODULE SYNC: Tracker to Performance ---
window.syncPerformance = async function() {
    const total = document.querySelectorAll('.subtopic-item input').length;
    const done = document.querySelectorAll('.subtopic-item input:checked').length;
    
    // Prevent Division by Zero
    if (total === 0) return;

    const result = Math.round((done / total) * 100);
    
    // Update UI elements if they exist on the current page
    const percLabel = document.getElementById('perc');
    const msg = document.getElementById('statusMsg');

    if (percLabel) percLabel.innerText = result + "%";
    
    if (msg) {
        if(result === 100) msg.innerText = "Syllabus Crushed! 🏆";
        else if(result >= 50) msg.innerText = "Top Tier Effort! 🔥";
        else msg.innerText = "Keep Grinding! ✨";
    }

    // PRO TIP: Also update the main progress bar if we are on the Dashboard
    const mainPB = document.getElementById('mainProgressBar');
    if (mainPB) mainPB.style.width = result + "%";
};

// --- MODULE 6: Chatbot Guidance ---
window.botAdvice = function() {
    const adviceBox = document.getElementById('advice');
    if (!adviceBox) return;

    const tips = [
        "Focus on 'Memory Organization'—it's high weightage! 📊",
        "Flip your flashcards for 5 mins to boost recall! 💡",
        "Review your pending missions in the Tracker. ✅",
        "Consistency beats intensity. Stay focused! 🚀",
        "Check the PYQ Analyzer for recurring patterns! 📝"
    ];
    
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    adviceBox.innerText = randomTip;
};

// Run session check on every page load
window.addEventListener('DOMContentLoaded', () => {
    checkUserSession();
    // Rotate a bot tip every 10 seconds if the advice box exists
    if (document.getElementById('advice')) {
        botAdvice();
        setInterval(botAdvice, 10000);
    }
});