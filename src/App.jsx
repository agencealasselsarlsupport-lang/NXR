import React, { useState, useRef, useEffect } from 'react';
import {
  Tv,
  Play,
  Pause,
  Send,
  Plus,
  Trash2,
  ExternalLink,
  LogOut,
  Users,
  Link2,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

function extractYouTubeId(url) {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m && m[1]) return m[1];
  }
  return null;
}

function detectVideoSource(rawUrl) {
  const url = (rawUrl || '').trim();
  if (!url) return { type: 'none', url: '' };
  const ytId = extractYouTubeId(url);
  if (ytId) {
    return {
      type: 'youtube',
      url,
      id: ytId,
      embedUrl: `https://www.youtube-nocookie.com/embed/${ytId}?rel=0&modestbranding=1&playsinline=1`,
    };
  }
  if (/\.(mp4|webm|ogg|m3u8)(\?.*)?$/i.test(url)) {
    return { type: 'direct', url };
  }
  return { type: 'embed', url };
}

export default function App() {
  const [name1, setName1] = useState('NADIR');
  const [name2, setName2] = useState('RAYU');
  const [currentUser, setCurrentUser] = useState(null);

  const [inputUrl, setInputUrl] = useState('');
  const [inputTitle, setInputTitle] = useState('');
  const [activeVideo, setActiveVideo] = useState({
    title: 'Big Buck Bunny (Demo MP4)',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    addedBy: 'NADIR',
  });
  const [queue, setQueue] = useState([
    {
      id: 1,
      title: 'Big Buck Bunny (Demo MP4)',
      url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      addedBy: 'NADIR',
    },
  ]);

  const [messages, setMessages] = useState([
    { id: 1, sender: 'NADIR', text: 'مرحبا بك فـ غرفتنا الخاصة ❤️', time: '01:00' },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatSender, setChatSender] = useState('NADIR');
  const [reactions, setReactions] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);

  const videoRef = useRef(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const source = detectVideoSource(activeVideo?.url);

  const handleLoadVideo = (e) => {
    e.preventDefault();
    const trimmed = inputUrl.trim();
    if (!trimmed) return;
    const detected = detectVideoSource(trimmed);
    const title =
      inputTitle.trim() ||
      (detected.type === 'youtube'
        ? 'YouTube Video'
        : detected.type === 'direct'
        ? 'Direct Video'
        : 'External Link');
    const item = { id: Date.now(), title, url: trimmed, addedBy: currentUser || name1 };
    setActiveVideo(item);
    setQueue((prev) => [item, ...prev]);
    setInputUrl('');
    setInputTitle('');
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    const text = chatInput.trim();
    if (!text) return;
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [...prev, { id: Date.now(), sender: chatSender, text, time }]);
    setChatInput('');
  };

  const triggerReaction = (emoji) => {
    const id = Date.now() + Math.random();
    const left = 15 + Math.random() * 70;
    setReactions((prev) => [...prev, { id, emoji, left }]);
    setTimeout(() => {
      setReactions((prev) => prev.filter((r) => r.id !== id));
    }, 2300);
  };

  const togglePlay = () => {
    if (source.type === 'direct' && videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    } else {
      setIsPlaying((p) => !p);
    }
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#09090d] text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#12121a] border border-white/10 rounded-3xl p-7 shadow-2xl">
          <div className="flex flex-col items-center text-center mb-7">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg mb-4">
              <Tv className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              {name1} <span className="text-pink-400">×</span> {name2}
            </h1>
            <p className="text-sm text-zinc-400 mt-1">غرفة مشاهدة خاصة لشخصين فقط</p>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-5">
            <div>
              <label className="block text-xs text-zinc-400 mb-1">الاسم الأول</label>
              <input
                value={name1}
                onChange={(e) => setName1(e.target.value || 'NADIR')}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-purple-500"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1">الاسم الثاني</label>
              <input
                value={name2}
                onChange={(e) => setName2(e.target.value || 'RAYU')}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-pink-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => {
                setCurrentUser(name1);
                setChatSender(name1);
              }}
              className="py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 transition font-semibold text-sm flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              دخول كـ {name1}
            </button>
            <button
              onClick={() => {
                setCurrentUser(name2);
                setChatSender(name2);
              }}
              className="py-3 rounded-2xl bg-pink-600 hover:bg-pink-500 transition font-semibold text-sm flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              دخول كـ {name2}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090d] text-white flex flex-col">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0e0e15]/90 backdrop-blur px-4 py-3 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
            <Tv className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-sm sm:text-base">
              {name1} <span className="text-pink-400">×</span> {name2}
            </div>
            <div className="text-[11px] text-zinc-400 flex items-center gap-1">
              <Users className="w-3 h-3 text-emerald-400" />
              <span>{name1} &amp; {name2} متصلين</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Synced
          </span>
          <button
            onClick={() => setCurrentUser(null)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300"
            title="خروج"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-5 grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Video Column */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {/* Smart URL Bar */}
          <form
            onSubmit={handleLoadVideo}
            className="bg-[#12121a] border border-white/10 rounded-2xl p-3 flex flex-col sm:flex-row gap-2"
          >
            <div className="flex-1 flex items-center gap-2 bg-black/40 border border-white/10 rounded-xl px-3 py-2">
              <Link2 className="w-4 h-4 text-purple-400 shrink-0" />
              <input
                type="url"
                placeholder="لصق رابط YouTube أو MP4 / M3U8 أو موقع..."
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                className="w-full bg-transparent text-sm focus:outline-none placeholder:text-zinc-500"
              />
            </div>
            <input
              type="text"
              placeholder="عنوان (اختياري)"
              value={inputTitle}
              onChange={(e) => setInputTitle(e.target.value)}
              className="sm:w-36 bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none placeholder:text-zinc-500"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-pink-500 hover:opacity-90 font-semibold text-sm flex items-center justify-center gap-1.5 shrink-0"
            >
              <Plus className="w-4 h-4" />
              تشغيل
            </button>
          </form>

          {/* Player Box */}
          <div className="relative bg-black rounded-3xl overflow-hidden border border-white/10 aspect-video shadow-2xl">
            {source.type === 'youtube' && (
              <iframe
                key={source.embedUrl}
                src={source.embedUrl}
                title={activeVideo.title}
                className="w-full h-full border-0"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                allowFullScreen
              />
            )}

            {source.type === 'direct' && (
              <video
                ref={videoRef}
                key={source.url}
                src={source.url}
                controls
                playsInline
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="w-full h-full object-contain bg-black"
              />
            )}

            {source.type === 'embed' && (
              <iframe
                key={source.url}
                src={source.url}
                title={activeVideo.title}
                className="w-full h-full border-0 bg-black"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="fullscreen; autoplay; encrypted-media"
                allowFullScreen
              />
            )}

            {/* Floating Reactions */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {reactions.map((r) => (
                <span
                  key={r.id}
                  style={{ left: `${r.left}%` }}
                  className="absolute bottom-6 text-3xl animate-float-up"
                >
                  {r.emoji}
                </span>
              ))}
            </div>
          </div>

          {/* Video Footer Controls */}
          <div className="bg-[#12121a] border border-white/10 rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-semibold text-sm">{activeVideo.title}</div>
              <div className="text-xs text-zinc-400">
                أضيف بواسطة {activeVideo.addedBy} • {source.type.toUpperCase()}
              </div>
            </div>

            <div className="flex items-center gap-2">
              {['❤️', '🔥', '😂', '✨', '🍿'].map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => triggerReaction(emoji)}
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/15 flex items-center justify-center text-lg transition"
                >
                  {emoji}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={togglePlay}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs flex items-center gap-1.5"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? 'إيقاف مؤقت' : 'تشغيل'}
              </button>
              <a
                href={activeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/30 text-xs flex items-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                فتح الرابط
              </a>
            </div>
          </div>

          {/* Queue */}
          <div className="bg-[#12121a] border border-white/10 rounded-2xl p-4">
            <h2 className="font-semibold text-sm mb-3">قائمة المشاهدة ({queue.length})</h2>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {queue.map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border ${
                    activeVideo.url === item.url
                      ? 'bg-purple-500/15 border-purple-500/40'
                      : 'bg-black/30 border-white/5'
                  }`}
                >
                  <button
                    onClick={() => setActiveVideo(item)}
                    className="flex-1 text-right truncate text-sm hover:text-purple-300"
                  >
                    {item.title}
                  </button>
                  <button
                    onClick={() => setQueue((prev) => prev.filter((q) => q.id !== item.id))}
                    className="text-zinc-500 hover:text-red-400 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chat Column */}
        <aside className="bg-[#12121a] border border-white/10 rounded-3xl flex flex-col h-[520px] lg:h-[calc(100vh-110px)] lg:sticky lg:top-20">
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <span className="font-semibold text-sm">الدردشة المباشرة</span>
            <div className="flex bg-black/40 rounded-lg p-0.5 text-xs">
              <button
                onClick={() => setChatSender(name1)}
                className={`px-2.5 py-1 rounded-md transition ${
                  chatSender === name1 ? 'bg-indigo-600 text-white' : 'text-zinc-400'
                }`}
              >
                {name1}
              </button>
              <button
                onClick={() => setChatSender(name2)}
                className={`px-2.5 py-1 rounded-md transition ${
                  chatSender === name2 ? 'bg-pink-600 text-white' : 'text-zinc-400'
                }`}
              >
                {name2}
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m) => {
              const isFirst = m.sender === name1;
              return (
                <div
                  key={m.id}
                  className={`flex flex-col ${isFirst ? 'items-start' : 'items-end'}`}
                >
                  <span className="text-[10px] text-zinc-400 mb-1">
                    {m.sender} • {m.time}
                  </span>
                  <div
                    className={`px-3.5 py-2 rounded-2xl text-sm max-w-[85%] ${
                      isFirst
                        ? 'bg-indigo-600/30 border border-indigo-500/30 text-indigo-50'
                        : 'bg-pink-600/30 border border-pink-500/30 text-pink-50'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              );
            })}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="p-3 border-t border-white/10 flex gap-2">
            <input
              type="text"
              placeholder={`اكتب رسالة كـ ${chatSender}...`}
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              className="flex-1 bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-purple-500"
            />
            <button
              type="submit"
              className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </aside>
      </main>
    </div>
  );
}
