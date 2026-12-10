import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import {
  RefreshCw,
  Monitor,
  Smartphone,
  X,
  Volume2,
  Plus,
  Upload,
  ArrowLeft,
  Flame,
  Trophy,
  CheckCircle2,
  Sparkles,
  BookOpen,
  Search,
  Trash2,
} from 'lucide-react';

// Dữ liệu mẫu từ vựng
const INITIAL_WORDS = [
  {
    id: 1,
    word: 'bring up',
    pronunciation: '/brɪŋ ʌp/',
    meaning: 'đề cập đến, gợi lên một chủ đề',
    pos: 'Phrasal verb',
    example: 'She brought up the travel plan during lunch.',
    viExample: 'Cô ấy đã đề cập đến kế hoạch du lịch trong bữa trưa.',
    owned: true,
  },
  {
    id: 2,
    word: 'eloquent',
    pronunciation: '/ˈel.ə.kwənt/',
    meaning: 'lưu loát, diễn đạt hay và thuyết phục',
    pos: 'Adjective',
    example: 'He gave an eloquent explanation of the new workflow.',
    viExample: 'Anh ấy đã giải thích rất lưu loát về quy trình làm việc mới.',
    owned: true,
  },
  {
    id: 3,
    word: 'wrap up',
    pronunciation: '/ræp ʌp/',
    meaning: 'kết thúc, tóm gọn (cuộc trò chuyện, cuộc họp)',
    pos: 'Phrasal verb',
    example: "Let's wrap up our chat here so I can catch my bus.",
    viExample: 'Hãy kết thúc cuộc trò chuyện ở đây để tôi kịp bắt xe buýt.',
    owned: false,
  },
  {
    id: 4,
    word: 'heads-up',
    pronunciation: '/ˌhedz ˈʌp/',
    meaning: 'lời báo trước, nhắc trước',
    pos: 'Noun',
    example: 'Just a quick heads-up the class might finish early today.',
    viExample: 'Nhắc trước một chút là hôm nay lớp có thể tan sớm.',
    owned: true,
  },
  {
    id: 5,
    word: 'on the same page',
    pronunciation: '/ɒn ðə seɪm peɪdʒ/',
    meaning: 'cùng quan điểm, hiểu thống nhất với nhau',
    pos: 'Phrase / Idiom',
    example: "Let's quickly check if we're on the same page before starting.",
    viExample: 'Hãy kiểm tra nhanh xem chúng ta có cùng quan điểm trước khi bắt đầu không.',
    owned: false,
  },
  {
    id: 6,
    word: 'read between the lines',
    pronunciation: '/riːd bɪˈtwiːn ðə laɪnz/',
    meaning: 'hiểu ý ngầm, đọc hiểu nhưng không nói thẳng ra',
    pos: 'Phrase / Idiom',
    example: 'You have to read between the lines to see how she really feels.',
    viExample: 'Bạn phải hiểu ý ngầm mới biết được cảm xúc thật của cô ấy.',
    owned: false,
  },
];

