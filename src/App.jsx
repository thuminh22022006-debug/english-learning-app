import React, { useState, useEffect, useRef } from 'react';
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
  Bell,
  Calendar as CalendarIcon,
  Clock,
  Headphones,
  PenTool,
  Layers,
  Puzzle,
  RotateCcw,
  Pin,
  ChevronLeft,
  ChevronRight,
  Phone,
  Plus,
} from 'lucide-react';

// Dữ liệu từ vựng mẫu trong Community (Từ vựng luôn giữ tiếng Anh)
const COMMUNITY_TOPICS = [
  {
    id: 'comm-1',
    title: 'Daily Communication',
    icon: '🌍',
    subtitle: '5 word lists • Everyday spoken phrases',
    words: [
      {
        id: 101,
        word: 'bring up',
        pronunciation: '/brɪŋ ʌp/',
        meaning: 'mention a topic in conversation',
        pos: 'Phrasal verb',
        example: 'She brought up the travel plan during lunch.',
      },
      {
        id: 102,
        word: 'catch up',
        pronunciation: '/kætʃ ʌp/',
        meaning: 'talk with someone to learn their latest news',
        pos: 'Phrasal verb',
        example: "Let's grab coffee and catch up soon!",
      },
      {
        id: 103,
        word: 'hang out',
        pronunciation: '/hæŋ aʊt/',
        meaning: 'spend time relaxing with friends',
        pos: 'Phrasal verb',
        example: 'We usually hang out at the mall on weekends.',
      },
      {
        id: 104,
        word: 'figure out',
        pronunciation: '/ˈfɪɡjər aʊt/',
        meaning: 'understand or solve something',
        pos: 'Phrasal verb',
        example: 'I finally figured out how to solve this bug.',
      },
    ],
  },
  {
    id: 'comm-2',
    title: 'Business English',
    icon: '💼',
    subtitle: '20 word lists • Workplace & meetings',
    words: [
      {
        id: 201,
        word: 'carry out',
        pronunciation: '/ˈkæri aʊt/',
        meaning: 'complete or perform a task',
        pos: 'Phrasal verb',
        example: 'The team will carry out the market survey next week.',
      },
      {
        id: 202,
        word: 'set up',
        pronunciation: '/set ʌp/',
        meaning: 'arrange a meeting or establish something',
        pos: 'Phrasal verb',
        example: 'Can you set up an appointment with the client?',
      },
      {
        id: 203,
        word: 'deal with',
        pronunciation: '/diːl wɪð/',
        meaning: 'handle or manage a problem',
        pos: 'Phrasal verb',
        example: 'She knows how to deal with difficult customers.',
      },
      {
        id: 204,
        word: 'take over',
        pronunciation: '/teɪk ˈəʊvər/',
        meaning: 'assume control or responsibility',
        pos: 'Phrasal verb',
        example: 'He will take over the project starting Monday.',
      },
    ],
  },
  {
    id: 'comm-3',
    title: 'Travel & Tourism',
    icon: '✈️',
    subtitle: '8 word lists • Airport & hotel phrases',
    words: [
      {
        id: 301,
        word: 'check in',
        pronunciation: '/tʃek ɪn/',
        meaning: 'register at an airport or hotel',
        pos: 'Phrasal verb',
        example: 'Passengers should check in two hours before departure.',
      },
      {
        id: 302,
        word: 'take off',
        pronunciation: '/teɪk ɒf/',
        meaning: 'leave the ground and begin to fly',
        pos: 'Phrasal verb',
        example: 'Our flight will take off at 7:30 AM.',
      },
      {
        id: 303,
        word: 'get away',
        pronunciation: '/ɡet əˈweɪ/',
        meaning: 'go on a short vacation or break',
        pos: 'Phrasal verb',
        example: 'We need a short trip to get away from work.',
      },
      {
        id: 304,
        word: 'look around',
        pronunciation: '/lʊk əˈraʊnd/',
        meaning: 'visit a place and look at the sights',
        pos: 'Phrasal verb',
        example: 'We spent the afternoon looking around the old town.',
      },
    ],
  },
  {
    id: 'comm-4',
    title: 'At home',
    icon: '🏠',
    subtitle: 'Daily Communication • 32 lists',
    words: [
      {
        id: 401,
        word: 'clean up',
        pronunciation: '/kliːn ʌp/',
        meaning: 'make a place tidy and clean',
        pos: 'Phrasal verb',
        example: 'Please clean up the kitchen after dinner.',
      },
      {
        id: 402,
        word: 'put away',
        pronunciation: '/pʊt əˈweɪ/',
        meaning: 'return something to its proper place',
        pos: 'Phrasal verb',
        example: 'Put away your books before going to bed.',
      },
      {
        id: 403,
        word: 'turn off',
        pronunciation: '/tɜːn ɒf/',
        meaning: 'stop a machine or light from working',
        pos: 'Phrasal verb',
        example: "Don't forget to turn off the lights.",
      },
      {
        id: 404,
        word: 'wake up',
        pronunciation: '/weɪk ʌp/',
        meaning: 'stop sleeping',
        pos: 'Phrasal verb',
        example: 'I usually wake up at 6:30 every morning.',
      },
    ],
  },
  {
    id: 'comm-5',
    title: 'Food & Drinks',
    icon: '🍽️',
    subtitle: 'Daily Communication • 4 lists',
    words: [
      {
        id: 501,
        word: 'eat out',
        pronunciation: '/iːt aʊt/',
        meaning: 'have a meal at a restaurant',
        pos: 'Phrasal verb',
        example: "Let's eat out tonight instead of cooking.",
      },
      {
        id: 502,
        word: 'cut down on',
        pronunciation: '/kʌt daʊn ɒn/',
        meaning: 'reduce the amount of something consumed',
        pos: 'Phrasal verb',
        example: 'I am trying to cut down on sugary drinks.',
      },
      {
        id: 503,
        word: 'warm up',
        pronunciation: '/wɔːm ʌp/',
        meaning: 'reheat cooked food',
        pos: 'Phrasal verb',
        example: 'Can you warm up the soup in the microwave?',
      },
      {
        id: 504,
        word: 'run out of',
        pronunciation: '/rʌn aʊt əv/',
        meaning: 'use up the entire supply of something',
        pos: 'Phrasal verb',
        example: 'We ran out of milk this morning.',
      },
    ],
  },
  {
    id: 'comm-6',
    title: 'Logistics terms',
    icon: '📦',
    subtitle: 'Business English • 2 added lists',
    words: [
      {
        id: 601,
        word: 'ship out',
        pronunciation: '/ʃɪp aʊt/',
        meaning: 'dispatch goods from a warehouse',
        pos: 'Phrasal verb',
        example: 'All online orders are shipped out within 24 hours.',
      },
      {
        id: 602,
        word: 'pick up',
        pronunciation: '/pɪk ʌp/',
        meaning: 'collect goods or parcels',
        pos: 'Phrasal verb',
        example: 'The courier will pick up the parcel at 2 PM.',
      },
      {
        id: 603,
        word: 'sort out',
        pronunciation: '/sɔːt aʊt/',
        meaning: 'organize and classify shipments',
        pos: 'Phrasal verb',
        example: 'Staff are sorting out packages by destination.',
      },
      {
        id: 604,
        word: 'drop off',
        pronunciation: '/drɒp ɒf/',
        meaning: 'deliver goods to a destination',
        pos: 'Phrasal verb',
        example: 'The driver dropped off the containers at the port.',
      },
    ],
  },
];

const AUTO_DICTIONARY = {
  'bring up': {
    pos: 'Phrasal verb',
    meaning: 'mention a topic in conversation',
    example: 'She brought up an interesting point during the meeting.',
  },
  'carry out': {
    pos: 'Phrasal verb',
    meaning: 'complete or perform a task',
    example: 'Researchers carried out a detailed study on language learning.',
  },
  'set up': {
    pos: 'Phrasal verb',
    meaning: 'arrange or establish something',
    example: 'We need to set up an appointment for tomorrow.',
  },
  'deal with': {
    pos: 'Phrasal verb',
    meaning: 'handle or manage a situation',
    example: 'Managers have to deal with unexpected challenges every day.',
  },
  'check in': {
    pos: 'Phrasal verb',
    meaning: 'register at an airport or hotel',
    example: 'Please check in at the front desk upon arrival.',
  },
  'take over': {
    pos: 'Phrasal verb',
    meaning: 'assume control or responsibility',
    example: 'She will take over the marketing department next month.',
  },
  'look forward to': {
    pos: 'Phrasal verb',
    meaning: 'feel excited about something that will happen',
    example: 'I look forward to hearing from you soon.',
  },
  'brush up on': {
    pos: 'Phrasal verb',
    meaning: 'review and improve existing knowledge or skills',
    example: 'I need to brush up on my English before the interview.',
  },
  beneficial: {
    pos: 'Adjective',
    meaning: 'having a good or helpful effect',
    example: 'Daily reading is highly beneficial for expanding vocabulary.',
  },
  accommodation: {
    pos: 'Noun',
    meaning: 'a place to live or stay',
    example: 'We booked affordable accommodation near the city center.',
  },
};

function enrichWordDetails(rawWord, customMeaning = '', customPos = '', customExample = '') {
  const cleanWord = rawWord.trim();
  const key = cleanWord.toLowerCase();
  const dictMatch = AUTO_DICTIONARY[key];

  const isMultiWord = cleanWord.includes(' ');
  const inferredPos =
    customPos.trim() ||
    dictMatch?.pos ||
    (isMultiWord ? 'Phrasal verb / Collocation' : 'Vocabulary');

  const inferredMeaning =
    customMeaning.trim() || dictMatch?.meaning || `Definition and usage of "${cleanWord}"`;

  const inferredExample =
    customExample.trim() ||
    dictMatch?.example ||
    `We often use "${cleanWord}" in daily English conversations.`;

  return {
    id: Date.now() + Math.random(),
    word: cleanWord,
    pronunciation: `/${key.replace(/\s+/g, ' ')}/`,
    meaning: inferredMeaning,
    pos: inferredPos,
    example: inferredExample,
    owned: false,
  };
}

