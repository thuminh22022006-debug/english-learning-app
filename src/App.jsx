import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import {
  RefreshCw,
  Monitor,
  Smartphone,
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
  // 1. QUẢN LÝ TÀI KHOẢN ĐĂNG KÝ / ĐĂNG NHẬP
  const [registeredEmails, setRegisteredEmails] = useState(() => {
    const saved = localStorage.getItem('4s_registered_emails');
    return saved ? JSON.parse(saved) : [];
  });
  const [currentUserEmail, setCurrentUserEmail] = useState(() => {
    return localStorage.getItem('4s_current_user') || '';
  });

  // Nhận diện thiết bị: tự động phát hiện màn hình điện thoại hoặc do người dùng chọn khi đăng nhập
  const [deviceType, setDeviceType] = useState(() => {
    const savedDevice = localStorage.getItem('4s_device_type');
    if (savedDevice) return savedDevice;
    return window.innerWidth < 768 ? 'mobile' : 'desktop';
  });
  const [isScreenSmall, setIsScreenSmall] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsScreenSmall(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Bật giao diện điện thoại nếu người dùng chọn "Điện thoại" HOẶC đang mở trên điện thoại thật
  const isMobileUI = deviceType === 'mobile' || isScreenSmall;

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

  // SETTINGS & ÂM LƯỢNG THỰC TẾ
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

  // KHÓA HỌC & TỪ VỰNG DO NGƯỜI DÙNG TỰ THÊM LÊN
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
  const [vocabView, setVocabView] = useState('main');
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [selectedUnitIndex, setSelectedUnitIndex] = useState(0);
  const [addModalStep, setAddModalStep] = useState(null);

  const [newWordForm, setNewWordForm] = useState({
    courseName: '',
    word: '',
    pronunciation: '',
    meaning: '',
    pos: 'Phrasal verb',
    example: '',
  });
  const [importCourseName, setImportCourseName] = useState('');

  // Games states
  const [isPlayingFlashcards, setIsPlayingFlashcards] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  const [isPlayingMatch, setIsPlayingMatch] = useState(false);
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);

  const allUserWords = courses.flatMap((c) => c.words);
  const masteredCount = allUserWords.filter((w) => w.owned).length;

  const chunkWordsIntoVocas = (wordList, chunkSize = 3) => {
    const chunks = [];
    for (let i = 0; i < wordList.length; i += chunkSize) {
      chunks.push(wordList.slice(i, i + chunkSize));
    }
    return chunks;
  };

  const speakWord = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = voiceAccent;
      utterance.volume = bgMusicOn ? volume / 100 : 0;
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
    localStorage.setItem('4s_device_type', deviceType);
    setIsLoggedIn(true);
    setAuthModalMode(null);
    setAuthError('');
    setEmailInput('');
  };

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
      <div className="min-h-screen bg-gradient-to-br from-[#dff3f0] via-[#eef8f7] to-[#f7fbfb] text-slate-800 px-4 sm:px-6 py-5 overflow-x-hidden">
        <div className="max-w-5xl mx-auto">
          <header className="flex items-center justify-between gap-2 mb-8">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt="4sTheCase Logo"
                className="w-10 h-10 sm:w-12 sm:h-12 object-contain bg-white rounded-2xl p-1 shadow-md border border-teal-100 shrink-0"
              />
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-extrabold text-[#1E3A3A] tracking-tight">
                  4sTheCase
                </span>
                <span className="hidden md:inline-block text-[10px] font-bold uppercase tracking-wider bg-[#2F6F6D]/10 text-[#2F6F6D] px-2.5 py-1 rounded-full">
                  COLLOCATIONS & PHRASAL VERBS
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => {
                  setAuthError('');
                  setEmailInput('');
                  setAuthModalMode('register');
                }}
                className="px-3.5 sm:px-5 py-2 rounded-full border border-[#2F6F6D]/40 text-[#2F6F6D] font-semibold text-xs sm:text-sm hover:bg-white transition cursor-pointer"
              >
                Đăng ký
              </button>
              <button
                onClick={() => {
                  setAuthError('');
                  setEmailInput('');
                  setAuthModalMode('login');
                }}
                className="px-3.5 sm:px-5 py-2 rounded-full bg-[#388E8B] text-white font-semibold text-xs sm:text-sm hover:bg-[#2B706E] shadow-sm transition cursor-pointer"
              >
                Đăng nhập
              </button>
            </div>
          </header>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 border border-teal-200 text-[11px] sm:text-xs font-semibold text-[#2F6F6D] mb-4 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#388E8B] shrink-0"></span>
            Ghi nhớ cụm từ tiếng Anh tự nhiên như người bản xứ
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1A2E2E] leading-tight mb-4">
            Làm chủ <span className="text-[#388E8B]">Collocations & Phrasal Verbs</span> mỗi ngày
          </h1>
          <p className="text-slate-600 max-w-2xl text-sm sm:text-base mb-8 leading-relaxed">
            Thay vì học từng từ đơn lẻ khô khan, hãy nắm vững các cụm từ thường gặp trong giao tiếp
            và kỳ thi IELTS/TOEIC thông qua phương pháp khoa học
          </p>

          {/* Interactive Flashcard Preview */}
          <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-md border border-teal-100 max-w-3xl mb-8 transition-all">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2 text-xs">
                <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-700 font-bold">
                  Phrasal Verb
                </span>
                <span className="text-slate-400 font-medium">IELTS Speaking • Band 7.5+</span>
              </div>

              <button
                onClick={() => setIsLandingFlipped(!isLandingFlipped)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#E6F4F3] text-[#2F6F6D] font-semibold text-xs hover:bg-[#d2ecea] transition cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                {isLandingFlipped ? 'Xem cụm từ' : 'Lật thẻ nghĩa'}
              </button>
            </div>

            {!isLandingFlipped ? (
              <div>
                <div className="flex flex-wrap items-baseline gap-2 mb-2">
                  <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900">
                    brush up on (something)
                  </h2>
                  <span className="text-slate-400 text-xs sm:text-sm">/brʌʃ ʌp ɒn/</span>
                </div>
                <p className="text-slate-600 italic text-xs sm:text-sm mb-5">
                  "I need to <span className="text-[#388E8B] font-semibold">brush up on</span> my
                  English collocations before the interview."
                </p>
              </div>
            ) : (
              <div>
                <h2 className="text-lg sm:text-2xl font-bold text-[#1E4D4B] italic mb-2">
                  Ôn lại, trau dồi lại kiến thức/kỹ năng đã lâu không dùng
                </h2>
                <p className="text-slate-600 italic text-xs sm:text-sm mb-5">
                  Ví dụ: Tôi cần ôn lại các cụm từ tiếng Anh trước buổi phỏng vấn
                </p>
              </div>
            )}

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <span className="text-[11px] sm:text-xs text-slate-500">
                Mức độ ghi nhớ: <strong className="text-[#388E8B]">85% (Đã thuộc)</strong>
              </span>
              <div className="w-28 sm:w-40 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full w-[85%] bg-gradient-to-r from-emerald-400 via-indigo-400 to-teal-500 rounded-full"></div>
              </div>
            </div>
          </div>

          {/* 3 Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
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

        {/* MODAL ĐĂNG KÝ / ĐĂNG NHẬP + CHỌN THIẾT BỊ */}
        {authModalMode && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full relative shadow-2xl">
              <button
                onClick={() => setAuthModalMode(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>

              <h3 className="text-xl font-extrabold text-slate-800 mb-1.5 text-center">
                {authModalMode === 'register' ? 'Đăng ký tài khoản mới' : 'Đăng nhập 4sTheCase'}
              </h3>
              <p className="text-xs text-slate-500 text-center mb-5">
                {authModalMode === 'register'
                  ? 'Nhập địa chỉ email của bạn để tạo tài khoản học tập'
                  : 'Nhập email đã đăng ký và chọn giao diện thiết bị'}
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

                {/* Chọn chế độ hiển thị Máy tính / Điện thoại */}
                {authModalMode === 'login' && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Chọn giao diện hiển thị
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setDeviceType('desktop')}
                        className={`p-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold cursor-pointer transition ${
                          deviceType === 'desktop'
                            ? 'bg-teal-50 border-teal-600 text-teal-800'
                            : 'bg-white border-slate-200 text-slate-500'
                        }`}
                      >
                        <Monitor className="w-4 h-4" /> Máy tính
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeviceType('mobile')}
                        className={`p-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold cursor-pointer transition ${
                          deviceType === 'mobile'
                            ? 'bg-emerald-50 border-emerald-600 text-emerald-800'
                            : 'bg-white border-slate-200 text-slate-500'
                        }`}
                      >
                        <Smartphone className="w-4 h-4" /> Điện thoại
                      </button>
                    </div>
                  </div>
                )}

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

  const activeCourse = courses.find((c) => c.id === selectedCourseId);
  const activeCourseVocas = activeCourse ? chunkWordsIntoVocas(activeCourse.words, 3) : [];
  const currentVocaWords = activeCourseVocas[selectedUnitIndex] || [];

  // ==========================================
  // 2. GIAO DIỆN SAU KHI ĐĂNG NHẬP (TƯƠNG THÍCH CẢ ĐIỆN THOẠI GIỐNG ZALO & MÁY TÍNH)
  // ==========================================
  return (
    <div className="min-h-screen bg-slate-200/70 flex justify-center">
      {/* Khung bao ngoài: Nếu chọn Điện thoại thì tự co vừa khung dọc 480px (vừa mọi điện thoại), nếu Máy tính thì mở rộng toàn màn hình */}
      <div
        style={{ backgroundColor: canvasBg }}
        className={`min-h-screen flex text-slate-800 relative transition-all duration-300 ${
          isMobileUI
            ? 'w-full max-w-[480px] flex-col shadow-2xl border-x border-slate-200 pb-20 overflow-x-hidden'
            : 'w-full flex-row'
        }`}
      >
        {/* Sidebar (Tự động chuyển thành Bottom Bar khi isMobileUI = true) */}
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
          isMobileMode={isMobileUI}
        />

        {/* Nội dung chính */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Navbar */}
          <header
            className={`bg-white/90 backdrop-blur-xs border-b border-slate-200/70 flex items-center justify-between sticky top-0 z-20 ${
              isMobileUI ? 'px-4 py-3' : 'px-8 py-4'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {isMobileUI && (
                <img
                  src="/logo.png"
                  alt="4S"
                  className="w-8 h-8 object-contain rounded-lg border border-slate-100 shrink-0"
                />
              )}
              <div className="truncate">
                <h2
                  className={`font-extrabold text-slate-900 truncate ${
                    isMobileUI ? 'text-sm' : 'text-xl'
                  }`}
                >
                  👋 WELCOME BACK
                </h2>
                {!isMobileUI && (
                  <p className="text-xs text-slate-400">Unlock the world with new platform</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4 relative shrink-0">
              {/* Nút chuyển nhanh giao diện ĐT / Máy tính */}
              {!isScreenSmall && (
                <button
                  onClick={() => {
                    const nextMode = deviceType === 'mobile' ? 'desktop' : 'mobile';
                    setDeviceType(nextMode);
                    localStorage.setItem('4s_device_type', nextMode);
                  }}
                  title="Chuyển đổi khung Điện thoại / Máy tính"
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                >
                  {isMobileUI ? (
                    <>
                      <Monitor className="w-3.5 h-3.5" /> PC
                    </>
                  ) : (
                    <>
                      <Smartphone className="w-3.5 h-3.5" /> Mobile
                    </>
                  )}
                </button>
              )}

              {/* User Avatar & Dropdown */}
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 hover:bg-slate-100 px-2 py-1 rounded-full transition cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-sky-500 text-white text-xs font-bold flex items-center justify-center uppercase">
                  {currentUserEmail.charAt(0) || 'U'}
                </div>
                {!isMobileUI && (
                  <span className="text-sm font-bold text-slate-700 max-w-[140px] truncate">
                    {currentUserEmail}
                  </span>
                )}
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 top-12 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 flex flex-col items-center z-30">
                  <div className="w-12 h-12 rounded-full bg-sky-500 text-white text-lg font-bold flex items-center justify-center mb-2 uppercase">
                    {currentUserEmail.charAt(0) || 'U'}
                  </div>
                  <p className="text-xs text-slate-500 mb-3 truncate max-w-full">
                    {currentUserEmail}
                  </p>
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

          {/* Main Content Area (Tự động co giãn 1 cột trên ĐT, nhiều cột trên PC) */}
          <main
            className={`w-full mx-auto space-y-5 ${
              isMobileUI ? 'p-4' : 'p-6 sm:p-8 max-w-6xl space-y-6'
            }`}
          >
            {/* TAB 1: DASHBOARD */}
            {activeTab === 'dashboard' && (
              <>
                <div
                  className={`grid gap-4 ${
                    isMobileUI ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-3 gap-6'
                  }`}
                >
                  <div
                    className={`${
                      isMobileUI ? '' : 'lg:col-span-2'
                    } bg-gradient-to-r from-[#E2F3F2] to-[#EDF8F7] rounded-3xl p-5 sm:p-6 flex items-center justify-between border border-teal-100`}
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">
                        YOUR LEARNING JOURNEY
                      </span>
                      <h3
                        className={`font-extrabold text-slate-900 mt-1 ${
                          isMobileUI ? 'text-lg' : 'text-2xl'
                        }`}
                      >
                        Small steps, big progress!
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 mb-4">
                        {allUserWords.length > 0
                          ? `Bạn đang có ${allUserWords.length} từ vựng trong ${courses.length} chủ đề.`
                          : 'Thêm từ mới để hệ thống chia chương học giúp bạn!'}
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
                        className="px-4 py-2 rounded-full text-white text-xs font-bold hover:opacity-90 transition cursor-pointer"
                      >
                        {allUserWords.length === 0 ? '+ Tải từ vựng lên →' : 'Start Learning →'}
                      </button>
                    </div>
                    {!isMobileUI && <BookOpen className="w-20 h-20 text-teal-600/30" />}
                  </div>

                  {/* Daily Goal */}
                  <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-teal-700">🎯 Daily Goal</span>
                      <div className="mt-2.5 flex items-center gap-3.5">
                        <div className="w-14 h-14 rounded-full border-4 border-teal-500 flex flex-col items-center justify-center shrink-0">
                          <span className="text-xs font-extrabold">
                            {masteredCount}/{allUserWords.length || 20}
                          </span>
                          <span className="text-[9px] text-slate-400">words</span>
                        </div>
                        <div>
                          <p className="font-bold text-sm text-slate-800">Tiến độ ghi nhớ</p>
                          <p className="text-xs text-slate-500">
                            Đã thuộc {masteredCount}/{allUserWords.length} từ.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3 Stat Cards */}
                <div className={`grid gap-3 ${isMobileUI ? 'grid-cols-3' : 'grid-cols-3 gap-6'}`}>
                  <div className="bg-white rounded-2xl p-3.5 sm:p-5 border border-slate-100 shadow-xs">
                    <p className="text-[11px] sm:text-xs text-slate-500 font-medium">Total words</p>
                    <p className="text-lg sm:text-2xl font-extrabold text-slate-900 mt-1">
                      {allUserWords.length}
                    </p>
                  </div>
                  <div className="bg-white rounded-2xl p-3.5 sm:p-5 border border-slate-100 shadow-xs">
                    <p className="text-[11px] sm:text-xs text-slate-500 font-medium">Mastered</p>
                    <p className="text-lg sm:text-2xl font-extrabold text-slate-900 mt-1">
                      {masteredCount}
                    </p>
                  </div>
                  <div className="bg-white rounded-2xl p-3.5 sm:p-5 border border-slate-100 shadow-xs">
                    <p className="text-[11px] sm:text-xs text-slate-500 font-medium">Streak</p>
                    <p className="text-lg sm:text-2xl font-extrabold text-orange-500 mt-1">
                      🔥 1d
                    </p>
                  </div>
                </div>

                {/* Bộ từ vựng của người dùng */}
                <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h4 className="font-bold text-sm sm:text-base text-slate-800">
                      📚 Bộ từ của bạn
                    </h4>
                    <button
                      onClick={() => {
                        setActiveTab('vocabulary');
                        setAddModalStep('choose');
                      }}
                      className="px-3 py-1.5 rounded-xl bg-amber-100 text-amber-900 text-xs font-bold hover:bg-amber-200 cursor-pointer"
                    >
                      + Thêm từ
                    </button>
                  </div>

                  {courses.length === 0 ? (
                    <div className="text-center py-8 border-2 border-dashed border-slate-200 rounded-2xl px-4">
                      <FolderPlus className="w-9 h-9 text-slate-300 mx-auto mb-2" />
                      <p className="text-sm font-bold text-slate-600">Chưa có bộ từ vựng nào</p>
                      <p className="text-xs text-slate-400 mt-1 mb-4">
                        Tải file hoặc nhập từ mới để hệ thống chia thành từng chương Voca.
                      </p>
                      <button
                        onClick={() => {
                          setActiveTab('vocabulary');
                          setAddModalStep('choose');
                        }}
                        style={{ backgroundColor: themeColor }}
                        className="px-4 py-2 rounded-xl text-white text-xs font-bold cursor-pointer"
                      >
                        + Tải bộ từ đầu tiên
                      </button>
                    </div>
                  ) : (
                    <div
                      className={`grid gap-3.5 ${
                        isMobileUI ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3 gap-4'
                      }`}
                    >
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
                            className="p-4 rounded-2xl border border-slate-200 hover:border-teal-500 transition cursor-pointer bg-slate-50/40"
                          >
                            <div className="flex justify-between items-center mb-1.5">
                              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700">
                                {vocaCount} chương Voca
                              </span>
                              <span className="text-xs font-bold text-slate-500">
                                {course.words.length} từ
                              </span>
                            </div>
                            <h4 className="font-extrabold text-slate-900 mb-2.5">{course.title}</h4>
                            <div className="w-full h-1.5 bg-slate-200 rounded-full mb-1">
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
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-bold text-teal-600 uppercase">
                          PERSONAL LIBRARY
                        </span>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                          VOCABULARY
                        </h2>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          onClick={() => setAddModalStep('choose')}
                          className="px-3.5 py-2 rounded-xl bg-amber-100 text-amber-900 font-bold text-xs cursor-pointer"
                        >
                          + Add
                        </button>
                        <button
                          onClick={() => setVocabView('community')}
                          className="px-3.5 py-2 rounded-xl bg-purple-100 text-purple-800 font-bold text-xs cursor-pointer"
                        >
                          Community
                        </button>
                        <button
                          onClick={() => setVocabView('classroom')}
                          className="px-3.5 py-2 rounded-xl bg-sky-100 text-sky-800 font-bold text-xs cursor-pointer"
                        >
                          Classroom
                        </button>
                      </div>
                    </div>

                    {courses.length === 0 ? (
                      <div className="bg-white rounded-3xl p-8 text-center border border-slate-100">
                        <p className="text-sm font-bold text-slate-700 mb-2">
                          Thư viện của bạn đang trống
                        </p>
                        <button
                          onClick={() => setAddModalStep('choose')}
                          style={{ backgroundColor: themeColor }}
                          className="px-5 py-2 rounded-xl text-white text-xs font-bold cursor-pointer mt-2"
                        >
                          + Thêm từ vựng ngay
                        </button>
                      </div>
                    ) : (
                      <div
                        className={`grid gap-4 ${
                          isMobileUI ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'
                        }`}
                      >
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
                              <div className="flex justify-between items-center mb-2">
                                <span className="text-lg">📘</span>
                                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                                  {vocaCount} Voca lists
                                </span>
                              </div>
                              <h4 className="font-bold text-slate-800 mb-2.5">{course.title}</h4>
                              <div className="w-full h-1.5 bg-slate-100 rounded-full mb-1.5">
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

                {/* Chi tiết khóa học -> danh sách chương Voca */}
                {vocabView === 'course' && activeCourse && (
                  <div className="space-y-4">
                    <button
                      onClick={() => setVocabView('main')}
                      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-600 text-teal-700 text-xs font-bold cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Back &gt; {activeCourse.title}
                    </button>

                    <div
                      className={`grid gap-3.5 ${
                        isMobileUI ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
                      }`}
                    >
                      {activeCourseVocas.map((chunk, idx) => {
                        const chunkOwned = chunk.filter((w) => w.owned).length;
                        return (
                          <div
                            key={idx}
                            onClick={() => {
                              setSelectedUnitIndex(idx);
                              setVocabView('unit');
                            }}
                            className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs hover:border-teal-400 cursor-pointer flex justify-between items-center"
                          >
                            <div>
                              <h4 className="font-bold text-sm text-slate-900">
                                Voca_Chapter_{idx + 1}
                              </h4>
                              <p className="text-xs text-slate-400 mt-0.5">
                                {chunk.length} words • {chunkOwned}/{chunk.length} mastered
                              </p>
                            </div>
                            <span className="px-3.5 py-1.5 rounded-xl bg-teal-50 text-teal-700 text-xs font-bold">
                              Learn
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Chi tiết từng chương Voca (Tự chuyển thành thẻ dọc dễ đọc trên điện thoại) */}
                {vocabView === 'unit' && activeCourse && (
                  <div className="space-y-4">
                    <button
                      onClick={() => setVocabView('course')}
                      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-600 text-teal-700 text-xs font-bold cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Back &gt; Voca_Chapter_
                      {selectedUnitIndex + 1}
                    </button>

                    {isMobileUI ? (
                      <div className="space-y-3">
                        {currentVocaWords.map((item) => (
                          <div
                            key={item.id}
                            className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs space-y-2"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => speakWord(item.word)}
                                  className="p-1.5 rounded-lg bg-teal-50 text-teal-700"
                                >
                                  <Volume2 className="w-4 h-4" />
                                </button>
                                <span className="font-extrabold text-slate-900">{item.word}</span>
                              </div>
                              <label className="flex items-center gap-1.5 text-xs text-slate-500">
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
                                  className="w-4 h-4 accent-teal-600"
                                />
                                Thuộc
                              </label>
                            </div>
                            <p className="text-sm font-medium text-teal-800">{item.meaning}</p>
                            <p className="text-xs text-slate-500 italic">"{item.example}"</p>
                          </div>
                        ))}
                      </div>
                    ) : (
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
                                <td className="p-4 text-xs font-semibold text-slate-500">
                                  {item.pos}
                                </td>
                                <td className="p-4 text-xs text-slate-600 max-w-xs">
                                  {item.example}
                                </td>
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
                    )}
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
                    <div
                      className={`grid gap-3.5 ${
                        isMobileUI ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'
                      }`}
                    >
                      {[
                        { name: 'BAND 6.0 +', author: 'Kalysh', status: 'Public', lists: 10 },
                        { name: 'TOEIC At Home', author: 'Ashley', status: 'Private', lists: 12 },
                        { name: 'B1', author: 'Thanh Hà', status: 'Public', lists: 10 },
                        { name: 'Reading Vol 8', author: 'Đạt Phúc', status: 'Private', lists: 10 },
                        { name: 'Huyền Học Writing', author: 'Huyền', status: 'Public', lists: 12 },
                      ].map((deck) => (
                        <div
                          key={deck.name}
                          className="bg-white p-4 rounded-2xl border border-slate-100"
                        >
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                            {deck.status}
                          </span>
                          <h4 className="font-bold text-slate-900 mt-2">{deck.name}</h4>
                          <p className="text-xs text-slate-400 mt-1">
                            {deck.lists} word lists • by {deck.author}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Classroom */}
                {vocabView === 'classroom' && (
                  <div className="space-y-4 max-w-2xl">
                    <button
                      onClick={() => setVocabView('main')}
                      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-600 text-teal-700 text-xs font-bold"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Back &gt; Classroom
                    </button>

                    <div className="bg-white p-5 rounded-2xl border border-slate-100 space-y-3">
                      <h4 className="font-bold text-slate-900">Create a class</h4>
                      <input
                        type="text"
                        placeholder="Class name"
                        className="w-full px-4 py-2.5 rounded-full border border-slate-200 text-sm"
                      />
                      <button
                        onClick={() => alert('Đã tạo lớp học thành công!')}
                        className="w-full py-2.5 rounded-full bg-blue-500 text-white font-bold text-sm"
                      >
                        Create
                      </button>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-slate-100 space-y-3">
                      <h4 className="font-bold text-slate-900">Join the class</h4>
                      <input
                        type="text"
                        placeholder="Class code"
                        className="w-full px-4 py-2.5 rounded-full border border-slate-200 text-sm"
                      />
                      <button
                        onClick={() => alert('Đã tham gia lớp học!')}
                        className="w-full py-2.5 rounded-full bg-blue-500 text-white font-bold text-sm"
                      >
                        Join
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* TAB 3: GAMES */}
            {activeTab === 'games' && !isPlayingFlashcards && !isPlayingMatch && (
              <div className="space-y-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    Practice Games
                  </h2>
                  <p className="text-xs text-slate-500">
                    Ôn tập chính những từ vựng bạn đã tải lên hệ thống
                  </p>
                </div>

                <div
                  className={`grid gap-4 ${
                    isMobileUI ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 gap-6'
                  }`}
                >
                  <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-xs flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                        {allUserWords.length} cards available
                      </span>
                      <h3 className="text-lg font-extrabold mt-3">Flashcards</h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Lật thẻ học nhanh từ vựng, phát âm và ví dụ bạn đã lưu.
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-xs text-slate-400">~3 mins</span>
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
                        className="px-4 py-2 rounded-xl text-white text-xs font-bold cursor-pointer"
                      >
                        Start Now →
                      </button>
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-xs flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
                        3 Modes
                      </span>
                      <h3 className="text-lg font-extrabold mt-3">Word Matching</h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Nối cặp từ tiếng Anh với nghĩa tiếng Việt tương ứng.
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-xs text-slate-400">🏆 Best: 42s</span>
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
                        className="px-4 py-2 rounded-xl text-white text-xs font-bold cursor-pointer"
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
              <div className="max-w-2xl mx-auto space-y-5">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => setIsPlayingFlashcards(false)}
                    className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold cursor-pointer"
                  >
                    ← Exit
                  </button>
                  <span className="text-xs font-bold text-slate-500">
                    {cardIndex + 1} / {allUserWords.length}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                    🔥 +40 pts
                  </span>
                </div>

                <div
                  onClick={() => setIsCardFlipped(!isCardFlipped)}
                  className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-md text-center cursor-pointer min-h-[260px] flex flex-col justify-between"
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
                    <div className="my-5">
                      <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
                        {allUserWords[cardIndex].word}
                      </h2>
                      <p className="text-slate-400 text-sm mt-2">
                        {allUserWords[cardIndex].pronunciation}
                      </p>
                    </div>
                  ) : (
                    <div className="my-5 space-y-3">
                      <h3 className="text-xl sm:text-2xl font-bold text-teal-800">
                        {allUserWords[cardIndex].meaning}
                      </h3>
                      <div className="bg-slate-50 p-3.5 rounded-2xl text-xs text-slate-600">
                        <p className="font-semibold">"{allUserWords[cardIndex].example}"</p>
                      </div>
                    </div>
                  )}

                  <p className="text-[11px] text-slate-400">Chạm vào thẻ để lật</p>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <button
                    onClick={() => {
                      setIsCardFlipped(false);
                      setCardIndex((cardIndex + 1) % allUserWords.length);
                    }}
                    className="py-3 rounded-xl bg-red-50 text-red-600 font-bold text-xs"
                  >
                    ✕ Chưa thuộc
                  </button>
                  <button
                    onClick={() => {
                      setIsCardFlipped(false);
                      setCardIndex((cardIndex + 1) % allUserWords.length);
                    }}
                    className="py-3 rounded-xl bg-slate-200/70 text-slate-600 font-bold text-xs"
                  >
                    Bỏ qua
                  </button>
                  <button
                    onClick={() => {
                      setIsCardFlipped(false);
                      setPoints(points + 10);
                      setCardIndex((cardIndex + 1) % allUserWords.length);
                    }}
                    style={{ backgroundColor: themeColor }}
                    className="py-3 rounded-xl text-white font-bold text-xs"
                  >
                    ✓ Đã thuộc
                  </button>
                </div>
              </div>
            )}

            {/* MÀN HÌNH CHƠI WORD MATCHING */}
            {activeTab === 'games' && isPlayingMatch && (
              <div className="max-w-3xl mx-auto space-y-5">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => setIsPlayingMatch(false)}
                    className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold"
                  >
                    ← Exit
                  </button>
                  <span className="text-xs sm:text-sm font-extrabold text-slate-800">
                    Nối từ ({matchedIds.length}/{allUserWords.length})
                  </span>
                  <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold">
                    🏆 42s
                  </span>
                </div>

                {matchedIds.length === allUserWords.length ? (
                  <div className="bg-white rounded-3xl p-8 text-center border border-slate-100 shadow-sm space-y-4">
                    <h3 className="text-xl font-extrabold text-teal-700">🎉 Hoàn thành!</h3>
                    <button
                      onClick={() => {
                        setMatchedIds([]);
                        setSelectedLeft(null);
                        setPoints(points + 20);
                      }}
                      style={{ backgroundColor: themeColor }}
                      className="px-6 py-2.5 rounded-xl text-white text-xs font-bold"
                    >
                      Chơi lại (+20 pts)
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3 sm:gap-6">
                    <div className="space-y-2.5">
                      <p className="text-[11px] font-bold text-slate-400 uppercase">1. Cụm từ</p>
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
                            className={`w-full p-3 sm:p-4 rounded-2xl border text-left font-bold text-xs sm:text-sm transition ${
                              isSelected
                                ? 'bg-teal-600 text-white border-teal-600'
                                : 'bg-white text-slate-800 border-slate-200'
                            }`}
                          >
                            {item.word}
                          </button>
                        );
                      })}
                    </div>

                    <div className="space-y-2.5">
                      <p className="text-[11px] font-bold text-slate-400 uppercase">2. Nghĩa</p>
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
                            className="w-full p-3 sm:p-4 rounded-2xl bg-white border border-slate-200 text-left text-xs text-slate-700 font-medium"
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
              <div className="space-y-5">
                <div className="bg-gradient-to-r from-[#DDF4F1] to-[#EAF8F7] p-5 rounded-3xl flex items-center justify-between border border-teal-100">
                  <div>
                    <span className="text-xs font-bold text-teal-700">Current Streak</span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                      🔥 12 Day Streak
                    </h3>
                  </div>
                  <Trophy className="w-12 h-12 text-amber-400" />
                </div>

                <div
                  className={`grid gap-4 ${
                    isMobileUI ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 gap-6'
                  }`}
                >
                  <div className="bg-white p-5 rounded-3xl border border-slate-100">
                    <h4 className="font-bold text-slate-800 mb-3">User Leaderboard</h4>
                    <div className="space-y-2.5 text-xs sm:text-sm">
                      {[
                        { rank: '01', name: 'Henry', xp: '2,840 XP' },
                        { rank: '02', name: 'Sophie', xp: '2,610 XP' },
                        { rank: '03', name: `${currentUserEmail} (You)`, xp: '2,450 XP', me: true },
                      ].map((u) => (
                        <div
                          key={u.rank}
                          className={`flex justify-between items-center p-3 rounded-xl ${
                            u.me ? 'bg-indigo-50 font-bold text-indigo-900' : 'bg-slate-50/60'
                          }`}
                        >
                          <span className="truncate max-w-[180px]">
                            {u.rank}. {u.name}
                          </span>
                          <span className="text-xs font-bold">{u.xp}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: THEME SHOP */}
            {activeTab === 'shop' && (
              <div className="space-y-5">
                <div className="flex justify-between items-center gap-2">
                  <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900">Theme Shop</h2>
                  <div className="px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs">
                    🪙 {points.toLocaleString()} pts
                  </div>
                </div>

                <div
                  className={`grid gap-3.5 ${
                    isMobileUI ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-4 gap-4'
                  }`}
                >
                  {[
                    { name: 'Forest Teal', color: '#2F6F6D', bg: '#F4F8F8', cost: 0 },
                    { name: 'Midnight', color: '#1E293B', bg: '#E2E8F0', cost: 300 },
                    { name: 'Sakura', color: '#BE185D', bg: '#FDF2F8', cost: 450 },
                    { name: 'Royal Indigo', color: '#3730A3', bg: '#EEF2FF', cost: 500 },
                  ].map((theme) => (
                    <div
                      key={theme.name}
                      className="bg-white p-3.5 rounded-2xl border border-slate-200 flex flex-col justify-between"
                    >
                      <div>
                        <div
                          style={{ backgroundColor: theme.color }}
                          className="h-14 rounded-xl mb-2.5"
                        ></div>
                        <h4 className="font-bold text-xs sm:text-sm">{theme.name}</h4>
                      </div>
                      <button
                        onClick={() => {
                          setThemeColor(theme.color);
                          setCanvasBg(theme.bg);
                        }}
                        style={{ backgroundColor: theme.color }}
                        className="mt-3 w-full py-1.5 rounded-xl text-white text-xs font-bold cursor-pointer"
                      >
                        {themeColor === theme.color ? '✓ In Use' : 'Apply'}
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
            <div className="bg-white rounded-3xl p-6 max-w-md w-full relative shadow-2xl">
              <button
                onClick={() => setAddModalStep(null)}
                className="absolute top-5 right-5 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>

              {addModalStep === 'choose' && (
                <div>
                  <h3 className="text-lg font-extrabold mb-1">Vocabulary</h3>
                  <p className="text-xs text-slate-400 mb-5">
                    Thêm từ vựng để lưu trữ và tự động chia chương Voca
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-2xl bg-purple-50 text-center">
                      <h4 className="font-bold text-sm mb-1">Add Manually</h4>
                      <p className="text-[11px] text-slate-500 mb-3">Nhập từng từ</p>
                      <button
                        onClick={() => setAddModalStep('manual')}
                        className="w-full py-2 rounded-xl bg-purple-500 text-white text-xs font-bold"
                      >
                        + Add Word
                      </button>
                    </div>
                    <div className="p-4 rounded-2xl bg-blue-50 text-center">
                      <h4 className="font-bold text-sm mb-1">Import File</h4>
                      <p className="text-[11px] text-slate-500 mb-3">Tải file CSV</p>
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
                    placeholder="Tên chủ đề (VD: Daily Communication)"
                    value={newWordForm.courseName}
                    onChange={(e) => setNewWordForm({ ...newWordForm, courseName: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-teal-300 bg-teal-50/30 text-sm"
                  />
                  <input
                    required
                    placeholder="Word (e.g. brush up on)"
                    value={newWordForm.word}
                    onChange={(e) => setNewWordForm({ ...newWordForm, word: e.target.value })}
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
                      className="px-5 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold"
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
                  <div className="border-2 border-dashed border-blue-300 rounded-2xl p-5 bg-blue-50/40 text-center">
                    <Upload className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <p className="text-xs font-bold mb-2">Chọn file CSV (Từ tiếng Anh, Nghĩa)</p>
                    <input
                      type="file"
                      accept=".csv,.txt"
                      onChange={handleFileUpload}
                      className="text-xs max-w-full"
                    />
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                    <div className="text-[11px] truncate">
                      <p className="font-bold text-slate-700">Google Drive</p>
                      <p className="text-slate-500 truncate">nguyenthu220206@gmail.com</p>
                    </div>
                    <a
                      href="https://drive.google.com"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-slate-300 text-xs font-bold text-blue-600 shrink-0"
                    >
                      Mở Drive <ExternalLink className="w-3 h-3" />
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
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full relative">
              <button
                onClick={() => setShowProfileModal(false)}
                className="absolute top-5 right-5 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-full bg-sky-500 text-white text-xl font-bold flex items-center justify-center uppercase shrink-0">
                  {currentUserEmail.charAt(0) || 'U'}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-extrabold">User</h3>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-bold">
                      👑 PRO
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 truncate">{currentUserEmail}</p>
                  <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 text-[10px] font-semibold">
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
            <div className="bg-white rounded-3xl p-6 max-w-md w-full relative space-y-5">
              <button
                onClick={() => {
                  setShowSettingsModal(false);
                  setShowDeleteConfirm(false);
                }}
                className="absolute top-5 right-5 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-lg font-extrabold">⚙️ System Settings</h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-xs sm:text-sm">Voice Accent</span>
                  <div className="flex items-center gap-2">
                    <select
                      value={voiceAccent}
                      onChange={(e) => setVoiceAccent(e.target.value)}
                      className="border rounded-lg px-2.5 py-1.5 text-xs"
                    >
                      <option value="en-GB">🇬🇧 UK</option>
                      <option value="en-US">🇺🇸 US</option>
                    </select>
                    <button
                      onClick={() => speakWord('Welcome to 4sTheCase')}
                      className="px-3 py-1.5 rounded-lg bg-teal-50 text-teal-700 text-xs font-bold"
                    >
                      ▶ Test
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="font-semibold text-xs sm:text-sm block">Volume</span>
                    <span className="text-xs text-teal-700 font-bold">
                      {bgMusicOn ? `${volume}%` : 'Muted'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      disabled={!bgMusicOn}
                      value={volume}
                      onChange={(e) => setVolume(Number(e.target.value))}
                      className="w-28 accent-teal-600"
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

              <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs sm:text-sm font-bold text-red-700">Delete Account</p>
                  <p className="text-[10px] text-red-500">Erase phrases & streak</p>
                </div>
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="px-3.5 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold"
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
    </div>
  );
}