export default function App() {
  // Trạng thái đăng nhập & điều hướng
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  // Trạng thái lật thẻ ở Trang chủ
  const [isLandingFlipped, setIsLandingFlipped] = useState(false);

  // User Profile & Settings Modal
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [voiceAccent, setVoiceAccent] = useState('en-GB');
  const [bgMusicOn, setBgMusicOn] = useState(true);
  const [bgVolume, setBgVolume] = useState(70);

  // Theme Shop state
  const [themeColor, setThemeColor] = useState('#2F6F6D');
  const [canvasBg, setCanvasBg] = useState('#F4F8F8');
  const [points, setPoints] = useState(1250);

  // Vocabulary sub-views & modals
  const [vocabView, setVocabView] = useState('main'); // main | course | unit | community | classroom
  const [selectedCourse, setSelectedCourse] = useState('');
  const [selectedUnit, setSelectedUnit] = useState('');
  const [words, setWords] = useState(INITIAL_WORDS);
  const [addModalStep, setAddModalStep] = useState(null); // null | 'choose' | 'manual' | 'import'
  const [newWordForm, setNewWordForm] = useState({
    word: '',
    pronunciation: '',
    meaning: '',
    pos: 'Phrasal verb',
    example: '',
  });

  // Flashcard Game state
  const [isPlayingFlashcards, setIsPlayingFlashcards] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  // Phím Space lật thẻ khi chơi Flashcards
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isPlayingFlashcards && e.code === 'Space') {
        e.preventDefault();
        setIsCardFlipped((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlayingFlashcards]);

  // Hàm phát âm tiếng Anh
  const speakWord = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = voiceAccent;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Lưu từ mới thêm thủ công
  const handleSaveNewWord = (e) => {
    e.preventDefault();
    if (!newWordForm.word || !newWordForm.meaning) return;
    setWords([
      ...words,
      {
        id: Date.now(),
        word: newWordForm.word,
        pronunciation: newWordForm.pronunciation || '/.../',
        meaning: newWordForm.meaning,
        pos: newWordForm.pos,
        example: newWordForm.example || 'Example sentence.',
        viExample: newWordForm.meaning,
        owned: false,
      },
    ]);
    setNewWordForm({ word: '', pronunciation: '', meaning: '', pos: 'Phrasal verb', example: '' });
    setAddModalStep(null);
  };

  // ==========================================
  // 1. GIAO DIỆN CHÍNH (CHƯA ĐĂNG NHẬP)
  // ==========================================
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#dff3f0] via-[#eef8f7] to-[#f7fbfb] text-slate-800 px-6 py-6">
        <div className="max-w-5xl mx-auto">
          {/* Header có Logo 4sTheCase */}
          <header className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div className="flex items-center gap-3">
              {/* Logo 4S cách điệu */}
              <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#2F6F6D] to-[#48B2A9] flex items-center justify-center shadow-md">
                <span className="text-white font-black text-2xl tracking-tighter">4S</span>
                <Sparkles className="w-4 h-4 text-amber-300 absolute -top-1 -right-1" />
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-2xl font-extrabold text-[#1E3A3A] tracking-tight">
                  4sTheCase
                </span>
                <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider bg-[#2F6F6D]/10 text-[#2F6F6D] px-2.5 py-1 rounded-full">
                  COLLOCATIONS & PHRASAL VERBS
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowLoginModal(true)}
                className="px-5 py-2 rounded-full border border-[#2F6F6D]/40 text-[#2F6F6D] font-semibold text-sm hover:bg-white transition"
              >
                Đăng ký
              </button>
              <button
                onClick={() => setShowLoginModal(true)}
                className="px-5 py-2 rounded-full bg-[#388E8B] text-white font-semibold text-sm hover:bg-[#2B706E] shadow-sm transition"
              >
                Đăng nhập
              </button>
            </div>
          </header>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-teal-200 text-xs font-semibold text-[#2F6F6D] mb-5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#388E8B]"></span>
            Ghi nhớ cụm từ tiếng Anh tự nhiên như người bản xứ
          </div>

          {/* Hero Title */}
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#1A2E2E] leading-tight mb-4">
            Làm chủ <span className="text-[#388E8B]">Collocations & Phrasal Verbs</span>
            <br />
            mỗi ngày
          </h1>
          <p className="text-slate-600 max-w-2xl text-base mb-8 leading-relaxed">
            Thay vì học từng từ đơn lẻ khô khan, hãy nắm vững các cụm từ thường gặp trong giao tiếp
            và kỳ thi IELTS/TOEIC thông qua phương pháp khoa học
          </p>

          {/* Interactive Flashcard Preview */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-teal-100 max-w-3xl mb-10 transition-all">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3 text-xs">
                <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-700 font-bold">
                  Phrasal Verb
                </span>
                <span className="text-slate-400 font-medium">IELTS Speaking • Band 7.5+</span>
              </div>

              <button
                onClick={() => setIsLandingFlipped(!isLandingFlipped)}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-[#E6F4F3] text-[#2F6F6D] font-semibold text-xs hover:bg-[#d2ecea] transition cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                {isLandingFlipped ? 'Xem cụm từ' : 'Lật thẻ nghĩa'}
              </button>
            </div>

            {!isLandingFlipped ? (
              <div>
                <div className="flex items-baseline gap-3 mb-2">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    brush up on (something)
                  </h2>
                  <span className="text-slate-400 text-sm">/brʌʃ ʌp ɒn/</span>
                </div>
                <p className="text-slate-600 italic text-sm mb-6">
                  "I need to <span className="text-[#388E8B] font-semibold">brush up on</span> my
                  English collocations before the interview."
                </p>
              </div>
            ) : (
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#1E4D4B] italic mb-2">
                  Ôn lại, trau dồi lại kiến thức/kỹ năng đã lâu không dùng
                </h2>
                <p className="text-slate-600 italic text-sm mb-6">
                  Ví dụ: Tôi cần ôn lại các cụm từ tiếng Anh trước buổi phỏng vấn
                </p>
              </div>
            )}

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
              <span className="text-xs text-slate-500">
                Mức độ ghi nhớ: <strong className="text-[#388E8B]">85% (Đã thuộc)</strong>
              </span>
              <div className="w-40 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full w-[85%] bg-gradient-to-r from-emerald-400 via-indigo-400 to-teal-500 rounded-full"></div>
              </div>
            </div>
          </div>

          {/* 3 Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-3xl">
            <div className="bg-white/90 p-5 rounded-2xl border border-teal-50 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-3">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-800 mb-1">Flashcard thông minh</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Học kèm ngữ cảnh thực tế, phát âm chuẩn và ví dụ dễ nhớ.
              </p>
            </div>

            <div className="bg-white/90 p-5 rounded-2xl border border-teal-50 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-3">
                <RefreshCw className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-800 mb-1">Lặp lại ngắt quãng</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Thuật toán SRS nhắc ôn đúng thời điểm vàng trước khi quên.
              </p>
            </div>

            <div className="bg-white/90 p-5 rounded-2xl border border-teal-50 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                <Trophy className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-800 mb-1">Theo dõi tiến độ</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Thống kê chuỗi ngày học (Streak) và tỷ lệ thuộc từng bộ từ.
              </p>
            </div>
          </div>
        </div>

        {/* Modal Đăng nhập */}
        {showLoginModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-8 max-w-xl w-full relative shadow-2xl">
              <button
                onClick={() => setShowLoginModal(false)}
                className="absolute top-5 right-5 w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>

              <h3 className="text-xl font-bold text-slate-800 mb-6 text-center">
                Chọn phương thức đăng nhập
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <button
                  onClick={() => {
                    setShowLoginModal(false);
                    setIsLoggedIn(true);
                  }}
                  className="bg-[#BFF7C6] hover:bg-[#a9f0b2] transition rounded-2xl p-8 flex flex-col items-center justify-center gap-3 text-slate-900 font-bold shadow-xs cursor-pointer"
                >
                  <Monitor className="w-12 h-12 text-slate-800" />
                  <span className="text-center">Đăng nhập qua máy tính</span>
                </button>

                <button
                  onClick={() => {
                    setShowLoginModal(false);
                    setIsLoggedIn(true);
                  }}
                  className="bg-[#739B9A] hover:bg-[#618887] transition rounded-2xl p-8 flex flex-col items-center justify-center gap-3 text-slate-900 font-bold shadow-xs cursor-pointer"
                >
                  <Smartphone className="w-12 h-12 text-slate-900" />
                  <span className="text-center">Đăng nhập qua điện thoại</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==========================================
  // 2. GIAO DIỆN SAU KHI ĐĂNG NHẬP (APP CHÍNH)
  // ==========================================
  return (
    <div style={{ backgroundColor: canvasBg }} className="min-h-screen flex text-slate-800">
      {/* Sidebar trái */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setVocabView('main');
          setIsPlayingFlashcards(false);
        }}
        onOpenSettings={() => setShowSettingsModal(true)}
        themeColor={themeColor}
        onBackHome={() => setIsLoggedIn(false)}
      />

      {/* Nội dung bên phải */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="bg-white/80 backdrop-blur-xs border-b border-slate-200/70 px-8 py-4 flex items-center justify-between sticky top-0 z-20">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              👋 WELCOME BACK
            </h2>
            <p className="text-xs text-slate-400">Unlock the world with new platform</p>
          </div>

          <div className="flex items-center gap-5 relative">
            <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-red-50 text-red-600 border border-red-200">
              🇻🇳 VN
            </span>

            {/* User Avatar & Dropdown */}
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2.5 hover:bg-slate-100 px-3 py-1.5 rounded-full transition cursor-pointer"
            >
              <div className="w-9 h-9 rounded-full bg-sky-500 text-white font-bold flex items-center justify-center">
                U
              </div>
              <span className="text-sm font-bold text-slate-700">User</span>
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 top-14 w-52 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 flex flex-col items-center z-30">
                <div className="w-14 h-14 rounded-full bg-sky-500 text-white text-xl font-bold flex items-center justify-center mb-3">
                  U
                </div>
                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    setShowProfileModal(true);
                  }}
                  className="w-full py-1.5 mb-2 rounded-lg border border-slate-200 text-xs font-semibold hover:bg-slate-50"
                >
                  Edit Profile
                </button>
                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    setActiveTab('shop');
                  }}
                  className="w-full py-1.5 mb-2 rounded-lg bg-amber-300/80 text-amber-950 text-xs font-bold hover:bg-amber-300"
                >
                  👑 Upgrade
                </button>
                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    setIsLoggedIn(false);
                  }}
                  className="w-full py-1.5 rounded-lg border border-red-200 text-red-600 text-xs font-semibold hover:bg-red-50"
                >
                  Log out
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Main Content Area */}
        <main className="p-6 sm:p-8 max-w-6xl w-full mx-auto space-y-6">
          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Banner */}
                <div className="lg:col-span-2 bg-gradient-to-r from-[#E2F3F2] to-[#EDF8F7] rounded-3xl p-6 flex items-center justify-between border border-teal-100">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                      YOUR LEARNING JOURNEY
                    </span>
                    <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                      Small steps, big progress!
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 mb-4">
                      Study new words today and get closer to your goals
                    </p>
                    <button
                      onClick={() => {
                        setActiveTab('games');
                        setIsPlayingFlashcards(true);
                      }}
                      style={{ backgroundColor: themeColor }}
                      className="px-5 py-2.5 rounded-full text-white text-xs font-bold hover:opacity-90 transition cursor-pointer"
                    >
                      Start Learning →
                    </button>
                  </div>
                  <BookOpen className="w-20 h-20 text-teal-600/30 hidden sm:block" />
                </div>

                {/* Daily Goal */}
                <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-teal-700">🎯 Daily Goal</span>
                    <div className="mt-3 flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full border-4 border-teal-500 flex flex-col items-center justify-center">
                        <span className="text-sm font-extrabold">15/20</span>
                        <span className="text-[10px] text-slate-400">words</span>
                      </div>
                      <div>
                        <p className="font-bold text-sm text-slate-800">Almost there!</p>
                        <p className="text-xs text-slate-500">5 more words to reach your goal.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3 Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs">
                  <p className="text-xs text-slate-500 font-medium">Total words</p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">1,248</p>
                  <p className="text-xs text-emerald-600 font-semibold mt-1">↑ +23 this week</p>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs">
                  <p className="text-xs text-slate-500 font-medium">Mastered</p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">860</p>
                  <p className="text-xs text-teal-600 font-semibold mt-1">69% of total</p>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs">
                  <p className="text-xs text-slate-500 font-medium">Current Streak</p>
                  <p className="text-2xl font-extrabold text-orange-500 mt-1">🔥 12 Days</p>
                  <p className="text-xs text-slate-400 mt-1">Keep it going</p>
                </div>
              </div>

              {/* Activity Chart & Daily Tasks */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-100 shadow-xs">
                  <div className="flex justify-between items-center mb-6">
                    <h4 className="font-bold text-slate-800">📊 Your Learning Activity</h4>
                    <span className="text-xs text-slate-400">This Week</span>
                  </div>
                  <div className="flex items-end justify-between h-40 gap-3 px-2">
                    {[
                      { day: 'Mon', val: 60 },
                      { day: 'Tue', val: 75 },
                      { day: 'Wed', val: 45 },
                      { day: 'Thu', val: 90 },
                      { day: 'Fri', val: 70 },
                      { day: 'Sat', val: 80 },
                      { day: 'Sun', val: 50 },
                    ].map((item) => (
                      <div key={item.day} className="flex-1 flex flex-col items-center gap-2">
                        <span className="text-[11px] font-bold text-teal-700">{item.val}</span>
                        <div
                          style={{ height: `${item.val}%`, backgroundColor: themeColor }}
                          className="w-full max-w-[36px] rounded-t-xl opacity-85"
                        ></div>
                        <span className="text-xs text-slate-400">{item.day}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Daily Tasks */}
                <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs">
                  <h4 className="font-bold text-slate-800 mb-4">✅ Daily Tasks</h4>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-center gap-2.5 text-emerald-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      Learn 10 new words
                    </li>
                    <li className="flex items-center gap-2.5 text-slate-600">
                      <span className="w-4 h-4 rounded-full border border-slate-300"></span>
                      Play 1 vocabulary game
                    </li>
                    <li className="flex items-center gap-2.5 text-slate-600">
                      <span className="w-4 h-4 rounded-full border border-slate-300"></span>
                      Review 5 difficult words
                    </li>
                  </ul>
                </div>
              </div>
            </>
          )}

          {/* TAB 2: VOCABULARY */}
          {activeTab === 'vocabulary' && (
            <>
              {vocabView === 'main' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-bold text-teal-600 uppercase">
                        PERSONAL LIBRARY
                      </span>
                      <h2 className="text-2xl font-extrabold text-slate-900">VOCABULARY</h2>
                      <p className="text-xs text-slate-500">
                        Manage your vocabulary and track your learning progress.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        onClick={() => setAddModalStep('choose')}
                        className="px-4 py-2 rounded-xl bg-amber-100 text-amber-900 font-bold text-xs hover:bg-amber-200 cursor-pointer"
                      >
                        + Add Vocabulary
                      </button>
                      <button
                        onClick={() => setVocabView('community')}
                        className="px-4 py-2 rounded-xl bg-purple-100 text-purple-800 font-bold text-xs hover:bg-purple-200 cursor-pointer"
                      >
                        Community
                      </button>
                      <button
                        onClick={() => setVocabView('classroom')}
                        className="px-4 py-2 rounded-xl bg-sky-100 text-sky-800 font-bold text-xs hover:bg-sky-200 cursor-pointer"
                      >
                        Classroom
                      </button>
                    </div>
                  </div>

                  {/* Course Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    {[
                      { title: 'Daily Communication', count: '5 word lists', pct: 51, tag: 'Studying' },
                      { title: 'Business English', count: '20 word lists', pct: 0, tag: 'Studying' },
                      { title: 'Travel & Tourism', count: '8 word lists', pct: 18, tag: 'Studying' },
                      { title: 'At home', count: '32 word lists', pct: 0, tag: 'New' },
                      { title: 'Food & Drinks', count: '4 word lists', pct: 0, tag: 'New' },
                      { title: 'Logistics terms', count: '2 added word lists', pct: 0, tag: 'New' },
                    ].map((course) => (
                      <div
                        key={course.title}
                        onClick={() => {
                          setSelectedCourse(course.title);
                          setVocabView('course');
                        }}
                        className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs hover:shadow-md transition cursor-pointer"
                      >
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-lg">📘</span>
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                            {course.tag}
                          </span>
                        </div>
                        <h4 className="font-bold text-slate-800 mb-3">{course.title}</h4>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full mb-2">
                          <div
                            style={{ width: `${course.pct}%` }}
                            className="h-full bg-amber-400 rounded-full"
                          ></div>
                        </div>
                        <div className="flex justify-between text-xs text-slate-400">
                          <span>{course.count}</span>
                          <span>{course.pct}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Chi tiết khóa học -> danh sách Unit */}
              {vocabView === 'course' && (
                <div className="space-y-5">
                  <button
                    onClick={() => setVocabView('main')}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-600 text-teal-700 text-xs font-bold"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back &gt; {selectedCourse}
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {['Voca_U1_B1', 'Voca_U2_B1', 'Voca_U3_A1', 'Voca_U4_B2'].map((unit) => (
                      <div
                        key={unit}
                        onClick={() => {
                          setSelectedUnit(unit);
                          setVocabView('unit');
                        }}
                        className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs hover:border-teal-400 cursor-pointer flex justify-between items-center"
                      >
                        <div>
                          <h4 className="font-bold text-slate-900">{unit}</h4>
                          <p className="text-xs text-slate-400 mt-1">18 words • 15/18 mastered</p>
                        </div>
                        <span className="px-4 py-1.5 rounded-xl bg-teal-50 text-teal-700 text-xs font-bold">
                          Learn
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Bảng chi tiết từ vựng (Frame 77) */}
              {vocabView === 'unit' && (
                <div className="space-y-4">
                  <button
                    onClick={() => setVocabView('course')}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-600 text-teal-700 text-xs font-bold"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back &gt; {selectedUnit}
                  </button>

                  <div className="bg-white rounded-3xl border border-slate-100 shadow-xs overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-100 text-xs font-bold text-slate-500">
                          <th className="p-4">Word</th>
                          <th className="p-4">Meaning</th>
                          <th className="p-4">Part of speech</th>
                          <th className="p-4">Example</th>
                          <th className="p-4">Owned</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {words.map((item) => (
                          <tr key={item.id} className="hover:bg-slate-50/70">
                            <td className="p-4 font-bold text-slate-800 flex items-center gap-2">
                              <button
                                onClick={() => speakWord(item.word)}
                                className="p-1.5 rounded-lg hover:bg-teal-50 text-teal-700 cursor-pointer"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                              {item.word}
                            </td>
                            <td className="p-4 text-slate-600">{item.meaning}</td>
                            <td className="p-4 text-xs font-semibold text-slate-500">{item.pos}</td>
                            <td className="p-4 text-xs text-slate-600 max-w-xs">{item.example}</td>
                            <td className="p-4">
                              <input
                                type="checkbox"
                                checked={item.owned}
                                onChange={() =>
                                  setWords(
                                    words.map((w) =>
                                      w.id === item.id ? { ...w, owned: !w.owned } : w
                                    )
                                  )
                                }
                                className="w-4 h-4 accent-teal-600 cursor-pointer"
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Community */}
              {vocabView === 'community' && (
                <div className="space-y-4">
                  <button
                    onClick={() => setVocabView('main')}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-600 text-teal-700 text-xs font-bold"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back &gt; Community
                  </button>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { name: 'BAND 6.0 +', author: 'Kalysh', status: 'Public', lists: 10 },
                      { name: 'TOEIC At Home', author: 'Ashley', status: 'Private', lists: 12 },
                      { name: 'B1', author: 'Thanh Hà', status: 'Public', lists: 10 },
                      { name: 'Reading Vol 8', author: 'Đạt Phúc', status: 'Private', lists: 10 },
                      { name: 'Huyền Học Writing', author: 'Huyền', status: 'Public', lists: 12 },
                    ].map((deck) => (
                      <div key={deck.name} className="bg-white p-5 rounded-2xl border border-slate-100">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                          {deck.status}
                        </span>
                        <h4 className="font-bold text-slate-900 mt-3">{deck.name}</h4>
                        <p className="text-xs text-slate-400 mt-2">
                          {deck.lists} word lists • by {deck.author}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Classroom */}
              {vocabView === 'classroom' && (
                <div className="space-y-5 max-w-2xl">
                  <button
                    onClick={() => setVocabView('main')}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-600 text-teal-700 text-xs font-bold"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back &gt; Classroom
                  </button>

                  <div className="bg-white p-6 rounded-2xl border border-slate-100 space-y-3">
                    <h4 className="font-bold text-slate-900">Create a class</h4>
                    <input
                      type="text"
                      placeholder="Class name"
                      className="w-full px-4 py-2.5 rounded-full border border-slate-200 text-sm"
                    />
                    <button
                      onClick={() => alert('Đã tạo lớp học thành công!')}
                      className="w-full py-2.5 rounded-full bg-blue-500 text-white font-bold text-sm hover:bg-blue-600"
                    >
                      Create
                    </button>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-slate-100 space-y-3">
                    <h4 className="font-bold text-slate-900">Join the class</h4>
                    <input
                      type="text"
                      placeholder="Class code"
                      className="w-full px-4 py-2.5 rounded-full border border-slate-200 text-sm"
                    />
                    <button
                      onClick={() => alert('Đã tham gia lớp học!')}
                      className="w-full py-2.5 rounded-full bg-blue-500 text-white font-bold text-sm hover:bg-blue-600"
                    >
                      Join
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          {/* TAB 3: GAMES & FLASHCARDS */}
          {activeTab === 'games' && !isPlayingFlashcards && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900">Practice Games</h2>
                <p className="text-xs text-slate-500">
                  Choose a game mode based on the skill you want to improve today
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Flashcards */}
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                      15 cards due
                    </span>
                    <h3 className="text-lg font-extrabold mt-3">Flashcards</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Flip cards quickly to memorize spelling, pronunciation, word types, and
                      real-life examples of phrasal verbs.
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-xs text-slate-400">~3 mins / session</span>
                    <button
                      onClick={() => {
                        setCardIndex(0);
                        setIsCardFlipped(false);
                        setIsPlayingFlashcards(true);
                      }}
                      style={{ backgroundColor: themeColor }}
                      className="px-5 py-2 rounded-xl text-white text-xs font-bold cursor-pointer"
                    >
                      Start Now →
                    </button>
                  </div>
                </div>

                {/* Word Matching */}
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
                      3 Modes
                    </span>
                    <h3 className="text-lg font-extrabold mt-3">Word Matching</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Select a pairing mode below to train your word-matching reflexes.
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-xs text-slate-400">🏆 Best record: 42s</span>
                    <button
                      onClick={() => alert('Đang mở chế độ Word Matching!')}
                      style={{ backgroundColor: themeColor }}
                      className="px-5 py-2 rounded-xl text-white text-xs font-bold cursor-pointer"
                    >
                      Play Match →
                    </button>
                  </div>
                </div>

                {/* Connected Speech */}
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
                      UK Accent
                    </span>
                    <h3 className="text-lg font-extrabold mt-3">Connected Speech – Dictation</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Listen to natural audio featuring connected speech between verbs and
                      prepositions, then type what you hear.
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-xs text-slate-400">0.75x slow playback available</span>
                    <button
                      onClick={() => alert('Đang mở bài luyện nghe Dictation!')}
                      className="px-5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold cursor-pointer"
                    >
                      Start Listening →
                    </button>
                  </div>
                </div>

                {/* Spelling */}
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                      Verb - Preposition
                    </span>
                    <h3 className="text-lg font-extrabold mt-3">Spelling (Verb – Preposition)</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Based on given meanings or sentence contexts, accurately spell both the verb
                      and its paired preposition.
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-xs text-slate-400">💡 First-letter hints included</span>
                    <button
                      onClick={() => alert('Đang mở bài luyện viết Spelling!')}
                      className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                    >
                      Start Writing →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MÀN HÌNH CHƠI FLASHCARDS */}
          {activeTab === 'games' && isPlayingFlashcards && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setIsPlayingFlashcards(false)}
                  className="px-4 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold"
                >
                  ← Exit
                </button>
                <span className="text-xs font-bold text-slate-500">
                  Word {cardIndex + 1} of {words.length} • Daily Communication
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                  🔥 +40 pts
                </span>
              </div>

              {/* Thẻ lật */}
              <div
                onClick={() => setIsCardFlipped(!isCardFlipped)}
                className="bg-white rounded-3xl p-10 border border-slate-100 shadow-md text-center cursor-pointer min-h-[300px] flex flex-col justify-between"
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700">
                    {words[cardIndex].pos}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      speakWord(words[cardIndex].word);
                    }}
                    className="p-2 rounded-full bg-slate-100 hover:bg-teal-50 text-teal-700"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>

                {!isCardFlipped ? (
                  <div className="my-6">
                    <h2 className="text-4xl font-extrabold text-slate-900">
                      {words[cardIndex].word}
                    </h2>
                    <p className="text-slate-400 mt-2">{words[cardIndex].pronunciation}</p>
                  </div>
                ) : (
                  <div className="my-6 space-y-3">
                    <h3 className="text-2xl font-bold text-teal-800">{words[cardIndex].meaning}</h3>
                    <div className="bg-slate-50 p-4 rounded-2xl text-xs text-slate-600">
                      <p className="font-semibold">"{words[cardIndex].example}"</p>
                      <p className="text-slate-400 mt-1">({words[cardIndex].viExample})</p>
                    </div>
                  </div>
                )}

                <p className="text-[11px] text-slate-400">Click card or press [Space] to flip</p>
              </div>

              {/* 3 Nút đánh giá */}
              <div className="grid grid-cols-3 gap-4">
                <button
                  onClick={() => {
                    setIsCardFlipped(false);
                    setCardIndex((cardIndex + 1) % words.length);
                  }}
                  className="py-3 rounded-xl bg-red-50 text-red-600 font-bold text-xs hover:bg-red-100"
                >
                  ✕ Still Learning
                </button>
                <button
                  onClick={() => {
                    setIsCardFlipped(false);
                    setCardIndex((cardIndex + 1) % words.length);
                  }}
                  className="py-3 rounded-xl bg-slate-200/70 text-slate-600 font-bold text-xs hover:bg-slate-200"
                >
                  Skip
                </button>
                <button
                  onClick={() => {
                    setIsCardFlipped(false);
                    setPoints(points + 10);
                    setCardIndex((cardIndex + 1) % words.length);
                  }}
                  style={{ backgroundColor: themeColor }}
                  className="py-3 rounded-xl text-white font-bold text-xs hover:opacity-90"
                >
                  ✓ Mastered
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: STREAK & LEADERBOARD */}
          {activeTab === 'streak' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-[#DDF4F1] to-[#EAF8F7] p-6 rounded-3xl flex items-center justify-between border border-teal-100">
                <div>
                  <span className="text-xs font-bold text-teal-700">Current Streak</span>
                  <h3 className="text-3xl font-extrabold text-slate-900 mt-1">🔥 12 Day Streak</h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Complete another day of learning to keep your streak going!
                  </p>
                </div>
                <Trophy className="w-16 h-16 text-amber-400" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-100">
                  <h4 className="font-bold text-slate-800 mb-4">User Leaderboard (This Week)</h4>
                  <div className="space-y-3 text-sm">
                    {[
                      { rank: '01', name: 'Henry', xp: '2,840 XP' },
                      { rank: '02', name: 'Sophie', xp: '2,610 XP' },
                      { rank: '03', name: 'Emily (You)', xp: '2,450 XP', me: true },
                      { rank: '04', name: 'Lucas', xp: '2,120 XP' },
                      { rank: '05', name: 'Chloe', xp: '1,980 XP' },
                    ].map((u) => (
                      <div
                        key={u.rank}
                        className={`flex justify-between items-center p-3 rounded-xl ${
                          u.me ? 'bg-indigo-50 font-bold text-indigo-900' : 'bg-slate-50/60'
                        }`}
                      >
                        <span>
                          {u.rank}. {u.name}
                        </span>
                        <span className="text-xs font-bold">{u.xp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-100">
                  <h4 className="font-bold text-slate-800 mb-4">Friends Leaderboard</h4>
                  <div className="space-y-3 text-sm">
                    {[
                      { name: 'Thao Vy', streak: '12-day streak 🔥' },
                      { name: 'Gia Huy', streak: '8-day streak 🔥' },
                      { name: 'Khanh Linh', streak: '6-day streak 🔥' },
                      { name: 'Hoang Nam', streak: '15-day streak 🔥' },
                    ].map((f) => (
                      <div
                        key={f.name}
                        className="flex justify-between items-center p-3 rounded-xl bg-slate-50/60"
                      >
                        <span className="font-medium">{f.name}</span>
                        <span className="text-xs text-orange-600 font-bold">{f.streak}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: THEME SHOP */}
          {activeTab === 'shop' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900">
                    Theme Shop & Customization
                  </h2>
                  <p className="text-xs text-slate-500">
                    Spend your study points on preset themes or design your own workspace look
                  </p>
                </div>
                <div className="px-4 py-2 rounded-full bg-amber-100 text-amber-900 font-extrabold text-sm">
                  🪙 {points.toLocaleString()} pts
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                {[
                  { name: 'Classic Forest Teal', color: '#2F6F6D', bg: '#F4F8F8', cost: 0 },
                  { name: 'Midnight Focus', color: '#1E293B', bg: '#E2E8F0', cost: 300 },
                  { name: 'Sakura Blossom', color: '#BE185D', bg: '#FDF2F8', cost: 450 },
                  { name: 'Royal Indigo', color: '#3730A3', bg: '#EEF2FF', cost: 500 },
                ].map((theme) => (
                  <div
                    key={theme.name}
                    className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col justify-between"
                  >
                    <div>
                      <div
                        style={{ backgroundColor: theme.color }}
                        className="h-20 rounded-xl mb-3"
                      ></div>
                      <h4 className="font-bold text-sm">{theme.name}</h4>
                      <p className="text-xs text-slate-400 mt-1">
                        {theme.cost === 0 ? 'Free Default' : `🪙 ${theme.cost} pts`}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setThemeColor(theme.color);
                        setCanvasBg(theme.bg);
                      }}
                      style={{ backgroundColor: theme.color }}
                      className="mt-4 w-full py-2 rounded-xl text-white text-xs font-bold cursor-pointer"
                    >
                      {themeColor === theme.color ? '✓ In Use' : 'Apply Theme'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ==========================================
          MODALS (THÊM TỪ VỰNG, PROFILE, SETTINGS)
      ========================================== */}
      {/* Modal + Add Vocabulary */}
      {addModalStep && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-7 max-w-lg w-full relative shadow-2xl">
            <button
              onClick={() => setAddModalStep(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            {addModalStep === 'choose' && (
              <div>
                <h3 className="text-xl font-extrabold mb-1">Vocabulary</h3>
                <p className="text-xs text-slate-400 mb-6">Manage your English vocabulary</p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-purple-50 text-center">
                    <h4 className="font-bold text-sm mb-1">Add Manually</h4>
                    <p className="text-[11px] text-slate-500 mb-4">Enter new words directly</p>
                    <button
                      onClick={() => setAddModalStep('manual')}
                      className="w-full py-2 rounded-xl bg-purple-500 text-white text-xs font-bold"
                    >
                      + Add Word
                    </button>
                  </div>
                  <div className="p-5 rounded-2xl bg-blue-50 text-center">
                    <h4 className="font-bold text-sm mb-1">Import File</h4>
                    <p className="text-[11px] text-slate-500 mb-4">Upload vocabulary files</p>
                    <button
                      onClick={() => setAddModalStep('import')}
                      className="w-full py-2 rounded-xl bg-blue-500 text-white text-xs font-bold"
                    >
                      Upload File
                    </button>
                  </div>
                </div>
              </div>
            )}

            {addModalStep === 'manual' && (
              <form onSubmit={handleSaveNewWord} className="space-y-3">
                <h3 className="text-lg font-extrabold">Add a new word</h3>
                <input
                  required
                  placeholder="Word (e.g. beautiful)"
                  value={newWordForm.word}
                  onChange={(e) => setNewWordForm({ ...newWordForm, word: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  placeholder="Pronunciation (e.g. /ˈbjuː.tɪ.fəl/)"
                  value={newWordForm.pronunciation}
                  onChange={(e) =>
                    setNewWordForm({ ...newWordForm, pronunciation: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  required
                  placeholder="Meaning (e.g. đẹp, xinh đẹp)"
                  value={newWordForm.meaning}
                  onChange={(e) => setNewWordForm({ ...newWordForm, meaning: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  placeholder="Example (e.g. She is a beautiful girl.)"
                  value={newWordForm.example}
                  onChange={(e) => setNewWordForm({ ...newWordForm, example: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setAddModalStep(null)}
                    className="px-4 py-2 rounded-xl border text-xs font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold"
                  >
                    Save Word
                  </button>
                </div>
              </form>
            )}

            {addModalStep === 'import' && (
              <div className="text-center space-y-4">
                <h3 className="text-lg font-extrabold">Import Vocabulary File</h3>
                <div className="border-2 border-dashed border-blue-300 rounded-2xl p-8 bg-blue-50/40">
                  <Upload className="w-10 h-10 text-blue-500 mx-auto mb-2" />
                  <p className="text-sm font-bold">Drag and drop your file here</p>
                  <p className="text-xs text-slate-400 mb-4">Supported formats: CSV, Excel</p>
                  <input
                    type="file"
                    accept=".csv,.xlsx,.xls"
                    onChange={() => {
                      alert('Đã nhập danh sách từ vựng từ file thành công!');
                      setAddModalStep(null);
                    }}
                    className="text-xs"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal User Profile */}
      {showProfileModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-7 max-w-md w-full relative">
            <button
              onClick={() => setShowProfileModal(false)}
              className="absolute top-5 right-5 text-slate-400"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-sky-500 text-white text-2xl font-bold flex items-center justify-center">
                U
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-extrabold">User</h3>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-bold">
                    👑 PRO
                  </span>
                </div>
                <p className="text-xs text-slate-500">Emily.nguyen@gmail.com</p>
                <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 text-[11px] font-semibold">
                  English Learner - B2 Level
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal System Settings */}
      {showSettingsModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-7 max-w-lg w-full relative space-y-5">
            <button
              onClick={() => {
                setShowSettingsModal(false);
                setShowDeleteConfirm(false);
              }}
              className="absolute top-5 right-5 text-slate-400"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-extrabold">⚙️ System Settings</h3>

            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Voice Accent</span>
                <div className="flex items-center gap-2">
                  <select
                    value={voiceAccent}
                    onChange={(e) => setVoiceAccent(e.target.value)}
                    className="border rounded-lg px-3 py-1.5 text-xs"
                  >
                    <option value="en-GB">🇬🇧 English (UK)</option>
                    <option value="en-US">🇺🇸 English (US)</option>
                  </select>
                  <button
                    onClick={() => speakWord('Welcome to 4sTheCase')}
                    className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-700 text-xs font-bold"
                  >
                    ▶ Test
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="font-semibold">Background Music ({bgVolume}%)</span>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={bgVolume}
                    onChange={(e) => setBgVolume(e.target.value)}
                  />
                  <input
                    type="checkbox"
                    checked={bgMusicOn}
                    onChange={() => setBgMusicOn(!bgMusicOn)}
                    className="w-4 h-4 accent-teal-600"
                  />
                </div>
              </div>
            </div>

            {/* Delete Account */}
            <div className="p-4 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-red-700">Delete Account</p>
                <p className="text-[11px] text-red-500">Permanently erase phrases & streak</p>
              </div>
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="px-4 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold"
              >
                Delete
              </button>
            </div>

            {showDeleteConfirm && (
              <div className="p-4 rounded-2xl bg-slate-900 text-white text-xs space-y-3">
                <p className="font-bold text-amber-400">⚠️ Delete Account?</p>
                <p>
                  All your vocabulary (Collocations & Phrasal Verbs), streak, and learning progress
                  will be permanently deleted.
                </p>
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="px-3 py-1.5 rounded-lg bg-slate-700"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      setShowDeleteConfirm(false);
                      setShowSettingsModal(false);
                      setIsLoggedIn(false);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-red-600 font-bold"
                  >
                    Delete Permanently
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}