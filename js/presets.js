(() => {
  'use strict';

  const AI_DEV_CATS = [
    {
      id: 'ai',
      name: 'AI Models & Agents',
      nameZh: 'AI 大模型与助手',
      en: 'LLMs & Copilots',
      scene: 'ai',
      accent: '#6366F1',
      items: [
        { id: 'chatgpt', title: 'ChatGPT', subtitle: 'OpenAI Assistant', url: 'https://chatgpt.com/', pinned: true, tags: ['ai', 'llm'] },
        { id: 'claude', title: 'Claude', subtitle: 'Anthropic Reasoning', url: 'https://claude.ai/new', pinned: true, tags: ['ai', 'llm'] },
        { id: 'deepseek', title: 'DeepSeek', subtitle: 'DeepSeek Chat & R1', url: 'https://chat.deepseek.com/', pinned: true, tags: ['ai', 'llm'] },
        { id: 'perplexity', title: 'Perplexity', subtitle: 'AI Answer Engine', url: 'https://www.perplexity.ai/', pinned: true, tags: ['ai', 'search'] },
        { id: 'grok', title: 'Grok', subtitle: 'xAI Real-Time', url: 'https://grok.com/', pinned: false, tags: ['ai', 'xai'] },
        { id: 'aistudio', title: 'Google AI Studio', subtitle: 'Gemini Playground', url: 'https://aistudio.google.com/', pinned: false, tags: ['ai', 'gemini'] },
        { id: 'openrouter', title: 'OpenRouter', subtitle: 'Unified LLM API', url: 'https://openrouter.ai/', pinned: false, tags: ['api', 'token'] },
        { id: 'huggingface', title: 'Hugging Face', subtitle: 'Open Models & Datasets', url: 'https://huggingface.co/', pinned: false, tags: ['ai', 'models'] }
      ]
    },
    {
      id: 'dev',
      name: 'Engineering & Cloud',
      nameZh: '开发与云原生基建',
      en: 'Code & Infra',
      scene: 'ai',
      accent: '#0EA5E9',
      items: [
        { id: 'github', title: 'GitHub', subtitle: 'Repositories & PRs', url: 'https://github.com/', pinned: true, tags: ['git', 'code'] },
        { id: 'vercel', title: 'Vercel', subtitle: 'Frontend Cloud', url: 'https://vercel.com/dashboard', pinned: true, tags: ['deploy', 'cloud'] },
        { id: 'cloudflare', title: 'Cloudflare', subtitle: 'Workers & DNS', url: 'https://dash.cloudflare.com/', pinned: false, tags: ['cloud', 'workers'] },
        { id: 'supabase', title: 'Supabase', subtitle: 'Postgres & Auth', url: 'https://supabase.com/dashboard', pinned: false, tags: ['db', 'backend'] },
        { id: 'v0', title: 'v0.dev', subtitle: 'Generative UI', url: 'https://v0.dev/', pinned: false, tags: ['ui', 'ai'] },
        { id: 'npm', title: 'npm / JSR', subtitle: 'Package Registry', url: 'https://www.npmjs.com/', pinned: false, tags: ['js', 'pkg'] },
        { id: 'ollama', title: 'Ollama Library', subtitle: 'Local LLM Models', url: 'https://ollama.com/library', pinned: false, tags: ['local', 'llm'] },
        { id: 'aihot', title: 'AIHOT', subtitle: 'Real-Time AI Trends', url: 'https://aihot.news/', pinned: false, tags: ['news', 'ai'] }
      ]
    },
    {
      id: 'daily',
      name: 'Product & Daily Hub',
      nameZh: '产品灵感与日常效率',
      en: 'Daily & Media',
      scene: 'ops',
      accent: '#EC4899',
      items: [
        { id: 'x', title: 'X (Twitter)', subtitle: 'Tech & AI Pulse', url: 'https://x.com/', pinned: true, tags: ['social'] },
        { id: 'hn', title: 'Hacker News', subtitle: 'YC Tech News', url: 'https://news.ycombinator.com/', pinned: true, tags: ['news', 'tech'] },
        { id: 'producthunt', title: 'Product Hunt', subtitle: 'Daily Launches', url: 'https://www.producthunt.com/', pinned: false, tags: ['product'] },
        { id: 'youtube', title: 'YouTube', subtitle: 'Talks & Tutorials', url: 'https://www.youtube.com/', pinned: true, tags: ['video'] },
        { id: 'gmail', title: 'Gmail', subtitle: 'Inbox', url: 'https://mail.google.com/', pinned: true, tags: ['mail'] },
        { id: 'notion', title: 'Notion', subtitle: 'Docs & Wiki', url: 'https://www.notion.so/', pinned: false, tags: ['docs'] },
        { id: 'linear', title: 'Linear', subtitle: 'Issue Tracking', url: 'https://linear.app/', pinned: false, tags: ['pm'] },
        { id: 'figma', title: 'Figma', subtitle: 'Interface Design', url: 'https://www.figma.com/', pinned: false, tags: ['design'] }
      ]
    }
  ];

  const WEB3_CATS = [
    {
      id: 'trading',
      name: 'Exchanges & Perps',
      nameZh: '交易终端与合约',
      en: 'CEX & Perp DEX',
      scene: 'web3',
      accent: '#10B981',
      items: [
        { id: 'hyperliquid', title: 'Hyperliquid', subtitle: 'On-Chain Perps', url: 'https://app.hyperliquid.xyz/trade', pinned: true, tags: ['dex', 'perp'] },
        { id: 'binance', title: 'Binance', subtitle: 'Spot & Futures', url: 'https://www.binance.com/', pinned: true, tags: ['cex'] },
        { id: 'okx', title: 'OKX', subtitle: 'Exchange & Web3', url: 'https://www.okx.com/', pinned: false, tags: ['cex'] },
        { id: 'tradingview', title: 'TradingView', subtitle: 'Pro Charts', url: 'https://www.tradingview.com/', pinned: true, tags: ['chart'] },
        { id: 'polymarket', title: 'Polymarket', subtitle: 'Prediction Market', url: 'https://polymarket.com/', pinned: false, tags: ['predict'] },
        { id: 'coinglass', title: 'CoinGlass', subtitle: 'OI & Liquidations', url: 'https://www.coinglass.com/', pinned: false, tags: ['data', 'oi'] }
      ]
    },
    {
      id: 'onchain',
      name: 'On-Chain & Research',
      nameZh: '链上数据与情报',
      en: 'Analytics & Alpha',
      scene: 'web3',
      accent: '#F59E0B',
      items: [
        { id: 'gmgn', title: 'GMGN.ai', subtitle: 'Smart Money Radar', url: 'https://gmgn.ai/?chain=sol', pinned: true, tags: ['sol', 'meme'] },
        { id: 'dexscreener', title: 'DEX Screener', subtitle: 'Multi-Chain Charts', url: 'https://dexscreener.com/', pinned: true, tags: ['dex'] },
        { id: 'defillama', title: 'DefiLlama', subtitle: 'TVL & Yields', url: 'https://defillama.com/', pinned: false, tags: ['defi'] },
        { id: 'sosovalue', title: 'SoSoValue', subtitle: 'ETF Flows & Macro', url: 'https://sosovalue.com/', pinned: false, tags: ['etf'] },
        { id: 'eqn', title: 'EquationNews', subtitle: 'Fast Crypto Wire', url: 'https://eqn.news/', pinned: false, tags: ['news'] },
        { id: 'dune', title: 'Dune Analytics', subtitle: 'On-Chain SQL', url: 'https://dune.com/', pinned: false, tags: ['data'] }
      ]
    }
  ];

  window.ROLE_PRESETS = {
    all_in_one: {
      id: 'all_in_one',
      icon: '🚀',
      titleZh: '全栈极客 + 市场全能版',
      titleEn: 'Full-Stack AI + Markets',
      descZh: '开启 AI 指令台、实时加密行情线、AIHOT + GitHub 热榜与本地开发端口雷达。',
      descEn: 'AI command bar, live market sparklines, AIHOT + GitHub Trending & localhost dev radar.',
      config: {
        showMarket: true,
        marketSymbols: ['BTC', 'ETH', 'SOL', 'BNB', 'DOGE'],
        showIntel: true,
        leftFeed: 'aihot',
        rightFeed: 'github',
        localPorts: [
          { name: 'Ollama', port: 11434, url: 'http://127.0.0.1:11434' },
          { name: 'Dev', port: 3000, url: 'http://127.0.0.1:3000' },
          { name: 'API', port: 8000, url: 'http://127.0.0.1:8000' }
        ]
      },
      categories: [...AI_DEV_CATS.slice(0, 2), ...WEB3_CATS, AI_DEV_CATS[2]]
    },
    ai_builder: {
      id: 'ai_builder',
      icon: '🤖',
      titleZh: 'AI 与独立开发者纯净版',
      titleEn: 'AI & Indie Developer',
      descZh: '隐藏币圈行情，聚焦大模型工作流、GitHub 飙升榜、Hacker News 与本地 Ollama / Vite 端口。',
      descEn: 'No crypto widgets. Focused on LLMs, GitHub Trending, Hacker News & local Ollama/Vite ports.',
      config: {
        showMarket: false,
        marketSymbols: ['BTC', 'ETH', 'SOL'],
        showIntel: true,
        leftFeed: 'aihot',
        rightFeed: 'hn',
        localPorts: [
          { name: 'Ollama', port: 11434, url: 'http://127.0.0.1:11434' },
          { name: 'Vite', port: 5173, url: 'http://127.0.0.1:5173' },
          { name: 'Next.js', port: 3000, url: 'http://127.0.0.1:3000' }
        ]
      },
      categories: structuredClone(AI_DEV_CATS)
    },
    web3_trader: {
      id: 'web3_trader',
      icon: '📈',
      titleZh: 'Web3 与量化交易员版',
      titleEn: 'Web3 & Quant Trader',
      descZh: '开启 5 币种 24h 实时走势条、方程式新闻毫秒快讯 + AIHOT 双流及合约地址自动识别。',
      descEn: '5-asset live sparklines, EquationNews crypto wire + AIHOT & contract address auto-detection.',
      config: {
        showMarket: true,
        marketSymbols: ['BTC', 'ETH', 'SOL', 'BNB', 'DOGE'],
        showIntel: true,
        leftFeed: 'eqn',
        rightFeed: 'aihot',
        localPorts: [
          { name: 'Quant', port: 8000, url: 'http://127.0.0.1:8000' }
        ]
      },
      categories: [
        ...structuredClone(WEB3_CATS),
        structuredClone(AI_DEV_CATS[0]),
        structuredClone(AI_DEV_CATS[2])
      ]
    },
    minimal_zen: {
      id: 'minimal_zen',
      icon: '✨',
      titleZh: '极简专注模式 (Zen Mode)',
      titleEn: 'Minimal Zen Focus',
      descZh: '隐藏行情与新闻流，仅保留流光时钟、天气、番茄钟、AI 指令框与核心高频栏。',
      descEn: 'Distraction-free clock, weather, Pomodoro, AI command bar, and your top pinned links.',
      config: {
        showMarket: false,
        marketSymbols: ['BTC', 'ETH', 'SOL'],
        showIntel: false,
        leftFeed: 'aihot',
        rightFeed: 'hn',
        localPorts: []
      },
      categories: [structuredClone(AI_DEV_CATS[0]), structuredClone(AI_DEV_CATS[2])]
    }
  };

  const presets = window.ROLE_PRESETS;
  presets.developer = {...structuredClone(presets.ai_builder),id:'developer',icon:'⌘',titleZh:'开发者',titleEn:'Developer',descZh:'GitHub、Hacker News 与本机开发端口。',descEn:'GitHub, Hacker News and localhost services.'};
  Object.assign(presets.developer.config,{leftFeed:'github',rightFeed:'hn',localPorts:presets.all_in_one.config.localPorts});
  presets.custom = {...structuredClone(presets.minimal_zen),id:'custom',icon:'＋',titleZh:'自由布局',titleEn:'Custom',descZh:'从本地模式开始，自选组件和排列。',descEn:'Start offline and arrange your own widgets.'};

  window.LOCAL_PORT_PRESETS = [
    { name: 'Ollama', port: 11434 },
    { name: 'Vite', port: 5173 },
    { name: 'Next.js', port: 3000 },
    { name: 'FastAPI', port: 8000 },
    { name: 'ComfyUI', port: 8188 },
    { name: 'Jupyter', port: 8888 },
    { name: 'Clash', port: 9090 }
  ];
})();
