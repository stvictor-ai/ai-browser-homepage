(() => {
  'use strict';

  // ---------------------------------------------------------
  // 1. MV3-Safe Recursive Descent Math Parser (No eval / Function)
  // ---------------------------------------------------------
  function safeMathEval(expr) {
    const s = expr.replace(/\s+/g, '');
    if (!s || !/^[0-9+\-*/%^().]+$/.test(s)) return null;
    if (!/[+\-*/%^]/.test(s.replace(/^-/, ''))) return null;
    if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(s)) return null; // Skip YYYY-MM-DD dates

    let pos = 0;

    function parseExpr() {
      let val = parseTerm();
      while (pos < s.length && (s[pos] === '+' || s[pos] === '-')) {
        const op = s[pos++];
        const rhs = parseTerm();
        val = op === '+' ? val + rhs : val - rhs;
      }
      return val;
    }

    function parseTerm() {
      let val = parsePower();
      while (pos < s.length && (s[pos] === '*' || s[pos] === '/' || s[pos] === '%')) {
        const op = s[pos++];
        const rhs = parsePower();
        if (op === '*') val *= rhs;
        else if (op === '/') val = rhs === 0 ? NaN : val / rhs;
        else val %= rhs;
      }
      return val;
    }

    function parsePower() {
      let val = parseUnary();
      if (pos < s.length && s[pos] === '^') {
        pos++;
        val = Math.pow(val, parsePower());
      }
      return val;
    }

    function parseUnary() {
      if (s[pos] === '+') { pos++; return parseUnary(); }
      if (s[pos] === '-') { pos++; return -parseUnary(); }
      return parsePrimary();
    }

    function parsePrimary() {
      if (s[pos] === '(') {
        pos++;
        const v = parseExpr();
        if (s[pos] !== ')') throw new Error('Paren mismatch');
        pos++;
        return v;
      }
      const start = pos;
      let dots = 0;
      while (pos < s.length && ((s[pos] >= '0' && s[pos] <= '9') || s[pos] === '.')) {
        if (s[pos] === '.') dots++;
        pos++;
      }
      if (start === pos || dots > 1) throw new Error('Bad number');
      return Number(s.slice(start, pos));
    }

    try {
      const res = parseExpr();
      if (pos !== s.length || !isFinite(res)) return null;
      return Number(res.toPrecision(12)).toString();
    } catch {
      return null;
    }
  }

  // ---------------------------------------------------------
  // 2. Raycast-Grade Instant Command Bar Micro-Tools
  // ---------------------------------------------------------
  function utf8ToB64(str) {
    return btoa(encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, (_, p1) => String.fromCharCode('0x' + p1)));
  }

  function b64ToUtf8(b64) {
    return decodeURIComponent(Array.prototype.map.call(atob(b64), c =>
      '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
    ).join(''));
  }

  function evaluateInstantTool(rawQuery) {
    const q = (rawQuery || '').trim();
    if (!q) return null;
    const t = window.t || (k => k);

    // A) Timestamp tool: "ts", "now", "ts 1797059955", or raw 10/13 digit epoch
    if (q === 'ts' || q === 'now') {
      const now = Date.now();
      const sec = Math.floor(now / 1000);
      return {
        type: 'timestamp',
        label: t('toolTs'),
        primary: String(sec),
        secondary: `${new Date(now).toLocaleString()} · ${now} ms`,
        copyValue: String(sec)
      };
    }
    const tsMatch = q.match(/^(?:ts\s+)?(1[5-9]\d{8}|20\d{8}|1[5-9]\d{11}|20\d{11})$/i);
    if (tsMatch) {
      const num = Number(tsMatch[1]);
      const ms = tsMatch[1].length === 10 ? num * 1000 : num;
      const d = new Date(ms);
      if (!isNaN(d.getTime())) {
        const iso = d.toISOString();
        const local = d.toLocaleString();
        return {
          type: 'timestamp',
          label: t('toolTs'),
          primary: local,
          secondary: `UTC: ${iso}`,
          copyValue: local
        };
      }
    }

    // B) Base64 / URL encode & decode
    if (/^b64\s+(.+)/i.test(q)) {
      const val = q.replace(/^b64\s+/i, '');
      try {
        const out = utf8ToB64(val);
        return { type: 'b64', label: t('toolB64'), primary: out, secondary: 'Base64 Encoded', copyValue: out };
      } catch {}
    }
    if (/^b64d\s+(.+)/i.test(q)) {
      const val = q.replace(/^b64d\s+/i, '').trim();
      try {
        const out = b64ToUtf8(val);
        return { type: 'b64', label: t('toolB64'), primary: out, secondary: 'Base64 Decoded', copyValue: out };
      } catch {}
    }
    if (/^url\s+(.+)/i.test(q)) {
      const out = encodeURIComponent(q.replace(/^url\s+/i, ''));
      return { type: 'b64', label: '🔗 URL Encode', primary: out, secondary: 'encodeURIComponent', copyValue: out };
    }
    if (/^urld\s+(.+)/i.test(q)) {
      try {
        const out = decodeURIComponent(q.replace(/^urld\s+/i, ''));
        return { type: 'b64', label: '🔗 URL Decode', primary: out, secondary: 'decodeURIComponent', copyValue: out };
      } catch {}
    }

    // C) Color Converter: #HEX or rgb(r,g,b)
    const hexMatch = q.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (hexMatch) {
      let h = hexMatch[1];
      if (h.length === 3) h = h.split('').map(c => c + c).join('');
      const r = parseInt(h.slice(0, 2), 16);
      const g = parseInt(h.slice(2, 4), 16);
      const b = parseInt(h.slice(4, 6), 16);
      const rgb = `rgb(${r}, ${g}, ${b})`;
      return {
        type: 'color',
        label: t('toolColor'),
        primary: rgb,
        secondary: `#${h.toUpperCase()}`,
        swatch: `#${h}`,
        copyValue: rgb
      };
    }
    const rgbMatch = q.match(/^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/i);
    if (rgbMatch) {
      const [r, g, b] = [Number(rgbMatch[1]), Number(rgbMatch[2]), Number(rgbMatch[3])];
      if (r <= 255 && g <= 255 && b <= 255) {
        const hex = '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('').toUpperCase();
        return {
          type: 'color',
          label: t('toolColor'),
          primary: hex,
          secondary: `rgb(${r}, ${g}, ${b})`,
          swatch: hex,
          copyValue: hex
        };
      }
    }

    // D) Safe Math Calculator
    const mathOut = safeMathEval(q);
    if (mathOut !== null) {
      return {
        type: 'math',
        label: t('toolCalc'),
        primary: `= ${mathOut}`,
        secondary: q,
        copyValue: mathOut
      };
    }

    return null;
  }

  // ---------------------------------------------------------
  // 3. Smart Bookmark Organizer & Deduplicator
  // ---------------------------------------------------------
  const TRACKING_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid', 'gad_source'];

  function cleanUrlTracking(rawUrl) {
    try {
      const u = new URL(rawUrl);
      let changed = false;
      for (const p of TRACKING_PARAMS) {
        if (u.searchParams.has(p)) {
          u.searchParams.delete(p);
          changed = true;
        }
      }
      return { url: u.toString(), changed };
    } catch {
      return { url: rawUrl, changed: false };
    }
  }

  function guessSemanticCategory(url, title) {
    const hay = `${url} ${title}`.toLowerCase();
    if (/openai|chatgpt|claude|deepseek|grok|perplexity|huggingface|openrouter|aistudio|anthropic|ollama|aihot|llm|prompt|agent/.test(hay)) return 'ai';
    if (/github|gitlab|vercel|cloudflare|supabase|docker|npmjs|v0\.dev|stackoverflow|localhost|127\.0\.0\.1|developer|docs/.test(hay)) return 'dev';
    if (/binance|okx|hyperliquid|bybit|bitget|coinbase|tradingview|polymarket|coinglass/.test(hay)) return 'trading';
    if (/gmgn|dexscreener|defillama|sosovalue|eqn\.news|dune|etherscan|solscan|blockbeats|techflow|web3|crypto|nft/.test(hay)) return 'onchain';
    return 'daily';
  }

  function smartOrganizeBookmarks(categories) {
    const cloned = structuredClone(categories || []);
    const seen = new Map();
    let removedDuplicates = 0;
    let cleanedTracking = 0;
    let reclassified = 0;

    // Ensure standard buckets exist if needed
    const catById = new Map(cloned.map(c => [c.id, c]));

    for (const cat of cloned) {
      const kept = [];
      for (const item of cat.items) {
        const cleaned = cleanUrlTracking(item.url);
        if (cleaned.changed) {
          item.url = cleaned.url;
          cleanedTracking++;
        }
        const key = JSON.stringify([cat.id, item.url]);
        if (seen.has(key)) {
          const existing = seen.get(key);
          if (item.pinned) existing.pinned = true;
          removedDuplicates++;
          continue;
        }
        seen.set(key, item);

        // Reclassify items sitting in generic 'imported' bucket
        if (cat.id === 'imported') {
          const targetId = guessSemanticCategory(item.url, item.title);
          const targetCat = catById.get(targetId) || cloned[0];
          if (targetCat && targetCat.id !== 'imported') {
            targetCat.items.unshift(item);
            reclassified++;
            continue;
          }
        }
        kept.push(item);
      }
      cat.items = kept;
    }

    const nonEmpty = cloned.filter(c => c.items.length > 0);
    return {
      categories: nonEmpty,
      removedDuplicates,
      cleanedTracking,
      reclassified
    };
  }

  // ---------------------------------------------------------
  // 4. Inline Streaming LLM Client (Ollama NDJSON + OpenAI SSE)
  // ---------------------------------------------------------
  async function streamInlineAi({ provider, endpoint, apiKey, model, prompt, history = [], onChunk, onDone, onError, signal }) {
    try {
      if (provider === 'ollama') {
        const base = (endpoint || 'http://127.0.0.1:11434').replace(/\/+$/, '');
        const res = await fetch(`${base}/api/chat`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: model || 'qwen2.5',
            stream: true,
            messages: [
              { role: 'system', content: 'You are a concise, sharp AI assistant embedded inside AI Browser Homepage command center.' },
              ...history, { role: 'user', content: prompt }
            ]
          }),
          signal
        });
        if (!res.ok) throw new Error(`Ollama HTTP ${res.status}`);
        const reader = res.body.getReader();
        const dec = new TextDecoder();
        let buf = '';
        while (true) {
          const { value, done } = await reader.read();
          if (done && !buf) break;
          buf += done ? dec.decode() + '\n' : dec.decode(value, { stream: true });
          const lines = buf.split('\n');
          buf = lines.pop() || '';
          for (const line of lines) {
            if (!line.trim()) continue;
            try {
              const obj = JSON.parse(line);
              if (obj.message?.content) onChunk(obj.message.content);
            } catch {}
          }
        }
        onDone();
        return;
      }

      // OpenAI-compatible SSE (DeepSeek, OpenRouter, OpenAI, vLLM, LM Studio)
      const base = (endpoint || 'https://api.openai.com/v1').replace(/\/+$/, '');
      const headers = { 'Content-Type': 'application/json' };
      if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`;

      const res = await fetch(`${base}/chat/completions`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model: model || 'gpt-4o-mini',
          stream: true,
          messages: [
            { role: 'system', content: 'You are a concise, sharp AI assistant embedded inside AI Browser Homepage command center.' },
            ...history, { role: 'user', content: prompt }
          ]
        }),
        signal
      });

      if (!res.ok) {
        const errTxt = await res.text().catch(() => '');
        throw new Error(`API HTTP ${res.status} ${errTxt.slice(0, 100)}`);
      }

      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let buf = '';
      while (true) {
        const { value, done } = await reader.read();
        if (done && !buf) break;
        buf += done ? dec.decode() + '\n' : dec.decode(value, { stream: true });
        const lines = buf.split('\n');
        buf = lines.pop() || '';
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith('data:')) continue;
          const payload = trimmed.slice(5).trim();
          if (payload === '[DONE]') continue;
          try {
            const obj = JSON.parse(payload);
            const delta = obj.choices?.[0]?.delta?.content;
            if (delta) onChunk(delta);
          } catch {}
        }
      }
      onDone();
    } catch (err) {
      if (err.name === 'AbortError') return;
      onError(err);
    }
  }

  window.CommandTools = {
    evaluateInstantTool,
    smartOrganizeBookmarks,
    streamInlineAi
  };
})();
