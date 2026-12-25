/* Saurbhedu Verse AI Tutor — front end
 * - Streams answers from /api/chat (Server-Sent Events) with a live markdown renderer
 * - Shows time-to-first-word so the speed is visible
 * - Compare mode (/api/compare), image generation (/api/image)
 * - Voice input (Web Speech API), spoken replies (speechSynthesis), voice commands
 * Rendering never uses innerHTML with model text: everything is built with DOM nodes.
 */
(() => {
  'use strict';

  const $ = (sel) => document.querySelector(sel);
  const els = {
    messages: $('#messages'),
    welcome: $('#welcome'),
    form: $('#composer'),
    input: $('#input'),
    send: $('#sendBtn'),
    mic: $('#micBtn'),
    imageMode: $('#imageMode'),
    compare: $('#compareMode'),
    voice: $('#voiceToggle'),
    clear: $('#clearBtn'),
    lang: $('#lang'),
    status: $('#status'),
    statusText: $('#status .status-text'),
    hint: $('#hint'),
  };

  // ---------- Preferences ----------
  const store = {
    get(key, fallback) {
      try {
        const v = localStorage.getItem(`sv:${key}`);
        return v === null ? fallback : JSON.parse(v);
      } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(`sv:${key}`, JSON.stringify(value)); } catch { /* private mode */ }
    },
  };

  const state = {
    history: [],        // conversation sent to the server (text only)
    busy: false,
    speakReplies: store.get('speakReplies', false),
    imageMode: false,
    compareMode: false,
    lastReply: '',
    listening: false,
    transcript: '',
  };

  // ---------- Status & scrolling ----------
  function setStatus(text, cls = '') {
    els.statusText.textContent = text;
    els.status.className = `status ${cls}`.trim();
  }

  function scrollToBottom(force = false) {
    const nearBottom = els.messages.scrollHeight - els.messages.scrollTop - els.messages.clientHeight < 120;
    if (force || nearBottom) els.messages.scrollTop = els.messages.scrollHeight;
  }

  function hideWelcome() { els.welcome.hidden = true; }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // A row with an avatar (bot) or without (user). Returns the bubble element.
  function addRow(role, className = '') {
    hideWelcome();
    const row = el('div', `row ${role} ${className}`.trim());
    if (role === 'bot') row.appendChild(el('div', 'avatar', '✦'));
    const stack = el('div', 'stack');
    row.appendChild(stack);
    const bubble = el('div', 'bubble');
    stack.appendChild(bubble);
    els.messages.appendChild(row);
    scrollToBottom(true);
    return { row, stack, bubble };
  }

  function addUserMessage(text) {
    hideWelcome();
    const row = el('div', 'row user');
    const bubble = el('div', 'bubble', text);
    row.appendChild(bubble);
    els.messages.appendChild(row);
    scrollToBottom(true);
    return bubble;
  }

  function addErrorMessage(text) {
    const { bubble } = addRow('bot');
    bubble.classList.add('error');
    bubble.textContent = text;
    return bubble;
  }

  function removeRow(node) {
    node.closest('.row')?.remove();
  }

  // ---------- Safe markdown renderer (DOM only) ----------
  const INLINE = /(`[^`\n]+`|\*\*[^*\n]+\*\*|\*[^*\s][^*\n]*\*)/g;

  function renderInline(parent, text) {
    for (const piece of text.split(INLINE)) {
      if (!piece) continue;
      if (piece.startsWith('`') && piece.endsWith('`') && piece.length > 2) {
        parent.appendChild(el('code', null, piece.slice(1, -1)));
      } else if (piece.startsWith('**') && piece.endsWith('**') && piece.length > 4) {
        parent.appendChild(el('strong', null, piece.slice(2, -2)));
      } else if (piece.startsWith('*') && piece.endsWith('*') && piece.length > 2) {
        parent.appendChild(el('em', null, piece.slice(1, -1)));
      } else {
        parent.appendChild(document.createTextNode(piece));
      }
    }
  }

  function renderMarkdown(container, source) {
    container.textContent = '';
    const lines = source.replace(/\r\n/g, '\n').split('\n');
    let para = [];
    let list = null;

    const flushPara = () => {
      if (!para.length) return;
      const p = el('p');
      renderInline(p, para.join(' '));
      container.appendChild(p);
      para = [];
    };
    const flushList = () => { list = null; };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Fenced code block
      if (/^\s*```/.test(line)) {
        flushPara(); flushList();
        const code = [];
        i++;
        while (i < lines.length && !/^\s*```/.test(lines[i])) code.push(lines[i++]);
        const pre = el('pre');
        pre.appendChild(el('code', null, code.join('\n')));
        container.appendChild(pre);
        continue;
      }

      if (!line.trim()) { flushPara(); flushList(); continue; }

      const heading = line.match(/^\s*#{1,3}\s+(.*)$/);
      if (heading) {
        flushPara(); flushList();
        const h = el(/^\s*#/.test(line) ? 'h3' : 'h4');
        renderInline(h, heading[1]);
        container.appendChild(h);
        continue;
      }

      const bullet = line.match(/^\s*[-*•]\s+(.*)$/);
      const numbered = line.match(/^\s*(\d+)[.)]\s+(.*)$/);
      if (bullet || numbered) {
        flushPara();
        const tag = numbered ? 'ol' : 'ul';
        if (!list || list.tagName.toLowerCase() !== tag) {
          list = el(tag);
          container.appendChild(list);
        }
        const li = el('li');
        renderInline(li, bullet ? bullet[1] : numbered[2]);
        list.appendChild(li);
        continue;
      }

      flushList();
      para.push(line.trim());
    }
    flushPara();
  }

  // ---------- Text-to-speech ----------
  const ttsSupported = 'speechSynthesis' in window;

  function stopSpeaking() {
    if (ttsSupported) window.speechSynthesis.cancel();
  }

  function cleanForSpeech(text) {
    return text
      .replace(/```[\s\S]*?```/g, ' (code block) ')
      .replace(/\[(.*?)\]\((.*?)\)/g, '$1')
      .replace(/[*_`#>~|•]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function speak(text) {
    if (!ttsSupported || !text) return;
    stopSpeaking();
    const lang = els.lang.value;
    const voices = window.speechSynthesis.getVoices();
    const voice =
      voices.find((v) => v.lang === lang) ||
      voices.find((v) => v.lang.startsWith(lang.split('-')[0]));

    // Speak sentence by sentence: some browsers cut off long utterances.
    const sentences = cleanForSpeech(text).match(/[^.!?।]+[.!?।]*/g) || [];
    for (const sentence of sentences) {
      const utter = new SpeechSynthesisUtterance(sentence.trim());
      utter.lang = lang;
      if (voice) utter.voice = voice;
      window.speechSynthesis.speak(utter);
    }
  }

  function setSpeakReplies(on, { silent = false } = {}) {
    state.speakReplies = on;
    store.set('speakReplies', on);
    els.voice.setAttribute('aria-pressed', String(on));
    els.voice.querySelector('span').textContent = on ? '🔊' : '🔇';
    els.voice.title = on ? 'Spoken replies: on' : 'Spoken replies: off';
    if (!on) stopSpeaking();
    if (!silent) setStatus(on ? 'Spoken replies on' : 'Spoken replies off');
  }

  // ---------- Reply actions (copy, listen, practice, illustrate, timing) ----------
  function addReplyActions(row, text, question, seconds) {
    const meta = el('div', 'meta');
    if (seconds !== null) {
      const badge = el('span', `badge${seconds <= 1.5 ? ' fast' : ''}`, `⚡ ${seconds.toFixed(1)}s`);
      badge.title = 'Time until the first word appeared';
      meta.appendChild(badge);
    }

    const copy = el('button', null, 'Copy');
    copy.type = 'button';
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(text);
        copy.textContent = 'Copied ✓';
        setTimeout(() => (copy.textContent = 'Copy'), 1500);
      } catch { setStatus('Copy failed. Select the text manually.', 'error'); }
    });

    const listen = el('button', null, '🔊 Listen');
    listen.type = 'button';
    listen.addEventListener('click', () => speak(text));

    const practice = el('button', null, '📝 Practice');
    practice.type = 'button';
    practice.addEventListener('click', () =>
      handleUserInput(`Give me 3 practice questions with answers on: ${question}`));

    const illustrate = el('button', null, '🖼️ Illustrate');
    illustrate.type = 'button';
    illustrate.addEventListener('click', () =>
      handleUserInput(`generate image of a clear labelled educational illustration: ${question}`));

    meta.append(copy, listen, practice, illustrate);
    row.querySelector('.stack').appendChild(meta);
  }

  // ---------- Chat (streamed, with timing) ----------
  async function askBot(userText) {
    addUserMessage(userText);
    state.history.push({ role: 'user', content: userText });

    const { row, bubble } = addRow('bot');
    bubble.classList.add('md');
    bubble.appendChild(el('div', 'typing'));
    bubble.querySelector('.typing').append(el('i'), el('i'), el('i'));
    setStatus('Thinking…', 'working');

    const started = performance.now();
    let firstWordAt = null;
    let reply = '';
    let frame = 0;
    const paint = () => {
      frame = 0;
      renderMarkdown(bubble, reply);
      scrollToBottom();
    };

    try {
      const res = await fetch('/api/chatbot.php?op=chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: state.history }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Server error (${res.status}).`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        let idx;
        while ((idx = buffer.indexOf('\n\n')) !== -1) {
          const event = buffer.slice(0, idx).trim();
          buffer = buffer.slice(idx + 2);
          if (!event.startsWith('data:')) continue;

          const payload = JSON.parse(event.slice(5));
          if (payload.error) throw new Error(payload.error);
          if (payload.text) {
            if (firstWordAt === null) firstWordAt = performance.now();
            reply += payload.text;
            if (!frame) frame = requestAnimationFrame(paint);
          }
        }
      }

      if (frame) cancelAnimationFrame(frame);
      if (!reply) reply = '(No response)';
      renderMarkdown(bubble, reply);
      const seconds = firstWordAt === null ? null : (firstWordAt - started) / 1000;
      addReplyActions(row, reply, userText, seconds);

      state.history.push({ role: 'assistant', content: reply });
      state.lastReply = reply;
      if (state.speakReplies && reply) speak(reply);
      setStatus('Ready');
    } catch (err) {
      if (frame) cancelAnimationFrame(frame);
      removeRow(bubble);
      state.history.pop(); // drop the unanswered user turn
      addErrorMessage(err.message || 'Something went wrong.');
      setStatus('Error', 'error');
    }
  }

  // ---------- Compare mode: all providers side by side ----------
  async function askAll(userText) {
    addUserMessage(userText);
    state.history.push({ role: 'user', content: userText });
    setStatus('Asking Gemini, Claude and OpenAI…', 'working');

    hideWelcome();
    const row = el('div', 'row bot compare-row');
    row.appendChild(el('div', 'avatar', '✦'));
    const stack = el('div', 'stack');
    const grid = el('div', 'compare-grid');
    const loading = el('div', 'bubble typing');
    loading.append(el('i'), el('i'), el('i'));
    grid.appendChild(loading);
    stack.appendChild(grid);
    row.appendChild(stack);
    els.messages.appendChild(row);
    scrollToBottom(true);

    try {
      const res = await fetch('/api/chatbot.php?op=compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: state.history }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `Server error (${res.status}).`);

      grid.textContent = '';
      let firstGood = '';
      for (const answer of data.answers) {
        const card = el('div', `bubble compare${answer.error ? ' error' : ''}`);
        card.appendChild(el('span', 'provider-label', answer.label));
        const body = el('div', 'body md');
        if (answer.error) body.textContent = answer.error;
        else renderMarkdown(body, answer.text);
        card.appendChild(body);
        grid.appendChild(card);
        if (!answer.error && !firstGood) firstGood = answer.text;
      }
      scrollToBottom();

      if (firstGood) {
        state.history.push({ role: 'assistant', content: firstGood });
        state.lastReply = firstGood;
        if (state.speakReplies) speak(firstGood);
        setStatus('Ready');
      } else {
        state.history.pop();
        setStatus('No provider answered', 'error');
      }
    } catch (err) {
      removeRow(grid);
      state.history.pop();
      addErrorMessage(err.message || 'Something went wrong.');
      setStatus('Error', 'error');
    }
  }

  // ---------- Image generation ----------
  const IMAGE_PATTERNS = [
    /^\s*(?:please\s+|can you\s+|could you\s+)?(?:generate|create|make|produce|design|render)\s+(?:me\s+)?(?:an?\s+|the\s+|some\s+)?(?:ai\s+)?(?:image|picture|photo|pic|illustration|drawing|artwork)s?\s*(?:of|showing|about|for|with)?\s*[:,-]?\s*(.+)$/i,
    /^\s*(?:please\s+)?(?:draw|paint|sketch|illustrate)\s+(?:me\s+)?(?:an?\s+|the\s+)?(.+)$/i,
    /^\s*image\s*(?:of|:)\s*(.+)$/i,
  ];

  function extractImagePrompt(text) {
    for (const pattern of IMAGE_PATTERNS) {
      const match = text.match(pattern);
      if (match && match[1] && match[1].trim()) return match[1].trim();
    }
    return null;
  }

  async function generateImage(prompt, originalText) {
    addUserMessage(originalText || `🖼️ ${prompt}`);

    const { row, bubble } = addRow('bot', 'image-row');
    bubble.classList.add('image');
    bubble.appendChild(el('div', 'skeleton'));
    bubble.appendChild(el('p', 'caption', `Creating “${prompt}”… (about 15–30 seconds)`));
    setStatus('Generating image…', 'working');

    try {
      const res = await fetch('/api/chatbot.php?op=image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `Image request failed (${res.status}).`);

      bubble.textContent = '';
      const img = el('img');
      img.alt = prompt;
      img.src = data.image;
      bubble.appendChild(img);
      bubble.appendChild(el('p', 'caption', data.revisedPrompt ? `Prompt used: ${data.revisedPrompt}` : prompt));

      const dl = el('a', 'download', '⬇ Download image');
      dl.href = data.image;
      dl.download = `saurbheduverse-${Date.now()}.png`;
      bubble.appendChild(dl);

      state.history.push({ role: 'user', content: `I asked for an image: ${prompt}` });
      state.history.push({ role: 'assistant', content: 'Here is the image I generated.' });
      if (state.speakReplies) speak('Here is your image.');
      setStatus('Ready');
    } catch (err) {
      removeRow(bubble);
      addErrorMessage(err.message || 'Image generation failed.');
      setStatus('Error', 'error');
    }
  }

  // ---------- Voice commands (also work when typed) ----------
  function handleVoiceCommand(text) {
    const t = text.toLowerCase().replace(/[.!?]+$/, '').trim();

    if (/^(stop|be quiet|silence|stop speaking|stop talking)$/.test(t)) {
      stopSpeaking();
      setStatus('Stopped');
      return true;
    }
    if (/^((clear|reset|erase)( the)? (chat|conversation|history)|(new|start over|start new) chat)$/.test(t)) {
      clearChat();
      return true;
    }
    if (/^(repeat|repeat that|read (it )?again|say (it )?again)$/.test(t)) {
      if (state.lastReply) speak(state.lastReply);
      else setStatus('Nothing to repeat yet');
      return true;
    }
    if (/^((voice|speech|speaking) (on|off)|turn (voice|speech|speaking) (on|off))$/.test(t)) {
      setSpeakReplies(/on$/.test(t));
      return true;
    }
    if (/^(compare|compare all|all three|all 3) mode (on|off)$/.test(t)) {
      setCompareMode(/on$/.test(t));
      return true;
    }
    if (/^(image|picture) mode (on|off)$/.test(t)) {
      setImageMode(/on$/.test(t));
      return true;
    }
    return false;
  }

  // ---------- Routing ----------
  async function handleUserInput(rawText) {
    const text = rawText.trim();
    if (!text) return;

    if (handleVoiceCommand(text)) return;
    if (state.busy) {
      setStatus('Please wait for the current answer…');
      return;
    }

    stopSpeaking();

    const imagePrompt = extractImagePrompt(text);
    if (imagePrompt) return run(() => generateImage(imagePrompt, text));

    if (state.imageMode) {
      setImageMode(false);
      return run(() => generateImage(text));
    }
    if (state.compareMode) return run(() => askAll(text));
    return run(() => askBot(text));
  }

  async function run(fn) {
    state.busy = true;
    els.send.disabled = true;
    try {
      await fn();
    } finally {
      state.busy = false;
      els.send.disabled = false;
      els.input.focus();
    }
  }

  function clearChat() {
    stopSpeaking();
    state.history = [];
    state.lastReply = '';
    els.messages.querySelectorAll('.row').forEach((n) => n.remove());
    els.welcome.hidden = false;
    setStatus('Chat cleared');
  }

  function setImageMode(on) {
    state.imageMode = on;
    els.imageMode.setAttribute('aria-pressed', String(on));
    els.input.placeholder = on ? 'Describe the picture you want…' : 'Ask anything, or describe an image…';
    setStatus(on ? 'Image mode: your next message creates a picture' : 'Ready');
  }

  function setCompareMode(on) {
    state.compareMode = on;
    els.compare.setAttribute('aria-pressed', String(on));
    setStatus(on ? 'Compare mode: Gemini, Claude and OpenAI' : 'Ready');
  }

  // ---------- Voice input (Web Speech API) ----------
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;

  if (SpeechRec) {
    recognition = new SpeechRec();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      state.listening = true;
      els.mic.classList.add('listening');
      els.mic.setAttribute('aria-pressed', 'true');
      setStatus('Listening… speak now', 'listening');
    };

    recognition.onresult = (event) => {
      let text = '';
      for (const result of event.results) text += result[0].transcript;
      state.transcript = text.trim();
      els.input.value = state.transcript;
    };

    recognition.onerror = (event) => {
      const messages = {
        'no-speech': 'I did not hear anything. Tap the mic and try again.',
        'audio-capture': 'No microphone was found.',
        'not-allowed': 'Microphone permission was denied. Allow it in your browser settings.',
        'service-not-allowed': 'Speech recognition is blocked in this browser.',
        network: 'Speech recognition needs an internet connection.',
      };
      if (event.error !== 'aborted') setStatus(messages[event.error] || `Voice error: ${event.error}`, 'error');
    };

    recognition.onend = () => {
      state.listening = false;
      els.mic.classList.remove('listening');
      els.mic.setAttribute('aria-pressed', 'false');
      const text = state.transcript;
      state.transcript = '';
      els.input.value = '';
      autosize();
      if (text) handleUserInput(text);
      else if (!els.status.classList.contains('error')) setStatus('Ready');
    };
  } else {
    els.mic.disabled = true;
    els.mic.title = 'Voice input is not supported in this browser. Try Chrome, Edge or Safari.';
  }

  els.mic.addEventListener('click', () => {
    if (!recognition) return;
    if (state.listening) {
      recognition.stop(); // delivers whatever was captured so far
      return;
    }
    stopSpeaking(); // do not let the assistant hear itself
    recognition.lang = els.lang.value;
    try {
      recognition.start();
    } catch {
      setStatus('Voice input is already starting, please wait.');
    }
  });

  // ---------- Events ----------
  function autosize() {
    els.input.style.height = 'auto';
    els.input.style.height = `${Math.min(els.input.scrollHeight, 160)}px`;
  }

  els.form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = els.input.value;
    els.input.value = '';
    autosize();
    handleUserInput(text);
  });

  els.input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      els.form.requestSubmit();
    }
  });
  els.input.addEventListener('input', autosize);

  els.voice.addEventListener('click', () => setSpeakReplies(!state.speakReplies));
  els.clear.addEventListener('click', clearChat);
  els.imageMode.addEventListener('click', () => setImageMode(!state.imageMode));
  els.compare.addEventListener('click', () => setCompareMode(!state.compareMode));

  els.welcome.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-example]');
    if (chip) handleUserInput(chip.dataset.example);
  });

  els.lang.value = store.get('lang', 'en-IN');
  els.lang.addEventListener('change', () => store.set('lang', els.lang.value));

  // ---------- Startup ----------
  setSpeakReplies(state.speakReplies, { silent: true });

  // Warm up the server connection so the first question starts fast.
  fetch('/api/chatbot.php?op=health')
    .then((r) => r.json())
    .then((info) => {
      if (!info.chat) setStatus('Chat is not configured on the server yet', 'error');
      if (!info.images) {
        els.imageMode.disabled = true;
        els.imageMode.title = 'Image generation is not configured on the server';
      }
    })
    .catch(() => setStatus('Cannot reach the server', 'error'));

  if (!ttsSupported) {
    els.voice.disabled = true;
    els.voice.title = 'Spoken replies are not supported in this browser';
  }

  els.input.focus();
})();
