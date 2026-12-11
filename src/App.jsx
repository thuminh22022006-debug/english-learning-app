import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import {
  RefreshCw,
  X,
  Volume2,
  Upload,
  ArrowLeft,
  Trophy,
  CheckCircle2,
  BookOpen,
  ExternalLink,
  FolderPlus,
} from 'lucide-react';

export default function App() {
  // 1. QUẢN LÝ TÀI KHOẢN ĐĂNG KÝ / ĐĂNG NHẬP (Lưu trong localStorage)
  const [registeredEmails, setRegisteredEmails] = useState(() => {
    const saved = localStorage.getItem('4s_registered_emails');
    return saved ? JSON.parse(saved) : [];
  });
  const [currentUserEmail, setCurrentUserEmail] = useState(() => {
    return localStorage.getItem('4s_current_user') || '';
  });

  const [isLoggedIn, setIsLoggedIn] = useState(!!currentUserEmail);
  const [authModalMode, setAuthModalMode] = useState(null); // null | 'register' | 'login'
  const [emailInput, setEmailInput] = useState('');
  const [authError, setAuthError] = useState('');

  // Điều hướng & UI states
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLandingFlipped, setIsLandingFlipped] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // 5. SETTINGS & ÂM LƯỢNG THỰC TẾ (Không cố định 70%, chỉnh theo người dùng)
  const [voiceAccent, setVoiceAccent] = useState('en-GB');
  const [bgMusicOn, setBgMusicOn] = useState(true);
  const [volume, setVolume] = useState(() => {
    const savedVol = localStorage.getItem('4s_volume');
    return savedVol !== null ? Number(savedVol) : 50;
  });

  useEffect(() => {
    localStorage.setItem('4s_volume', String(volume));
  }, [volume]);

  // Theme Shop state
  const [themeColor, setThemeColor] = useState('#2F6F6D');
  const [canvasBg, setCanvasBg] = useState('#F4F8F8');
  const [points, setPoints] = useState(1250);

  // 3. KHÓA HỌC & TỪ VỰNG DO NGƯỜI DÙNG TỰ THÊM LÊN (Lưu theo email)
  const storageKey = `4s_courses_${currentUserEmail || 'guest'}`;
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    if (currentUserEmail) {
      const savedCourses = localStorage.getItem(`4s_courses_${currentUserEmail}`);
      setCourses(savedCourses ? JSON.parse(savedCourses) : []);
    }
  }, [currentUserEmail]);

  const saveCoursesToStorage = (updatedCourses) => {
    setCourses(updatedCourses);
    if (currentUserEmail) {
      localStorage.setItem(`4s_courses_${currentUserEmail}`, JSON.stringify(updatedCourses));
    }
  };

  // Vocabulary sub-views & modals
  const [vocabView, setVocabView] = useState('main'); // main | course | unit | community | classroom
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [selectedUnitIndex, setSelectedUnitIndex] = useState(0);
  const [addModalStep, setAddModalStep] = useState(null); // null | 'choose' | 'manual' | 'import'

  // Form thêm từ thủ công
  const [newWordForm, setNewWordForm] = useState({
    courseName: '',
    word: '',
    pronunciation: '',
    meaning: '',
    pos: 'Phrasal verb',
    example: '',
  });

  // Form import file CSV
  const [importCourseName, setImportCourseName] = useState('');

  // Games states
  const [isPlayingFlashcards, setIsPlayingFlashcards] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  const [isPlayingMatch, setIsPlayingMatch] = useState(false);
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);

  // Lấy toàn bộ từ vựng của người dùng để ôn tập trong Dashboard / Games
  const allUserWords = courses.flatMap((c) => c.words);
  const masteredCount = allUserWords.filter((w) => w.owned).length;

  // Hàm chia từ vựng thành từng chương Voca (mỗi chương 3 từ)
  const chunkWordsIntoVocas = (wordList, chunkSize = 3) => {
    const chunks = [];
    for (let i = 0; i < wordList.length; i += chunkSize) {
      chunks.push(wordList.slice(i, i + chunkSize));
    }
    return chunks;
  };

  // Hàm phát âm tiếng Anh áp dụng đúng mức âm lượng người dùng chỉnh
  const speakWord = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = voiceAccent;
      utterance.volume = bgMusicOn ? volume / 100 : 0; // Âm lượng thay đổi theo thanh kéo
      window.speechSynthesis.speak(utterance);
    }
  };

  // Xử lý Đăng ký
  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = emailInput.trim().toLowerCase();
    if (!cleanEmail) return;

    if (registeredEmails.includes(cleanEmail)) {
      setAuthError('Email này đã được đăng ký rồi. Vui lòng chuyển sang Đăng nhập!');
      return;
    }

    const updated = [...registeredEmails, cleanEmail];
    setRegisteredEmails(updated);
    localStorage.setItem('4s_registered_emails', JSON.stringify(updated));
    setAuthError('');
    alert('Đăng ký thành công! Bây giờ bạn có thể đăng nhập bằng email này.');
    setAuthModalMode('login');
  };

  // Xử lý Đăng nhập
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = emailInput.trim().toLowerCase();
    if (!cleanEmail) return;

    if (!registeredEmails.includes(cleanEmail)) {
      setAuthError('Chưa đăng ký tài khoản');
      return;
    }

    setCurrentUserEmail(cleanEmail);
    localStorage.setItem('4s_current_user', cleanEmail);
    setIsLoggedIn(true);
    setAuthModalMode(null);
    setAuthError('');
    setEmailInput('');
  };

  // Thêm từ thủ công vào khóa học
  const handleSaveNewWord = (e) => {
    e.preventDefault();
    if (!newWordForm.word || !newWordForm.meaning) return;
    const targetCourseName = newWordForm.courseName.trim() || 'My Vocabulary';

    const newWordObj = {
      id: Date.now(),
      word: newWordForm.word.trim(),
      pronunciation: newWordForm.pronunciation.trim() || '/.../',
      meaning: newWordForm.meaning.trim(),
      pos: newWordForm.pos,
      example: newWordForm.example.trim() || `Example with ${newWordForm.word}`,
      viExample: newWordForm.meaning.trim(),
      owned: false,
    };

    const existingIndex = courses.findIndex(
      (c) => c.title.toLowerCase() === targetCourseName.toLowerCase()
    );

    let updatedCourses;
    if (existingIndex >= 0) {
      updatedCourses = [...courses];
      updatedCourses[existingIndex] = {
        ...updatedCourses[existingIndex],
        words: [...updatedCourses[existingIndex].words, newWordObj],
      };
    } else {
      updatedCourses = [
        ...courses,
        {
          id: Date.now() + 1,
          title: targetCourseName,
          words: [newWordObj],
        },
      ];
    }

    saveCoursesToStorage(updatedCourses);
    setNewWordForm({
      courseName: '',
      word: '',
      pronunciation: '',
      meaning: '',
      pos: 'Phrasal verb',
      example: '',
    });
    setAddModalStep(null);
  };

  // Đọc file CSV người dùng tải lên và tự chia thành các Voca
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const courseTitle =
      importCourseName.trim() || file.name.replace(/\.(csv|xlsx|xls)$/i, '') || 'Uploaded Course';

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result || '';
      const lines = text
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);

      const parsedWords = [];
      lines.forEach((line, idx) => {
        // Bỏ qua dòng tiêu đề nếu có chữ "word"
        if (idx === 0 && line.toLowerCase().startsWith('word')) return;
        const parts = line.split(',');
        if (parts.length >= 2) {
          parsedWords.push({
            id: Date.now() + idx,
            word: parts[0].trim(),
            pronunciation: '/.../',
            meaning: parts[1].trim(),
            pos: parts[2]?.trim() || 'Phrase / Word',
            example: parts[3]?.trim() || `Context example for "${parts[0].trim()}"`,
            viExample: parts[1].trim(),
            owned: false,
          });
        }
      });

      if (parsedWords.length === 0) {
        alert(
          'File chưa đúng định dạng CSV (mỗi dòng: Từ tiếng Anh, Nghĩa tiếng Việt). Vui lòng kiểm tra lại file!'
        );
        return;
      }

      const updatedCourses = [
        ...courses,
        {
          id: Date.now(),
          title: courseTitle,
          words: parsedWords,
        },
      ];
      saveCoursesToStorage(updatedCourses);
      setImportCourseName('');
      setAddModalStep(null);
      alert(
        `Đã tải lên ${parsedWords.length} từ vào mục "${courseTitle}" và chia thành ${Math.ceil(
          parsedWords.length / 3
        )} chương Voca!`
      );
    };
    reader.readAsText(file);
  };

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

  // ==========================================
  // 1. GIAO DIỆN CHÍNH (CHƯA ĐĂNG NHẬP)
  // ==========================================
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#dff3f0] via-[#eef8f7] to-[#f7fbfb] text-slate-800 px-6 py-6">
        <div className="max-w-5xl mx-auto">
          {/* Header có Logo mới bằng kích thước logo cũ */}
          <header className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="4sTheCase Logo"
                className="w-12 h-12 object-contain bg-white rounded-2xl p-1 shadow-md border border-teal-100"
              />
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
                onClick={() => {
                  setAuthError('');
                  setEmailInput('');
                  setAuthModalMode('register');
                }}
                className="px-5 py-2 rounded-full border border-[#2F6F6D]/40 text-[#2F6F6D] font-semibold text-sm hover:bg-white transition cursor-pointer"
              >
                Đăng ký
              </button>
              <button
                onClick={() => {
                  setAuthError('');
                  setEmailInput('');
                  setAuthModalMode('login');
                }}
                className="px-5 py-2 rounded-full bg-[#388E8B] text-white font-semibold text-sm hover:bg-[#2B706E] shadow-sm transition cursor-pointer"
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

        {/* MODAL ĐĂNG KÝ / ĐĂNG NHẬP KIỂM TRA EMAIL */}
        {authModalMode && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full relative shadow-2xl">
              <button
                onClick={() => setAuthModalMode(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>

              <h3 className="text-xl font-extrabold text-slate-800 mb-2 text-center">
                {authModalMode === 'register' ? 'Đăng ký tài khoản mới' : 'Đăng nhập 4sTheCase'}
              </h3>
              <p className="text-xs text-slate-500 text-center mb-6">
                {authModalMode === 'register'
                  ? 'Nhập địa chỉ email của bạn để tạo tài khoản học tập'
                  : 'Nhập địa chỉ email đã đăng ký để tiếp tục'}
              </p>

              <form
                onSubmit={authModalMode === 'register' ? handleRegisterSubmit : handleLoginSubmit}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Địa chỉ Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="vi-du@gmail.com"
                    value={emailInput}
                    onChange={(e) => {
                      setEmailInput(e.target.value);
                      setAuthError('');
                    }}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-teal-600"
                  />
                </div>

                {authError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-bold text-center">
                    ⚠️ {authError}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#388E8B] hover:bg-[#2B706E] text-white font-bold text-sm transition cursor-pointer"
                >
                  {authModalMode === 'register' ? 'Hoàn tất Đăng ký' : 'Đăng nhập ngay'}
                </button>
              </form>

              <div className="mt-5 text-center text-xs text-slate-500">
                {authModalMode === 'register' ? (
                  <>
                    Đã có tài khoản?{' '}
                    <button
                      onClick={() => {
                        setAuthError('');
                        setAuthModalMode('login');
                      }}
                      className="text-teal-700 font-bold underline"
                    >
                      Đăng nhập
                    </button>
                  </>
                ) : (
                  <>
                    Chưa có tài khoản?{' '}
                    <button
                      onClick={() => {
                        setAuthError('');
                        setAuthModalMode('register');
                      }}
                      className="text-teal-700 font-bold underline"
                    >
                      Đăng ký tại đây
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Lấy khóa học hiện đang mở chi tiết (nếu có)
  const activeCourse = courses.find((c) => c.id === selectedCourseId);
  const activeCourseVocas = activeCourse ? chunkWordsIntoVocas(activeCourse.words, 3) : [];
  const currentVocaWords = activeCourseVocas[selectedUnitIndex] || [];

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
          setIsPlayingMatch(false);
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
              <div className="w-9 h-9 rounded-full bg-sky-500 text-white font-bold flex items-center justify-center uppercase">
                {currentUserEmail.charAt(0) || 'U'}
              </div>
              <span className="text-sm font-bold text-slate-700 max-w-[140px] truncate">
                {currentUserEmail}
              </span>
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 top-14 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 flex flex-col items-center z-30">
                <div className="w-14 h-14 rounded-full bg-sky-500 text-white text-xl font-bold flex items-center justify-center mb-2 uppercase">
                  {currentUserEmail.charAt(0) || 'U'}
                </div>
                <p className="text-xs text-slate-500 mb-3 truncate max-w-full">{currentUserEmail}</p>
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
                    setCurrentUserEmail('');
                    localStorage.removeItem('4s_current_user');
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
          {/* TAB 1: DASHBOARD (HIỂN THỊ CÁC BỘ TỪ NGƯỜI DÙNG ĐÃ TẢI LÊN) */}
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
                      {allUserWords.length > 0
                        ? `Bạn đang có ${allUserWords.length} từ vựng trong ${courses.length} chủ đề. Bắt đầu ôn tập ngay!`
                        : 'Bạn chưa tải bộ từ vựng nào lên. Hãy thêm từ mới để hệ thống chia chương học giúp bạn!'}
                    </p>
                    <button
                      onClick={() => {
                        if (allUserWords.length === 0) {
                          setActiveTab('vocabulary');
                          setAddModalStep('choose');
                        } else {
                          setActiveTab('games');
                          setCardIndex(0);
                          setIsCardFlipped(false);
                          setIsPlayingFlashcards(true);
                        }
                      }}
                      style={{ backgroundColor: themeColor }}
                      className="px-5 py-2.5 rounded-full text-white text-xs font-bold hover:opacity-90 transition cursor-pointer"
                    >
                      {allUserWords.length === 0 ? '+ Tải từ vựng lên ngay →' : 'Start Learning →'}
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
                        <span className="text-sm font-extrabold">
                          {masteredCount}/{allUserWords.length || 20}
                        </span>
                        <span className="text-[10px] text-slate-400">words</span>
                      </div>
                      <div>
                        <p className="font-bold text-sm text-slate-800">Tiến độ ghi nhớ</p>
                        <p className="text-xs text-slate-500">
                          Đã thuộc {masteredCount} trên tổng {allUserWords.length} từ.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3 Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs">
                  <p className="text-xs text-slate-500 font-medium">Total words uploaded</p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">{allUserWords.length}</p>
                  <p className="text-xs text-emerald-600 font-semibold mt-1">
                    {courses.length} chủ đề đã tạo
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs">
                  <p className="text-xs text-slate-500 font-medium">Mastered</p>
                  <p className="text-2xl font-extrabold text-slate-900 mt-1">{masteredCount}</p>
                  <p className="text-xs text-teal-600 font-semibold mt-1">
                    {allUserWords.length > 0
                      ? `${Math.round((masteredCount / allUserWords.length) * 100)}% of total`
                      : '0% of total'}
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs">
                  <p className="text-xs text-slate-500 font-medium">Current Streak</p>
                  <p className="text-2xl font-extrabold text-orange-500 mt-1">🔥 1 Day</p>
                  <p className="text-xs text-slate-400 mt-1">Keep it going</p>
                </div>
              </div>

              {/* DANH SÁCH CÁC BỘ TỪ VỰNG NGƯỜI DÙNG ĐÃ TẢI LÊN HIỆN NGAY TRÊN DASHBOARD */}
              <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-slate-800">
                    📚 Bộ từ vựng của bạn (Tự động chia chương Voca)
                  </h4>
                  <button
                    onClick={() => {
                      setActiveTab('vocabulary');
                      setAddModalStep('choose');
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-amber-100 text-amber-900 text-xs font-bold hover:bg-amber-200 cursor-pointer"
                  >
                    + Thêm / Tải file từ vựng
                  </button>
                </div>

                {courses.length === 0 ? (
                  <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-2xl">
                    <FolderPlus className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                    <p className="text-sm font-bold text-slate-600">
                      Chưa có bộ từ vựng nào trên Dashboard
                    </p>
                    <p className="text-xs text-slate-400 mt-1 mb-4">
                      Khi bạn tải file hoặc nhập từ mới, hệ thống sẽ tự động chia thành các chương
                      Voca (3 từ/chương) tại đây.
                    </p>
                    <button
                      onClick={() => {
                        setActiveTab('vocabulary');
                        setAddModalStep('choose');
                      }}
                      style={{ backgroundColor: themeColor }}
                      className="px-5 py-2 rounded-xl text-white text-xs font-bold cursor-pointer"
                    >
                      + Tải bộ từ đầu tiên
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {courses.map((course) => {
                      const courseMastered = course.words.filter((w) => w.owned).length;
                      const pct = Math.round((courseMastered / course.words.length) * 100);
                      const vocaCount = Math.ceil(course.words.length / 3);
                      return (
                        <div
                          key={course.id}
                          onClick={() => {
                            setSelectedCourseId(course.id);
                            setVocabView('course');
                            setActiveTab('vocabulary');
                          }}
                          className="p-5 rounded-2xl border border-slate-200 hover:border-teal-500 transition cursor-pointer bg-slate-50/40"
                        >
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700">
                              {vocaCount} chương Voca
                            </span>
                            <span className="text-xs font-bold text-slate-500">
                              {course.words.length} từ
                            </span>
                          </div>
                          <h4 className="font-extrabold text-slate-900 mb-3">{course.title}</h4>
                          <div className="w-full h-1.5 bg-slate-200 rounded-full mb-1.5">
                            <div
                              style={{ width: `${pct}%` }}
                              className="h-full bg-teal-600 rounded-full"
                            ></div>
                          </div>
                          <p className="text-[11px] text-slate-500">Đã thuộc {pct}%</p>
                        </div>
                      );
                    })}
                  </div>
                )}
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
                        Tải file từ vựng lên để hệ thống tự động chia thành từng chương Voca dễ học.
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

                  {courses.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-slate-100">
                      <p className="text-base font-bold text-slate-700 mb-2">
                        Thư viện của bạn đang trống
                      </p>
                      <p className="text-xs text-slate-400 mb-5">
                        Nhấn nút "+ Add Vocabulary" để nhập từ mới hoặc tải file CSV từ vựng của bạn.
                      </p>
                      <button
                        onClick={() => setAddModalStep('choose')}
                        style={{ backgroundColor: themeColor }}
                        className="px-6 py-2.5 rounded-xl text-white text-xs font-bold cursor-pointer"
                      >
                        + Thêm từ vựng ngay
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      {courses.map((course) => {
                        const courseMastered = course.words.filter((w) => w.owned).length;
                        const pct = Math.round((courseMastered / course.words.length) * 100);
                        const vocaCount = Math.ceil(course.words.length / 3);
                        return (
                          <div
                            key={course.id}
                            onClick={() => {
                              setSelectedCourseId(course.id);
                              setVocabView('course');
                            }}
                            className="bg-white rounded-2xl p-5 border border-slate-100 shadow-xs hover:shadow-md transition cursor-pointer"
                          >
                            <div className="flex justify-between items-center mb-3">
                              <span className="text-lg">📘</span>
                              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                                {vocaCount} Voca lists
                              </span>
                            </div>
                            <h4 className="font-bold text-slate-800 mb-3">{course.title}</h4>
                            <div className="w-full h-1.5 bg-slate-100 rounded-full mb-2">
                              <div
                                style={{ width: `${pct}%` }}
                                className="h-full bg-amber-400 rounded-full"
                              ></div>
                            </div>
                            <div className="flex justify-between text-xs text-slate-400">
                              <span>{course.words.length} words</span>
                              <span>{pct}%</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Chi tiết khóa học -> Tự động chia thành Voca_1, Voca_2 (3 từ/chương) */}
              {vocabView === 'course' && activeCourse && (
                <div className="space-y-5">
                  <button
                    onClick={() => setVocabView('main')}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-600 text-teal-700 text-xs font-bold cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back &gt; {activeCourse.title}
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {activeCourseVocas.map((chunk, idx) => {
                      const chunkOwned = chunk.filter((w) => w.owned).length;
                      return (
                        <div
                          key={idx}
                          onClick={() => {
                            setSelectedUnitIndex(idx);
                            setVocabView('unit');
                          }}
                          className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs hover:border-teal-400 cursor-pointer flex justify-between items-center"
                        >
                          <div>
                            <h4 className="font-bold text-slate-900">
                              Voca_Chapter_{idx + 1} ({activeCourse.title})
                            </h4>
                            <p className="text-xs text-slate-400 mt-1">
                              {chunk.length} words • {chunkOwned}/{chunk.length} mastered
                            </p>
                          </div>
                          <span className="px-4 py-1.5 rounded-xl bg-teal-50 text-teal-700 text-xs font-bold">
                            Learn
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Bảng chi tiết từ vựng trong từng chương Voca */}
              {vocabView === 'unit' && activeCourse && (
                <div className="space-y-4">
                  <button
                    onClick={() => setVocabView('course')}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-600 text-teal-700 text-xs font-bold cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back &gt; Voca_Chapter_
                    {selectedUnitIndex + 1}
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
                        {currentVocaWords.map((item) => (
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
                                onChange={() => {
                                  const updatedCourses = courses.map((c) => {
                                    if (c.id !== activeCourse.id) return c;
                                    return {
                                      ...c,
                                      words: c.words.map((w) =>
                                        w.id === item.id ? { ...w, owned: !w.owned } : w
                                      ),
                                    };
                                  });
                                  saveCoursesToStorage(updatedCourses);
                                }}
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

          {/* TAB 3: DANH SÁCH GAMES */}
          {activeTab === 'games' && !isPlayingFlashcards && !isPlayingMatch && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900">Practice Games</h2>
                <p className="text-xs text-slate-500">
                  Ôn tập chính những từ vựng bạn đã tải lên hệ thống
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Flashcards */}
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                      {allUserWords.length} cards available
                    </span>
                    <h3 className="text-lg font-extrabold mt-3">Flashcards</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Lật thẻ học nhanh từ vựng, phát âm và ví dụ bạn đã lưu.
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-xs text-slate-400">~3 mins / session</span>
                    <button
                      onClick={() => {
                        if (allUserWords.length === 0) {
                          alert('Bạn cần thêm từ vựng trước khi chơi Flashcards!');
                          return;
                        }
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
                      Nối cặp từ tiếng Anh với nghĩa tiếng Việt tương ứng.
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-xs text-slate-400">🏆 Best record: 42s</span>
                    <button
                      onClick={() => {
                        if (allUserWords.length < 2) {
                          alert('Bạn cần thêm ít nhất 2 từ vựng để chơi nối từ!');
                          return;
                        }
                        setMatchedIds([]);
                        setSelectedLeft(null);
                        setIsPlayingMatch(true);
                      }}
                      style={{ backgroundColor: themeColor }}
                      className="px-5 py-2 rounded-xl text-white text-xs font-bold cursor-pointer"
                    >
                      Play Match →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MÀN HÌNH CHƠI FLASHCARDS */}
          {activeTab === 'games' && isPlayingFlashcards && allUserWords.length > 0 && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setIsPlayingFlashcards(false)}
                  className="px-4 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold cursor-pointer"
                >
                  ← Exit
                </button>
                <span className="text-xs font-bold text-slate-500">
                  Word {cardIndex + 1} of {allUserWords.length}
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                  🔥 +40 pts
                </span>
              </div>

              <div
                onClick={() => setIsCardFlipped(!isCardFlipped)}
                className="bg-white rounded-3xl p-10 border border-slate-100 shadow-md text-center cursor-pointer min-h-[300px] flex flex-col justify-between"
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700">
                    {allUserWords[cardIndex].pos}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      speakWord(allUserWords[cardIndex].word);
                    }}
                    className="p-2 rounded-full bg-slate-100 hover:bg-teal-50 text-teal-700"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>

                {!isCardFlipped ? (
                  <div className="my-6">
                    <h2 className="text-4xl font-extrabold text-slate-900">
                      {allUserWords[cardIndex].word}
                    </h2>
                    <p className="text-slate-400 mt-2">{allUserWords[cardIndex].pronunciation}</p>
                  </div>
                ) : (
                  <div className="my-6 space-y-3">
                    <h3 className="text-2xl font-bold text-teal-800">
                      {allUserWords[cardIndex].meaning}
                    </h3>
                    <div className="bg-slate-50 p-4 rounded-2xl text-xs text-slate-600">
                      <p className="font-semibold">"{allUserWords[cardIndex].example}"</p>
                    </div>
                  </div>
                )}

                <p className="text-[11px] text-slate-400">Click card or press [Space] to flip</p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <button
                  onClick={() => {
                    setIsCardFlipped(false);
                    setCardIndex((cardIndex + 1) % allUserWords.length);
                  }}
                  className="py-3 rounded-xl bg-red-50 text-red-600 font-bold text-xs hover:bg-red-100"
                >
                  ✕ Still Learning
                </button>
                <button
                  onClick={() => {
                    setIsCardFlipped(false);
                    setCardIndex((cardIndex + 1) % allUserWords.length);
                  }}
                  className="py-3 rounded-xl bg-slate-200/70 text-slate-600 font-bold text-xs hover:bg-slate-200"
                >
                  Skip
                </button>
                <button
                  onClick={() => {
                    setIsCardFlipped(false);
                    setPoints(points + 10);
                    setCardIndex((cardIndex + 1) % allUserWords.length);
                  }}
                  style={{ backgroundColor: themeColor }}
                  className="py-3 rounded-xl text-white font-bold text-xs hover:opacity-90"
                >
                  ✓ Mastered
                </button>
              </div>
            </div>
          )}

          {/* MÀN HÌNH CHƠI WORD MATCHING */}
          {activeTab === 'games' && isPlayingMatch && (
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setIsPlayingMatch(false)}
                  className="px-4 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold cursor-pointer"
                >
                  ← Exit
                </button>
                <span className="text-sm font-extrabold text-slate-800">
                  Word Matching ({matchedIds.length}/{allUserWords.length} cặp)
                </span>
                <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold">
                  🏆 Best: 42s
                </span>
              </div>

              {matchedIds.length === allUserWords.length ? (
                <div className="bg-white rounded-3xl p-10 text-center border border-slate-100 shadow-sm space-y-4">
                  <h3 className="text-2xl font-extrabold text-teal-700">🎉 Hoàn thành xuất sắc!</h3>
                  <p className="text-sm text-slate-500">Bạn đã nối đúng toàn bộ các cụm từ.</p>
                  <button
                    onClick={() => {
                      setMatchedIds([]);
                      setSelectedLeft(null);
                      setPoints(points + 20);
                    }}
                    style={{ backgroundColor: themeColor }}
                    className="px-6 py-2.5 rounded-xl text-white text-xs font-bold cursor-pointer"
                  >
                    Chơi lại (+20 pts)
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <p className="text-xs font-bold text-slate-400 uppercase">1. Chọn cụm từ</p>
                    {allUserWords.map((item) => {
                      const isMatched = matchedIds.includes(item.id);
                      const isSelected = selectedLeft === item.id;
                      if (isMatched) return null;
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            setSelectedLeft(item.id);
                            speakWord(item.word);
                          }}
                          className={`w-full p-4 rounded-2xl border text-left font-bold text-sm transition cursor-pointer ${
                            isSelected
                              ? 'bg-teal-600 text-white border-teal-600 shadow-md'
                              : 'bg-white text-slate-800 border-slate-200 hover:border-teal-400'
                          }`}
                        >
                          {item.word}
                        </button>
                      );
                    })}
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-bold text-slate-400 uppercase">2. Chọn nghĩa đúng</p>
                    {[...allUserWords].reverse().map((item) => {
                      const isMatched = matchedIds.includes(item.id);
                      if (isMatched) return null;
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            if (selectedLeft === item.id) {
                              setMatchedIds([...matchedIds, item.id]);
                              setSelectedLeft(null);
                            } else if (selectedLeft !== null) {
                              alert('Chưa khớp rồi, thử chọn lại nhé!');
                              setSelectedLeft(null);
                            }
                          }}
                          className="w-full p-4 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 text-left text-xs text-slate-700 font-medium transition cursor-pointer"
                        >
                          {item.meaning}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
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
                      { rank: '03', name: `${currentUserEmail} (You)`, xp: '2,450 XP', me: true },
                      { rank: '04', name: 'Lucas', xp: '2,120 XP' },
                      { rank: '05', name: 'Chloe', xp: '1,980 XP' },
                    ].map((u) => (
                      <div
                        key={u.rank}
                        className={`flex justify-between items-center p-3 rounded-xl ${
                          u.me ? 'bg-indigo-50 font-bold text-indigo-900' : 'bg-slate-50/60'
                        }`}
                      >
                        <span className="truncate max-w-[200px]">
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
                <p className="text-xs text-slate-400 mb-6">
                  Tải từ vựng lên để lưu trữ và tự động chia thành các chương Voca
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-purple-50 text-center">
                    <h4 className="font-bold text-sm mb-1">Add Manually</h4>
                    <p className="text-[11px] text-slate-500 mb-4">Nhập từng từ theo chủ đề</p>
                    <button
                      onClick={() => setAddModalStep('manual')}
                      className="w-full py-2 rounded-xl bg-purple-500 text-white text-xs font-bold cursor-pointer"
                    >
                      + Add Word
                    </button>
                  </div>
                  <div className="p-5 rounded-2xl bg-blue-50 text-center">
                    <h4 className="font-bold text-sm mb-1">Import File</h4>
                    <p className="text-[11px] text-slate-500 mb-4">Tải file CSV & sao lưu Drive</p>
                    <button
                      onClick={() => setAddModalStep('import')}
                      className="w-full py-2 rounded-xl bg-blue-500 text-white text-xs font-bold cursor-pointer"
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
                  placeholder="Tên chủ đề / Khóa học (VD: Daily Communication)"
                  value={newWordForm.courseName}
                  onChange={(e) => setNewWordForm({ ...newWordForm, courseName: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-teal-300 bg-teal-50/30 text-sm font-medium"
                />
                <input
                  required
                  placeholder="Word (e.g. brush up on)"
                  value={newWordForm.word}
                  onChange={(e) => setNewWordForm({ ...newWordForm, word: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  placeholder="Pronunciation (e.g. /brʌʃ ʌp ɒn/)"
                  value={newWordForm.pronunciation}
                  onChange={(e) =>
                    setNewWordForm({ ...newWordForm, pronunciation: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  required
                  placeholder="Meaning (e.g. ôn lại kiến thức)"
                  value={newWordForm.meaning}
                  onChange={(e) => setNewWordForm({ ...newWordForm, meaning: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  placeholder="Example (e.g. I need to brush up on my English.)"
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
                    className="px-5 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold cursor-pointer"
                  >
                    Save Word
                  </button>
                </div>
              </form>
            )}

            {addModalStep === 'import' && (
              <div className="space-y-4">
                <h3 className="text-lg font-extrabold">Import Vocabulary File</h3>
                <input
                  type="text"
                  placeholder="Đặt tên cho bộ từ này (VD: Business English)"
                  value={importCourseName}
                  onChange={(e) => setImportCourseName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
                <div className="border-2 border-dashed border-blue-300 rounded-2xl p-6 bg-blue-50/40 text-center">
                  <Upload className="w-9 h-9 text-blue-500 mx-auto mb-2" />
                  <p className="text-sm font-bold">Chọn file CSV từ vựng của bạn</p>
                  <p className="text-[11px] text-slate-500 mb-3">
                    Định dạng mỗi dòng: <strong>Từ tiếng Anh, Nghĩa tiếng Việt</strong>
                  </p>
                  <input
                    type="file"
                    accept=".csv,.txt"
                    onChange={handleFileUpload}
                    className="text-xs"
                  />
                </div>

                {/* Nút mở Google Drive lưu trữ file gốc */}
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                  <div className="text-xs">
                    <p className="font-bold text-slate-700">Kho lưu trữ Google Drive</p>
                    <p className="text-slate-500">nguyenthu220206@gmail.com</p>
                  </div>
                  <a
                    href="https://drive.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-blue-600 hover:bg-blue-50"
                  >
                    Mở Drive <ExternalLink className="w-3.5 h-3.5" />
                  </a>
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
              <div className="w-16 h-16 rounded-full bg-sky-500 text-white text-2xl font-bold flex items-center justify-center uppercase">
                {currentUserEmail.charAt(0) || 'U'}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-extrabold">User</h3>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-bold">
                    👑 PRO
                  </span>
                </div>
                <p className="text-xs text-slate-500">{currentUserEmail}</p>
                <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 text-[11px] font-semibold">
                  English Learner - B2 Level
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal System Settings (Âm lượng điều chỉnh theo người dùng) */}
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
                    className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-700 text-xs font-bold cursor-pointer"
                  >
                    ▶ Test
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <span className="font-semibold block">Sound & Voice Volume</span>
                  <span className="text-xs text-teal-700 font-bold">
                    Volume: {bgMusicOn ? `${volume}%` : 'Muted (0%)'}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    disabled={!bgMusicOn}
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="cursor-pointer accent-teal-600"
                  />
                  <input
                    type="checkbox"
                    checked={bgMusicOn}
                    onChange={() => setBgMusicOn(!bgMusicOn)}
                    className="w-4 h-4 accent-teal-600 cursor-pointer"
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
                className="px-4 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold cursor-pointer"
              >
                Delete
              </button>
            </div>

            {showDeleteConfirm && (
              <div className="p-4 rounded-2xl bg-slate-900 text-white text-xs space-y-3">
                <p className="font-bold text-amber-400">⚠️ Delete Account?</p>
                <p>
                  Tài khoản {currentUserEmail} và toàn bộ từ vựng đã tải lên sẽ bị xóa vĩnh viễn.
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
                      const remaining = registeredEmails.filter((em) => em !== currentUserEmail);
                      setRegisteredEmails(remaining);
                      localStorage.setItem('4s_registered_emails', JSON.stringify(remaining));
                      localStorage.removeItem(`4s_courses_${currentUserEmail}`);
                      localStorage.removeItem('4s_current_user');
                      setCurrentUserEmail('');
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