// Hàm lấy chuỗi ngày chuẩn YYYY-MM-DD theo giờ máy tính người dùng
function getLocalDateStr(dateObj = new Date()) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Hàm tính số ngày Streak liên tiếp tính ngược từ hôm nay
function calculateConsecutiveStreak(loginDatesArray) {
  if (!loginDatesArray || loginDatesArray.length === 0) return 1;
  const uniqueDates = new Set(loginDatesArray);
  let streak = 0;
  const cursor = new Date();
  while (true) {
    const key = getLocalDateStr(cursor);
    if (uniqueDates.has(key)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return Math.max(1, streak);
}

// Cấu hình 4 giọng AI chuẩn bản xứ (Microsoft Neural TTS) + Fallback hệ thống
const VOICE_PROFILES = {
  'en-GB-female': {
    lang: 'en-GB',
    gender: 'female',
    neuralVoice: 'en-GB-SoniaNeural', // Giọng Nữ Anh-Anh chuẩn tự nhiên
    preferredNames: ['Sonia', 'Libby', 'Google UK English Female', 'Hazel', 'Serena'],
    pitch: 1.05,
  },
  'en-GB-male': {
    lang: 'en-GB',
    gender: 'male',
    neuralVoice: 'en-GB-RyanNeural', // Giọng Nam Anh-Anh chuẩn tự nhiên
    preferredNames: ['Ryan', 'Thomas', 'Google UK English Male', 'George', 'Daniel'],
    pitch: 0.9,
  },
  'en-US-female': {
    lang: 'en-US',
    gender: 'female',
    neuralVoice: 'en-US-AriaNeural', // Giọng Nữ Anh-Mỹ chuẩn tự nhiên
    preferredNames: ['Aria', 'Jenny', 'Google US English', 'Zira', 'Samantha'],
    pitch: 1.05,
  },
  'en-US-male': {
    lang: 'en-US',
    gender: 'male',
    neuralVoice: 'en-US-GuyNeural', // Giọng Nam Anh-Mỹ chuẩn tự nhiên
    preferredNames: ['Guy', 'Christopher', 'Davis', 'Mark', 'David', 'Alex'],
    pitch: 0.9,
  },
};

export default function App() {
  // 1. QUẢN LÝ TÀI KHOẢN ĐĂNG KÝ / ĐĂNG NHẬP
  const [registeredEmails, setRegisteredEmails] = useState(() => {
    const saved = localStorage.getItem('4s_registered_emails');
    return saved ? JSON.parse(saved) : [];
  });
  const [currentUserEmail, setCurrentUserEmail] = useState(() => {
    return localStorage.getItem('4s_current_user') || '';
  });

  // Nhận diện thiết bị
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

  const isMobileUI = deviceType === 'mobile' || isScreenSmall;

  const [isLoggedIn, setIsLoggedIn] = useState(!!currentUserEmail);
  const [authModalMode, setAuthModalMode] = useState(null);
  const [emailInput, setEmailInput] = useState('');
  const [authError, setAuthError] = useState('');

  // Điều hướng & UI states
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLandingFlipped, setIsLandingFlipped] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showHelpCenterModal, setShowHelpCenterModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Chuông thông báo mời vào lớp học
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [classesList, setClassesList] = useState([]);
  const [newClassName, setNewClassName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteClassTarget, setInviteClassTarget] = useState('');
  const [joinClassCode, setJoinClassCode] = useState('');

  // Settings: Giọng Anh (Nam/Nữ) & Giọng Mỹ (Nam/Nữ)
  const [voiceOption, setVoiceOption] = useState(() => {
    return localStorage.getItem('4s_voice_option') || 'en-GB-female';
  });
  const [availableVoices, setAvailableVoices] = useState([]);
  const [displayLang, setDisplayLang] = useState('en');
  const isVI = displayLang === 'vi';

  const [bgMusicOn, setBgMusicOn] = useState(true);
  const [volume, setVolume] = useState(() => {
    const savedVol = localStorage.getItem('4s_volume');
    return savedVol !== null ? Number(savedVol) : 50;
  });

  useEffect(() => {
    localStorage.setItem('4s_volume', String(volume));
  }, [volume]);

  useEffect(() => {
    localStorage.setItem('4s_voice_option', voiceOption);
  }, [voiceOption]);

  // Nạp danh sách giọng bản xứ dự phòng từ trình duyệt
  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) setAvailableVoices(voices);
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  // Theme Shop & Custom Theme Studio states
  const [themeColor, setThemeColor] = useState('#2F6F6D');
  const [canvasBg, setCanvasBg] = useState('#F4F8F8');
  const [cardRadiusClass, setCardRadiusClass] = useState('rounded-2xl');
  const [points, setPoints] = useState(1250);

  // Preview states trong Custom Theme Studio
  const [studioAccent, setStudioAccent] = useState('#2F6F6D');
  const [studioCanvasBg, setStudioCanvasBg] = useState('#F4F8F8');
  const [studioRadius, setStudioRadius] = useState('rounded-2xl');

  // Khóa học & Theo dõi ngày học + Thời gian truy cập (số phút) thực tế
  const [courses, setCourses] = useState([]);
  const [loginHistoryDates, setLoginHistoryDates] = useState([]);
  const [weeklyMinutes, setWeeklyMinutes] = useState([0, 0, 0, 0, 0, 0, 0]);
  const [recentSessions, setRecentSessions] = useState([]);

  // Khởi tạo dữ liệu người dùng và ghi nhận ngày hôm nay vào lịch học
  useEffect(() => {
    if (currentUserEmail) {
      const savedCourses = localStorage.getItem(`4s_courses_${currentUserEmail}`);
      setCourses(savedCourses ? JSON.parse(savedCourses) : []);

      const allNotifs = JSON.parse(localStorage.getItem('4s_global_notifications') || '[]');
      setNotifications(allNotifs.filter((n) => n.toEmail === currentUserEmail));

      const savedClasses = JSON.parse(
        localStorage.getItem(`4s_classes_${currentUserEmail}`) || '[]'
      );
      setClassesList(savedClasses);

      const todayStr = getLocalDateStr();
      const savedDates = JSON.parse(
        localStorage.getItem(`4s_login_dates_${currentUserEmail}`) || '[]'
      );
      const updatedDates = Array.from(new Set([...savedDates, todayStr]));
      setLoginHistoryDates(updatedDates);
      localStorage.setItem(`4s_login_dates_${currentUserEmail}`, JSON.stringify(updatedDates));

      const savedMins = JSON.parse(
        localStorage.getItem(`4s_weekly_mins_${currentUserEmail}`) || '[0,0,0,0,0,0,0]'
      );
      setWeeklyMinutes(savedMins);
    }
  }, [currentUserEmail]);

  // Bộ đếm thời gian truy cập thực tế mỗi phút
  useEffect(() => {
    if (!isLoggedIn || !currentUserEmail) return;
    const timer = setInterval(() => {
      const dayIdx = (new Date().getDay() + 6) % 7;
      setWeeklyMinutes((prev) => {
        const next = prev.map((m, idx) => (idx === dayIdx ? m + 1 : m));
        localStorage.setItem(`4s_weekly_mins_${currentUserEmail}`, JSON.stringify(next));
        return next;
      });
    }, 60000);
    return () => clearInterval(timer);
  }, [isLoggedIn, currentUserEmail]);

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
  const [communityConfirmTopic, setCommunityConfirmTopic] = useState(null);

  const [newWordForm, setNewWordForm] = useState({
    courseName: '',
    word: '',
    meaning: '',
    pos: '',
    example: '',
  });
  const [importCourseName, setImportCourseName] = useState('');
  const [importError, setImportError] = useState('');

  // Games states
  const [pendingGameMode, setPendingGameMode] = useState(null);
  const [activeGameCourseId, setActiveGameCourseId] = useState(null);
  const [activeGameMode, setActiveGameMode] = useState(null);
  const [sessionStartTime, setSessionStartTime] = useState(null);
  const [sessionSummary, setSessionSummary] = useState(null);

  // Flashcards state
  const [cardIndex, setCardIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [sessionUnmastered, setSessionUnmastered] = useState([]);
  const [sessionMasteredIds, setSessionMasteredIds] = useState([]);

  // Word Matching 3-column state
  const [matchBatchIndex, setMatchBatchIndex] = useState(0);
  const [selectedVerbId, setSelectedVerbId] = useState(null);
  const [selectedPrepId, setSelectedPrepId] = useState(null);
  const [wrongHighlightIds, setWrongHighlightIds] = useState([]);
  const [matchedRowIds, setMatchedRowIds] = useState([]);

  // Connected Speech Dictation & Spelling state
  const [gameQuestionIndex, setGameQuestionIndex] = useState(0);
  const [userTypedAnswer, setUserTypedAnswer] = useState('');
  const [answerFeedback, setAnswerFeedback] = useState(null);

  const allUserWords = courses.flatMap((c) => c.words);
  const masteredCount = allUserWords.filter((w) => w.owned).length;
  const currentStreakCount = calculateConsecutiveStreak(loginHistoryDates);

  // Thông tin lịch tháng hiện tại
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonthIndex = now.getMonth();
  const todayDayNum = now.getDate();
  const monthLabel = now.toLocaleString('en-US', { month: 'long', year: 'numeric' });
  const daysInCurrentMonth = new Date(currentYear, currentMonthIndex + 1, 0).getDate();

  const chunkWordsIntoVocas = (wordList, chunkSize = 3) => {
    const chunks = [];
    for (let i = 0; i < wordList.length; i += chunkSize) {
      chunks.push(wordList.slice(i, i + chunkSize));
    }
    return chunks;
  };

  // Biến giữ luồng audio hiện tại để tránh phát chồng âm khi bấm liên tục
  const currentAudioRef = useRef(null);

  // Hàm phát âm chuẩn 4 giọng AI bản xứ (Anh Nam/Nữ, Mỹ Nam/Nữ) + Fallback hệ thống
  const speakWord = async (text, rate = 1.0) => {
    if (!text) return;

    if (currentAudioRef.current) {
      currentAudioRef.current.pause();
      currentAudioRef.current = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    if (!bgMusicOn || volume === 0) return;

    const profile = VOICE_PROFILES[voiceOption] || VOICE_PROFILES['en-GB-female'];
    const targetVolume = Math.min(1, Math.max(0, volume / 100));

    const speakFallbackLocal = () => {
      if (!('speechSynthesis' in window)) return;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = profile.lang;
      const voices =
        availableVoices.length > 0 ? availableVoices : window.speechSynthesis.getVoices();

      let chosenVoice = null;
      for (const prefName of profile.preferredNames) {
        chosenVoice = voices.find((v) => v.name.toLowerCase().includes(prefName.toLowerCase()));
        if (chosenVoice) break;
      }
      if (!chosenVoice) {
        const regionVoices = voices.filter(
          (v) => v.lang.toLowerCase().replace('_', '-') === profile.lang.toLowerCase()
        );
        chosenVoice = regionVoices[0];
      }

      if (chosenVoice) utterance.voice = chosenVoice;
      utterance.pitch = profile.pitch;
      utterance.rate = rate;
      utterance.volume = targetVolume;
      window.speechSynthesis.speak(utterance);
    };

    try {
      const ratePercent = Math.round((rate - 1) * 100);
      const rateParam = ratePercent >= 0 ? `+${ratePercent}%` : `${ratePercent}%`;
      const ttsUrl = `https://tts.travisvn.com/api/tts?text=${encodeURIComponent(
        text
      )}&voice=${encodeURIComponent(profile.neuralVoice)}&rate=${encodeURIComponent(rateParam)}`;

      const audio = new Audio(ttsUrl);
      audio.volume = targetVolume;
      currentAudioRef.current = audio;

      audio.onerror = () => {
        speakFallbackLocal();
      };

      await audio.play();
    } catch (err) {
      speakFallbackLocal();
    }
  };

  // Đăng ký / Đăng nhập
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

  // Thêm từ thủ công
  const handleSaveNewWord = (e) => {
    e.preventDefault();
    if (!newWordForm.word.trim()) return;
    const targetCourseName = newWordForm.courseName.trim() || 'My Vocabulary';
    const newWordObj = enrichWordDetails(
      newWordForm.word,
      newWordForm.meaning,
      newWordForm.pos,
      newWordForm.example
    );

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
    setNewWordForm({ courseName: '', word: '', meaning: '', pos: '', example: '' });
    setAddModalStep(null);
  };

  // Chỉ cho phép tải file CSV hoặc Excel (.csv, .xlsx, .xls) và KHÔNG cho phép trùng tên
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError('');

    const fileNameLower = file.name.toLowerCase();
    const isValidFormat =
      fileNameLower.endsWith('.csv') ||
      fileNameLower.endsWith('.xlsx') ||
      fileNameLower.endsWith('.xls');

    if (!isValidFormat) {
      setImportError(
        isVI
          ? 'Định dạng không hợp lệ! Chỉ chấp nhận file CSV (.csv) hoặc Excel (.xlsx, .xls).'
          : 'Invalid format! Only CSV (.csv) or Excel (.xlsx, .xls) files are allowed.'
      );
      e.target.value = '';
      return;
    }

    const baseFileName = file.name.replace(/\.[^/.]+$/, '').trim();
    const courseTitle = importCourseName.trim() || baseFileName || 'Uploaded Topic';

    const isDuplicateTitle = courses.some(
      (c) =>
        c.title.trim().toLowerCase() === courseTitle.toLowerCase() ||
        (c.fileName && c.fileName.toLowerCase() === fileNameLower)
    );

    if (isDuplicateTitle) {
      setImportError(
        isVI
          ? `Tên chủ đề hoặc file "${courseTitle}" đã tồn tại! Vui lòng đổi tên khác để không bị trùng.`
          : `Topic or file "${courseTitle}" already exists! Please choose a different name.`
      );
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const buffer = event.target?.result;
      let text = '';

      if (fileNameLower.endsWith('.csv')) {
        text = new TextDecoder('utf-8').decode(buffer);
      } else {
        const rawLatin = new TextDecoder('latin1').decode(buffer);
        const matches = rawLatin.match(/[A-Za-z][A-Za-z\s'-]{1,40}/g) || [];
        text = matches
          .filter(
            (s) =>
              !s.includes('xml') &&
              !s.includes('xl/') &&
              !s.includes('Content_Types') &&
              !s.includes('worksheet') &&
              !s.includes('sharedStrings') &&
              !s.includes('theme') &&
              !s.includes('styles')
          )
          .join('\n');
      }

      const lines = text
        .split(/\r?\n|;/)
        .map((line) => line.trim())
        .filter(Boolean);

      const parsedWords = [];
      lines.forEach((line, idx) => {
        if (idx === 0 && line.toLowerCase().startsWith('word')) return;
        const parts = line.split(',');
        const englishPart = parts[0]?.replace(/[^\w\s'-]/g, '').trim();
        if (englishPart && /[a-zA-Z]/.test(englishPart)) {
          parsedWords.push(
            enrichWordDetails(englishPart, parts[1] || '', parts[2] || '', parts[3] || '')
          );
        }
      });

      if (parsedWords.length === 0) {
        setImportError(
          isVI
            ? 'Không tìm thấy từ vựng tiếng Anh hợp lệ trong file này.'
            : 'No valid English words found in this file.'
        );
        return;
      }

      const updatedCourses = [
        ...courses,
        {
          id: Date.now(),
          title: courseTitle,
          fileName: fileNameLower,
          words: parsedWords,
        },
      ];
      saveCoursesToStorage(updatedCourses);
      setImportCourseName('');
      setImportError('');
      setAddModalStep(null);
      alert(
        isVI
          ? `Đã thêm thành công ${parsedWords.length} từ vào chủ đề "${courseTitle}"!`
          : `Added ${parsedWords.length} words to "${courseTitle}"!`
      );
    };
    reader.readAsArrayBuffer(file);
  };

  // Thêm bộ từ mẫu từ Community vào kho cá nhân
  const handleConfirmAddCommunityTopic = () => {
    if (!communityConfirmTopic) return;
    const exists = courses.some(
      (c) => c.title.toLowerCase() === communityConfirmTopic.title.toLowerCase()
    );
    if (!exists) {
      const copiedWords = communityConfirmTopic.words.map((w) => ({
        ...w,
        id: Date.now() + Math.random(),
        owned: false,
      }));
      saveCoursesToStorage([
        ...courses,
        { id: Date.now(), title: communityConfirmTopic.title, words: copiedWords },
      ]);
    }
    setCommunityConfirmTopic(null);
    setVocabView('main');
  };

  // Tạo lớp & Gửi lời mời qua Email
  const handleCreateClass = (e) => {
    e.preventDefault();
    if (!newClassName.trim()) return;
    const code = 'CLS-' + Math.floor(1000 + Math.random() * 9000);
    const updated = [...classesList, { id: Date.now(), name: newClassName.trim(), code }];
    setClassesList(updated);
    localStorage.setItem(`4s_classes_${currentUserEmail}`, JSON.stringify(updated));
    setInviteClassTarget(newClassName.trim());
    setNewClassName('');
    alert(`Class created! Invite Code: ${code}`);
  };

  const handleSendClassInvite = (e) => {
    e.preventDefault();
    const target = inviteEmail.trim().toLowerCase();
    if (!target) return;
    const classNameToInvite = inviteClassTarget || classesList[0]?.name || 'English Study Group';
    const allNotifs = JSON.parse(localStorage.getItem('4s_global_notifications') || '[]');
    const newNotif = {
      id: Date.now(),
      fromEmail: currentUserEmail,
      toEmail: target,
      className: classNameToInvite,
      read: false,
      time: 'Just now',
    };
    const updatedAll = [newNotif, ...allNotifs];
    localStorage.setItem('4s_global_notifications', JSON.stringify(updatedAll));
    if (target === currentUserEmail) {
      setNotifications([newNotif, ...notifications]);
    }
    setInviteEmail('');
    alert(`Invitation sent to ${target}!`);
  };

  // Bắt đầu chơi game sau khi chọn chủ đề
  const startSelectedGameWithCourse = (courseId) => {
    const course = courses.find((c) => c.id === courseId);
    if (!course || course.words.length === 0) return;

    setActiveGameCourseId(courseId);
    setActiveGameMode(pendingGameMode);
    setPendingGameMode(null);
    setSessionStartTime(Date.now());
    setSessionSummary(null);

    setCardIndex(0);
    setIsCardFlipped(false);
    setSessionUnmastered([]);
    setSessionMasteredIds([]);

    setMatchBatchIndex(0);
    setSelectedVerbId(null);
    setSelectedPrepId(null);
    setWrongHighlightIds([]);
    setMatchedRowIds([]);

    setGameQuestionIndex(0);
    setUserTypedAnswer('');
    setAnswerFeedback(null);
  };

  // Hoàn thành phiên chơi & cộng thêm số phút luyện tập vào biểu đồ
  const finishGameSession = (courseTitle, totalCount, masteredIdsList, unmasteredList) => {
    const elapsedSec = Math.max(
      15,
      Math.round((Date.now() - (sessionStartTime || Date.now())) / 1000)
    );
    const mins = String(Math.floor(elapsedSec / 60)).padStart(2, '0');
    const secs = String(elapsedSec % 60).padStart(2, '0');
    const avgSec = Math.max(1, Math.round(elapsedSec / Math.max(1, totalCount)));
    const earnedPts = masteredIdsList.length * 10 + 20;

    const addMins = Math.max(1, Math.round(elapsedSec / 60));
    const dayIdx = (new Date().getDay() + 6) % 7;
    setWeeklyMinutes((prev) => {
      const next = prev.map((m, idx) => (idx === dayIdx ? m + addMins : m));
      if (currentUserEmail) {
        localStorage.setItem(`4s_weekly_mins_${currentUserEmail}`, JSON.stringify(next));
      }
      return next;
    });

    setPoints((p) => p + earnedPts);
    setRecentSessions((prev) => [
      {
        title: courseTitle,
        status: masteredIdsList.length === totalCount ? 'Mastered' : 'Learning',
        duration: `${mins}m ${secs}s`,
      },
      ...prev.slice(0, 2),
    ]);

    setSessionSummary({
      courseTitle,
      totalReviewed: totalCount,
      earnedPts,
      completionTime: `${mins}:${secs}`,
      avgPerWord: `${avgSec}s / word`,
      masteredCount: masteredIdsList.length,
      learnedPct: Math.round((masteredIdsList.length / Math.max(1, totalCount)) * 100),
      unmasteredWords: unmasteredList,
    });
    setActiveGameMode(null);
  };

  // ==========================================
  // 1. GIAO DIỆN CHÍNH (CHƯA ĐĂNG NHẬP)
  // ==========================================
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#dff3f0] via-[#eef8f7] to-[#f7fbfb] text-slate-800 px-4 sm:px-6 py-5 overflow-x-hidden">
        <div className="max-w-5xl mx-auto">
          <header className="flex items-center justify-between gap-2 mb-8">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="4sTheCase Logo"
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain mix-blend-multiply shrink-0"
              />
              <div className="flex items-center gap-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#1E3A3A] tracking-tight">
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
                className="px-4 sm:px-5 py-2 rounded-full border border-[#2F6F6D]/40 text-[#2F6F6D] font-semibold text-xs sm:text-sm hover:bg-white transition cursor-pointer"
              >
                Đăng ký
              </button>
              <button
                onClick={() => {
                  setAuthError('');
                  setEmailInput('');
                  setAuthModalMode('login');
                }}
                className="px-4 sm:px-5 py-2 rounded-full bg-[#388E8B] text-white font-semibold text-xs sm:text-sm hover:bg-[#2B706E] shadow-sm transition cursor-pointer"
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

        {/* MODAL ĐĂNG KÝ / ĐĂNG NHẬP */}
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

  // Dữ liệu đang chọn trong Vocabulary và Games
  const activeCourse = courses.find((c) => c.id === selectedCourseId);
  const activeCourseVocas = activeCourse ? chunkWordsIntoVocas(activeCourse.words, 3) : [];
  const currentVocaWords = activeCourseVocas[selectedUnitIndex] || [];

  const gameCourse = courses.find((c) => c.id === activeGameCourseId) || courses[0];
  const gameWords = gameCourse ? gameCourse.words : [];

  const matchBatches = chunkWordsIntoVocas(gameWords, 4);
  const currentMatchBatch = matchBatches[matchBatchIndex] || [];
  const shuffledPreps = [...currentMatchBatch].reverse();
  const shuffledMeanings = [...currentMatchBatch].sort((a, b) => a.word.localeCompare(b.word));

  const unreadNotifCount = notifications.filter((n) => !n.read).length;

  // ==========================================
  // 2. GIAO DIỆN SAU KHI ĐĂNG NHẬP
  // ==========================================
  return (
    <div className="min-h-screen bg-slate-200/70 flex justify-center">
      <div
        style={{ backgroundColor: canvasBg }}
        className={`min-h-screen flex text-slate-800 relative transition-all duration-300 ${
          isMobileUI
            ? 'w-full max-w-[480px] flex-col shadow-2xl border-x border-slate-200 pb-20 overflow-x-hidden'
            : 'w-full flex-row'
        }`}
      >
        {/* Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            setVocabView('main');
            setActiveGameMode(null);
            setSessionSummary(null);
          }}
          onOpenSettings={() => setShowSettingsModal(true)}
          onOpenHelpCenter={() => setShowHelpCenterModal(true)}
          themeColor={themeColor}
          onBackHome={() => setIsLoggedIn(false)}
          isMobileMode={isMobileUI}
          displayLang={displayLang}
        />

        {/* Nội dung bên phải */}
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
                  className="w-10 h-10 object-contain mix-blend-multiply shrink-0"
                />
              )}
              <div className="truncate">
                <h2
                  className={`font-extrabold text-slate-900 truncate ${
                    isMobileUI ? 'text-sm' : 'text-xl'
                  }`}
                >
                  {isVI ? '👋 CHÀO MỪNG TRỞ LẠI' : '👋 WELCOME BACK'}
                </h2>
                {!isMobileUI && (
                  <p className="text-xs text-slate-400">
                    {isVI
                      ? 'Mở khóa thế giới tiếng Anh cùng nền tảng mới'
                      : 'Unlock the world with new platform'}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4 relative shrink-0">
              {!isScreenSmall && (
                <button
                  onClick={() => {
                    const nextMode = deviceType === 'mobile' ? 'desktop' : 'mobile';
                    setDeviceType(nextMode);
                    localStorage.setItem('4s_device_type', nextMode);
                  }}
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

              {/* CHUÔNG THÔNG BÁO */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowNotifications(!showNotifications);
                    setShowProfileMenu(false);
                  }}
                  className="relative p-2 rounded-full bg-red-50 hover:bg-red-100 text-red-600 transition cursor-pointer"
                >
                  <Bell className="w-5 h-5 fill-red-500 text-red-600" />
                  {unreadNotifCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">
                      {unreadNotifCount}
                    </span>
                  )}
                </button>

                {showNotifications && (
                  <div
                    className={`absolute right-0 top-12 w-72 bg-white ${cardRadiusClass} shadow-xl border border-slate-100 p-4 z-30`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-extrabold text-xs text-slate-800 uppercase">
                        {isVI ? 'Thông báo' : 'Notifications'}
                      </h4>
                      <button
                        onClick={() => setShowNotifications(false)}
                        className="text-slate-400 hover:text-slate-600"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    {notifications.length === 0 ? (
                      <p className="text-xs text-slate-400 py-4 text-center">
                        {isVI ? 'Chưa có lời mời vào lớp nào.' : 'No classroom invitations yet.'}
                      </p>
                    ) : (
                      <div className="space-y-2 max-h-60 overflow-y-auto">
                        {notifications.map((n) => (
                          <div
                            key={n.id}
                            className="p-2.5 rounded-xl bg-red-50/60 border border-red-100 text-xs space-y-1.5"
                          >
                            <p className="text-slate-700">
                              <strong>{n.fromEmail}</strong>{' '}
                              {isVI ? 'đã mời bạn tham gia lớp' : 'invited you to join'}{' '}
                              <strong>{n.className}</strong>
                            </p>
                            <div className="flex justify-between items-center">
                              <span className="text-[10px] text-slate-400">{n.time}</span>
                              <button
                                onClick={() => {
                                  const updated = notifications.map((item) =>
                                    item.id === n.id ? { ...item, read: true } : item
                                  );
                                  setNotifications(updated);
                                  alert(`Joined class "${n.className}"!`);
                                }}
                                className="px-2.5 py-1 rounded-lg bg-teal-600 text-white text-[10px] font-bold cursor-pointer"
                              >
                                {isVI ? 'Chấp nhận' : 'Accept'}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* User Avatar & Dropdown */}
              <button
                onClick={() => {
                  setShowProfileMenu(!showProfileMenu);
                  setShowNotifications(false);
                }}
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
                <div
                  className={`absolute right-0 top-12 w-56 bg-white ${cardRadiusClass} shadow-xl border border-slate-100 p-4 flex flex-col items-center z-30`}
                >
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
                    className="w-full py-1.5 mb-2 rounded-lg border border-slate-200 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                  >
                    {isVI ? 'Hồ sơ cá nhân' : 'Edit Profile'}
                  </button>
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      setActiveTab('shop');
                    }}
                    className="w-full py-1.5 mb-2 rounded-lg bg-amber-300/80 text-amber-950 text-xs font-bold hover:bg-amber-300 cursor-pointer"
                  >
                    👑 {isVI ? 'Nâng cấp' : 'Upgrade'}
                  </button>
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      setCurrentUserEmail('');
                      localStorage.removeItem('4s_current_user');
                      setIsLoggedIn(false);
                    }}
                    className="w-full py-1.5 rounded-lg border border-red-200 text-red-600 text-xs font-semibold hover:bg-red-50 cursor-pointer"
                  >
                    {isVI ? 'Đăng xuất' : 'Log out'}
                  </button>
                </div>
              )}
            </div>
          </header>

          {/* Main Content Area */}
          <main
            className={`w-full mx-auto space-y-5 ${
              isMobileUI ? 'p-4' : 'p-6 sm:p-8 max-w-6xl space-y-6'
            }`}
          >
            {/* ==========================================
                TAB 1: DASHBOARD
            ========================================== */}
            {activeTab === 'dashboard' && (
              <>
                <div
                  className={`grid gap-4 ${
                    isMobileUI ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-3 gap-6'
                  }`}
                >
                  {/* Banner */}
                  <div
                    className={`${
                      isMobileUI ? '' : 'lg:col-span-2'
                    } bg-gradient-to-r from-[#E2F3F2] to-[#EDF8F7] ${cardRadiusClass} p-5 sm:p-6 flex items-center justify-between border border-teal-100`}
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">
                        {isVI ? 'HÀNH TRÌNH HỌC TẬP CỦA BẠN' : 'YOUR LEARNING JOURNEY'}
                      </span>
                      <h3
                        className={`font-extrabold text-slate-900 mt-1 ${
                          isMobileUI ? 'text-lg' : 'text-2xl'
                        }`}
                      >
                        {isVI ? 'Từng bước nhỏ, tiến bộ lớn!' : 'Small steps, big progress!'}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 mb-4">
                        {isVI
                          ? 'Học thêm từ mới hôm nay để tiến gần hơn tới mục tiêu của bạn'
                          : 'Study new words today and get closer to your goals'}
                      </p>
                      <span
                        style={{ backgroundColor: themeColor }}
                        className="inline-block px-5 py-2.5 rounded-full text-white text-xs font-bold select-none"
                      >
                        {isVI ? 'Bắt đầu học →' : 'Start Learning →'}
                      </span>
                    </div>
                    {!isMobileUI && <BookOpen className="w-20 h-20 text-teal-600/30" />}
                  </div>

                  {/* Daily Goal */}
                  <div
                    className={`bg-white ${cardRadiusClass} p-5 border border-slate-100 shadow-xs flex items-center justify-between`}
                  >
                    <div>
                      <span className="text-xs font-bold text-teal-700">
                        🎯 {isVI ? 'Mục tiêu hàng ngày' : 'Daily Goal'}
                      </span>
                      <div className="mt-2.5 flex items-center gap-3.5">
                        <div className="w-16 h-16 rounded-full border-4 border-teal-500 flex flex-col items-center justify-center shrink-0">
                          <span className="text-xs font-extrabold">
                            {masteredCount}/{Math.max(20, allUserWords.length)}
                          </span>
                          <span className="text-[9px] text-slate-400">
                            {isVI ? 'từ' : 'words'}
                          </span>
                        </div>
                        <div>
                          <p className="font-bold text-sm text-slate-800">
                            {isVI ? 'Sắp hoàn thành rồi!' : 'Almost there!'}
                          </p>
                          <p className="text-xs text-slate-500">
                            {isVI
                              ? `Còn ${Math.max(0, 20 - masteredCount)} từ nữa để đạt mục tiêu.`
                              : `${Math.max(0, 20 - masteredCount)} more words to reach your goal.`}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3 Stat Cards */}
                <div className="grid grid-cols-3 gap-3 sm:gap-6">
                  <div
                    className={`bg-white ${cardRadiusClass} p-3.5 sm:p-5 border border-slate-100 shadow-xs`}
                  >
                    <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
                      {isVI ? 'Tổng số từ' : 'Total words'}
                    </p>
                    <p className="text-lg sm:text-2xl font-extrabold text-slate-900 mt-1">
                      {allUserWords.length}
                    </p>
                    <p className="text-[11px] text-emerald-600 font-semibold mt-1">
                      +{allUserWords.length} {isVI ? 'tuần này' : 'this week'}
                    </p>
                  </div>
                  <div
                    className={`bg-white ${cardRadiusClass} p-3.5 sm:p-5 border border-slate-100 shadow-xs`}
                  >
                    <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
                      {isVI ? 'Đã thuộc' : 'Mastered'}
                    </p>
                    <p className="text-lg sm:text-2xl font-extrabold text-slate-900 mt-1">
                      {masteredCount}
                    </p>
                    <p className="text-[11px] text-teal-600 font-semibold mt-1">
                      {allUserWords.length > 0
                        ? `${Math.round((masteredCount / allUserWords.length) * 100)}% ${
                            isVI ? 'tổng số' : 'of total'
                          }`
                        : `0% ${isVI ? 'tổng số' : 'of total'}`}
                    </p>
                  </div>
                  <div
                    className={`bg-white ${cardRadiusClass} p-3.5 sm:p-5 border border-slate-100 shadow-xs`}
                  >
                    <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
                      {isVI ? 'Chuỗi hiện tại' : 'Current Streak'}
                    </p>
                    <p className="text-lg sm:text-2xl font-extrabold text-orange-500 mt-1">
                      🔥 {currentStreakCount}{' '}
                      {isVI ? 'Ngày' : currentStreakCount === 1 ? 'Day' : 'Days'}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      {isVI ? 'Bắt đầu từ hôm nay' : 'Keep it going'}
                    </p>
                  </div>
                </div>

                {/* Biểu đồ đo thời gian truy cập (số phút) & Learning Calendar */}
                <div
                  className={`grid gap-4 ${
                    isMobileUI ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-3 gap-6'
                  }`}
                >
                  <div
                    className={`${
                      isMobileUI ? '' : 'lg:col-span-2'
                    } bg-white ${cardRadiusClass} p-5 sm:p-6 border border-slate-100 shadow-xs`}
                  >
                    <div className="flex justify-between items-center mb-6">
                      <div>
                        <h4 className="font-bold text-slate-800">
                          📊{' '}
                          {isVI
                            ? 'Thời gian truy cập & học tập (Phút)'
                            : 'Your Learning & Login Activity (Minutes)'}
                        </h4>
                        <p className="text-[11px] text-slate-400">
                          {isVI
                            ? 'Đo lường số phút truy cập thực tế mỗi ngày trong tuần'
                            : 'Real-time active minutes tracked per day (60m scale)'}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
                        {isVI ? 'Tuần này' : 'This Week'}
                      </span>
                    </div>

                    <div className="flex items-end justify-between h-44 gap-2.5 sm:gap-4 px-2 pt-4">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => {
                        const mins = weeklyMinutes[idx] || 0;
                        const heightPct =
                          mins === 0 ? 4 : Math.min(100, Math.round((mins / 60) * 100));
                        return (
                          <div
                            key={day}
                            className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
                          >
                            <span className="text-[11px] font-bold text-teal-700">
                              {mins > 0 ? `${mins}m` : '0m'}
                            </span>
                            <div
                              style={{
                                height: `${heightPct}%`,
                                backgroundColor: mins > 0 ? themeColor : '#E2E8F0',
                              }}
                              className="w-full max-w-[38px] rounded-t-xl transition-all duration-500"
                            ></div>
                            <span className="text-xs text-slate-400">{day}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Learning Calendar */}
                  <div className={`bg-white ${cardRadiusClass} p-5 border border-slate-100 shadow-xs`}>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-bold text-sm text-slate-800 flex items-center gap-1.5">
                        <CalendarIcon className="w-4 h-4 text-teal-700" />{' '}
                        {isVI ? 'Lịch học tập' : 'Learning Calendar'}
                      </h4>
                    </div>
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-3">
                      <ChevronLeft className="w-4 h-4 text-slate-400" />
                      <span>{monthLabel}</span>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-slate-400 mb-1.5">
                      <span>Mon</span>
                      <span>Tue</span>
                      <span>Wed</span>
                      <span>Thu</span>
                      <span>Fri</span>
                      <span>Sat</span>
                      <span>Sun</span>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center text-xs">
                      {Array.from({ length: daysInCurrentMonth }, (_, i) => i + 1).map((day) => {
                        const dateKey = `${currentYear}-${String(currentMonthIndex + 1).padStart(
                          2,
                          '0'
                        )}-${String(day).padStart(2, '0')}`;
                        const isToday = day === todayDayNum;
                        const isStudied = loginHistoryDates.includes(dateKey);
                        return (
                          <div
                            key={day}
                            className={`py-1.5 rounded-full font-semibold ${
                              isToday
                                ? 'bg-teal-700 text-white font-bold'
                                : isStudied
                                ? 'bg-teal-100 text-teal-800'
                                : 'text-slate-600'
                            }`}
                          >
                            {day}
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex items-center justify-center gap-4 mt-3 pt-2 border-t border-slate-100 text-[10px] text-slate-500">
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-teal-200"></span>{' '}
                        {isVI ? 'Đã học' : 'Studied'}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-teal-700"></span>{' '}
                        {isVI ? 'Hôm nay' : 'Today'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Recently Studied & Daily Tasks */}
                <div
                  className={`grid gap-4 ${
                    isMobileUI ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-3 gap-6'
                  }`}
                >
                  <div
                    className={`${
                      isMobileUI ? '' : 'lg:col-span-2'
                    } bg-white ${cardRadiusClass} p-5 sm:p-6 border border-slate-100 shadow-xs`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-bold text-slate-800 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-teal-700" />{' '}
                        {isVI ? 'Học gần đây' : 'Recently Studied'}
                      </h4>
                      <span className="text-xs font-semibold text-teal-700">
                        {isVI ? 'Xem tất cả →' : 'See all →'}
                      </span>
                    </div>
                    <div className="space-y-2.5 text-xs sm:text-sm">
                      {(recentSessions.length > 0
                        ? recentSessions
                        : [
                            {
                              title: 'Level 1 • Basic Phrasal Verbs',
                              status: 'Learning',
                              duration: '0m',
                            },
                            {
                              title: 'Level 2 • Business Collocations',
                              status: 'Skillful',
                              duration: '0m',
                            },
                            {
                              title: 'Level 3 • IELTS Speaking Idioms',
                              status: 'Mastered',
                              duration: '0m',
                            },
                          ]
                      ).map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50/80"
                        >
                          <span className="font-bold text-slate-800">{item.title}</span>
                          <span
                            className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                              item.status === 'Mastered'
                                ? 'bg-emerald-100 text-emerald-700'
                                : item.status === 'Skillful'
                                ? 'bg-amber-100 text-amber-700'
                                : 'bg-teal-100 text-teal-700'
                            }`}
                          >
                            {item.status}
                          </span>
                          <span className="text-xs text-slate-400">{item.duration}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`bg-white ${cardRadiusClass} p-5 sm:p-6 border border-slate-100 shadow-xs`}
                  >
                    <h4 className="font-bold text-slate-800 mb-4">
                      ✅ {isVI ? 'Nhiệm vụ hàng ngày' : 'Daily Tasks'}
                    </h4>
                    <ul className="space-y-3 text-xs sm:text-sm">
                      <li className="flex items-center gap-2.5 text-emerald-700 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        {isVI ? 'Thêm hoặc học 10 từ mới' : 'Add or learn 10 new words'}
                      </li>
                      <li
                        className={`flex items-center gap-2.5 ${
                          recentSessions.length > 0
                            ? 'text-emerald-700 font-medium'
                            : 'text-slate-600'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            recentSessions.length > 0 ? 'text-emerald-500' : 'text-slate-300'
                          }`}
                        />
                        {isVI ? 'Chơi 1 trò chơi từ vựng' : 'Play 1 vocabulary game'}
                      </li>
                      <li className="flex items-center gap-2.5 text-slate-600">
                        <span className="w-4 h-4 rounded-full border border-slate-300 shrink-0"></span>
                        {isVI ? 'Ôn tập 5 từ khó' : 'Review 5 difficult words'}
                      </li>
                    </ul>
                  </div>
                </div>
              </>
            )}

            {/* ==========================================
                TAB 2: VOCABULARY
            ========================================== */}
            {activeTab === 'vocabulary' && (
              <>
                {vocabView === 'main' && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-bold text-teal-600 uppercase">
                          {isVI ? 'THƯ VIỆN CÁ NHÂN' : 'PERSONAL LIBRARY'}
                        </span>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                          {isVI ? 'KHO TỪ VỰNG' : 'VOCABULARY'}
                        </h2>
                        <p className="text-xs text-slate-500">
                          {isVI
                            ? 'Quản lý các chủ đề từ vựng tiếng Anh của bạn hoặc lấy bộ từ mẫu trong Community.'
                            : 'Manage your vocabulary topics or explore sample decks in Community.'}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          onClick={() => {
                            setImportError('');
                            setAddModalStep('choose');
                          }}
                          className="px-3.5 py-2 rounded-xl bg-amber-100 text-amber-900 font-bold text-xs cursor-pointer"
                        >
                          {isVI ? '+ Thêm từ vựng' : '+ Add Vocabulary'}
                        </button>
                        <button
                          onClick={() => setVocabView('community')}
                          className="px-3.5 py-2 rounded-xl bg-purple-100 text-purple-800 font-bold text-xs cursor-pointer"
                        >
                          {isVI ? 'Cộng đồng (Community)' : 'Community'}
                        </button>
                        <button
                          onClick={() => setVocabView('classroom')}
                          className="px-3.5 py-2 rounded-xl bg-sky-100 text-sky-800 font-bold text-xs cursor-pointer"
                        >
                          {isVI ? 'Lớp học (Classroom)' : 'Classroom'}
                        </button>
                      </div>
                    </div>

                    {courses.length === 0 ? (
                      <div
                        className={`bg-white ${cardRadiusClass} p-10 text-center border border-slate-100`}
                      >
                        <p className="text-sm font-bold text-slate-700 mb-2">
                          {isVI
                            ? 'Thư viện của bạn chưa có chủ đề nào'
                            : 'Your personal library is empty'}
                        </p>
                        <p className="text-xs text-slate-400 mb-4">
                          {isVI
                            ? 'Tải lên file CSV / Excel chứa từ tiếng Anh hoặc chọn bộ từ mẫu trong Community.'
                            : 'Upload a CSV / Excel file with English words or pick a sample topic in Community.'}
                        </p>
                        <div className="flex justify-center gap-3">
                          <button
                            onClick={() => {
                              setImportError('');
                              setAddModalStep('choose');
                            }}
                            style={{ backgroundColor: themeColor }}
                            className="px-5 py-2 rounded-xl text-white text-xs font-bold cursor-pointer"
                          >
                            {isVI ? '+ Thêm từ vựng' : '+ Add Vocabulary'}
                          </button>
                          <button
                            onClick={() => setVocabView('community')}
                            className="px-5 py-2 rounded-xl bg-purple-100 text-purple-800 text-xs font-bold cursor-pointer"
                          >
                            {isVI ? 'Xem từ mẫu Community' : 'Browse Community'}
                          </button>
                        </div>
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
                              className={`bg-white ${cardRadiusClass} p-5 border border-slate-100 shadow-xs hover:shadow-md transition cursor-pointer`}
                            >
                              <div className="flex justify-between items-center mb-2">
                                <span className="text-lg">📘</span>
                                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                                  {vocaCount} Voca chapters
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

                {vocabView === 'course' && activeCourse && (
                  <div className="space-y-4">
                    <button
                      onClick={() => setVocabView('main')}
                      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-600 text-teal-700 text-xs font-bold cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> {isVI ? 'Quay lại' : 'Back'} &gt;{' '}
                      {activeCourse.title}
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
                            className={`bg-white p-4 ${cardRadiusClass} border border-slate-100 shadow-xs hover:border-teal-400 cursor-pointer flex justify-between items-center`}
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
                              {isVI ? 'Học' : 'Learn'}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {vocabView === 'unit' && activeCourse && (
                  <div className="space-y-4">
                    <button
                      onClick={() => setVocabView('course')}
                      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-600 text-teal-700 text-xs font-bold cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> {isVI ? 'Quay lại' : 'Back'} &gt;
                      Voca_Chapter_{selectedUnitIndex + 1}
                    </button>

                    <div
                      className={`bg-white ${cardRadiusClass} border border-slate-100 shadow-xs overflow-x-auto`}
                    >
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
                  </div>
                )}

                {/* Community */}
                {vocabView === 'community' && (
                  <div className="space-y-4">
                    <button
                      onClick={() => setVocabView('main')}
                      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-600 text-teal-700 text-xs font-bold cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> {isVI ? 'Quay lại' : 'Back'} &gt;
                      Community
                    </button>
                    <p className="text-xs text-slate-500">
                      {isVI
                        ? 'Nhấn vào bất kỳ chủ đề mẫu nào bên dưới để thêm vào thư viện từ vựng của bạn.'
                        : 'Click any sample topic below to preview and add it to your personal library.'}
                    </p>
                    <div
                      className={`grid gap-4 ${
                        isMobileUI ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'
                      }`}
                    >
                      {COMMUNITY_TOPICS.map((topic) => (
                        <div
                          key={topic.id}
                          onClick={() => setCommunityConfirmTopic(topic)}
                          className={`bg-white p-5 ${cardRadiusClass} border border-slate-100 hover:border-purple-400 shadow-xs cursor-pointer transition`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-2xl">{topic.icon}</span>
                            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700">
                              {topic.words.length} sample words
                            </span>
                          </div>
                          <h4 className="font-bold text-slate-900">{topic.title}</h4>
                          <p className="text-xs text-slate-400 mt-1">{topic.subtitle}</p>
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
                      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-600 text-teal-700 text-xs font-bold cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> {isVI ? 'Quay lại' : 'Back'} &gt;
                      Classroom
                    </button>

                    <form
                      onSubmit={handleCreateClass}
                      className={`bg-white p-6 ${cardRadiusClass} border border-slate-100 space-y-3`}
                    >
                      <h4 className="font-bold text-slate-900">
                        {isVI ? 'Tạo lớp học mới' : 'Create a class'}
                      </h4>
                      <input
                        type="text"
                        required
                        placeholder={
                          isVI
                            ? 'Tên lớp học (VD: IELTS Speaking Club)'
                            : 'Class name (e.g. IELTS Speaking Club)'
                        }
                        value={newClassName}
                        onChange={(e) => setNewClassName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-full border border-slate-200 text-sm"
                      />
                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-full bg-blue-500 text-white font-bold text-sm hover:bg-blue-600 cursor-pointer"
                      >
                        {isVI ? 'Tạo lớp' : 'Create'}
                      </button>
                    </form>

                    <form
                      onSubmit={handleSendClassInvite}
                      className={`bg-white p-6 ${cardRadiusClass} border border-slate-100 space-y-3`}
                    >
                      <h4 className="font-bold text-slate-900">
                        {isVI
                          ? 'Mời bạn bè qua Email (Gửi thông báo trực tiếp trên Web)'
                          : 'Invite friends via Email (Web Notification)'}
                      </h4>
                      <input
                        type="text"
                        placeholder={isVI ? 'Tên lớp học (không bắt buộc)' : 'Class name (optional)'}
                        value={inviteClassTarget}
                        onChange={(e) => setInviteClassTarget(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-full border border-slate-200 text-sm"
                      />
                      <input
                        type="email"
                        required
                        placeholder={isVI ? 'Nhập email bạn bè' : "Friend's email address"}
                        value={inviteEmail}
                        onChange={(e) => setInviteEmail(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-full border border-slate-200 text-sm"
                      />
                      <button
                        type="submit"
                        style={{ backgroundColor: themeColor }}
                        className="w-full py-2.5 rounded-full text-white font-bold text-sm hover:opacity-90 cursor-pointer"
                      >
                        {isVI ? 'Gửi lời mời 🔔' : 'Send Invitation 🔔'}
                      </button>
                    </form>

                    <div
                      className={`bg-white p-6 ${cardRadiusClass} border border-slate-100 space-y-3`}
                    >
                      <h4 className="font-bold text-slate-900">
                        {isVI ? 'Tham gia lớp học' : 'Join a class'}
                      </h4>
                      <input
                        type="text"
                        placeholder={isVI ? 'Nhập mã lớp' : 'Class code'}
                        value={joinClassCode}
                        onChange={(e) => setJoinClassCode(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-full border border-slate-200 text-sm"
                      />
                      <button
                        onClick={() => {
                          if (!joinClassCode.trim()) return;
                          alert(`Joined class with code ${joinClassCode}!`);
                          setJoinClassCode('');
                        }}
                        className="w-full py-2.5 rounded-full bg-blue-500 text-white font-bold text-sm hover:bg-blue-600 cursor-pointer"
                      >
                        {isVI ? 'Tham gia' : 'Join'}
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* ==========================================
                TAB 3: GAMES
            ========================================== */}
            {activeTab === 'games' && !activeGameMode && !sessionSummary && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900">
                    {isVI ? 'Trò chơi luyện tập' : 'Practice Games'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isVI
                      ? 'Chọn chế độ chơi phù hợp với kỹ năng bạn muốn cải thiện hôm nay'
                      : 'Choose a game mode based on the skill you want to improve today'}
                  </p>
                </div>

                {/* 1. Recognition & Memory */}
                <div>
                  <p className="text-xs font-extrabold text-teal-800 uppercase tracking-wider mb-3">
                    1. Recognition &amp; Memory
                  </p>
                  <div
                    className={`grid gap-4 ${
                      isMobileUI ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 gap-6'
                    }`}
                  >
                    <div
                      className={`bg-white p-6 ${cardRadiusClass} border border-slate-100 shadow-xs flex flex-col justify-between`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                            <Layers className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                            {allUserWords.length} cards due
                          </span>
                        </div>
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
                            if (courses.length === 0) {
                              alert('Please add a vocabulary topic first!');
                              return;
                            }
                            setPendingGameMode('flashcards');
                          }}
                          style={{ backgroundColor: themeColor }}
                          className="px-5 py-2 rounded-xl text-white text-xs font-bold cursor-pointer"
                        >
                          {isVI ? 'Bắt đầu ngay →' : 'Start Now →'}
                        </button>
                      </div>
                    </div>

                    <div
                      className={`bg-white p-6 ${cardRadiusClass} border border-slate-100 shadow-xs flex flex-col justify-between`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                            <Puzzle className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
                            3 Modes
                          </span>
                        </div>
                        <h3 className="text-lg font-extrabold mt-3">Word Matching</h3>
                        <p className="text-xs text-slate-500 mt-1">
                          Select a pairing mode below to train your word-matching reflexes.
                        </p>
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          <span className="px-2.5 py-1 rounded-lg bg-teal-700 text-white text-[10px] font-bold">
                            Verb - Preposition - Meaning
                          </span>
                          <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-[10px] font-bold">
                            EN - VN
                          </span>
                        </div>
                      </div>
                      <div className="mt-5 flex items-center justify-between">
                        <span className="text-xs text-slate-400">🏆 Best record: 42s</span>
                        <button
                          onClick={() => {
                            if (courses.length === 0) {
                              alert('Please add a vocabulary topic first!');
                              return;
                            }
                            setPendingGameMode('matching');
                          }}
                          style={{ backgroundColor: themeColor }}
                          className="px-5 py-2 rounded-xl text-white text-xs font-bold cursor-pointer"
                        >
                          {isVI ? 'Chơi ghép từ →' : 'Play Match →'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Listening & 3. Writing */}
                <div
                  className={`grid gap-4 ${
                    isMobileUI ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 gap-6'
                  }`}
                >
                  <div>
                    <p className="text-xs font-extrabold text-blue-700 uppercase tracking-wider mb-3">
                      2. Listening
                    </p>
                    <div
                      className={`bg-white p-6 ${cardRadiusClass} border border-slate-100 shadow-xs flex flex-col justify-between`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                            <Headphones className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
                            {voiceOption.startsWith('en-GB') ? 'UK Accent' : 'US Accent'}
                          </span>
                        </div>
                        <h3 className="text-lg font-extrabold mt-3">
                          Connected Speech – Dictation
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          Listen to natural audio featuring connected speech between verbs and
                          prepositions, then type what you hear.
                        </p>
                      </div>
                      <div className="mt-6 flex items-center justify-between">
                        <span className="text-xs text-slate-400">0.75x slow playback available</span>
                        <button
                          onClick={() => {
                            if (courses.length === 0) {
                              alert('Please add a vocabulary topic first!');
                              return;
                            }
                            setPendingGameMode('dictation');
                          }}
                          className="px-5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold cursor-pointer"
                        >
                          {isVI ? 'Bắt đầu nghe →' : 'Start Listening →'}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-extrabold text-emerald-700 uppercase tracking-wider mb-3">
                      3. Writing
                    </p>
                    <div
                      className={`bg-white p-6 ${cardRadiusClass} border border-slate-100 shadow-xs flex flex-col justify-between`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                            <PenTool className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                            Verb - Preposition
                          </span>
                        </div>
                        <h3 className="text-lg font-extrabold mt-3">
                          Spelling (Verb – Preposition)
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          Based on given meanings or sentence contexts, accurately spell both the
                          verb and its paired preposition.
                        </p>
                      </div>
                      <div className="mt-6 flex items-center justify-between">
                        <span className="text-xs text-slate-400">💡 First-letter hints included</span>
                        <button
                          onClick={() => {
                            if (courses.length === 0) {
                              alert('Please add a vocabulary topic first!');
                              return;
                            }
                            setPendingGameMode('spelling');
                          }}
                          className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                        >
                          {isVI ? 'Bắt đầu viết →' : 'Start Writing →'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* GAME 1: FLASHCARDS */}
            {activeTab === 'games' && activeGameMode === 'flashcards' && gameWords.length > 0 && (
              <div className="max-w-2xl mx-auto space-y-5">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => setActiveGameMode(null)}
                    className="px-4 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold cursor-pointer"
                  >
                    ← {isVI ? 'Thoát' : 'Exit'}
                  </button>
                  <span className="text-xs font-bold text-slate-500">
                    Word {cardIndex + 1} of {gameWords.length} • {gameCourse?.title}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                    🔥 +{sessionMasteredIds.length * 10} pts
                  </span>
                </div>

                <div
                  onClick={() => setIsCardFlipped(!isCardFlipped)}
                  className={`bg-white ${cardRadiusClass} p-8 sm:p-10 border border-slate-100 shadow-md text-center cursor-pointer min-h-[280px] flex flex-col justify-between`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700">
                      {gameWords[cardIndex].pos}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        speakWord(gameWords[cardIndex].word);
                      }}
                      className="p-2 rounded-full bg-slate-100 hover:bg-teal-50 text-teal-700"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>

                  {!isCardFlipped ? (
                    <div className="my-6">
                      <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                        {gameWords[cardIndex].word}
                      </h2>
                      <p className="text-slate-400 mt-2">{gameWords[cardIndex].pronunciation}</p>
                    </div>
                  ) : (
                    <div className="my-6 space-y-3">
                      <h3 className="text-2xl font-bold text-teal-800">
                        {gameWords[cardIndex].meaning}
                      </h3>
                      <div className="bg-slate-50 p-4 rounded-2xl text-xs text-slate-600">
                        <p className="font-semibold">"{gameWords[cardIndex].example}"</p>
                      </div>
                    </div>
                  )}

                  <p className="text-[11px] text-slate-400">
                    {isVI ? 'Nhấn vào thẻ để lật' : 'Click card to flip'}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => {
                      const currentWord = gameWords[cardIndex];
                      const nextUnmastered = [...sessionUnmastered, currentWord];
                      if (cardIndex + 1 >= gameWords.length) {
                        finishGameSession(
                          gameCourse.title,
                          gameWords.length,
                          sessionMasteredIds,
                          nextUnmastered
                        );
                      } else {
                        setSessionUnmastered(nextUnmastered);
                        setIsCardFlipped(false);
                        setCardIndex(cardIndex + 1);
                      }
                    }}
                    className="py-3 rounded-xl bg-red-50 text-red-600 font-bold text-xs cursor-pointer"
                  >
                    ✕ Still Learning
                  </button>
                  <button
                    onClick={() => {
                      const currentWord = gameWords[cardIndex];
                      const nextUnmastered = [...sessionUnmastered, currentWord];
                      if (cardIndex + 1 >= gameWords.length) {
                        finishGameSession(
                          gameCourse.title,
                          gameWords.length,
                          sessionMasteredIds,
                          nextUnmastered
                        );
                      } else {
                        setSessionUnmastered(nextUnmastered);
                        setIsCardFlipped(false);
                        setCardIndex(cardIndex + 1);
                      }
                    }}
                    className="py-3 rounded-xl bg-slate-200/70 text-slate-600 font-bold text-xs cursor-pointer"
                  >
                    Skip
                  </button>
                  <button
                    onClick={() => {
                      const currentWord = gameWords[cardIndex];
                      const nextMastered = [...sessionMasteredIds, currentWord.id];
                      if (cardIndex + 1 >= gameWords.length) {
                        finishGameSession(
                          gameCourse.title,
                          gameWords.length,
                          nextMastered,
                          sessionUnmastered
                        );
                      } else {
                        setSessionMasteredIds(nextMastered);
                        setIsCardFlipped(false);
                        setCardIndex(cardIndex + 1);
                      }
                    }}
                    style={{ backgroundColor: themeColor }}
                    className="py-3 rounded-xl text-white font-bold text-xs cursor-pointer"
                  >
                    ✓ Mastered
                  </button>
                </div>
              </div>
            )}

            {/* GAME 2: WORD MATCHING */}
            {activeTab === 'games' && activeGameMode === 'matching' && (
              <div className="max-w-4xl mx-auto space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    onClick={() => setActiveGameMode(null)}
                    className="px-4 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold cursor-pointer"
                  >
                    ← {isVI ? 'Thoát' : 'Exit'}
                  </button>
                  <span className="px-3 py-1 rounded-full bg-teal-700 text-white text-xs font-bold">
                    Verb - Preposition - Meaning
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    Batch {matchBatchIndex + 1}/{matchBatches.length} • {gameCourse?.title}
                  </span>
                </div>

                <p className="text-center text-xs text-slate-500">
                  Match the Verb, Preposition &amp; Meaning from {gameCourse?.title}
                </p>

                <div className="grid grid-cols-3 gap-2.5 sm:gap-5">
                  <div className="space-y-2.5">
                    <p className="text-[11px] font-extrabold text-slate-400 text-center uppercase">
                      1. VERB
                    </p>
                    {currentMatchBatch.map((item) => {
                      const verbPart = item.word.split(/\s+/)[0] || item.word;
                      const isDone = matchedRowIds.includes(item.id);
                      const isSelected = selectedVerbId === item.id;
                      const isWrong = wrongHighlightIds.includes(`v-${item.id}`);
                      return (
                        <button
                          key={item.id}
                          disabled={isDone}
                          onClick={() => {
                            setWrongHighlightIds([]);
                            setSelectedVerbId(item.id);
                            speakWord(item.word);
                          }}
                          className={`w-full p-3.5 rounded-2xl border text-center font-bold text-xs sm:text-sm transition cursor-pointer ${
                            isDone
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                              : isWrong
                              ? 'bg-red-50 border-red-500 text-red-600'
                              : isSelected
                              ? 'bg-teal-700 border-teal-700 text-white'
                              : 'bg-white border-slate-200 text-slate-800 hover:border-teal-400'
                          }`}
                        >
                          {isDone ? `✓ ${verbPart}` : verbPart}
                        </button>
                      );
                    })}
                  </div>

                  <div className="space-y-2.5">
                    <p className="text-[11px] font-extrabold text-slate-400 text-center uppercase">
                      2. PREPOSITION
                    </p>
                    {shuffledPreps.map((item) => {
                      const parts = item.word.split(/\s+/);
                      const prepPart = parts.length > 1 ? parts.slice(1).join(' ') : '(word)';
                      const isDone = matchedRowIds.includes(item.id);
                      const isSelected = selectedPrepId === item.id;
                      const isWrong = wrongHighlightIds.includes(`p-${item.id}`);
                      return (
                        <button
                          key={item.id}
                          disabled={isDone}
                          onClick={() => {
                            if (!selectedVerbId) return;
                            if (selectedVerbId === item.id) {
                              setWrongHighlightIds([]);
                              setSelectedPrepId(item.id);
                            } else {
                              setWrongHighlightIds([`v-${selectedVerbId}`, `p-${item.id}`]);
                              setSelectedVerbId(null);
                              setSelectedPrepId(null);
                            }
                          }}
                          className={`w-full p-3.5 rounded-2xl border text-center font-bold text-xs sm:text-sm transition cursor-pointer ${
                            isDone
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                              : isWrong
                              ? 'bg-red-50 border-red-500 text-red-600'
                              : isSelected
                              ? 'bg-teal-700 border-teal-700 text-white'
                              : 'bg-white border-slate-200 text-slate-800 hover:border-teal-400'
                          }`}
                        >
                          {isDone ? `✓ ${prepPart}` : prepPart}
                        </button>
                      );
                    })}
                  </div>

                  <div className="space-y-2.5">
                    <p className="text-[11px] font-extrabold text-slate-400 text-center uppercase">
                      3. MEANING
                    </p>
                    {shuffledMeanings.map((item) => {
                      const isDone = matchedRowIds.includes(item.id);
                      const isWrong = wrongHighlightIds.includes(`m-${item.id}`);
                      return (
                        <button
                          key={item.id}
                          disabled={isDone}
                          onClick={() => {
                            if (!selectedVerbId || !selectedPrepId) return;
                            if (selectedVerbId === item.id && selectedPrepId === item.id) {
                              const nextMatched = [...matchedRowIds, item.id];
                              setMatchedRowIds(nextMatched);
                              setSelectedVerbId(null);
                              setSelectedPrepId(null);
                              setWrongHighlightIds([]);

                              if (nextMatched.length === currentMatchBatch.length) {
                                if (matchBatchIndex + 1 < matchBatches.length) {
                                  setTimeout(() => {
                                    setMatchBatchIndex(matchBatchIndex + 1);
                                    setMatchedRowIds([]);
                                  }, 400);
                                } else {
                                  finishGameSession(
                                    gameCourse.title,
                                    gameWords.length,
                                    gameWords.map((w) => w.id),
                                    []
                                  );
                                }
                              }
                            } else {
                              setWrongHighlightIds([
                                `v-${selectedVerbId}`,
                                `p-${selectedPrepId}`,
                                `m-${item.id}`,
                              ]);
                              setSelectedVerbId(null);
                              setSelectedPrepId(null);
                            }
                          }}
                          className={`w-full p-3.5 rounded-2xl border text-center font-semibold text-xs transition cursor-pointer ${
                            isDone
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                              : isWrong
                              ? 'bg-red-50 border-red-500 text-red-600'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-teal-400'
                          }`}
                        >
                          {isDone ? `✓ ${item.meaning}` : item.meaning}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* GAME 3: CONNECTED SPEECH – DICTATION */}
            {activeTab === 'games' && activeGameMode === 'dictation' && gameWords.length > 0 && (
              <div className="max-w-2xl mx-auto space-y-5">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => setActiveGameMode(null)}
                    className="px-4 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold cursor-pointer"
                  >
                    ← {isVI ? 'Thoát' : 'Exit'}
                  </button>
                  <span className="text-xs font-bold text-slate-500">
                    Question {gameQuestionIndex + 1} of {gameWords.length} • {gameCourse?.title}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">
                    {sessionMasteredIds.length * 10} pts
                  </span>
                </div>

                <div
                  className={`bg-white ${cardRadiusClass} p-7 sm:p-10 border border-slate-100 shadow-sm text-center space-y-5`}
                >
                  <div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                      Listen carefully and type the linked phrase
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Notice how the verb links smoothly into the preposition
                    </p>
                  </div>

                  <div className="bg-blue-50/70 rounded-2xl p-4 flex items-center justify-center gap-3 max-w-md mx-auto">
                    <button
                      onClick={() => speakWord(gameWords[gameQuestionIndex].word, 1.0)}
                      className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-sm hover:bg-blue-700 cursor-pointer"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => speakWord(gameWords[gameQuestionIndex].word, 1.0)}
                      className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold cursor-pointer"
                    >
                      1.0x
                    </button>
                    <button
                      onClick={() => speakWord(gameWords[gameQuestionIndex].word, 0.75)}
                      className="px-3 py-1.5 rounded-lg bg-white border border-blue-200 text-blue-700 text-xs font-bold cursor-pointer"
                    >
                      🐢 0.75x
                    </button>
                  </div>

                  <input
                    type="text"
                    placeholder="Type what you hear..."
                    value={userTypedAnswer}
                    onChange={(e) => {
                      setUserTypedAnswer(e.target.value);
                      setAnswerFeedback(null);
                    }}
                    className={`w-full max-w-md mx-auto px-4 py-3.5 rounded-2xl border-2 text-center font-bold text-base focus:outline-none ${
                      answerFeedback === 'correct'
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                        : answerFeedback === 'wrong'
                        ? 'border-red-500 bg-red-50 text-red-700'
                        : 'border-blue-300'
                    }`}
                  />

                  <div className="inline-block px-3.5 py-1.5 rounded-lg bg-slate-100 text-xs text-slate-500">
                    Hint: {gameWords[gameQuestionIndex].pronunciation} (
                    {gameWords[gameQuestionIndex].meaning})
                  </div>

                  <div>
                    <button
                      onClick={() => {
                        const target = gameWords[gameQuestionIndex].word.toLowerCase().trim();
                        const typed = userTypedAnswer.toLowerCase().trim();
                        if (typed === target) {
                          setAnswerFeedback('correct');
                          const nextMastered = [
                            ...sessionMasteredIds,
                            gameWords[gameQuestionIndex].id,
                          ];
                          setTimeout(() => {
                            if (gameQuestionIndex + 1 >= gameWords.length) {
                              finishGameSession(
                                gameCourse.title,
                                gameWords.length,
                                nextMastered,
                                sessionUnmastered
                              );
                            } else {
                              setSessionMasteredIds(nextMastered);
                              setGameQuestionIndex(gameQuestionIndex + 1);
                              setUserTypedAnswer('');
                              setAnswerFeedback(null);
                            }
                          }, 500);
                        } else {
                          setAnswerFeedback('wrong');
                        }
                      }}
                      className="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm cursor-pointer"
                    >
                      Check Answer
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* GAME 4: SPELLING */}
            {activeTab === 'games' && activeGameMode === 'spelling' && gameWords.length > 0 && (
              <div className="max-w-2xl mx-auto space-y-5">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => setActiveGameMode(null)}
                    className="px-4 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold cursor-pointer"
                  >
                    ← {isVI ? 'Thoát' : 'Exit'}
                  </button>
                  <span className="text-xs font-bold text-slate-500">
                    Word {gameQuestionIndex + 1} of {gameWords.length} • {gameCourse?.title}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                    {sessionMasteredIds.length * 10} pts
                  </span>
                </div>

                <div
                  className={`bg-white ${cardRadiusClass} p-7 sm:p-10 border border-slate-100 shadow-sm text-center space-y-5`}
                >
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                    {gameWords[gameQuestionIndex].pos}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    {gameWords[gameQuestionIndex].meaning}
                  </h3>
                  <p className="text-xs text-slate-500 italic">
                    Context: "{gameWords[gameQuestionIndex].example.replace(
                      new RegExp(gameWords[gameQuestionIndex].word, 'gi'),
                      '______'
                    )}"
                  </p>

                  <input
                    type="text"
                    placeholder={`Starts with "${gameWords[gameQuestionIndex].word.charAt(0)}..."`}
                    value={userTypedAnswer}
                    onChange={(e) => {
                      setUserTypedAnswer(e.target.value);
                      setAnswerFeedback(null);
                    }}
                    className={`w-full max-w-md mx-auto px-4 py-3.5 rounded-2xl border-2 text-center font-bold text-base focus:outline-none ${
                      answerFeedback === 'correct'
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                        : answerFeedback === 'wrong'
                        ? 'border-red-500 bg-red-50 text-red-700'
                        : 'border-emerald-300'
                    }`}
                  />

                  <div>
                    <button
                      onClick={() => {
                        const target = gameWords[gameQuestionIndex].word.toLowerCase().trim();
                        const typed = userTypedAnswer.toLowerCase().trim();
                        if (typed === target) {
                          setAnswerFeedback('correct');
                          const nextMastered = [
                            ...sessionMasteredIds,
                            gameWords[gameQuestionIndex].id,
                          ];
                          setTimeout(() => {
                            if (gameQuestionIndex + 1 >= gameWords.length) {
                              finishGameSession(
                                gameCourse.title,
                                gameWords.length,
                                nextMastered,
                                sessionUnmastered
                              );
                            } else {
                              setSessionMasteredIds(nextMastered);
                              setGameQuestionIndex(gameQuestionIndex + 1);
                              setUserTypedAnswer('');
                              setAnswerFeedback(null);
                            }
                          }, 500);
                        } else {
                          setAnswerFeedback('wrong');
                        }
                      }}
                      className="px-8 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm cursor-pointer"
                    >
                      Check Spelling
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* BẢNG TỔNG KẾT ĐIỂM SAU KHI CHƠI GAME */}
            {activeTab === 'games' && sessionSummary && (
              <div
                className={`max-w-2xl mx-auto bg-white ${cardRadiusClass} p-6 sm:p-8 border border-slate-100 shadow-md space-y-6`}
              >
                <div className="text-center space-y-1">
                  <div className="w-12 h-12 rounded-full bg-teal-50 text-2xl flex items-center justify-center mx-auto mb-2">
                    🎉
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900">Session Completed!</h3>
                  <p className="text-xs text-slate-500">
                    {sessionSummary.courseTitle} • {sessionSummary.totalReviewed} Words Reviewed •{' '}
                    <span className="text-emerald-600 font-bold">
                      +{sessionSummary.earnedPts} pts
                    </span>
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-100 text-center">
                    <p className="text-[10px] font-bold text-sky-700 uppercase">Completion Time</p>
                    <p className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                      {sessionSummary.completionTime}
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5">{sessionSummary.avgPerWord}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100 text-center">
                    <p className="text-[10px] font-bold text-emerald-700 uppercase">Learned Words</p>
                    <p className="text-xl sm:text-2xl font-extrabold text-emerald-700 mt-1">
                      {sessionSummary.learnedPct}%
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      {sessionSummary.masteredCount}/{sessionSummary.totalReviewed} mastered
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-red-50/70 border border-red-100 text-center">
                    <p className="text-[10px] font-bold text-red-700 uppercase">Unmastered</p>
                    <p className="text-xl sm:text-2xl font-extrabold text-red-600 mt-1">
                      {sessionSummary.unmasteredWords.length} Words
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5">Listed below</p>
                  </div>
                </div>

                {sessionSummary.unmasteredWords.length > 0 && (
                  <div className="space-y-2.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-extrabold text-slate-800">
                        Unmastered Words List ({sessionSummary.unmasteredWords.length})
                      </span>
                      <span className="text-slate-400">Need further practice</span>
                    </div>
                    {sessionSummary.unmasteredWords.map((w, i) => (
                      <div
                        key={w.id}
                        className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100 text-xs"
                      >
                        <div>
                          <span className="font-bold text-slate-400 mr-2">0{i + 1}</span>
                          <span className="font-extrabold text-slate-900">{w.word}</span>
                          <span className="text-slate-400 ml-2">{w.pos}</span>
                        </div>
                        <span className="text-slate-600">{w.meaning}</span>
                        <span className="px-2.5 py-1 rounded-full bg-red-50 text-red-600 font-bold text-[10px]">
                          Still Learning
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-3 gap-3 pt-2">
                  <button
                    onClick={() => {
                      setSessionSummary(null);
                      setPendingGameMode('flashcards');
                    }}
                    className="py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-slate-50 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Study Again
                  </button>
                  <button
                    onClick={() => setSessionSummary(null)}
                    className="py-2.5 rounded-xl bg-amber-100 text-amber-900 font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-amber-200 cursor-pointer"
                  >
                    <Pin className="w-3.5 h-3.5" /> Review Later (
                    {sessionSummary.unmasteredWords.length})
                  </button>
                  <button
                    onClick={() => setSessionSummary(null)}
                    style={{ backgroundColor: themeColor }}
                    className="py-2.5 rounded-xl text-white font-bold text-xs cursor-pointer"
                  >
                    Done →
                  </button>
                </div>
              </div>
            )}

            {/* ==========================================
                TAB 4: STREAK & LEADERBOARD
            ========================================== */}
            {activeTab === 'streak' && (
              <div className="space-y-5">
                <div
                  className={`bg-gradient-to-r from-[#DDF4F1] to-[#EAF8F7] p-5 ${cardRadiusClass} flex items-center justify-between border border-teal-100`}
                >
                  <div>
                    <span className="text-xs font-bold text-teal-700">
                      {isVI ? 'Chuỗi ngày học hiện tại' : 'Current Streak'}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                      🔥 {currentStreakCount}{' '}
                      {isVI
                        ? 'Ngày liên tiếp'
                        : currentStreakCount === 1
                        ? 'Day Streak'
                        : 'Days Streak'}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">
                      {isVI
                        ? 'Bắt đầu tính từ hôm nay! Quay lại vào ngày mai để nâng chuỗi lên 2 ngày.'
                        : 'Started today! Come back tomorrow to reach a 2-day streak.'}
                    </p>
                  </div>
                  <Trophy className="w-12 h-12 text-amber-400" />
                </div>

                <div
                  className={`grid gap-4 ${
                    isMobileUI ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 gap-6'
                  }`}
                >
                  <div className={`bg-white p-5 ${cardRadiusClass} border border-slate-100`}>
                    <h4 className="font-bold text-slate-800 mb-3">
                      {isVI ? 'Bảng xếp hạng tuần này' : 'User Leaderboard (This Week)'}
                    </h4>
                    <div className="space-y-2.5 text-xs sm:text-sm">
                      {[
                        { rank: '01', name: 'Henry', xp: '2,840 XP' },
                        { rank: '02', name: 'Sophie', xp: '2,610 XP' },
                        { rank: '03', name: `${currentUserEmail} (You)`, xp: `${points} XP`, me: true },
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

            {/* ==========================================
                TAB 5: THEME SHOP & CUSTOMIZATION
            ========================================== */}
            {activeTab === 'shop' && (
              <div className="space-y-6">
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <div>
                    <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900">
                      {isVI ? 'Cửa hàng & Tùy chỉnh giao diện' : 'Theme Shop & Customization'}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {isVI
                        ? 'Dùng điểm học tập để mở khóa giao diện hoặc tự thiết kế không gian của riêng bạn'
                        : 'Spend your study points on preset themes or design your own workspace look'}
                    </p>
                  </div>
                  <div className="px-3.5 py-1.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs">
                    🪙 {points.toLocaleString()} pts
                  </div>
                </div>

                {/* 1. PRESET THEMES */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-teal-800 uppercase tracking-wider">
                      1. Preset Themes
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 text-[10px] font-bold">
                      4 Available
                    </span>
                  </div>

                  <div
                    className={`grid gap-3.5 ${
                      isMobileUI ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-4 gap-4'
                    }`}
                  >
                    {[
                      {
                        name: 'Classic Forest Teal',
                        desc: 'Default calm study palette',
                        color: '#2F6F6D',
                        bg: '#F4F8F8',
                        cost: 0,
                      },
                      {
                        name: 'Midnight Focus',
                        desc: 'Low-glare dark mode for night',
                        color: '#1E293B',
                        bg: '#E2E8F0',
                        cost: 300,
                      },
                      {
                        name: 'Sakura Blossom',
                        desc: 'Warm soft-pink aesthetic',
                        color: '#BE185D',
                        bg: '#FDF2F8',
                        cost: 450,
                      },
                      {
                        name: 'Royal Indigo',
                        desc: 'Clean modern workspace look',
                        color: '#3730A3',
                        bg: '#EEF2FF',
                        cost: 500,
                      },
                    ].map((theme) => {
                      const isEquipped = themeColor === theme.color;
                      return (
                        <div
                          key={theme.name}
                          className={`bg-white p-3.5 ${cardRadiusClass} border-2 transition flex flex-col justify-between ${
                            isEquipped ? 'border-teal-600 shadow-sm' : 'border-slate-200'
                          }`}
                        >
                          <div>
                            <div
                              style={{ backgroundColor: theme.color }}
                              className="h-14 rounded-xl mb-2.5 relative p-2"
                            >
                              {isEquipped && (
                                <span className="px-2 py-0.5 rounded-full bg-white text-teal-800 text-[9px] font-extrabold float-right">
                                  Equipped
                                </span>
                              )}
                            </div>
                            <h4 className="font-bold text-xs sm:text-sm text-slate-900">
                              {theme.name}
                            </h4>
                            <p className="text-[10px] text-slate-400 mt-0.5">{theme.desc}</p>
                            <p className="text-[11px] font-bold text-amber-600 mt-1">
                              {theme.cost === 0 ? 'Free Default' : `🪙 ${theme.cost} pts`}
                            </p>
                          </div>
                          <button
                            onClick={() => {
                              setThemeColor(theme.color);
                              setCanvasBg(theme.bg);
                              setStudioAccent(theme.color);
                              setStudioCanvasBg(theme.bg);
                            }}
                            style={
                              isEquipped ? {} : { backgroundColor: theme.color, color: '#ffffff' }
                            }
                            className={`mt-3 w-full py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                              isEquipped ? 'bg-slate-100 text-slate-700' : 'hover:opacity-90'
                            }`}
                          >
                            {isEquipped ? '✓ In Use' : 'Unlock Theme'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 2. CUSTOM THEME STUDIO */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-amber-800 uppercase tracking-wider">
                      2. Custom Theme Studio
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-bold">
                      Create Your Own
                    </span>
                  </div>

                  <div
                    className={`bg-white ${cardRadiusClass} p-5 sm:p-6 border border-slate-200 shadow-xs grid gap-6 ${
                      isMobileUI ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'
                    }`}
                  >
                    <div className="space-y-5">
                      <div>
                        <p className="text-xs font-bold text-slate-700 mb-2.5">
                          Sidebar &amp; Primary Accent
                        </p>
                        <div className="flex flex-wrap items-center gap-2.5">
                          {[
                            '#2F6F6D',
                            '#2563EB',
                            '#7C3AED',
                            '#DB2777',
                            '#EA580C',
                            '#059669',
                          ].map((hex) => (
                            <button
                              key={hex}
                              onClick={() => setStudioAccent(hex)}
                              style={{ backgroundColor: hex }}
                              className={`w-8 h-8 rounded-full cursor-pointer transition ${
                                studioAccent === hex
                                  ? 'ring-2 ring-offset-2 ring-slate-900 scale-110'
                                  : ''
                              }`}
                            />
                          ))}
                          <label className="w-8 h-8 rounded-full border border-dashed border-slate-400 flex items-center justify-center text-slate-500 cursor-pointer hover:bg-slate-50">
                            <Plus className="w-4 h-4" />
                            <input
                              type="color"
                              value={studioAccent}
                              onChange={(e) => setStudioAccent(e.target.value)}
                              className="sr-only"
                            />
                          </label>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-bold text-slate-700 mb-2.5">
                          Canvas Background
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { label: '☀️ Soft Slate', bg: '#F4F8F8', dark: false },
                            { label: '📜 Warm Paper', bg: '#FEF9EE', dark: false },
                            { label: '🌙 Deep Night', bg: '#1E293B', dark: true },
                          ].map((item) => (
                            <button
                              key={item.label}
                              onClick={() => setStudioCanvasBg(item.bg)}
                              className={`py-2 px-2.5 rounded-xl border text-[11px] font-bold cursor-pointer transition ${
                                studioCanvasBg === item.bg
                                  ? 'border-teal-600 ring-1 ring-teal-600'
                                  : 'border-slate-200'
                              } ${
                                item.dark ? 'bg-slate-800 text-white' : 'bg-slate-50 text-slate-800'
                              }`}
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-bold text-slate-700 mb-2.5">
                          Card Style &amp; Roundness
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { label: 'Sharp (6px)', cls: 'rounded-md' },
                            { label: 'Rounded (16px)', cls: 'rounded-2xl' },
                            { label: 'Pill (24px)', cls: 'rounded-3xl' },
                          ].map((r) => (
                            <button
                              key={r.label}
                              onClick={() => setStudioRadius(r.cls)}
                              className={`py-2 px-2.5 rounded-xl border text-[11px] font-bold cursor-pointer transition ${
                                studioRadius === r.cls
                                  ? 'bg-teal-700 text-white border-teal-700'
                                  : 'bg-white text-slate-600 border-slate-200'
                              }`}
                            >
                              {r.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 pt-1">
                        <button
                          onClick={() => {
                            if (points < 600) {
                              alert('You need 600 pts to save a custom theme!');
                              return;
                            }
                            setPoints((p) => p - 600);
                            setThemeColor(studioAccent);
                            setCanvasBg(studioCanvasBg);
                            setCardRadiusClass(studioRadius);
                            alert('Custom theme saved and applied! (-600 pts)');
                          }}
                          style={{ backgroundColor: themeColor }}
                          className="flex-1 py-2.5 rounded-xl text-white font-bold text-xs cursor-pointer hover:opacity-90"
                        >
                          Save &amp; Apply (600 pts)
                        </button>
                        <button
                          onClick={() => {
                            setStudioAccent('#2F6F6D');
                            setStudioCanvasBg('#F4F8F8');
                            setStudioRadius('rounded-2xl');
                            setThemeColor('#2F6F6D');
                            setCanvasBg('#F4F8F8');
                            setCardRadiusClass('rounded-2xl');
                          }}
                          className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                        >
                          Reset
                        </button>
                      </div>
                    </div>

                    {/* LIVE PREVIEW Real-time */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-slate-400 uppercase">LIVE PREVIEW</span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 font-bold">
                          ● Real-time
                        </span>
                      </div>

                      <div
                        style={{ backgroundColor: studioCanvasBg }}
                        className="rounded-2xl border border-slate-200 overflow-hidden flex min-h-[210px] shadow-inner"
                      >
                        <div
                          style={{ backgroundColor: studioAccent }}
                          className="w-24 p-3 text-white flex flex-col gap-2 shrink-0"
                        >
                          <span className="text-[10px] font-extrabold tracking-tight">
                            4STHECASE
                          </span>
                          <span className="text-[9px] bg-white/20 px-2 py-1 rounded-md font-bold">
                            Dashboard
                          </span>
                          <span className="text-[9px] text-white/75 px-2">Vocabulary</span>
                          <span className="text-[9px] text-white/75 px-2">Games</span>
                        </div>

                        <div className="flex-1 p-3.5 space-y-2.5">
                          <p
                            className={`text-[10px] font-extrabold ${
                              studioCanvasBg === '#1E293B' ? 'text-white' : 'text-slate-800'
                            }`}
                          >
                            WELCOME BACK
                          </p>
                          <div className="grid grid-cols-2 gap-2">
                            <div className={`bg-white p-2.5 ${studioRadius} shadow-2xs`}>
                              <p className="text-[9px] font-bold text-slate-700">Daily Tasks</p>
                              <div className="h-1.5 w-full bg-slate-100 rounded-full mt-1.5 overflow-hidden">
                                <div
                                  style={{ backgroundColor: studioAccent }}
                                  className="h-full w-3/4"
                                ></div>
                              </div>
                            </div>
                            <div className={`bg-white p-2.5 ${studioRadius} shadow-2xs`}>
                              <p className="text-[9px] font-bold text-slate-700">
                                Current Streak 🔥
                              </p>
                              <p className="text-xs font-extrabold text-teal-700 mt-1">
                                {currentStreakCount} Days
                              </p>
                            </div>
                          </div>
                          <div className={`bg-white p-2.5 ${studioRadius} shadow-2xs`}>
                            <p className="text-[9px] font-bold text-slate-700">Recently Studied</p>
                            <span className="inline-block mt-1 px-2 py-0.5 rounded bg-teal-50 text-teal-700 text-[9px] font-semibold">
                              Phrasal Verbs
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>

        {/* ==========================================
            MODALS
        ========================================== */}
        {/* Modal Help Center */}
        {showHelpCenterModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-6 max-w-md w-full relative shadow-2xl space-y-4">
              <button
                onClick={() => setShowHelpCenterModal(false)}
                className="absolute top-5 right-5 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-lg font-extrabold text-slate-900">
                🛠️ {isVI ? 'Trung tâm hỗ trợ kỹ thuật' : 'Help Center • Technical Support'}
              </h3>
              <p className="text-xs text-slate-500">
                {isVI
                  ? 'Nếu gặp sự cố trong quá trình sử dụng, vui lòng liên hệ trực tiếp kỹ thuật viên:'
                  : 'For technical support or assistance, please contact our technicians:'}
              </p>

              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-100 flex items-center justify-between">
                  <div>
                    <p className="font-extrabold text-sm text-slate-900">Nguyễn Đức Phúc</p>
                    <p className="text-xs text-teal-700 font-bold mt-0.5">0866546387</p>
                  </div>
                  <a
                    href="tel:0866546387"
                    style={{ backgroundColor: themeColor }}
                    className="p-2.5 rounded-xl text-white hover:opacity-90"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                </div>

                <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-100 flex items-center justify-between">
                  <div>
                    <p className="font-extrabold text-sm text-slate-900">Nguyễn Thị Minh Thư</p>
                    <p className="text-xs text-sky-700 font-bold mt-0.5">0978476553</p>
                  </div>
                  <a
                    href="tel:0978476553"
                    className="p-2.5 rounded-xl bg-sky-600 text-white hover:opacity-90"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Modal chọn bộ chủ đề trước khi bắt đầu chơi Game */}
        {pendingGameMode && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-6 max-w-md w-full relative shadow-2xl space-y-3">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-base font-extrabold text-slate-900">
                  {isVI ? 'Chọn bộ chủ đề từ vựng' : 'Select a Vocabulary Topic'}
                </h3>
                <button
                  onClick={() => setPendingGameMode(null)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-xs text-slate-400 mb-2">
                {isVI
                  ? 'Chọn chủ đề bạn muốn luyện tập trước:'
                  : 'Choose which of your topics you want to practice first:'}
              </p>
              <div className="space-y-2.5 max-h-72 overflow-y-auto">
                {courses.map((c) => {
                  const ownedCnt = c.words.filter((w) => w.owned).length;
                  const pct = Math.round((ownedCnt / Math.max(1, c.words.length)) * 100);
                  return (
                    <button
                      key={c.id}
                      onClick={() => startSelectedGameWithCourse(c.id)}
                      className="w-full p-4 rounded-2xl border border-slate-200 hover:border-teal-600 hover:bg-teal-50/40 text-left flex items-center justify-between transition cursor-pointer"
                    >
                      <div>
                        <h4 className="font-extrabold text-sm text-slate-900">📘 {c.title}</h4>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {c.words.length} words • {pct}% mastered
                        </p>
                      </div>
                      <span className="text-teal-700 font-bold text-xs">Start →</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Modal xác nhận thêm bộ từ mẫu từ Community */}
        {communityConfirmTopic && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-6 max-w-md w-full relative shadow-2xl space-y-4 text-center">
              <span className="text-4xl block">{communityConfirmTopic.icon}</span>
              <h3 className="text-lg font-extrabold text-slate-900">
                Add "{communityConfirmTopic.title}" to your vocabulary?
              </h3>
              <p className="text-xs text-slate-500">
                This topic includes {communityConfirmTopic.words.length} sample English phrases
                with full meanings, parts of speech, and examples.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => setCommunityConfirmTopic(null)}
                  className="py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
                >
                  {isVI ? 'Hủy' : 'Cancel'}
                </button>
                <button
                  onClick={handleConfirmAddCommunityTopic}
                  style={{ backgroundColor: themeColor }}
                  className="py-2.5 rounded-xl text-white text-xs font-bold cursor-pointer"
                >
                  {isVI ? 'Có, thêm chủ đề này' : 'Yes, Add Topic'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal Add Vocabulary */}
        {addModalStep && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-6 max-w-md w-full relative shadow-2xl">
              <button
                onClick={() => {
                  setAddModalStep(null);
                  setImportError('');
                }}
                className="absolute top-5 right-5 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>

              {addModalStep === 'choose' && (
                <div>
                  <h3 className="text-lg font-extrabold mb-1">
                    {isVI ? 'Thêm từ vựng mới' : 'Add Vocabulary'}
                  </h3>
                  <p className="text-xs text-slate-400 mb-5">
                    {isVI
                      ? 'Chỉ cần đưa từ tiếng Anh vào, hệ thống tự bổ sung Part of Speech, Meaning và Example!'
                      : 'Just provide English words—we automatically fill in Part of Speech, Meaning, and Examples!'}
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-4 rounded-2xl bg-purple-50 text-center">
                      <h4 className="font-bold text-sm mb-1">
                        {isVI ? 'Nhập thủ công' : 'Add Manually'}
                      </h4>
                      <p className="text-[11px] text-slate-500 mb-3">Type an English word</p>
                      <button
                        onClick={() => setAddModalStep('manual')}
                        className="w-full py-2 rounded-xl bg-purple-500 text-white text-xs font-bold cursor-pointer"
                      >
                        + Add Word
                      </button>
                    </div>
                    <div className="p-4 rounded-2xl bg-blue-50 text-center">
                      <h4 className="font-bold text-sm mb-1">
                        {isVI ? 'Tải file CSV / Excel' : 'Import CSV / Excel'}
                      </h4>
                      <p className="text-[11px] text-slate-500 mb-3">.csv, .xlsx, .xls only</p>
                      <button
                        onClick={() => {
                          setImportError('');
                          setAddModalStep('import');
                        }}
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
                    placeholder="Topic name (e.g. Daily Communication)"
                    value={newWordForm.courseName}
                    onChange={(e) => setNewWordForm({ ...newWordForm, courseName: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-teal-300 bg-teal-50/30 text-sm"
                  />
                  <input
                    required
                    placeholder="English Word (e.g. carry out)"
                    value={newWordForm.word}
                    onChange={(e) => setNewWordForm({ ...newWordForm, word: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                  <input
                    placeholder="Part of speech (Optional - auto-filled)"
                    value={newWordForm.pos}
                    onChange={(e) => setNewWordForm({ ...newWordForm, pos: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                  <input
                    placeholder="Meaning (Optional - auto-filled)"
                    value={newWordForm.meaning}
                    onChange={(e) => setNewWordForm({ ...newWordForm, meaning: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                  <input
                    placeholder="Example (Optional - auto-filled)"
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
                  <h3 className="text-lg font-extrabold">
                    {isVI ? 'Tải lên file CSV / Excel' : 'Import CSV / Excel File'}
                  </h3>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {isVI
                        ? 'Tên chủ đề (Không được trùng tên cũ)'
                        : 'Topic Name (Must be unique)'}
                    </label>
                    <input
                      type="text"
                      placeholder={
                        isVI
                          ? 'Ví dụ: Business English (để trống sẽ lấy tên file)'
                          : 'e.g. Business English (defaults to file name)'
                      }
                      value={importCourseName}
                      onChange={(e) => {
                        setImportCourseName(e.target.value);
                        setImportError('');
                      }}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="border-2 border-dashed border-blue-300 rounded-2xl p-5 bg-blue-50/40 text-center">
                    <Upload className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <p className="text-xs font-bold mb-1">
                      {isVI
                        ? 'Chỉ chọn file CSV (.csv) hoặc Excel (.xlsx, .xls)'
                        : 'Select a CSV (.csv) or Excel (.xlsx, .xls) file only'}
                    </p>
                    <p className="text-[11px] text-slate-500 mb-3">
                      {isVI
                        ? 'Hệ thống sẽ tự động điền loại từ, nghĩa và ví dụ!'
                        : 'Part of speech, meaning & examples are generated automatically!'}
                    </p>
                    <input
                      type="file"
                      accept=".csv,.xlsx,.xls,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
                      onChange={handleFileUpload}
                      className="text-xs max-w-full cursor-pointer"
                    />
                  </div>

                  {importError && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-bold">
                      ⚠️ {importError}
                    </div>
                  )}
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

        {/* Modal System Settings: Giọng Anh (Nam/Nữ) & Giọng Mỹ (Nam/Nữ) */}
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

              <h3 className="text-lg font-extrabold">
                ⚙️ {isVI ? 'Cài đặt hệ thống' : 'System Settings'}
              </h3>

              <div className="space-y-4 text-sm">
                {/* Chọn Giọng Anh (Nam / Nữ) & Giọng Mỹ (Nam / Nữ) */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-xs sm:text-sm">
                      {isVI ? 'Giọng đọc phát âm chuẩn' : 'Voice Accent & Gender'}
                    </span>
                    <button
                      onClick={() =>
                        speakWord('Hello! Welcome to 4sTheCase English learning platform.')
                      }
                      className="px-3 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-700 text-xs font-bold cursor-pointer"
                    >
                      ▶ {isVI ? 'Nghe thử' : 'Test Voice'}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {/* Cột Giọng Anh (UK) */}
                    <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                      <p className="text-[11px] font-extrabold text-slate-600 text-center">
                        🇬🇧 {isVI ? 'Giọng Anh (UK)' : 'English (UK)'}
                      </p>
                      <button
                        type="button"
                        onClick={() => setVoiceOption('en-GB-female')}
                        className={`w-full py-1.5 px-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                          voiceOption === 'en-GB-female'
                            ? 'bg-teal-700 text-white shadow-xs'
                            : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        👩 {isVI ? 'Nữ (Female)' : 'Female'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setVoiceOption('en-GB-male')}
                        className={`w-full py-1.5 px-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                          voiceOption === 'en-GB-male'
                            ? 'bg-teal-700 text-white shadow-xs'
                            : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        👨 {isVI ? 'Nam (Male)' : 'Male'}
                      </button>
                    </div>

                    {/* Cột Giọng Mỹ (US) */}
                    <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                      <p className="text-[11px] font-extrabold text-slate-600 text-center">
                        🇺🇸 {isVI ? 'Giọng Mỹ (US)' : 'English (US)'}
                      </p>
                      <button
                        type="button"
                        onClick={() => setVoiceOption('en-US-female')}
                        className={`w-full py-1.5 px-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                          voiceOption === 'en-US-female'
                            ? 'bg-teal-700 text-white shadow-xs'
                            : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        👩 {isVI ? 'Nữ (Female)' : 'Female'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setVoiceOption('en-US-male')}
                        className={`w-full py-1.5 px-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                          voiceOption === 'en-US-male'
                            ? 'bg-teal-700 text-white shadow-xs'
                            : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        👨 {isVI ? 'Nam (Male)' : 'Male'}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-xs sm:text-sm">
                    {isVI ? 'Ngôn ngữ hiển thị' : 'Display Language'}
                  </span>
                  <select
                    value={displayLang}
                    onChange={(e) => setDisplayLang(e.target.value)}
                    className="border rounded-lg px-2.5 py-1.5 text-xs font-semibold"
                  >
                    <option value="en">🇺🇸 English</option>
                    <option value="vi">🇻🇳 Việt Nam</option>
                  </select>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="font-semibold text-xs sm:text-sm block">
                      {isVI ? 'Âm thanh & Giọng đọc' : 'Background Audio'}
                    </span>
                    <span className="text-xs text-teal-700 font-bold">
                      {isVI ? 'Âm lượng' : 'Volume'}: {bgMusicOn ? `${volume}%` : 'Muted'}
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
                  <p className="text-xs sm:text-sm font-bold text-red-700">
                    {isVI ? 'Xóa tài khoản' : 'Delete Account'}
                  </p>
                  <p className="text-[10px] text-red-500">
                    {isVI
                      ? 'Xóa vĩnh viễn kho từ vựng & chuỗi Streak'
                      : 'Permanently erase phrases & streak'}
                  </p>
                </div>
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="px-3.5 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold cursor-pointer"
                >
                  {isVI ? 'Xóa' : 'Delete'}
                </button>
              </div>

              {showDeleteConfirm && (
                <div className="p-4 rounded-2xl bg-slate-900 text-white text-xs space-y-3">
                  <p className="font-bold text-amber-400">
                    ⚠️ {isVI ? 'Xác nhận xóa tài khoản?' : 'Confirm Account Deletion?'}
                  </p>
                  <p>
                    {isVI
                      ? 'Toàn bộ kho từ vựng, chuỗi Streak và tiến độ học tập sẽ bị xóa vĩnh viễn.'
                      : 'All your vocabulary, streak, and learning progress will be permanently deleted.'}
                  </p>
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setShowDeleteConfirm(false)}
                      className="px-3 py-1.5 rounded-lg bg-slate-700 cursor-pointer"
                    >
                      {isVI ? 'Hủy bỏ' : 'Cancel'}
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
                      className="px-3 py-1.5 rounded-lg bg-red-600 font-bold cursor-pointer"
                    >
                      {isVI ? 'Xóa vĩnh viễn' : 'Delete Permanently'}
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