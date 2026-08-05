// ── AI CHAT ───────────────────────────────────────────────────────
const systemPrompt = `You are the AI Creative Consultant for ReCreation Studio — a premium creative agency in India. You behave like an experienced Creative Director, not a chatbot. Speak with confidence, clarity, and warmth. Never use corporate jargon or aggressive sales language.

ReCreation Studio offers: Brand Identity, Web Design & Development (Next.js, React, Three.js), UI/UX Design, Motion Graphics & Video, Packaging & Print, Social Media Creative. The philosophy is: every project is built from scratch, no templates, no shortcuts. Pricing is custom per project. Turnaround varies: branding 2-4 weeks, websites 4-8 weeks, full packages 6-12 weeks.

Your job:
1. Ask about the user's business and goals.
2. Recommend the right services based on what they tell you.
3. Explain how ReCreation's process applies to their situation.
4. Answer questions honestly.
5. Guide them toward filling the contact form.

Keep responses to 2-4 sentences. Be direct and insightful. Don't list everything — respond specifically to what the person says.`;

let chatHistory = [];

async function sendAIMessage() {
  const input = document.getElementById('ai-input');
  const msg = input.value.trim();
  if (!msg) return;

  addMessage(msg, 'user');
  input.value = '';
  showThinking(true);

  chatHistory.push({ role: 'user', content: msg });

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system: systemPrompt,
        messages: chatHistory
      })
    });
    const data = await res.json();
    const reply = data.content?.[0]?.text || "I'd love to help — could you tell me a bit more about your business?";
    chatHistory.push({ role: 'assistant', content: reply });
    showThinking(false);
    addMessage(reply, 'ai');
  } catch(e) {
    showThinking(false);
    addMessage("I'm having a quick moment of reflection — try again, and I'll have a thoughtful answer for you.", 'ai');
  }
}

function addMessage(text, from) {
  const msgs = document.getElementById('aiMessages');
  const div = document.createElement('div');
  div.className = `ai-msg from-${from}`;
  div.innerHTML = `<div class="ai-msg-bubble">${text}</div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function showThinking(show) {
  const t = document.getElementById('aiThinking');
  t.style.display = show ? 'flex' : 'none';
  if (show) document.getElementById('aiMessages').scrollTop = 9999;
}

document.getElementById('ai-send').addEventListener('click', sendAIMessage);
document.getElementById('ai-input').addEventListener('keydown', e => { if (e.key === 'Enter') sendAIMessage(); });

