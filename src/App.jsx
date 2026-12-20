import React, { useState, useEffect, useRef } from 'react';
import Sidebar from './components/Sidebar';
import {
  RefreshCw,
  Monitor,
  Smartphone,
  X,
  Volume2,
  Upload,
  Download,
  ArrowLeft,
  Trophy,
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
  Trash2,
  Search,
  Bookmark,
  MoreHorizontal,
  Settings as SettingsIcon,
  Play,
  FolderPlus,
  Folder,
  Edit3,
  Check,
  GraduationCap,
  Gauge,
} from 'lucide-react';

// Dữ liệu từ vựng mẫu trong Community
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
  'make up for': {
    pos: 'Phrasal verb',
    meaning: 'compensate for something lost or missed',
    example: 'Nothing can make up for the loss of a close friend.',
  },
  'take advantage of': {
    pos: 'Collocation',
    meaning: 'make good use of an opportunity',
    example: 'Students should take advantage of free online resources.',
  },
  'pay attention to': {
    pos: 'Collocation',
    meaning: 'watch, listen to, or think about something carefully',
    example: 'Please pay attention to the pronunciation of linked words.',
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

// Hàm xáo trộn Fisher-Yates chuẩn để mỗi lần chơi lại trình tự hoàn toàn khác nhau
function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Bộ giải nén & đọc file Excel (.xlsx) thuần JavaScript (Không cần thư viện ngoài)
async function parseXlsxRows7Cols(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer);
  const view = new DataView(arrayBuffer);

  let eocdOffset = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65558); i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) return [];

  const cdOffset = view.getUint32(eocdOffset + 16, true);
  const totalEntries = view.getUint16(eocdOffset + 10, true);
  const decoder = new TextDecoder('utf-8');
  const entries = {};

  let ptr = cdOffset;
  for (let idx = 0; idx < totalEntries; idx++) {
    if (view.getUint32(ptr, true) !== 0x02014b50) break;
    const method = view.getUint16(ptr + 10, true);
    const compSize = view.getUint32(ptr + 20, true);
    const nameLen = view.getUint16(ptr + 28, true);
    const extraLen = view.getUint16(ptr + 30, true);
    const commentLen = view.getUint16(ptr + 32, true);
    const localHeaderOffset = view.getUint32(ptr + 42, true);

    const fileName = decoder.decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen));
    ptr += 46 + nameLen + extraLen + commentLen;

    if (
      fileName === 'xl/sharedStrings.xml' ||
      fileName.startsWith('xl/worksheets/sheet')
    ) {
      const lhNameLen = view.getUint16(localHeaderOffset + 26, true);
      const lhExtraLen = view.getUint16(localHeaderOffset + 28, true);
      const dataStart = localHeaderOffset + 30 + lhNameLen + lhExtraLen;
      const compData = bytes.subarray(dataStart, dataStart + compSize);

      if (method === 0) {
        entries[fileName] = decoder.decode(compData);
      } else if (method === 8 && typeof DecompressionStream !== 'undefined') {
        const ds = new DecompressionStream('deflate-raw');
        const writer = ds.writable.getWriter();
        writer.write(compData);
        writer.close();
        const decompressedBuf = await new Response(ds.readable).arrayBuffer();
        entries[fileName] = decoder.decode(decompressedBuf);
      }
    }
  }

  const sheetKey = Object.keys(entries)
    .filter((k) => k.startsWith('xl/worksheets/sheet'))
    .sort()[0];
  if (!sheetKey) return [];

  const xmlParser = new DOMParser();

  const sharedStrings = [];
  if (entries['xl/sharedStrings.xml']) {
    const ssDoc = xmlParser.parseFromString(entries['xl/sharedStrings.xml'], 'application/xml');
    const siNodes = ssDoc.getElementsByTagName('si');
    for (let i = 0; i < siNodes.length; i++) {
      const tNodes = siNodes[i].getElementsByTagName('t');
      let combined = '';
      for (let j = 0; j < tNodes.length; j++) {
        combined += tNodes[j].textContent || '';
      }
      sharedStrings.push(combined);
    }
  }

  const sheetDoc = xmlParser.parseFromString(entries[sheetKey], 'application/xml');
  const rowNodes = sheetDoc.getElementsByTagName('row');
  const parsedRows = [];

  const colLettersToIndex = (letters) => {
    let col = 0;
    for (let i = 0; i < letters.length; i++) {
      col = col * 26 + (letters.charCodeAt(i) - 64);
    }
    return col - 1;
  };

  for (let r = 0; r < rowNodes.length; r++) {
    const rowArr = ['', '', '', '', '', '', ''];
    const cNodes = rowNodes[r].getElementsByTagName('c');
    for (let c = 0; c < cNodes.length; c++) {
      const cell = cNodes[c];
      const ref = cell.getAttribute('r') || '';
      const colMatch = ref.match(/^[A-Z]+/);
      const colIdx = colMatch ? colLettersToIndex(colMatch[0]) : c;
      if (colIdx < 0 || colIdx > 6) continue;

      const cellType = cell.getAttribute('t');
      let val = '';
      if (cellType === 'inlineStr') {
        const tNodes = cell.getElementsByTagName('t');
        for (let k = 0; k < tNodes.length; k++) {
          val += tNodes[k].textContent || '';
        }
      } else {
        const vNode = cell.getElementsByTagName('v')[0];
        const rawVal = vNode ? vNode.textContent || '' : '';
        if (cellType === 's') {
          val = sharedStrings[Number(rawVal)] ?? '';
        } else {
          val = rawVal;
        }
      }
      rowArr[colIdx] = val.trim();
    }
    if (rowArr.some(Boolean)) {
      parsedRows.push(rowArr);
    }
  }

  return parsedRows;
}

function enrichWordDetails(
  rawWord1,
  raWWord2 = '',
  customPron = '',
  customMeaning = '',
  customPos = '',
  customCategory = '',
  customExample = ''
) {
  const w1 = (rawWord1 || '').trim();
  const w2 = (raWWord2 || '').trim();
  const combinedWord = [w1, w2].filter(Boolean).join(' ').trim();
  const key = combinedWord.toLowerCase();
  const dictMatch = AUTO_DICTIONARY[key];

  const inferredPos =
    (customPos || '').trim() ||
    dictMatch?.pos ||
    (w2 ? 'Phrasal verb / Collocation' : 'Vocabulary');

  const inferredCategory =
    (customCategory || '').trim() ||
    (w2 ? 'Collocation / Phrasal verb' : 'Vocabulary');

  const inferredMeaning =
    (customMeaning || '').trim() ||
    dictMatch?.meaning ||
    `Definition and usage of "${combinedWord}"`;

  const inferredExample =
    (customExample || '').trim() ||
    dictMatch?.example ||
    `We often use "${combinedWord}" in daily English conversations.`;

  const inferredPron = (customPron || '').trim() || `/${combinedWord}/`;

  return {
    id: Date.now() + Math.random(),
    word: combinedWord,
    word1: w1,
    word2: w2,
    pronunciation: inferredPron,
    meaning: inferredMeaning,
    pos: inferredPos,
    category: inferredCategory,
    example: inferredExample,
    owned: false,
  };
}

function getLocalDateStr(dateObj = new Date()) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function calculateDayDiff(prevDateStr, currentDateStr) {
  if (!prevDateStr) return 0;
  const [py, pm, pd] = prevDateStr.split('-').map(Number);
  const [cy, cm, cd] = currentDateStr.split('-').map(Number);
  const prev = new Date(py, pm - 1, pd);
  const curr = new Date(cy, cm - 1, cd);
  return Math.round((curr - prev) / (1000 * 60 * 60 * 24));
}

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

const VOICE_PROFILES = {
  'en-GB-female': {
    lang: 'en-GB',
    gender: 'female',
    neuralVoice: 'en-GB-SoniaNeural',
    preferredNames: ['Sonia', 'Libby', 'Google UK English Female', 'Hazel', 'Serena'],
    pitch: 1.05,
  },
  'en-GB-male': {
    lang: 'en-GB',
    gender: 'male',
    neuralVoice: 'en-GB-RyanNeural',
    preferredNames: ['Ryan', 'Thomas', 'Google UK English Male', 'George', 'Daniel'],
    pitch: 0.9,
  },
  'en-US-female': {
    lang: 'en-US',
    gender: 'female',
    neuralVoice: 'en-US-AriaNeural',
    preferredNames: ['Aria', 'Jenny', 'Google US English', 'Zira', 'Samantha'],
    pitch: 1.05,
  },
  'en-US-male': {
    lang: 'en-US',
    gender: 'male',
    neuralVoice: 'en-US-GuyNeural',
    preferredNames: ['Guy', 'Christopher', 'Davis', 'Mark', 'David', 'Alex'],
    pitch: 0.9,
  },
};

const PLAYBACK_SPEED_OPTIONS = [0.5, 0.75, 1.0, 1.25, 1.5];

const CEFR_LEVEL_OPTIONS = [
  {
    code: 'A1',
    label: 'A1 - Beginner: TOEFL 0 - 31, IELTS 0-3.5, TOEIC 0-400',
  },
  {
    code: 'A2',
    label: 'A2 - Elementary: TOEFL 32 - 45, IELTS 3.5-4.0, TOEIC 405 - 600',
  },
  {
    code: 'B1',
    label: 'B1 - Intermediate: TOEFL 46-59, IELTS 4.0 - 5.0, TOEIC 785 - 900',
  },
  {
    code: 'B2',
    label: 'B2 - Upper Intermediate: TOEFL 60 - 78, IELTS 5.5 - 6.0, TOEIC 705 - 780',
  },
  {
    code: 'C1',
    label: 'C1 - Advanced: TOEFL 79-93, IELTS 6.5-7.5, TOEIC 785 - 900',
  },
  {
    code: 'C2',
    label: 'C2 - Proficient: TOEFL 94-120, IELTS 8.0 - 9.0, TOEIC 905 - 990',
  },
];

const PART_OF_SPEECH_OPTIONS = [
  'Noun',
  'Verb',
  'Adjective',
  'Adverb',
  'Phrasal verb',
  'Phrase / Idiom',
  'Collocation',
  'Preposition',
  'Conjunction',
];

export default function App() {
  // 1. QUẢN LÝ TÀI KHOẢN (LƯU EMAIL + HỌ VÀ TÊN + ĐỒNG BỘ MÃ CLOUD)
  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const saved = localStorage.getItem('4s_registered_users_v2');
    return saved ? JSON.parse(saved) : [];
  });
  const [currentUserEmail, setCurrentUserEmail] = useState(() => {
    return localStorage.getItem('4s_current_user') || '';
  });
  const [currentUserFullName, setCurrentUserFullName] = useState(() => {
    return localStorage.getItem('4s_current_user_name') || '';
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
  const [fullNameInput, setFullNameInput] = useState('');
  const [authError, setAuthError] = useState('');

  // Điều hướng & UI states
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLandingFlipped, setIsLandingFlipped] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [editNameInput, setEditNameInput] = useState('');
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showHelpCenterModal, setShowHelpCenterModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Chuông thông báo (Nhắc học hằng ngày + Lời mời lớp học)
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [classesList, setClassesList] = useState([]);
  const [newClassName, setNewClassName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteClassTarget, setInviteClassTarget] = useState('');
  const [joinClassCode, setJoinClassCode] = useState('');

  // Settings: Giọng đọc, Tốc độ phát, Ngôn ngữ, Âm lượng
  const [voiceOption, setVoiceOption] = useState(() => {
    return localStorage.getItem('4s_voice_option') || 'en-GB-female';
  });
  const [speechRate, setSpeechRate] = useState(() => {
    const savedRate = localStorage.getItem('4s_speech_rate');
    return savedRate !== null ? Number(savedRate) : 1.0;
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

  useEffect(() => {
    localStorage.setItem('4s_speech_rate', String(speechRate));
  }, [speechRate]);

  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) setAvailableVoices(voices);
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  // Theme Shop & Custom Theme Studio
  const [themeColor, setThemeColor] = useState('#2F6F6D');
  const [canvasBg, setCanvasBg] = useState('#F4F8F8');
  const [cardRadiusClass, setCardRadiusClass] = useState('rounded-2xl');
  const [points, setPoints] = useState(1250);

  const [studioAccent, setStudioAccent] = useState('#2F6F6D');
  const [studioCanvasBg, setStudioCanvasBg] = useState('#F4F8F8');
  const [studioRadius, setStudioRadius] = useState('rounded-2xl');

  // Trình độ tiếng Anh hiện tại & Mục tiêu (Onboarding sau đăng nhập)
  const [userLevel, setUserLevel] = useState('');
  const [userTargetLevel, setUserTargetLevel] = useState('');
  const [showOnboardingModal, setShowOnboardingModal] = useState(false);
  const [onboardingCurrentInput, setOnboardingCurrentInput] = useState('B1');
  const [onboardingTargetInput, setOnboardingTargetInput] = useState('B2');

  // Daily Tasks trên Dashboard
  const [dailyTasks, setDailyTasks] = useState([
    { id: 'task-1', text: 'Learn 10 new words', textVi: 'Học 10 từ vựng mới', done: true },
    { id: 'task-2', text: 'Play 1 vocabulary game', textVi: 'Chơi 1 trò chơi từ vựng', done: false },
    { id: 'task-3', text: 'Review 5 difficult words', textVi: 'Ôn lại 5 từ khó', done: false },
  ]);

  // Khóa học, Thư mục (Folders) & Theo dõi ngày học
  const [courses, setCourses] = useState([]);
  const [folders, setFolders] = useState([]);
  // 'all-folders' = hiển thị các Folder + các Voca ngoài; 'all-courses' = tất cả các file Voca
  const [vocabFilterTab, setVocabFilterTab] = useState('all-folders');
  const [selectedFolderId, setSelectedFolderId] = useState(null);
  const [selectedVocaIds, setSelectedVocaIds] = useState([]);
  const [showAddFolderModal, setShowAddFolderModal] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [vocabSearchQuery, setVocabSearchQuery] = useState('');
  const [recentWordSearchQuery, setRecentWordSearchQuery] = useState('');
  const [openMenuCourseId, setOpenMenuCourseId] = useState(null);
  const [renameCourseTarget, setRenameCourseTarget] = useState(null);
  const [renameCourseInput, setRenameCourseInput] = useState('');
  const [moveFolderTargetCourse, setMoveFolderTargetCourse] = useState(null);
  const [gameSelectCourseModal, setGameSelectCourseModal] = useState(null);

  const [loginHistoryDates, setLoginHistoryDates] = useState([]);
  const [weeklyMinutes, setWeeklyMinutes] = useState([0, 0, 0, 0, 0, 0, 0]);
  const [recentSessions, setRecentSessions] = useState([]);

  // Khởi tạo dữ liệu & Sinh thông báo nhắc học hằng ngày theo Họ Tên người dùng
  useEffect(() => {
    if (!currentUserEmail) return;

    const savedLevel = localStorage.getItem(`4s_level_${currentUserEmail}`) || '';
    const savedTarget = localStorage.getItem(`4s_target_${currentUserEmail}`) || '';
    setUserLevel(savedLevel);
    setUserTargetLevel(savedTarget);
    if (!savedLevel) {
      setOnboardingCurrentInput('B1');
      setOnboardingTargetInput('B2');
      setShowOnboardingModal(true);
    } else {
      setShowOnboardingModal(false);
    }

    const savedCourses = localStorage.getItem(`4s_courses_${currentUserEmail}`);
    setCourses(savedCourses ? JSON.parse(savedCourses) : []);

    const savedFolders = localStorage.getItem(`4s_folders_${currentUserEmail}`);
    setFolders(savedFolders ? JSON.parse(savedFolders) : []);

    const todayKey = getLocalDateStr();
    const savedTasks = localStorage.getItem(`4s_daily_tasks_${currentUserEmail}_${todayKey}`);
    if (savedTasks) {
      setDailyTasks(JSON.parse(savedTasks));
    } else {
      setDailyTasks([
        { id: 'task-1', text: 'Learn 10 new words', textVi: 'Học 10 từ vựng mới', done: false },
        { id: 'task-2', text: 'Play 1 vocabulary game', textVi: 'Chơi 1 trò chơi từ vựng', done: false },
        { id: 'task-3', text: 'Review 5 difficult words', textVi: 'Ôn lại 5 từ khó', done: false },
      ]);
    }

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

    const displayName =
      currentUserFullName ||
      localStorage.getItem('4s_current_user_name') ||
      currentUserEmail.split('@')[0];

    const lastReminderDate = localStorage.getItem(`4s_last_reminder_${currentUserEmail}`);
    const prevVisitDate = savedDates.length > 0 ? savedDates[savedDates.length - 1] : null;

    const allNotifs = JSON.parse(localStorage.getItem('4s_global_notifications') || '[]');
    let userNotifs = allNotifs.filter((n) => n.toEmail === currentUserEmail);

    if (lastReminderDate !== todayStr) {
      const gapDays = calculateDayDiff(prevVisitDate, todayStr);
      let reminderText = '';

      if (!prevVisitDate || gapDays === 0) {
        reminderText = `Chào mừng ${displayName} đến với 4sTheCase! Hôm nay hãy bắt đầu thêm chủ đề từ vựng đầu tiên nhé ✨`;
      } else if (gapDays === 1) {
        reminderText = `Chào ${displayName}! Hôm qua bạn học rất chăm chỉ, hôm nay tiếp tục giữ vững chuỗi Streak nhé 🔥`;
      } else {
        reminderText = `${displayName} ơi, nhớ bạn quá! Đã ${gapDays} ngày rồi bạn chưa vào ôn tập cụm từ mới, dành 5 phút học ngay nhé 💙`;
      }

      const dailyNotif = {
        id: Date.now() + 99,
        type: 'daily_reminder',
        toEmail: currentUserEmail,
        message: reminderText,
        read: false,
        time: 'Hôm nay',
      };

      const updatedAllNotifs = [dailyNotif, ...allNotifs];
      localStorage.setItem('4s_global_notifications', JSON.stringify(updatedAllNotifs));
      localStorage.setItem(`4s_last_reminder_${currentUserEmail}`, todayStr);
      userNotifs = [dailyNotif, ...userNotifs];
    }

    setNotifications(userNotifs);

    const savedMins = JSON.parse(
      localStorage.getItem(`4s_weekly_mins_${currentUserEmail}`) || '[0,0,0,0,0,0,0]'
    );
    setWeeklyMinutes(savedMins);
  }, [currentUserEmail, currentUserFullName]);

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

  const saveFoldersToStorage = (updatedFolders) => {
    setFolders(updatedFolders);
    if (currentUserEmail) {
      localStorage.setItem(`4s_folders_${currentUserEmail}`, JSON.stringify(updatedFolders));
    }
  };

  const toggleDailyTask = (taskId) => {
    setDailyTasks((prev) => {
      const next = prev.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t));
      if (currentUserEmail) {
        const todayKey = getLocalDateStr();
        localStorage.setItem(`4s_daily_tasks_${currentUserEmail}_${todayKey}`, JSON.stringify(next));
      }
      return next;
    });
  };

  const formatAutoVocaName = (existingList, customName = '') => {
    const levelTag = (userLevel || 'B1').toUpperCase();
    const nextIndex = existingList.length + 1;
    const baseTag = `Voca_U${nextIndex}_${levelTag}`;
    if (!customName || !customName.trim()) {
      return baseTag;
    }
    const clean = customName.trim();
    if (/^Voca_U\d+_/i.test(clean)) return clean;
    return `${baseTag} - ${clean}`;
  };

  // Vocabulary sub-views & modals
  const [vocabView, setVocabView] = useState('main');
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [addModalStep, setAddModalStep] = useState(null);
  const [communityConfirmTopic, setCommunityConfirmTopic] = useState(null);
  const [communityError, setCommunityError] = useState('');

  // Modal xác nhận XÓA CHỦ ĐỀ
  const [courseToDelete, setCourseToDelete] = useState(null);
  const longPressTimerRef = useRef(null);

  const [newWordForm, setNewWordForm] = useState({
    courseName: '',
    customListName: '',
    word: '',
    word2: '',
    pronunciation: '',
    quickWordsList: '',
    meaning: '',
    pos: '',
    expressions: '',
    example: '',
  });
  const [importCourseName, setImportCourseName] = useState('');
  const [importError, setImportError] = useState('');

  // Games states: Hỗ trợ chơi theo Folder (trộn tất cả từ trong Folder) HOẶC chơi 1 Voca lẻ
  const [pendingGameMode, setPendingGameMode] = useState(null);
  const [activeGameScope, setActiveGameScope] = useState(null); // { type: 'folder' | 'course' | 'all', id, title }
  const [activeGameWords, setActiveGameWords] = useState([]); // Mảng từ đã được xáo trộn
  const [activeGameMode, setActiveGameMode] = useState(null);
  const [sessionStartTime, setSessionStartTime] = useState(null);
  const [sessionSummary, setSessionSummary] = useState(null);

  const [cardIndex, setCardIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [sessionUnmastered, setSessionUnmastered] = useState([]);
  const [sessionMasteredIds, setSessionMasteredIds] = useState([]);

  const [matchBatchIndex, setMatchBatchIndex] = useState(0);
  const [selectedVerbId, setSelectedVerbId] = useState(null);
  const [selectedPrepId, setSelectedPrepId] = useState(null);
  const [wrongHighlightIds, setWrongHighlightIds] = useState([]);
  const [matchedRowIds, setMatchedRowIds] = useState([]);

  const [gameQuestionIndex, setGameQuestionIndex] = useState(0);
  const [userTypedAnswer, setUserTypedAnswer] = useState('');
  const [answerFeedback, setAnswerFeedback] = useState(null);

  const allUserWords = courses.flatMap((c) => c.words);
  const masteredCount = allUserWords.filter((w) => w.owned).length;
  const currentStreakCount = calculateConsecutiveStreak(loginHistoryDates);

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonthIndex = now.getMonth();
  const todayDayNum = now.getDate();
  const monthLabel = now.toLocaleString('en-US', { month: 'long', year: 'numeric' });
  const daysInCurrentMonth = new Date(currentYear, currentMonthIndex + 1, 0).getDate();
  const firstDayOffsetMonFirst = (new Date(currentYear, currentMonthIndex, 1).getDay() + 6) % 7;

  const chunkWordsIntoVocas = (wordList, chunkSize = 3) => {
    const chunks = [];
    for (let i = 0; i < wordList.length; i += chunkSize) {
      chunks.push(wordList.slice(i, i + chunkSize));
    }
    return chunks;
  };

  // Quản lý phát âm: Sửa lỗi nói 2 lần + Hoạt động ổn định trên cả Điện thoại (iOS/Android) & Máy tính
  const currentAudioRef = useRef(null);
  const speechRequestIdRef = useRef(0);
  const audioUnlockedRef = useRef(false);

  const unlockMobileAudio = () => {
    if (audioUnlockedRef.current) return;
    try {
      if ('speechSynthesis' in window) {
        const silentUtter = new SpeechSynthesisUtterance('');
        silentUtter.volume = 0;
        window.speechSynthesis.speak(silentUtter);
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        if (ctx.state === 'suspended') ctx.resume();
      }
      audioUnlockedRef.current = true;
    } catch (e) {
      // Ignore
    }
  };

  const stopAllSpeech = () => {
    speechRequestIdRef.current += 1;
    if (currentAudioRef.current) {
      try {
        currentAudioRef.current.onended = null;
        currentAudioRef.current.onerror = null;
        currentAudioRef.current.onplaying = null;
        currentAudioRef.current.pause();
        currentAudioRef.current.src = '';
      } catch (e) {
        // Ignore
      }
      currentAudioRef.current = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {
        // Ignore
      }
    }
  };

  const speakWord = (text, overrideRate = null) => {
    if (!text) return;
    unlockMobileAudio();
    stopAllSpeech();

    if (!bgMusicOn || volume === 0) return;

    const reqId = speechRequestIdRef.current;
    const effectiveRate = overrideRate !== null ? overrideRate : speechRate;
    const profile = VOICE_PROFILES[voiceOption] || VOICE_PROFILES['en-GB-female'];
    const targetVolume = Math.min(1, Math.max(0, volume / 100));

    let hasSpoken = false;
    const speakFallbackLocal = () => {
      if (hasSpoken || reqId !== speechRequestIdRef.current) return;
      hasSpoken = true;
      if (!('speechSynthesis' in window)) return;

      window.speechSynthesis.cancel();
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
        chosenVoice = regionVoices[0] || voices.find((v) => v.lang.toLowerCase().startsWith('en'));
      }

      if (chosenVoice) utterance.voice = chosenVoice;
      utterance.pitch = profile.pitch;
      utterance.rate = effectiveRate;
      utterance.volume = targetVolume;
      window.speechSynthesis.speak(utterance);
    };

    try {
      const ratePercent = Math.round((effectiveRate - 1) * 100);
      const rateParam = ratePercent >= 0 ? `+${ratePercent}%` : `${ratePercent}%`;
      const ttsUrl = `https://tts.travisvn.com/api/tts?text=${encodeURIComponent(
        text
      )}&voice=${encodeURIComponent(profile.neuralVoice)}&rate=${encodeURIComponent(rateParam)}`;

      const audio = new Audio();
      audio.preload = 'auto';
      audio.setAttribute('playsinline', 'true');
      audio.volume = targetVolume;
      audio.src = ttsUrl;
      currentAudioRef.current = audio;

      // Timeout dự phòng cho Safari/Mobile nếu server TTS chậm phản hồi
      const fallbackTimer = setTimeout(() => {
        if (!hasSpoken && audio.paused) {
          audio.onerror = null;
          audio.pause();
          speakFallbackLocal();
        }
      }, 1600);

      audio.onplaying = () => {
        hasSpoken = true;
        clearTimeout(fallbackTimer);
      };

      audio.onerror = () => {
        clearTimeout(fallbackTimer);
        speakFallbackLocal();
      };

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          clearTimeout(fallbackTimer);
          speakFallbackLocal();
        });
      }
    } catch (err) {
      speakFallbackLocal();
    }
  };

  // Đăng ký & Đăng nhập
  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = emailInput.trim().toLowerCase();
    const cleanName = fullNameInput.trim();
    if (!cleanEmail || !cleanName) return;

    if (registeredUsers.some((u) => u.email === cleanEmail)) {
      setAuthError('Email này đã được đăng ký rồi. Vui lòng chuyển sang Đăng nhập!');
      return;
    }
    const updated = [...registeredUsers, { email: cleanEmail, fullName: cleanName }];
    setRegisteredUsers(updated);
    localStorage.setItem('4s_registered_users_v2', JSON.stringify(updated));
    setAuthError('');
    alert(`Đăng ký thành công cho ${cleanName}! Bây giờ bạn có thể đăng nhập.`);
    setAuthModalMode('login');
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = emailInput.trim().toLowerCase();
    if (!cleanEmail) return;

    const foundUser = registeredUsers.find((u) => u.email === cleanEmail);

    if (!foundUser) {
      setAuthError('Email này chưa được đăng ký tài khoản!');
      return;
    }

    localStorage.setItem('4s_device_type', deviceType);
    setCurrentUserEmail(foundUser.email);
    setCurrentUserFullName(foundUser.fullName);
    localStorage.setItem('4s_current_user', foundUser.email);
    localStorage.setItem('4s_current_user_name', foundUser.fullName);

    const savedLvl = localStorage.getItem(`4s_level_${foundUser.email}`) || '';
    if (!savedLvl) {
      setOnboardingCurrentInput('B1');
      setOnboardingTargetInput('B2');
      setShowOnboardingModal(true);
    }
    setIsLoggedIn(true);

    setAuthModalMode(null);
    setAuthError('');
    setEmailInput('');
    setFullNameInput('');
  };

  // Tải về File mẫu gốc
  const handleDownloadTemplateCSV = () => {
    const csvHeader =
      'Word 1,Word 2,Pronunciation (IPA),Meaning (Vietnamese),Part of Speech,Category,Example Sentence\n';
    const csvSampleRows = [
      'take,medicine,/teɪk ˈmed.sən/,uống thuốc,verb,Collocation,"Kids often hate taking medicine because it tastes bitter"',
      'bring,up,/brɪŋ ʌp/,đề cập một chủ đề,phrasal verb,Phrasal verb,"She brought up the travel plan during lunch."',
      'pay,attention to,/peɪ əˈten.ʃən tuː/,chú ý tới,verb,Collocation,"Please pay attention to the linked sounds."',
    ].join('\n');

    const blob = new Blob(['\uFEFF' + csvHeader + csvSampleRows], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Word list template - Mẫu.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Thêm từ thủ công
  const handleSaveNewWord = (e) => {
    e.preventDefault();
    const singleWord = newWordForm.word.trim();
    const secondWord = (newWordForm.word2 || '').trim();
    const extraWordsRaw = newWordForm.quickWordsList
      .split(/\r?\n|,/)
      .map((w) => w.trim())
      .filter(Boolean);

    if (!singleWord && extraWordsRaw.length === 0) return;

    const wordsToAdd = [];

    if (singleWord) {
      const enriched = enrichWordDetails(
        singleWord,
        secondWord,
        newWordForm.pronunciation,
        newWordForm.meaning,
        newWordForm.pos,
        newWordForm.expressions || 'Vocabulary',
        newWordForm.example
      );
      if (newWordForm.expressions && newWordForm.expressions.trim()) {
        enriched.expressions = newWordForm.expressions.trim();
      }
      wordsToAdd.push(enriched);
    }

    extraWordsRaw.forEach((w) => {
      wordsToAdd.push(enrichWordDetails(w));
    });

    const rawSelection = newWordForm.courseName.trim();
    const customName = (newWordForm.customListName || '').trim();

    let existingIndex = -1;
    if (rawSelection === '__custom__') {
      if (customName) {
        existingIndex = courses.findIndex(
          (c) => c.title.toLowerCase() === customName.toLowerCase()
        );
      }
    } else if (rawSelection) {
      existingIndex = courses.findIndex(
        (c) =>
          String(c.id) === rawSelection ||
          c.title.toLowerCase() === rawSelection.toLowerCase()
      );
    }

    let updatedCourses;
    if (existingIndex >= 0) {
      updatedCourses = [...courses];
      updatedCourses[existingIndex] = {
        ...updatedCourses[existingIndex],
        words: [...updatedCourses[existingIndex].words, ...wordsToAdd],
      };
    } else {
      const finalTitle =
        rawSelection === '__custom__'
          ? customName || formatAutoVocaName(courses, '')
          : formatAutoVocaName(courses, rawSelection);
      updatedCourses = [
        ...courses,
        {
          id: Date.now() + 1,
          title: finalTitle,
          description: newWordForm.expressions?.trim() || 'No description',
          bookmarked: false,
          folderId: selectedFolderId || null,
          words: wordsToAdd,
        },
      ];
    }

    saveCoursesToStorage(updatedCourses);
    setNewWordForm({
      courseName: '',
      customListName: '',
      word: '',
      word2: '',
      pronunciation: '',
      quickWordsList: '',
      meaning: '',
      pos: '',
      expressions: '',
      example: '',
    });
    setAddModalStep(null);
  };

  const parseCsvLine7Cols = (line) => {
    const result = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        inQuotes = !inQuotes;
      } else if (ch === ',' && !inQuotes) {
        result.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
    result.push(current.trim());
    return result;
  };

  // Upload file CSV/Excel
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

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
    const levelTag = (userLevel || 'B1').toUpperCase();
    const autoUnitPrefix = `Voca_U${courses.length + 1}_${levelTag}`;
    const customLabel = importCourseName.trim();
    const courseTitle = customLabel
      ? /^Voca_U\d+_/i.test(customLabel)
        ? customLabel
        : `${autoUnitPrefix} (${customLabel})`
      : autoUnitPrefix;

    const isDuplicate = courses.some(
      (c) =>
        c.title.trim().toLowerCase() === courseTitle.toLowerCase() ||
        (c.fileName && c.fileName.toLowerCase() === fileNameLower)
    );

    if (isDuplicate) {
      setImportError(
        isVI
          ? `File "${file.name}" hoặc chủ đề "${courseTitle}" đã tồn tại! Không cho phép tải file trùng tên.`
          : `File "${file.name}" or topic "${courseTitle}" already exists! Duplicate names are not allowed.`
      );
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const buffer = event.target?.result;
        if (!buffer) return;

        let rows7Cols = [];

        if (fileNameLower.endsWith('.csv')) {
          const u8 = new Uint8Array(buffer);
          let text = '';
          if (u8.length >= 2 && u8[0] === 0xff && u8[1] === 0xfe) {
            text = new TextDecoder('utf-16le').decode(buffer);
          } else {
            text = new TextDecoder('utf-8').decode(buffer);
          }
          text = text.replace(/^\uFEFF/, '');
          const lines = text
            .split(/\r?\n/)
            .map((line) => line.trim())
            .filter(Boolean);
          rows7Cols = lines.map((line) => parseCsvLine7Cols(line));
        } else if (fileNameLower.endsWith('.xlsx')) {
          rows7Cols = await parseXlsxRows7Cols(buffer);
        } else {
          setImportError(
            isVI
              ? 'Định dạng .xls cũ chưa hỗ trợ đọc trực tiếp. Vui lòng lưu file dưới dạng .xlsx hoặc .csv rồi tải lên lại!'
              : 'Legacy .xls format is not supported. Please save your file as .xlsx or .csv and upload again!'
          );
          e.target.value = '';
          return;
        }

        const parsedWords = [];

        rows7Cols.forEach((cols, idx) => {
          const colA = (cols[0] || '').trim();
          const colB = (cols[1] || '').trim();
          const colC = (cols[2] || '').trim();
          const colD = (cols[3] || '').trim();
          const colE = (cols[4] || '').trim();
          const colF = (cols[5] || '').trim();
          const colG = (cols[6] || '').trim();

          const lowerA = colA.toLowerCase();
          if (idx === 0 && (lowerA === 'word 1' || lowerA === 'word1' || lowerA === 'word')) {
            return;
          }

          if (/[a-zA-Z]/.test(colA)) {
            parsedWords.push(enrichWordDetails(colA, colB, colC, colD, colE, colF, colG));
          }
        });

        if (parsedWords.length === 0) {
          setImportError(
            isVI
              ? 'Không tìm thấy từ vựng tiếng Anh hợp lệ. Hãy kiểm tra lại cột Word 1 (cột A) trong file của bạn!'
              : 'No valid English words found. Please check the Word 1 column (Column A) in your file!'
          );
          e.target.value = '';
          return;
        }

        const updatedCourses = [
          ...courses,
          {
            id: Date.now(),
            title: courseTitle,
            description: baseFileName || 'No description',
            fileName: fileNameLower,
            bookmarked: false,
            folderId: selectedFolderId || null,
            words: parsedWords,
          },
        ];
        saveCoursesToStorage(updatedCourses);
        setImportCourseName('');
        setImportError('');
        setAddModalStep(null);
        e.target.value = '';
        alert(
          isVI
            ? `Đã thêm thành công ${parsedWords.length} từ vào chủ đề "${courseTitle}"!`
            : `Added ${parsedWords.length} words to "${courseTitle}"!`
        );
      } catch (err) {
        console.error('Import file error:', err);
        setImportError(
          isVI
            ? 'Có lỗi khi đọc file Excel/CSV. Hãy thử lưu file dưới dạng .xlsx hoặc .csv chuẩn UTF-8 rồi tải lại!'
            : 'Error reading Excel/CSV file. Please save as .xlsx or UTF-8 .csv and try again!'
        );
      }
    };
    reader.readAsArrayBuffer(file);
  };

  // Thêm bộ từ mẫu từ Community
  const handleConfirmAddCommunityTopic = () => {
    if (!communityConfirmTopic) return;
    const exists = courses.some(
      (c) => c.title.trim().toLowerCase() === communityConfirmTopic.title.trim().toLowerCase()
    );
    if (exists) {
      setCommunityError(
        isVI
          ? `Chủ đề "${communityConfirmTopic.title}" đã có trong kho từ vựng của bạn! Không thể thêm trùng tên.`
          : `Topic "${communityConfirmTopic.title}" already exists in your library! Duplicate names are not allowed.`
      );
      return;
    }

    const copiedWords = communityConfirmTopic.words.map((w) => ({
      ...w,
      id: Date.now() + Math.random(),
      owned: false,
    }));
    saveCoursesToStorage([
      ...courses,
      {
        id: Date.now(),
        title: communityConfirmTopic.title,
        fileName: `${communityConfirmTopic.title.toLowerCase()}.csv`,
        words: copiedWords,
      },
    ]);
    setCommunityError('');
    setCommunityConfirmTopic(null);
    setVocabView('main');
  };

  // Xóa chủ đề đã chọn
  const handleDeleteCourse = () => {
    if (!courseToDelete) return;
    const updated = courses.filter((c) => c.id !== courseToDelete.id);
    saveCoursesToStorage(updated);
    setCourseToDelete(null);
  };

  const handleCardTouchStart = (course) => {
    longPressTimerRef.current = setTimeout(() => {
      setCourseToDelete(course);
    }, 600);
  };

  const handleCardTouchEnd = () => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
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
      type: 'class_invite',
      fromEmail: currentUserEmail,
      fromName: currentUserFullName || currentUserEmail,
      toEmail: target,
      className: classNameToInvite,
      read: false,
      time: 'Vừa xong',
    };
    const updatedAll = [newNotif, ...allNotifs];
    localStorage.setItem('4s_global_notifications', JSON.stringify(updatedAll));
    if (target === currentUserEmail) {
      setNotifications([newNotif, ...notifications]);
    }
    setInviteEmail('');
    alert(`Invitation sent to ${target}!`);
  };

  // Khởi chạy Game (Xáo trộn ngẫu nhiên toàn bộ từ mỗi lần bắt đầu hoặc nhấn Study Again)
  const beginGameSession = (scope, mode) => {
    let rawWords = [];
    if (scope.type === 'folder') {
      const folderCourses = courses.filter((c) => c.folderId === scope.id);
      rawWords = folderCourses.flatMap((c) =>
        c.words.map((w) => ({ ...w, _sourceCourseId: c.id, _sourceCourseTitle: c.title }))
      );
    } else if (scope.type === 'all') {
      rawWords = courses.flatMap((c) =>
        c.words.map((w) => ({ ...w, _sourceCourseId: c.id, _sourceCourseTitle: c.title }))
      );
    } else {
      const course = courses.find((c) => c.id === scope.id);
      if (course) {
        rawWords = course.words.map((w) => ({
          ...w,
          _sourceCourseId: course.id,
          _sourceCourseTitle: course.title,
        }));
      }
    }

    if (rawWords.length === 0) {
      alert(isVI ? 'Thư mục này chưa có từ vựng nào!' : 'No words found in this selection!');
      return;
    }

    // Xáo trộn thứ tự từ ngẫu nhiên
    const randomizedWords = shuffleArray(rawWords);

    setActiveGameScope(scope);
    setActiveGameWords(randomizedWords);
    setActiveGameMode(mode);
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

  // Tổng kết sau khi chơi xong -> Thống kê chi tiết theo từng Voca để người dùng biết Voca nào chưa thuộc
  const finishGameSession = (scopeObj, playedWords, masteredIdsList, unmasteredList) => {
    const totalCount = playedWords.length;
    const elapsedSec = Math.max(
      10,
      Math.round((Date.now() - (sessionStartTime || Date.now())) / 1000)
    );
    const mins = String(Math.floor(elapsedSec / 60)).padStart(2, '0');
    const secs = String(elapsedSec % 60).padStart(2, '0');
    const avgSec = Math.max(1, Math.round(elapsedSec / Math.max(1, totalCount)));
    const earnedPts = masteredIdsList.length * 10 + 20;

    // Cập nhật trạng thái owned cho các từ đã thuộc
    const masteredSet = new Set(masteredIdsList);
    const updatedCourses = courses.map((c) => ({
      ...c,
      words: c.words.map((w) => (masteredSet.has(w.id) ? { ...w, owned: true } : w)),
    }));
    saveCoursesToStorage(updatedCourses);

    // Thống kê kết quả theo từng Voca (file từ vựng)
    const vocaMap = new Map();
    playedWords.forEach((w) => {
      const cid = w._sourceCourseId || 'unknown';
      const ctitle = w._sourceCourseTitle || 'Vocabulary';
      if (!vocaMap.has(cid)) {
        vocaMap.set(cid, {
          courseId: cid,
          courseTitle: ctitle,
          total: 0,
          mastered: 0,
          unmasteredWords: [],
        });
      }
      const entry = vocaMap.get(cid);
      entry.total += 1;
      if (masteredSet.has(w.id)) {
        entry.mastered += 1;
      } else {
        entry.unmasteredWords.push(w);
      }
    });
    const vocaBreakdown = Array.from(vocaMap.values()).map((v) => ({
      ...v,
      pct: Math.round((v.mastered / Math.max(1, v.total)) * 100),
    }));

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
        title: scopeObj?.title || 'Practice Session',
        status: masteredIdsList.length === totalCount ? 'Mastered' : 'Learning',
        duration: `${mins}m ${secs}s`,
      },
      ...prev.slice(0, 2),
    ]);

    setSessionSummary({
      scope: scopeObj,
      lastMode: activeGameMode,
      courseTitle: scopeObj?.title || 'Practice Session',
      totalReviewed: totalCount,
      earnedPts,
      completionTime: `${mins}:${secs}`,
      avgPerWord: `${avgSec}s / word`,
      masteredCount: masteredIdsList.length,
      learnedPct: Math.round((masteredIdsList.length / Math.max(1, totalCount)) * 100),
      unmasteredWords: unmasteredList,
      vocaBreakdown,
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
                  setFullNameInput('');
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
                  setSyncCodeInput('');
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
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full relative shadow-2xl max-h-[92vh] overflow-y-auto">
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
                  ? 'Nhập Họ Tên và Email để hệ thống cá nhân hóa & đồng bộ dữ liệu'
                  : 'Đăng nhập cùng Email để tự động đồng bộ dữ liệu giữa Máy tính & Điện thoại'}
              </p>

              <form
                onSubmit={authModalMode === 'register' ? handleRegisterSubmit : handleLoginSubmit}
                className="space-y-4"
              >
                {authModalMode === 'register' && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Họ và tên của bạn
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ví dụ: Nguyễn Thị Minh Thư"
                      value={fullNameInput}
                      onChange={(e) => {
                        setFullNameInput(e.target.value);
                        setAuthError('');
                      }}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-teal-600"
                    />
                  </div>
                )}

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

  // Dữ liệu đang chọn
  const activeCourse = courses.find((c) => c.id === selectedCourseId);
  const gameWords = activeGameWords;

  const matchBatches = chunkWordsIntoVocas(gameWords, 4);
  const currentMatchBatch = matchBatches[matchBatchIndex] || [];
  const shuffledPreps = [...currentMatchBatch].reverse();
  const shuffledMeanings = [...currentMatchBatch].sort((a, b) => a.word.localeCompare(b.word));

  const unreadNotifCount = notifications.filter((n) => !n.read).length;
  const userDisplayName = currentUserFullName || currentUserEmail.split('@')[0];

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
                  className={`font-extrabold text-slate-900 truncate flex items-center gap-1.5 ${
                    isMobileUI ? 'text-sm' : 'text-xl'
                  }`}
                >
                  <span>👋</span>
                  <span>
                    {isVI
                      ? `CHÀO ${userDisplayName.toUpperCase()}`
                      : `WELCOME BACK, ${userDisplayName.toUpperCase()}`}
                  </span>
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

            <div className="flex items-center gap-2 sm:gap-3 relative shrink-0">
              {/* Bộ chuyển nhanh ngôn ngữ hiển thị (VN / EN) trên thanh tiêu đề */}
              <button
                type="button"
                onClick={() => setDisplayLang(displayLang === 'en' ? 'vi' : 'en')}
                className="px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center gap-1.5 cursor-pointer shadow-2xs"
                title={isVI ? 'Đổi ngôn ngữ hiển thị' : 'Switch display language'}
              >
                <span className="text-xs">{displayLang === 'vi' ? '🇻🇳' : '🇺🇸'}</span>
                <span>{displayLang === 'vi' ? 'VN' : 'EN'}</span>
              </button>

              {!isScreenSmall && (
                <button
                  onClick={() => {
                    const nextMode = deviceType === 'mobile' ? 'desktop' : 'mobile';
                    setDeviceType(nextMode);
                    localStorage.setItem('4s_device_type', nextMode);
                  }}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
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
                    if (!showNotifications && unreadNotifCount > 0) {
                      const marked = notifications.map((n) => ({ ...n, read: true }));
                      setNotifications(marked);
                      const all = JSON.parse(
                        localStorage.getItem('4s_global_notifications') || '[]'
                      ).map((n) => (n.toEmail === currentUserEmail ? { ...n, read: true } : n));
                      localStorage.setItem('4s_global_notifications', JSON.stringify(all));
                    }
                  }}
                  className="relative p-2 rounded-full bg-red-50 hover:bg-red-100 text-red-600 transition cursor-pointer"
                >
                  <Bell className="w-4 h-4 sm:w-5 sm:h-5 fill-red-500 text-red-600" />
                  {unreadNotifCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">
                      {unreadNotifCount}
                    </span>
                  )}
                </button>

                {showNotifications && (
                  <div
                    className={`absolute right-0 top-12 w-80 bg-white ${cardRadiusClass} shadow-xl border border-slate-100 p-4 z-30`}
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <h4 className="font-extrabold text-xs text-slate-800 uppercase">
                        🔔 {isVI ? 'Thông báo & Nhắc nhở' : 'Notifications & Reminders'}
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
                        {isVI ? 'Chưa có thông báo mới.' : 'No notifications yet.'}
                      </p>
                    ) : (
                      <div className="space-y-2 max-h-72 overflow-y-auto">
                        {notifications.map((n) => (
                          <div
                            key={n.id}
                            className={`p-3 rounded-xl border text-xs space-y-1.5 ${
                              n.type === 'daily_reminder'
                                ? 'bg-teal-50/70 border-teal-200'
                                : 'bg-red-50/60 border-red-100'
                            }`}
                          >
                            {n.type === 'daily_reminder' ? (
                              <>
                                <p className="text-slate-800 font-medium leading-relaxed">
                                  {n.message}
                                </p>
                                <span className="block text-[10px] text-teal-700 font-bold">
                                  {n.time}
                                </span>
                              </>
                            ) : (
                              <>
                                <p className="text-slate-700">
                                  <strong>{n.fromName || n.fromEmail}</strong>{' '}
                                  {isVI ? 'đã mời bạn tham gia lớp' : 'invited you to join'}{' '}
                                  <strong>{n.className}</strong>
                                </p>
                                <div className="flex justify-between items-center">
                                  <span className="text-[10px] text-slate-400">{n.time}</span>
                                  <button
                                    onClick={() => alert(`Đã tham gia lớp "${n.className}"!`)}
                                    className="px-2.5 py-1 rounded-lg bg-teal-600 text-white text-[10px] font-bold cursor-pointer"
                                  >
                                    {isVI ? 'Chấp nhận' : 'Accept'}
                                  </button>
                                </div>
                              </>
                            )}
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
                  {userDisplayName.charAt(0) || 'U'}
                </div>
                {!isMobileUI && (
                  <span className="text-sm font-bold text-slate-700 max-w-[160px] truncate">
                    {userDisplayName}
                  </span>
                )}
              </button>

              {showProfileMenu && (
                <div
                  className={`absolute right-0 top-12 w-60 bg-white ${cardRadiusClass} shadow-xl border border-slate-100 p-4 flex flex-col items-center z-30`}
                >
                  <div className="w-12 h-12 rounded-full bg-sky-500 text-white text-lg font-bold flex items-center justify-center mb-2 uppercase">
                    {userDisplayName.charAt(0) || 'U'}
                  </div>
                  <p className="text-sm font-extrabold text-slate-800 text-center">
                    {userDisplayName}
                  </p>
                  <p className="text-[11px] text-slate-400 mb-3 truncate max-w-full">
                    {currentUserEmail}
                  </p>
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      setEditNameInput(currentUserFullName);
                      setShowProfileModal(true);
                    }}
                    className="w-full py-1.5 mb-2 rounded-lg border border-slate-200 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                  >
                    {isVI ? 'Chỉnh sửa hồ sơ' : 'Edit profile'}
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
                      setCurrentUserFullName('');
                      localStorage.removeItem('4s_current_user');
                      localStorage.removeItem('4s_current_user_name');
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
            {/* TAB 1: DASHBOARD (Trang trí đồng bộ chuẩn giao diện mẫu) */}
            {activeTab === 'dashboard' && (
              <>
                <div
                  className={`grid gap-4 ${
                    isMobileUI ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-3 gap-6'
                  }`}
                >
                  {/* Banner bên trái */}
                  <div
                    className={`${
                      isMobileUI ? '' : 'lg:col-span-2'
                    } bg-gradient-to-r from-[#DDF2F0] via-[#E8F6F5] to-[#F2FAFA] ${cardRadiusClass} p-5 sm:p-7 flex items-center justify-between border border-teal-100/90 shadow-2xs relative overflow-hidden`}
                  >
                    <div className="relative z-10">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#2F6F6D]">
                        {isVI ? 'HÀNH TRÌNH HỌC TẬP CỦA BẠN' : 'YOUR LEARNING JOURNEY'}
                      </span>
                      <h3
                        className={`font-extrabold text-slate-900 mt-1 ${
                          isMobileUI ? 'text-lg' : 'text-2xl sm:text-[26px]'
                        }`}
                      >
                        {isVI ? 'Từng bước nhỏ, tiến bộ lớn!' : 'Small steps, big progress!'}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 mb-4">
                        {isVI
                          ? 'Học thêm từ mới hôm nay để tiến gần hơn tới mục tiêu của bạn'
                          : 'Study new words today and get closer to your goals'}
                      </p>
                      <button
                        onClick={() => setActiveTab('vocabulary')}
                        style={{ backgroundColor: themeColor }}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-white text-xs font-bold cursor-pointer hover:opacity-90 shadow-xs"
                      >
                        {isVI ? 'Bắt đầu học →' : 'Start Learning →'}
                      </button>
                    </div>

                    {/* Minh họa quyển sách mở */}
                    {!isMobileUI && (
                      <div className="w-28 h-24 rounded-2xl bg-teal-600/10 flex items-center justify-center shrink-0">
                        <BookOpen className="w-16 h-16 text-[#388E8B]/70" />
                      </div>
                    )}
                  </div>

                  {/* Card Daily Goal bên phải */}
                  <div
                    className={`bg-white ${cardRadiusClass} p-5 border border-slate-100 shadow-xs flex flex-col justify-between`}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-teal-800">
                      <span className="w-5 h-5 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center">
                        🎯
                      </span>
                      <span>{isVI ? 'Mục tiêu hàng ngày' : 'Daily Goal'}</span>
                    </div>

                    <div className="mt-3 flex items-center gap-4">
                      {(() => {
                        const goalTotal = Math.max(20, allUserWords.length);
                        const goalPct = Math.min(
                          100,
                          Math.round((masteredCount / Math.max(1, goalTotal)) * 100)
                        );
                        return (
                          <div
                            style={{
                              background: `conic-gradient(${themeColor} ${goalPct * 3.6}deg, #E2E8F0 0deg)`,
                            }}
                            className="w-16 h-16 rounded-full p-1.5 flex items-center justify-center shrink-0"
                          >
                            <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center">
                              <span className="text-[11px] font-extrabold text-slate-900 leading-none">
                                {masteredCount}/{goalTotal}
                              </span>
                              <span className="text-[9px] text-slate-400 mt-0.5">
                                {isVI ? 'từ' : 'words'}
                              </span>
                            </div>
                          </div>
                        );
                      })()}

                      <div>
                        <p className="font-extrabold text-sm text-slate-900">
                          {isVI ? 'Sắp hoàn thành rồi!' : 'Almost there!'}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                          {isVI
                            ? `Còn ${Math.max(0, 20 - masteredCount)} từ nữa để đạt mục tiêu.`
                            : `${Math.max(0, 20 - masteredCount)} more words to reach your goal.`}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3 Stat Cards với icon & mini-chart trang trí */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-6">
                  {/* Card 1: Total words */}
                  <div
                    className={`bg-white ${cardRadiusClass} p-4 sm:p-5 border border-slate-100 shadow-xs flex items-center justify-between gap-2`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 font-semibold">
                          {isVI ? 'Tổng số từ' : 'Total words'}
                        </p>
                        <p className="text-xl sm:text-2xl font-extrabold text-slate-900">
                          {allUserWords.length.toLocaleString()}
                        </p>
                        <p className="text-[11px] text-emerald-600 font-bold">
                          ↑ +{allUserWords.length} {isVI ? 'tuần này' : 'this week'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-end gap-1 h-10 shrink-0">
                      <span className="w-1.5 h-4 rounded-full bg-teal-200" />
                      <span className="w-1.5 h-7 rounded-full bg-teal-300" />
                      <span className="w-1.5 h-10 rounded-full bg-teal-500" />
                    </div>
                  </div>

                  {/* Card 2: Mastered */}
                  <div
                    className={`bg-white ${cardRadiusClass} p-4 sm:p-5 border border-slate-100 shadow-xs flex items-center justify-between gap-2`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                        <Check className="w-5 h-5 stroke-[2.5]" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 font-semibold">
                          {isVI ? 'Đã thuộc' : 'Mastered'}
                        </p>
                        <p className="text-xl sm:text-2xl font-extrabold text-slate-900">
                          {masteredCount.toLocaleString()}
                        </p>
                        <p className="text-[11px] text-teal-600 font-bold">
                          {allUserWords.length > 0
                            ? `${Math.round((masteredCount / allUserWords.length) * 100)}% ${
                                isVI ? 'tổng số' : 'of total'
                              }`
                            : `0% ${isVI ? 'tổng số' : 'of total'}`}
                        </p>
                      </div>
                    </div>
                    {(() => {
                      const pct =
                        allUserWords.length > 0
                          ? Math.round((masteredCount / allUserWords.length) * 100)
                          : 0;
                      return (
                        <div
                          style={{
                            background: `conic-gradient(#2F6F6D ${pct * 3.6}deg, #E2E8F0 0deg)`,
                          }}
                          className="w-11 h-11 rounded-full p-1.5 shrink-0"
                        >
                          <div className="w-full h-full rounded-full bg-white" />
                        </div>
                      );
                    })()}
                  </div>

                  {/* Card 3: Current Streak */}
                  <div
                    className={`bg-white ${cardRadiusClass} p-4 sm:p-5 border border-slate-100 shadow-xs flex items-center justify-between gap-2`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center shrink-0 text-lg">
                        🔥
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 font-semibold">
                          {isVI ? 'Chuỗi hiện tại' : 'Current Streak'}
                        </p>
                        <p className="text-xl sm:text-2xl font-extrabold text-slate-900">
                          {currentStreakCount}{' '}
                          {isVI ? 'Ngày' : currentStreakCount === 1 ? 'Day' : 'Days'}
                        </p>
                        <p className="text-[11px] text-orange-500 font-bold">
                          {isVI ? 'Tiếp tục phát huy' : 'Keep it going'}
                        </p>
                      </div>
                    </div>
                    <span className="text-3xl opacity-25 select-none shrink-0">🔥</span>
                  </div>
                </div>

                {/* Biểu đồ & Learning Calendar */}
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
                    <div className="flex justify-between items-center mb-5">
                      <div>
                        <h4 className="font-extrabold text-slate-800 flex items-center gap-2 text-sm sm:text-base">
                          <span className="w-6 h-6 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center text-xs">
                            📊
                          </span>
                          {isVI
                            ? 'Hoạt động học tập (Phút)'
                            : 'Your Learning Activity'}
                        </h4>
                        <p className="text-[11px] text-slate-400">
                          {isVI
                            ? 'Số phút học tập & truy cập thực tế trong tuần'
                            : 'Real-time active minutes tracked per day (60m scale)'}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
                        {isVI ? 'Tuần này ⌄' : 'This Week ⌄'}
                      </span>
                    </div>

                    <div className="flex items-end justify-between h-44 gap-2.5 sm:gap-4 px-2 pt-4">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => {
                        const mins = weeklyMinutes[idx] || 0;
                        const heightPct =
                          mins === 0 ? 6 : Math.min(100, Math.round((mins / 60) * 100));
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
                                background:
                                  mins > 0
                                    ? `linear-gradient(180deg, #4FB3AF 0%, ${themeColor} 100%)`
                                    : '#E2E8F0',
                              }}
                              className="w-full max-w-[38px] rounded-t-xl transition-all duration-500"
                            ></div>
                            <span className="text-xs text-slate-400 font-medium">{day}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className={`bg-white ${cardRadiusClass} p-5 border border-slate-100 shadow-xs`}>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-extrabold text-sm text-slate-800 flex items-center gap-1.5">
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
                      {Array.from({ length: firstDayOffsetMonFirst }, (_, idx) => (
                        <div key={`empty-${idx}`} className="py-1.5" />
                      ))}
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
                                ? 'bg-teal-700 text-white font-bold shadow-2xs'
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

                {/* Hàng 4 Dashboard: Recently Studied + Daily Tasks */}
                <div
                  className={`grid gap-4 ${
                    isMobileUI ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-3 gap-6'
                  }`}
                >
                  {/* Recently Studied */}
                  <div
                    className={`${
                      isMobileUI ? '' : 'lg:col-span-2'
                    } bg-white ${cardRadiusClass} p-5 sm:p-6 border border-slate-100 shadow-xs flex flex-col justify-between`}
                  >
                    <div className="flex items-center justify-between mb-3.5">
                      <h4 className="font-extrabold text-slate-800 flex items-center gap-2 text-sm sm:text-base">
                        <span className="w-6 h-6 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center">
                          <Clock className="w-3.5 h-3.5" />
                        </span>
                        {isVI ? 'Học gần đây' : 'Recently Studied'}
                      </h4>
                      <button
                        type="button"
                        onClick={() => setActiveTab('vocabulary')}
                        className="text-xs font-bold text-teal-700 hover:underline cursor-pointer"
                      >
                        {isVI ? 'Xem tất cả →' : 'See all →'}
                      </button>
                    </div>

                    {(() => {
                      const displayItems =
                        recentSessions.length > 0
                          ? recentSessions
                          : courses.length > 0
                          ? courses.slice(0, 3).map((c) => {
                              const owned = c.words.filter((w) => w.owned).length;
                              const ratio = c.words.length > 0 ? owned / c.words.length : 0;
                              const status =
                                ratio >= 1
                                  ? 'Mastered'
                                  : ratio >= 0.5
                                  ? 'Skillfull'
                                  : 'Learning';
                              return {
                                id: c.id,
                                title: c.title,
                                status,
                                duration: `${c.words.length} words`,
                              };
                            })
                          : [
                              { title: 'Level 1', status: 'Learning', duration: '3d 0h' },
                              { title: 'Level 2', status: 'Skillfull', duration: '2d 12h' },
                              { title: 'Level 3', status: 'Mastered', duration: '1d 21h' },
                            ];

                      return (
                        <div className="divide-y divide-slate-100">
                          {displayItems.map((item, idx) => (
                            <div
                              key={idx}
                              onClick={() => {
                                if (item.id) {
                                  setSelectedCourseId(item.id);
                                  setVocabView('unit');
                                  setActiveTab('vocabulary');
                                } else {
                                  setActiveTab('vocabulary');
                                }
                              }}
                              className="py-3 px-2 rounded-xl hover:bg-slate-50 transition flex items-center justify-between text-xs sm:text-sm cursor-pointer"
                            >
                              <span className="font-bold text-slate-800 w-1/3 truncate">
                                {item.title}
                              </span>
                              <span
                                className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                                  item.status === 'Mastered'
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : item.status === 'Skillfull'
                                    ? 'bg-amber-100 text-amber-700'
                                    : 'bg-teal-100 text-teal-700'
                                }`}
                              >
                                {item.status}
                              </span>
                              <span className="text-slate-400 font-medium text-xs">
                                {item.duration}
                              </span>
                              <MoreHorizontal className="w-4 h-4 text-slate-400 shrink-0" />
                            </div>
                          ))}
                        </div>
                      );
                    })()}
                  </div>

                  {/* Daily Tasks */}
                  <div
                    className={`bg-white ${cardRadiusClass} p-5 border border-slate-100 shadow-xs flex flex-col justify-between relative overflow-hidden`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-extrabold text-sm text-slate-800 flex items-center gap-1.5">
                          <span className="w-5 h-5 rounded-md bg-teal-600 text-white flex items-center justify-center">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          {isVI ? 'Nhiệm vụ hằng ngày' : 'Daily Tasks'}
                        </h4>
                        <span className="text-[11px] font-bold text-teal-700">
                          {dailyTasks.filter((t) => t.done).length}/{dailyTasks.length}
                        </span>
                      </div>

                      <div className="space-y-2">
                        {dailyTasks.map((task) => (
                          <div
                            key={task.id}
                            onClick={() => toggleDailyTask(task.id)}
                            className={`flex items-center gap-2.5 p-2 rounded-xl border transition cursor-pointer select-none ${
                              task.done
                                ? 'bg-teal-50/60 border-teal-100'
                                : 'bg-white border-transparent hover:bg-slate-50'
                            }`}
                          >
                            <button
                              type="button"
                              aria-label="Toggle task"
                              className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition cursor-pointer ${
                                task.done
                                  ? 'bg-emerald-500 text-white'
                                  : 'border-2 border-slate-300 bg-white'
                              }`}
                            >
                              {task.done && <Check className="w-3 h-3 stroke-[3]" />}
                            </button>
                            <span
                              className={`text-xs font-semibold leading-snug ${
                                task.done ? 'line-through text-slate-400' : 'text-slate-700'
                              }`}
                            >
                              {isVI ? task.textVi : task.text}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>


                  </div>
                </div>
              </>
            )}

            {/* TAB 2: VOCABULARY (Gọn gàng: All Folder + All Courses chứa toàn bộ file) */}
            {activeTab === 'vocabulary' && (
              <>
                {vocabView === 'main' && (
                  <div className="space-y-4" onClick={() => setOpenMenuCourseId(null)}>
                    {/* Header & Top Action Buttons */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <span className="text-[10px] font-extrabold text-teal-600 uppercase tracking-wider">
                          {isVI ? 'THƯ VIỆN CÁ NHÂN' : 'PERSONAL LIBRARY'}
                        </span>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                          {isVI ? 'KHO TỪ VỰNG' : 'VOCABULARY'}
                        </h2>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {selectedVocaIds.length >= 2 && (
                          <button
                            type="button"
                            onClick={() => {
                              setNewFolderName('');
                              setShowAddFolderModal(true);
                            }}
                            style={{ backgroundColor: themeColor }}
                            className="px-3.5 py-2 rounded-xl text-white font-bold text-xs flex items-center gap-1.5 shadow-sm cursor-pointer hover:opacity-90"
                          >
                            <FolderPlus className="w-4 h-4" />
                            Add Folder ({selectedVocaIds.length})
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setImportError('');
                            setAddModalStep('choose');
                          }}
                          className="px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200/80 text-amber-900 font-bold text-xs cursor-pointer transition"
                        >
                          {isVI ? '+ Thêm từ vựng' : '+ Add Vocabulary'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setVocabView('community')}
                          className="px-3.5 py-2 rounded-xl bg-purple-100 hover:bg-purple-200/80 text-purple-800 font-bold text-xs cursor-pointer transition"
                        >
                          Community
                        </button>
                        <button
                          type="button"
                          onClick={() => setVocabView('classroom')}
                          className="px-3.5 py-2 rounded-xl bg-sky-100 hover:bg-sky-200/80 text-sky-800 font-bold text-xs cursor-pointer transition"
                        >
                          Classroom
                        </button>
                      </div>
                    </div>

                    {/* Thanh chuyển tab gọn gàng: All Folder | All Courses (chứa tất cả file) + Search */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setVocabFilterTab('all-folders');
                            setSelectedFolderId(null);
                            setSelectedVocaIds([]);
                          }}
                          className={`px-4 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition ${
                            vocabFilterTab === 'all-folders'
                              ? 'bg-teal-700 text-white shadow-2xs'
                              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          <Folder className="w-3.5 h-3.5" />
                          All Folder ({folders.length})
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setVocabFilterTab('all-courses');
                            setSelectedFolderId(null);
                            setSelectedVocaIds([]);
                          }}
                          className={`px-4 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition ${
                            vocabFilterTab === 'all-courses'
                              ? 'bg-emerald-600 text-white shadow-2xs'
                              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          All Courses ({courses.length})
                        </button>

                        {selectedFolderId !== null && (
                          <span className="px-3 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold inline-flex items-center gap-1.5">
                            📁 {folders.find((f) => f.id === selectedFolderId)?.name}
                            <button
                              type="button"
                              onClick={() => setSelectedFolderId(null)}
                              className="hover:text-red-600 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </span>
                        )}
                      </div>

                      <div className="relative w-full sm:w-60">
                        <input
                          type="text"
                          value={vocabSearchQuery}
                          onChange={(e) => setVocabSearchQuery(e.target.value)}
                          placeholder={isVI ? 'Tìm tên file Voca...' : 'Search Voca file...'}
                          className="w-full pl-3.5 pr-9 py-1.5 rounded-full bg-white border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-teal-600"
                        />
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>

                    {/* Hiển thị các Folder khi ở tab "All Folder" và chưa bấm vào Folder cụ thể */}
                    {vocabFilterTab === 'all-folders' && selectedFolderId === null && (
                      <>
                        {folders.length > 0 ? (
                          <div
                            className={`grid gap-3.5 ${
                              isMobileUI
                                ? 'grid-cols-1'
                                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                            }`}
                          >
                            {folders.map((folder) => {
                              const folderFiles = courses.filter((c) => c.folderId === folder.id);
                              const totalWordsInFolder = folderFiles.reduce(
                                (sum, c) => sum + c.words.length,
                                0
                              );
                              const masteredInFolder = folderFiles.reduce(
                                (sum, c) => sum + c.words.filter((w) => w.owned).length,
                                0
                              );
                              const pct =
                                totalWordsInFolder > 0
                                  ? Math.round((masteredInFolder / totalWordsInFolder) * 100)
                                  : 0;

                              return (
                                <div
                                  key={folder.id}
                                  onClick={() => setSelectedFolderId(folder.id)}
                                  className={`bg-white ${cardRadiusClass} p-4 border border-slate-200/80 shadow-2xs hover:border-teal-500 hover:shadow-md transition cursor-pointer flex flex-col justify-between`}
                                >
                                  <div className="flex items-center justify-between mb-2">
                                    <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                                      <Folder className="w-4 h-4" />
                                    </div>
                                    <div className="flex items-center gap-1">
                                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                                        {folderFiles.length} files
                                      </span>
                                      <button
                                        type="button"
                                        title={isVI ? 'Gỡ Folder' : 'Ungroup Folder'}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          const nextFolders = folders.filter(
                                            (f) => f.id !== folder.id
                                          );
                                          saveFoldersToStorage(nextFolders);
                                          const unlinked = courses.map((c) =>
                                            c.folderId === folder.id ? { ...c, folderId: null } : c
                                          );
                                          saveCoursesToStorage(unlinked);
                                        }}
                                        className="p-1 rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50 cursor-pointer"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                  <h4 className="font-extrabold text-sm text-slate-900 mb-2 truncate">
                                    {folder.name}
                                  </h4>
                                  <div className="w-full h-1.5 bg-slate-100 rounded-full mb-1 overflow-hidden">
                                    <div
                                      style={{ width: `${pct}%` }}
                                      className="h-full bg-teal-500 rounded-full"
                                    />
                                  </div>
                                  <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                                    <span>{totalWordsInFolder} words</span>
                                    <span>{pct}% mastered</span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        ) : (
                          courses.length > 0 && (
                            <p className="text-[11px] text-slate-400 bg-white/80 px-3.5 py-2 rounded-xl border border-slate-100">
                              💡{' '}
                              {isVI
                                ? 'Chưa có Folder nào. Tick chọn từ 2 thẻ Voca trở lên rồi bấm "Add Folder" để gom nhóm.'
                                : 'No folders yet. Check 2 or more Voca cards and click "Add Folder" to group them.'}
                            </p>
                          )
                        )}
                      </>
                    )}

                    {/* Danh sách các thẻ Voca */}
                    {(() => {
                      const visibleCourses = courses.filter((c) => {
                        const matchFolder =
                          vocabFilterTab === 'all-courses'
                            ? true
                            : selectedFolderId !== null
                            ? c.folderId === selectedFolderId
                            : !c.folderId;
                        const matchSearch =
                          !vocabSearchQuery.trim() ||
                          c.title.toLowerCase().includes(vocabSearchQuery.trim().toLowerCase());
                        return matchFolder && matchSearch;
                      });

                      if (courses.length === 0) {
                        return (
                          <div
                            className={`bg-white ${cardRadiusClass} p-8 text-center border border-slate-100`}
                          >
                            <p className="text-sm font-bold text-slate-700 mb-1.5">
                              {isVI
                                ? 'Thư viện của bạn chưa có tệp Voca nào'
                                : 'Your personal library is empty'}
                            </p>
                            <p className="text-xs text-slate-400 mb-4">
                              {isVI
                                ? 'Tải file Excel/CSV lên hoặc thêm từ mới để bắt đầu.'
                                : 'Upload an Excel/CSV file or add words manually to get started.'}
                            </p>
                            <div className="flex justify-center gap-3">
                              <button
                                onClick={() => {
                                  setImportError('');
                                  setAddModalStep('choose');
                                }}
                                style={{ backgroundColor: themeColor }}
                                className="px-4 py-2 rounded-xl text-white text-xs font-bold cursor-pointer"
                              >
                                {isVI ? '+ Thêm từ vựng' : '+ Add Vocabulary'}
                              </button>
                              <button
                                onClick={() => setVocabView('community')}
                                className="px-4 py-2 rounded-xl bg-purple-100 text-purple-800 text-xs font-bold cursor-pointer"
                              >
                                Community
                              </button>
                            </div>
                          </div>
                        );
                      }

                      if (visibleCourses.length === 0 && vocabFilterTab === 'all-courses') {
                        return (
                          <div
                            className={`bg-white ${cardRadiusClass} p-6 text-center border border-slate-100 text-xs text-slate-500`}
                          >
                            {isVI
                              ? `Không tìm thấy file nào khớp với "${vocabSearchQuery}".`
                              : `No Voca files found matching "${vocabSearchQuery}".`}
                          </div>
                        );
                      }

                      const badgeStyles = [
                        { bg: 'bg-amber-100 text-amber-600', icon: '★' },
                        { bg: 'bg-emerald-100 text-emerald-600', icon: '🎓' },
                        { bg: 'bg-pink-100 text-pink-600', icon: '📕' },
                        { bg: 'bg-sky-100 text-sky-600', icon: '📘' },
                      ];

                      return (
                        <div
                          className={`grid gap-3.5 ${
                            isMobileUI
                              ? 'grid-cols-1'
                              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                          }`}
                        >
                          {visibleCourses.map((course, idx) => {
                            const courseMastered = course.words.filter((w) => w.owned).length;
                            const totalW = course.words.length;
                            const pct = totalW > 0 ? Math.round((courseMastered / totalW) * 100) : 0;
                            const isChecked = selectedVocaIds.includes(course.id);
                            const badge = badgeStyles[idx % badgeStyles.length];
                            const parentFolder = folders.find((f) => f.id === course.folderId);

                            return (
                              <div
                                key={course.id}
                                onClick={() => {
                                  setSelectedCourseId(course.id);
                                  setVocabView('unit');
                                }}
                                onContextMenu={(e) => {
                                  e.preventDefault();
                                  setCourseToDelete(course);
                                }}
                                onTouchStart={() => handleCardTouchStart(course)}
                                onTouchEnd={handleCardTouchEnd}
                                onTouchMove={handleCardTouchEnd}
                                className={`bg-white ${cardRadiusClass} p-3.5 border transition cursor-pointer relative select-none flex flex-col justify-between ${
                                  isChecked
                                    ? 'border-teal-600 ring-2 ring-teal-500/20 shadow-md'
                                    : 'border-slate-200/90 shadow-2xs hover:shadow-md hover:border-teal-400'
                                }`}
                              >
                                <div>
                                  <div className="flex items-start justify-between gap-2 mb-1.5">
                                    <div className="flex items-center gap-2 min-w-0">
                                      <span
                                        className={`w-6 h-6 rounded-lg ${badge.bg} flex items-center justify-center text-[11px] font-bold shrink-0`}
                                      >
                                        {badge.icon}
                                      </span>
                                      <h4 className="font-extrabold text-sm text-slate-900 truncate">
                                        {course.title}
                                      </h4>
                                    </div>

                                    <input
                                      type="checkbox"
                                      checked={isChecked}
                                      onClick={(e) => e.stopPropagation()}
                                      onChange={() => {
                                        setSelectedVocaIds((prev) =>
                                          prev.includes(course.id)
                                            ? prev.filter((id) => id !== course.id)
                                            : [...prev, course.id]
                                        );
                                      }}
                                      title={
                                        isVI
                                          ? 'Chọn nhiều file để gom vào Folder'
                                          : 'Select multiple files to Add Folder'
                                      }
                                      className="w-4 h-4 rounded border-slate-300 accent-teal-600 cursor-pointer shrink-0 mt-0.5"
                                    />
                                  </div>

                                  <div className="flex items-center justify-between text-[11px] text-slate-500 mb-2">
                                    <span className="truncate max-w-[130px]">
                                      {parentFolder
                                        ? `📁 ${parentFolder.name}`
                                        : `${String(totalW).padStart(2, '0')} words`}
                                    </span>
                                    <span className="font-bold text-teal-700">
                                      {courseMastered}/{totalW}
                                    </span>
                                  </div>

                                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-2.5">
                                    <div
                                      style={{ width: `${pct}%` }}
                                      className="h-full bg-teal-400 rounded-full transition-all"
                                    />
                                  </div>
                                </div>

                                <div
                                  className="flex items-center justify-between pt-2 border-t border-slate-100 gap-1"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <button
                                    type="button"
                                    onClick={() => setGameSelectCourseModal(course)}
                                    className="px-3 py-1 rounded-full bg-indigo-500 hover:bg-indigo-600 text-white text-[11px] font-bold cursor-pointer transition"
                                  >
                                    Learn
                                  </button>

                                  <button
                                    type="button"
                                    title={isVI ? 'Xem danh sách từ' : 'Open word list'}
                                    onClick={() => {
                                      setSelectedCourseId(course.id);
                                      setVocabView('unit');
                                    }}
                                    className="p-1 rounded-lg text-slate-500 hover:text-teal-700 hover:bg-slate-100 cursor-pointer"
                                  >
                                    <Play className="w-3.5 h-3.5" />
                                  </button>

                                  <button
                                    type="button"
                                    title={isVI ? 'Lưu ghi nhớ' : 'Bookmark'}
                                    onClick={() => {
                                      const updated = courses.map((c) =>
                                        c.id === course.id
                                          ? { ...c, bookmarked: !c.bookmarked }
                                          : c
                                      );
                                      saveCoursesToStorage(updated);
                                    }}
                                    className={`p-1 rounded-lg cursor-pointer transition ${
                                      course.bookmarked
                                        ? 'text-amber-500 bg-amber-50'
                                        : 'text-slate-500 hover:text-amber-600 hover:bg-slate-100'
                                    }`}
                                  >
                                    <Bookmark
                                      className={`w-3.5 h-3.5 ${
                                        course.bookmarked ? 'fill-amber-400' : ''
                                      }`}
                                    />
                                  </button>

                                  <div className="relative">
                                    <button
                                      type="button"
                                      title={isVI ? 'Tùy chọn tệp' : 'File options'}
                                      onClick={() =>
                                        setOpenMenuCourseId(
                                          openMenuCourseId === course.id ? null : course.id
                                        )
                                      }
                                      className="p-1 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 cursor-pointer"
                                    >
                                      <MoreHorizontal className="w-3.5 h-3.5" />
                                    </button>

                                    {openMenuCourseId === course.id && (
                                      <div className="absolute right-0 bottom-8 w-40 bg-white rounded-xl shadow-xl border border-slate-100 py-1.5 z-30 text-xs">
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setOpenMenuCourseId(null);
                                            setRenameCourseTarget(course);
                                            setRenameCourseInput(course.title);
                                          }}
                                          className="w-full px-3 py-1.5 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700 font-semibold cursor-pointer"
                                        >
                                          <Edit3 className="w-3.5 h-3.5 text-teal-600" />
                                          {isVI ? 'Đổi tên file' : 'Rename file'}
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setOpenMenuCourseId(null);
                                            setMoveFolderTargetCourse(course);
                                          }}
                                          className="w-full px-3 py-1.5 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700 font-semibold cursor-pointer"
                                        >
                                          <Folder className="w-3.5 h-3.5 text-indigo-600" />
                                          {isVI ? 'Chuyển Folder' : 'Move to Folder'}
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setOpenMenuCourseId(null);
                                            setCourseToDelete(course);
                                          }}
                                          className="w-full px-3 py-1.5 text-left hover:bg-red-50 flex items-center gap-2 text-red-600 font-semibold cursor-pointer"
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                          {isVI ? 'Xóa file' : 'Delete file'}
                                        </button>
                                      </div>
                                    )}
                                  </div>

                                  <button
                                    type="button"
                                    aria-label="Settings"
                                    aria-disabled="true"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      e.stopPropagation();
                                    }}
                                    className="p-1 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 cursor-pointer"
                                  >
                                    <SettingsIcon className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      );
                    })()}

                    {/* Recent Vocabulary Table */}
                    {allUserWords.length > 0 && (
                      <div
                        className={`bg-white ${cardRadiusClass} p-4 sm:p-5 border border-slate-100 shadow-2xs space-y-2.5`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h4 className="font-extrabold text-sm text-slate-900">
                              Recent Vocabulary
                            </h4>
                            <p className="text-[11px] text-slate-400">Learning Status by Skill</p>
                          </div>
                          <div className="relative w-full sm:w-52">
                            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              value={recentWordSearchQuery}
                              onChange={(e) => setRecentWordSearchQuery(e.target.value)}
                              placeholder="Search vocabulary..."
                              className="w-full pl-8 pr-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:border-teal-600"
                            />
                          </div>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse text-xs">
                            <thead>
                              <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-400">
                                <th className="py-2 px-3">Vocabulary</th>
                                <th className="py-2 px-3">Vietnamese Meaning</th>
                                <th className="py-2 px-3 text-center">Recognition</th>
                                <th className="py-2 px-3 text-center">Listening / Writing</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {allUserWords
                                .filter(
                                  (w) =>
                                    !recentWordSearchQuery.trim() ||
                                    w.word
                                      .toLowerCase()
                                      .includes(recentWordSearchQuery.trim().toLowerCase()) ||
                                    (w.meaning || '')
                                      .toLowerCase()
                                      .includes(recentWordSearchQuery.trim().toLowerCase())
                                )
                                .slice(0, 5)
                                .map((w) => (
                                  <tr key={w.id} className="hover:bg-slate-50/70">
                                    <td className="py-2 px-3 font-bold text-slate-800">{w.word}</td>
                                    <td className="py-2 px-3 text-slate-600">{w.meaning}</td>
                                    <td className="py-2 px-3 text-center">
                                      <span
                                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                                          w.owned
                                            ? 'bg-emerald-100 text-emerald-700'
                                            : 'bg-amber-100 text-amber-700'
                                        }`}
                                      >
                                        {w.owned ? 'Mastered' : 'Learning'}
                                      </span>
                                    </td>
                                    <td className="py-2 px-3 text-center">
                                      <span
                                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                                          w.owned
                                            ? 'bg-emerald-100 text-emerald-700'
                                            : 'bg-amber-100 text-amber-700'
                                        }`}
                                      >
                                        {w.owned ? 'Mastered' : 'Learning'}
                                      </span>
                                    </td>
                                  </tr>
                                ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Bảng danh sách từ vựng khi bấm vào thẻ Voca hoặc nút Play */}
                {vocabView === 'unit' && activeCourse && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        onClick={() => setVocabView('main')}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-600 text-teal-700 text-xs font-bold cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" /> {isVI ? 'Quay lại' : 'Back'} &gt;{' '}
                        {activeCourse.title}
                      </button>

                      <button
                        type="button"
                        onClick={() => setGameSelectCourseModal(activeCourse)}
                        style={{ backgroundColor: themeColor }}
                        className="px-4 py-1.5 rounded-full text-white text-xs font-bold cursor-pointer hover:opacity-90"
                      >
                        🎮 {isVI ? 'Luyện tập 4 Games với bộ này' : 'Practice 4 Games with this list'}
                      </button>
                    </div>

                    <div
                      className={`bg-white ${cardRadiusClass} border border-slate-100 shadow-xs overflow-x-auto`}
                    >
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-slate-100 text-xs font-bold text-slate-600 bg-slate-50/60">
                            <th className="p-4">Word</th>
                            <th className="p-4">Meaning</th>
                            <th className="p-4">Part of speech</th>
                            <th className="p-4">Example</th>
                            <th className="p-4 text-center">Owned</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm">
                          {activeCourse.words.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-50/70">
                              <td className="p-4 font-bold text-slate-800">
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => speakWord(item.word)}
                                    className="p-1.5 rounded-lg hover:bg-teal-50 text-slate-600 hover:text-teal-700 cursor-pointer shrink-0"
                                  >
                                    <Volume2 className="w-4 h-4" />
                                  </button>
                                  <div>
                                    <div>{item.word}</div>
                                    {item.pronunciation && (
                                      <div className="text-[11px] font-normal text-slate-400">
                                        {item.pronunciation}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </td>
                              <td className="p-4 text-slate-600 text-xs sm:text-sm max-w-[210px]">
                                {item.meaning}
                              </td>
                              <td className="p-4 text-xs font-semibold text-slate-600">
                                {item.pos}
                              </td>
                              <td className="p-4 text-xs text-slate-600 max-w-xs leading-relaxed">
                                {item.example}
                              </td>
                              <td className="p-4 text-center">
                                <button
                                  type="button"
                                  role="switch"
                                  aria-checked={!!item.owned}
                                  onClick={() => {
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
                                  className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer inline-flex items-center ${
                                    item.owned ? 'bg-teal-500 justify-end' : 'bg-slate-300 justify-start'
                                  }`}
                                >
                                  <span className="w-5 h-5 rounded-full bg-white shadow-xs block" />
                                </button>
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
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        onClick={() => setVocabView('main')}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-600 text-teal-700 text-xs font-bold cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" /> {isVI ? 'Quay lại' : 'Back'} &gt;
                        Community
                      </button>

                      <button
                        onClick={handleDownloadTemplateCSV}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold hover:bg-teal-100 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        {isVI ? 'Tải File mẫu gốc (7 cột chuẩn)' : 'Download 7-Col CSV Template'}
                      </button>
                    </div>

                    <p className="text-xs text-slate-500">
                      {isVI
                        ? 'Nhấn vào chủ đề mẫu để thêm vào thư viện của bạn (không cho phép trùng tên).'
                        : 'Click a sample topic to add to your library (duplicate names are blocked).'}
                    </p>
                    <div
                      className={`grid gap-4 ${
                        isMobileUI ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'
                      }`}
                    >
                      {COMMUNITY_TOPICS.map((topic) => (
                        <div
                          key={topic.id}
                          onClick={() => {
                            setCommunityError('');
                            setCommunityConfirmTopic(topic);
                          }}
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

            {/* TAB 3: GAMES */}
            {activeTab === 'games' && !activeGameMode && !sessionSummary && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900">
                    {isVI ? 'Trò chơi luyện tập' : 'Practice Games'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isVI
                      ? 'Chọn Folder để trộn tất cả từ vựng bên trong và luyện tập tổng hợp'
                      : 'Select a Folder to shuffle all vocabulary inside and practice together'}
                  </p>
                </div>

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
                              alert(
                                isVI
                                  ? 'Vui lòng thêm từ vựng trước khi chơi!'
                                  : 'Please add vocabulary first!'
                              );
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
                              alert(
                                isVI
                                  ? 'Vui lòng thêm từ vựng trước khi chơi!'
                                  : 'Please add vocabulary first!'
                              );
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
                            {voiceOption.startsWith('en-GB') ? 'UK Accent' : 'US Accent'} •{' '}
                            {speechRate}x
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
                              alert(
                                isVI
                                  ? 'Vui lòng thêm từ vựng trước khi chơi!'
                                  : 'Please add vocabulary first!'
                              );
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
                              alert(
                                isVI
                                  ? 'Vui lòng thêm từ vựng trước khi chơi!'
                                  : 'Please add vocabulary first!'
                              );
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

            {/* CÁC MÀN HÌNH CHƠI GAME & TỔNG KẾT THEO TỪNG VOCA */}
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
                    Word {cardIndex + 1} of {gameWords.length} • {activeGameScope?.title}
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
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700">
                        {gameWords[cardIndex].pos}
                      </span>
                      {gameWords[cardIndex]._sourceCourseTitle && (
                        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-500">
                          {gameWords[cardIndex]._sourceCourseTitle}
                        </span>
                      )}
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        speakWord(gameWords[cardIndex].word);
                      }}
                      className="p-2 rounded-full bg-slate-100 hover:bg-teal-50 text-teal-700 cursor-pointer"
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
                          activeGameScope,
                          gameWords,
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
                          activeGameScope,
                          gameWords,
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
                          activeGameScope,
                          gameWords,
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
                    Batch {matchBatchIndex + 1}/{matchBatches.length} • {activeGameScope?.title}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5 sm:gap-5">
                  <div className="space-y-2.5">
                    <p className="text-[11px] font-extrabold text-slate-400 text-center uppercase">
                      1. VERB
                    </p>
                    {currentMatchBatch.map((item) => {
                      const verbPart = item.word1 || item.word.split(/\s+/)[0] || item.word;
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
                      const prepPart =
                        item.word2 || (parts.length > 1 ? parts.slice(1).join(' ') : '(word)');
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
                                    activeGameScope,
                                    gameWords,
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
                    Question {gameQuestionIndex + 1} of {gameWords.length} • {activeGameScope?.title}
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
                      onClick={() => speakWord(gameWords[gameQuestionIndex].word)}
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

                  {answerFeedback === 'wrong' && (
                    <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-left text-xs space-y-1 max-w-md mx-auto">
                      <p className="font-extrabold text-red-700">
                        ❌ {isVI ? 'Chưa chính xác! Đáp án đúng là:' : 'Not quite! Correct answer:'}{' '}
                        <span className="underline text-emerald-700">
                          {gameWords[gameQuestionIndex].word}
                        </span>{' '}
                        <span className="text-slate-500 font-normal">
                          ({gameWords[gameQuestionIndex].pronunciation})
                        </span>
                      </p>
                      <p className="text-slate-700">
                        <strong>{isVI ? 'Nghĩa:' : 'Meaning:'}</strong>{' '}
                        {gameWords[gameQuestionIndex].meaning}
                      </p>
                      <p className="text-slate-600 italic">
                        <strong>{isVI ? 'Ngữ cảnh:' : 'Example:'}</strong> "
                        {gameWords[gameQuestionIndex].example}"
                      </p>
                    </div>
                  )}

                  <div className="flex items-center justify-center gap-3">
                    {answerFeedback === 'wrong' && (
                      <button
                        type="button"
                        onClick={() => {
                          const nextUnmastered = [
                            ...sessionUnmastered,
                            gameWords[gameQuestionIndex],
                          ];
                          if (gameQuestionIndex + 1 >= gameWords.length) {
                            finishGameSession(
                              activeGameScope,
                              gameWords,
                              sessionMasteredIds,
                              nextUnmastered
                            );
                          } else {
                            setSessionUnmastered(nextUnmastered);
                            setGameQuestionIndex(gameQuestionIndex + 1);
                            setUserTypedAnswer('');
                            setAnswerFeedback(null);
                          }
                        }}
                        className="px-5 py-3 rounded-xl bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                      >
                        {isVI ? 'Bỏ qua câu này →' : 'Skip →'}
                      </button>
                    )}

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
                                activeGameScope,
                                gameWords,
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
                    Word {gameQuestionIndex + 1} of {gameWords.length} • {activeGameScope?.title}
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
                      new RegExp(escapeRegExp(gameWords[gameQuestionIndex].word), 'gi'),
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

                  {answerFeedback === 'wrong' && (
                    <div className="max-w-md mx-auto p-4 rounded-2xl bg-red-50 border border-red-200 text-left text-xs space-y-1.5">
                      <p className="font-extrabold text-red-700">
                        ❌ {isVI ? 'Chưa đúng! Đáp án đúng là:' : 'Incorrect! Correct answer:'}{' '}
                        <span className="text-emerald-700 underline text-sm">
                          {gameWords[gameQuestionIndex].word}
                        </span>
                      </p>
                      <p className="text-slate-700">
                        <strong>{isVI ? 'Nghĩa:' : 'Meaning:'}</strong>{' '}
                        {gameWords[gameQuestionIndex].meaning}
                      </p>
                      <p className="text-slate-600 italic">
                        <strong>{isVI ? 'Ví dụ:' : 'Example:'}</strong> "
                        {gameWords[gameQuestionIndex].example}"
                      </p>
                    </div>
                  )}

                  <div className="flex items-center justify-center gap-3">
                    {answerFeedback === 'wrong' && (
                      <button
                        type="button"
                        onClick={() => {
                          const nextUnmastered = [
                            ...sessionUnmastered,
                            gameWords[gameQuestionIndex],
                          ];
                          if (gameQuestionIndex + 1 >= gameWords.length) {
                            finishGameSession(
                              activeGameScope,
                              gameWords,
                              sessionMasteredIds,
                              nextUnmastered
                            );
                          } else {
                            setSessionUnmastered(nextUnmastered);
                            setGameQuestionIndex(gameQuestionIndex + 1);
                            setUserTypedAnswer('');
                            setAnswerFeedback(null);
                          }
                        }}
                        className="px-5 py-3 rounded-xl bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                      >
                        {isVI ? 'Bỏ qua từ này →' : 'Skip →'}
                      </button>
                    )}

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
                                activeGameScope,
                                gameWords,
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

            {/* MÀN HÌNH TỔNG KẾT SESSION COMPLETED: Thống kê kết quả theo từng Voca */}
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

                {/* Bảng thống kê kết quả theo từng Voca */}
                {sessionSummary.vocaBreakdown && sessionSummary.vocaBreakdown.length > 0 && (
                  <div className="space-y-2.5 pt-1">
                    <p className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">
                      📊{' '}
                      {isVI
                        ? 'Kết quả chi tiết theo từng Voca (Bấm Learn để ôn riêng Voca chưa thuộc):'
                        : 'Breakdown by Voca File (Click Learn to practice a specific Voca):'}
                    </p>
                    <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                      {sessionSummary.vocaBreakdown.map((vItem) => {
                        const isFullyMastered = vItem.mastered === vItem.total;
                        return (
                          <div
                            key={vItem.courseId}
                            className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 ${
                              isFullyMastered
                                ? 'bg-emerald-50/50 border-emerald-200'
                                : 'bg-amber-50/60 border-amber-200'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-extrabold text-xs sm:text-sm text-slate-900 truncate">
                                  📘 {vItem.courseTitle}
                                </span>
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                    isFullyMastered
                                      ? 'bg-emerald-100 text-emerald-700'
                                      : 'bg-red-100 text-red-700'
                                  }`}
                                >
                                  {vItem.mastered}/{vItem.total} ({vItem.pct}%)
                                </span>
                              </div>
                              {vItem.unmasteredWords.length > 0 ? (
                                <p className="text-[11px] text-red-600 mt-1 truncate">
                                  {isVI ? 'Chưa thuộc: ' : 'Unmastered: '}
                                  {vItem.unmasteredWords.map((uw) => uw.word).join(', ')}
                                </p>
                              ) : (
                                <p className="text-[11px] text-emerald-700 mt-0.5">
                                  ✓ {isVI ? 'Đã thuộc toàn bộ Voca này!' : 'All words mastered!'}
                                </p>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                const targetCourse = courses.find((c) => c.id === vItem.courseId);
                                if (targetCourse) {
                                  setSessionSummary(null);
                                  setActiveTab('vocabulary');
                                  setVocabView('main');
                                  setGameSelectCourseModal(targetCourse);
                                }
                              }}
                              className="px-3.5 py-1.5 rounded-full bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-bold shrink-0 cursor-pointer transition"
                            >
                              Learn
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-3 gap-3 pt-2">
                  {/* Chơi lại -> Xáo trộn tiếp danh sách từ để trình tự không giống lần trước */}
                  <button
                    onClick={() => {
                      if (sessionSummary.scope) {
                        beginGameSession(
                          sessionSummary.scope,
                          sessionSummary.lastMode || 'flashcards'
                        );
                      } else {
                        setSessionSummary(null);
                        setPendingGameMode('flashcards');
                      }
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

            {/* TAB 4: STREAK & LEADERBOARD */}
            {activeTab === 'streak' && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    {isVI ? 'Chuỗi học tập & Bảng xếp hạng' : 'Streak & Leaderboard'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isVI
                      ? 'Duy trì chuỗi ngày học mỗi ngày để tích lũy điểm thưởng.'
                      : 'Keep your learning streak alive every day.'}
                  </p>
                </div>

                <div
                  className={`bg-gradient-to-r from-[#DDF4F1] to-[#EAF8F7] p-5 sm:p-6 ${cardRadiusClass} flex items-center justify-between border border-teal-100`}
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
                    <p className="text-xs text-slate-500 mt-1">
                      {isVI
                        ? 'Hoàn thành thêm một ngày học để giữ vững chuỗi của bạn!'
                        : 'Complete another day of learning to keep your streak going!'}
                    </p>
                  </div>
                  <img
                    src="data:image/png;base64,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"
                    alt="Streak Trophy"
                    className="w-14 h-14 object-contain shrink-0 drop-shadow-xs"
                  />
                </div>

                <div
                  className={`grid gap-5 ${
                    isMobileUI ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
                  }`}
                >
                  <div
                    className={`${
                      isMobileUI ? '' : 'lg:col-span-7'
                    } bg-white p-5 ${cardRadiusClass} border border-slate-100 shadow-xs`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-bold text-slate-800">
                          {isVI ? 'Bảng xếp hạng người dùng' : 'User Leaderboard'}
                        </h4>
                        <p className="text-[11px] text-slate-400">
                          {isVI ? 'Điểm kinh nghiệm tuần này' : 'Weekly Experience Points'}
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 text-[11px] font-bold">
                        {isVI ? 'Tuần này' : 'This Week'}
                      </span>
                    </div>

                    <div className="space-y-2.5 text-xs sm:text-sm">
                      {[
                        { rank: '01', name: 'Henry', xp: '2,840 XP' },
                        { rank: '02', name: 'Sophie', xp: '2,610 XP' },
                        {
                          rank: '03',
                          name: `${userDisplayName} (You)`,
                          xp: `${points.toLocaleString()} XP`,
                          me: true,
                        },
                        { rank: '04', name: 'Lucas', xp: '2,120 XP' },
                        { rank: '05', name: 'Chloe', xp: '1,980 XP' },
                      ].map((u) => (
                        <div
                          key={u.rank}
                          className={`flex justify-between items-center p-3 rounded-xl ${
                            u.me ? 'bg-indigo-50 font-bold text-indigo-900' : 'bg-slate-50/60'
                          }`}
                        >
                          <span className="truncate max-w-[220px]">
                            {u.rank} &nbsp; {u.name}
                          </span>
                          <span className="text-xs font-bold">{u.xp}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`${
                      isMobileUI ? '' : 'lg:col-span-5'
                    } bg-white p-5 ${cardRadiusClass} border border-slate-100 shadow-xs flex flex-col`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-bold text-slate-800">
                          {isVI ? 'Bảng xếp hạng bạn bè' : 'Friends Leaderboard'}
                        </h4>
                        <p className="text-[11px] text-slate-400">
                          {isVI
                            ? 'Xem tiến độ học tập của bạn bè'
                            : 'See what your friends are up to'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('vocabulary');
                          setVocabView('classroom');
                        }}
                        className="px-2.5 py-1 rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[11px] font-bold cursor-pointer"
                      >
                        + Invite friends
                      </button>
                    </div>

                    <div className="flex-1 min-h-[190px] rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 flex flex-col items-center justify-center p-6 text-center">
                      <p className="text-xs font-bold text-slate-500">
                        {isVI
                          ? 'Chưa có dữ liệu xếp hạng bạn bè'
                          : 'No friends connected yet'}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-1 max-w-[220px]">
                        {isVI
                          ? 'Tính năng kết nối bạn bè trực tiếp chưa khả dụng trên phiên bản hiện tại.'
                          : 'Friend leaderboard points will appear once friend connections are supported.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: THEME SHOP & CUSTOMIZATION */}
            {activeTab === 'shop' && (
              <div className="space-y-6">
                <div className="flex flex-wrap justify-between items-center gap-3">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                      {isVI ? 'Cửa hàng & Tùy chỉnh giao diện' : 'Theme Shop & Customization'}
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {isVI
                        ? 'Dùng điểm học tập để mở khóa giao diện hoặc tự thiết kế không gian của riêng bạn'
                        : 'Spend your study points on preset themes or design your own workspace look'}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-2xs">
                    <span className="w-4 h-4 rounded-full bg-amber-400 text-white text-[10px] font-extrabold flex items-center justify-center">
                      ¢
                    </span>
                    <span className="text-xs font-extrabold text-slate-800">
                      {points.toLocaleString()} pts
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveTab('games')}
                      className="px-2.5 py-0.5 rounded-full bg-teal-50 hover:bg-teal-100 text-teal-700 text-[11px] font-bold cursor-pointer transition"
                    >
                      + Earn
                    </button>
                  </div>
                </div>

                {/* 1. PRESET THEMES */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold text-teal-800 tracking-wide">
                      1. Preset Themes
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 text-[10px] font-bold">
                      4 Available
                    </span>
                  </div>

                  <div
                    className={`grid gap-3.5 ${
                      isMobileUI
                        ? 'grid-cols-1 sm:grid-cols-2'
                        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'
                    }`}
                  >
                    {[
                      {
                        id: 'classic-teal',
                        name: 'Classic Forest Teal',
                        desc: 'Default calm study palette',
                        color: '#2F6F6D',
                        bg: '#F4F8F8',
                        previewBg: '#F1F5F9',
                        previewCard: '#FFFFFF',
                        previewBar: '#CBD5E1',
                        cost: 0,
                      },
                      {
                        id: 'midnight-focus',
                        name: 'Midnight Focus',
                        desc: 'Low-glare dark mode for night',
                        color: '#1E293B',
                        bg: '#0F172A',
                        previewBg: '#0F172A',
                        previewCard: '#1E293B',
                        previewBar: '#334155',
                        cost: 300,
                      },
                      {
                        id: 'sakura-blossom',
                        name: 'Sakura Blossom',
                        desc: 'Warm soft-pink aesthetic',
                        color: '#BE185D',
                        bg: '#FDF2F8',
                        previewBg: '#FCE7F3',
                        previewCard: '#FFFFFF',
                        previewBar: '#FBCFE8',
                        cost: 450,
                      },
                      {
                        id: 'royal-indigo',
                        name: 'Royal Indigo',
                        desc: 'Clean modern workspace look',
                        color: '#3730A3',
                        bg: '#EEF2FF',
                        previewBg: '#E0E7FF',
                        previewCard: '#FFFFFF',
                        previewBar: '#C7D2FE',
                        cost: 500,
                      },
                    ].map((theme) => {
                      const isEquipped =
                        themeColor.toLowerCase() === theme.color.toLowerCase() &&
                        canvasBg.toLowerCase() === theme.bg.toLowerCase();

                      return (
                        <div
                          key={theme.id}
                          className={`bg-white p-3.5 ${cardRadiusClass} border-2 transition flex flex-col justify-between ${
                            isEquipped
                              ? 'border-teal-600 shadow-sm'
                              : 'border-slate-200/80 hover:border-slate-300'
                          }`}
                        >
                          <div>
                            <div
                              style={{ backgroundColor: theme.previewBg }}
                              className="h-24 rounded-xl mb-3 p-2 flex gap-2 relative overflow-hidden border border-slate-100"
                            >
                              <div
                                style={{ backgroundColor: theme.color }}
                                className="w-7 h-full rounded-md shrink-0"
                              />
                              <div className="flex-1 flex flex-col justify-center gap-2">
                                <div
                                  style={{ backgroundColor: theme.previewCard }}
                                  className="h-7 rounded-md px-2 flex items-center shadow-2xs"
                                >
                                  <div
                                    style={{ backgroundColor: theme.previewBar }}
                                    className="h-1.5 w-12 rounded-full"
                                  />
                                </div>
                                <div
                                  style={{ backgroundColor: theme.previewCard }}
                                  className="h-7 rounded-md px-2 flex items-center shadow-2xs"
                                >
                                  <div
                                    style={{ backgroundColor: theme.previewBar }}
                                    className="h-1.5 w-16 rounded-full"
                                  />
                                </div>
                              </div>

                              {isEquipped && (
                                <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[9px] font-bold shadow-2xs">
                                  Equipped
                                </span>
                              )}
                            </div>

                            <h4 className="font-extrabold text-sm text-slate-900">{theme.name}</h4>
                            <p className="text-[11px] text-slate-400 mt-0.5">{theme.desc}</p>

                            <div className="mt-2.5 flex items-center gap-1.5 text-[11px] font-bold">
                              {theme.cost === 0 ? (
                                <span className="text-slate-400">Free Default</span>
                              ) : (
                                <>
                                  <span className="w-3.5 h-3.5 rounded-full bg-amber-400 text-white text-[9px] font-extrabold inline-flex items-center justify-center">
                                    ¢
                                  </span>
                                  <span className="text-amber-600">{theme.cost} pts</span>
                                </>
                              )}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              if (!isEquipped && theme.cost > 0) {
                                if (points < theme.cost) {
                                  alert(
                                    isVI
                                      ? `Bạn cần ${theme.cost} pts để mở khóa "${theme.name}"!`
                                      : `You need ${theme.cost} pts to unlock "${theme.name}"!`
                                  );
                                  return;
                                }
                                setPoints((p) => p - theme.cost);
                              }
                              setThemeColor(theme.color);
                              setCanvasBg(theme.bg);
                              setStudioAccent(theme.color);
                              setStudioCanvasBg(theme.bg);
                            }}
                            style={
                              isEquipped ? {} : { backgroundColor: theme.color, color: '#ffffff' }
                            }
                            className={`mt-4 w-full py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                              isEquipped
                                ? 'bg-slate-100 text-slate-500 cursor-default'
                                : 'hover:opacity-90 shadow-2xs'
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
                    <span className="text-xs font-extrabold text-amber-800 tracking-wide">
                      2. Custom Theme Studio
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-bold">
                      Create Your Own
                    </span>
                  </div>

                  <div
                    className={`bg-white ${cardRadiusClass} p-5 sm:p-6 border border-slate-200/80 shadow-xs grid gap-6 ${
                      isMobileUI ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
                    }`}
                  >
                    <div className={`${isMobileUI ? '' : 'lg:col-span-6'} space-y-5`}>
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
                              type="button"
                              key={hex}
                              onClick={() => setStudioAccent(hex)}
                              style={{ backgroundColor: hex }}
                              className={`w-7 h-7 rounded-full cursor-pointer transition ${
                                studioAccent.toLowerCase() === hex.toLowerCase()
                                  ? 'ring-2 ring-offset-2 ring-slate-800 scale-110'
                                  : 'hover:scale-105'
                              }`}
                            />
                          ))}

                          <label
                            title={isVI ? 'Chọn màu tùy chỉnh' : 'Pick custom color'}
                            className="w-7 h-7 rounded-full border border-dashed border-slate-400 flex items-center justify-center text-slate-500 cursor-pointer hover:bg-slate-50"
                          >
                            <Plus className="w-3.5 h-3.5" />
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
                        <p className="text-xs font-bold text-slate-700 mb-2.5">Canvas Background</p>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { id: 'slate', label: '☀️ Soft Slate', bg: '#F4F8F8', dark: false },
                            { id: 'paper', label: '📜 Warm Paper', bg: '#FEF9EE', dark: false },
                            { id: 'night', label: '🌙 Deep Night', bg: '#0F172A', dark: true },
                          ].map((item) => {
                            const active = studioCanvasBg.toLowerCase() === item.bg.toLowerCase();
                            return (
                              <button
                                type="button"
                                key={item.id}
                                onClick={() => setStudioCanvasBg(item.bg)}
                                className={`py-2 px-2 rounded-xl border text-[11px] font-bold cursor-pointer transition truncate ${
                                  active ? 'ring-2 ring-teal-600 border-teal-600' : 'border-slate-200'
                                } ${
                                  item.dark
                                    ? 'bg-slate-900 text-white'
                                    : item.id === 'paper'
                                    ? 'bg-amber-50/70 text-slate-800'
                                    : 'bg-white text-slate-800'
                                }`}
                              >
                                {item.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-bold text-slate-700 mb-2.5">
                          Card Style &amp; Roundness
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { label: 'Sharp (8px)', cls: 'rounded-lg' },
                            { label: 'Rounded (16px)', cls: 'rounded-2xl' },
                            { label: 'Pill (24px)', cls: 'rounded-3xl' },
                          ].map((r) => {
                            const active = studioRadius === r.cls;
                            return (
                              <button
                                type="button"
                                key={r.label}
                                onClick={() => setStudioRadius(r.cls)}
                                className={`py-2 px-2 rounded-xl border text-[11px] font-bold cursor-pointer transition truncate ${
                                  active
                                    ? 'bg-teal-700 text-white border-teal-700 shadow-2xs'
                                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                                }`}
                              >
                                {r.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            if (points < 600) {
                              alert(
                                isVI
                                  ? 'Bạn cần ít nhất 600 pts để lưu và áp dụng giao diện tùy chỉnh!'
                                  : 'You need 600 pts to save and apply a custom theme!'
                              );
                              return;
                            }
                            setPoints((p) => p - 600);
                            setThemeColor(studioAccent);
                            setCanvasBg(studioCanvasBg);
                            setCardRadiusClass(studioRadius);
                            alert(
                              isVI
                                ? 'Đã lưu và áp dụng giao diện mới cho toàn bộ web! (-600 pts)'
                                : 'Custom theme saved and applied! (-600 pts)'
                            );
                          }}
                          style={{ backgroundColor: studioAccent }}
                          className="flex-1 py-2.5 px-4 rounded-xl text-white font-bold text-xs cursor-pointer hover:opacity-90 transition shadow-2xs"
                        >
                          Save &amp; Apply (600 pts)
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setStudioAccent('#2F6F6D');
                            setStudioCanvasBg('#F4F8F8');
                            setStudioRadius('rounded-2xl');
                            setThemeColor('#2F6F6D');
                            setCanvasBg('#F4F8F8');
                            setCardRadiusClass('rounded-2xl');
                          }}
                          className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer transition"
                        >
                          Reset
                        </button>
                      </div>
                    </div>

                    {/* LIVE PREVIEW Real-time */}
                    <div className={`${isMobileUI ? '' : 'lg:col-span-6'} flex flex-col`}>
                      <div className="flex items-center justify-between text-[11px] mb-2">
                        <span className="font-bold text-slate-400 uppercase tracking-wider">
                          LIVE PREVIEW
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 font-bold">
                          ● Real-time
                        </span>
                      </div>

                      <div
                        style={{ backgroundColor: studioCanvasBg }}
                        className="flex-1 rounded-2xl border border-slate-200 overflow-hidden flex min-h-[225px] transition-colors duration-300"
                      >
                        <div
                          style={{ backgroundColor: studioAccent }}
                          className="w-24 sm:w-28 p-3 text-white flex flex-col gap-2 shrink-0 transition-colors duration-300"
                        >
                          <span className="text-[10px] font-extrabold tracking-tight mb-1">
                            4STHECASE
                          </span>
                          <span className="text-[10px] bg-white/20 px-2.5 py-1.5 rounded-lg font-bold">
                            Dashboard
                          </span>
                          <span className="text-[10px] text-white/75 px-2.5 py-1">Vocabulary</span>
                          <span className="text-[10px] text-white/75 px-2.5 py-1">Games</span>
                        </div>

                        <div className="flex-1 p-3.5 space-y-2.5 min-w-0">
                          <p
                            className={`text-[10px] font-extrabold tracking-wide ${
                              studioCanvasBg.toLowerCase() === '#0f172a' ||
                              studioCanvasBg.toLowerCase() === '#1e293b'
                                ? 'text-slate-100'
                                : 'text-slate-800'
                            }`}
                          >
                            WELCOME BACK
                          </p>

                          <div className="grid grid-cols-2 gap-2.5">
                            <div
                              className={`bg-white p-2.5 ${studioRadius} border border-slate-100 shadow-2xs transition-all duration-300`}
                            >
                              <p className="text-[10px] font-bold text-slate-700">Daily Tasks</p>
                              <div className="h-1.5 w-full bg-slate-100 rounded-full mt-2 overflow-hidden">
                                <div
                                  style={{ backgroundColor: studioAccent }}
                                  className="h-full w-3/4 rounded-full transition-colors duration-300"
                                />
                              </div>
                            </div>

                            <div
                              className={`bg-white p-2.5 ${studioRadius} border border-slate-100 shadow-2xs transition-all duration-300`}
                            >
                              <p className="text-[10px] font-bold text-slate-700">
                                Current Streak 🔥
                              </p>
                              <p
                                style={{ color: studioAccent }}
                                className="text-xs font-extrabold mt-1 transition-colors duration-300"
                              >
                                {currentStreakCount} Days
                              </p>
                            </div>
                          </div>

                          <div
                            className={`bg-white p-2.5 ${studioRadius} border border-slate-100 shadow-2xs transition-all duration-300`}
                          >
                            <p className="text-[10px] font-bold text-slate-700 mb-1">
                              Recently Studied
                            </p>
                            <span className="inline-block px-2 py-0.5 rounded-md bg-teal-50 text-teal-700 text-[9px] font-semibold">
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

          {/* Modal chọn FOLDER trước khi bắt đầu chơi Game (Trộn tất cả từ vựng trong Folder đó) */}
          {pendingGameMode && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-3xl p-6 max-w-md w-full relative shadow-2xl space-y-3">
                <div className="flex items-center justify-between mb-1">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-700">
                      {isVI ? 'TRỘN TỪ VỰNG THEO FOLDER' : 'SHUFFLE WORDS BY FOLDER'}
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900">
                      {isVI ? 'Chọn Folder để luyện tập' : 'Select a Folder to Practice'}
                    </h3>
                  </div>
                  <button
                    onClick={() => setPendingGameMode(null)}
                    className="text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-2.5 max-h-80 overflow-y-auto">
                  {/* Danh sách các Folder người dùng đã tạo */}
                  {folders.map((f) => {
                    const fCourses = courses.filter((c) => c.folderId === f.id);
                    const fWords = fCourses.flatMap((c) => c.words);
                    const ownedCnt = fWords.filter((w) => w.owned).length;
                    const pct =
                      fWords.length > 0 ? Math.round((ownedCnt / fWords.length) * 100) : 0;

                    return (
                      <button
                        key={f.id}
                        onClick={() =>
                          beginGameSession(
                            { type: 'folder', id: f.id, title: `📁 ${f.name}` },
                            pendingGameMode
                          )
                        }
                        className="w-full p-4 rounded-2xl border border-teal-200 bg-teal-50/30 hover:border-teal-600 hover:bg-teal-50 text-left flex items-center justify-between transition cursor-pointer"
                      >
                        <div>
                          <h4 className="font-extrabold text-sm text-slate-900">📁 {f.name}</h4>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {fCourses.length} Voca files • {fWords.length} words • {pct}% mastered
                          </p>
                        </div>
                        <span className="text-teal-700 font-bold text-xs">Start →</span>
                      </button>
                    );
                  })}

                  {/* Tùy chọn trộn tất cả từ vựng trong toàn bộ kho */}
                  <button
                    onClick={() =>
                      beginGameSession(
                        {
                          type: 'all',
                          id: 'all',
                          title: isVI ? 'Tất cả kho từ vựng' : 'All Vocabulary',
                        },
                        pendingGameMode
                      )
                    }
                    className="w-full p-4 rounded-2xl border border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/40 text-left flex items-center justify-between transition cursor-pointer"
                  >
                    <div>
                      <h4 className="font-extrabold text-sm text-slate-900">
                        🗂️ {isVI ? 'Tất cả từ vựng (All Courses)' : 'All Courses (Mixed)'}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {courses.length} Voca files • {allUserWords.length} words
                      </p>
                    </div>
                    <span className="text-indigo-700 font-bold text-xs">Start →</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Modal xác nhận XÓA CHỦ ĐỀ */}
          {courseToDelete && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-3xl p-6 max-w-sm w-full relative shadow-2xl space-y-4 text-center">
                <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto">
                  <Trash2 className="w-6 h-6" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900">
                  {isVI
                    ? `Xóa chủ đề "${courseToDelete.title}"?`
                    : `Delete "${courseToDelete.title}"?`}
                </h3>
                <p className="text-xs text-slate-500">
                  {isVI
                    ? 'Hành động này sẽ xóa chủ đề và toàn bộ từ vựng bên trong khỏi thư viện.'
                    : 'This will remove the topic and all its words from your library.'}
                </p>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    onClick={() => setCourseToDelete(null)}
                    className="py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
                  >
                    {isVI ? 'Hủy' : 'Cancel'}
                  </button>
                  <button
                    onClick={handleDeleteCourse}
                    className="py-2.5 rounded-xl bg-red-600 text-white text-xs font-bold cursor-pointer"
                  >
                    {isVI ? 'Xóa ngay' : 'Delete'}
                  </button>
                </div>
              </div>
            </div>
          )}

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
                      <p className="text-xs text-sky-700 font-bold mt-0.5">0358220594</p>
                    </div>
                    <a
                      href="tel:0358220594"
                      style={{ backgroundColor: themeColor }}
                      className="p-2.5 rounded-xl text-white hover:opacity-90"
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                  </div>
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
                  Gồm {communityConfirmTopic.words.length} cụm từ mẫu.
                </p>

                {communityError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-bold">
                    ⚠️ {communityError}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={() => {
                      setCommunityError('');
                      setCommunityConfirmTopic(null);
                    }}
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
              <div className="bg-white rounded-3xl p-6 max-w-md w-full relative shadow-2xl max-h-[90vh] overflow-y-auto">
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
                        ? 'Bạn chỉ cần điền từ tiếng Anh, hệ thống tự nhận diện loại từ, nghĩa và ví dụ!'
                        : 'Just enter English words—the system automatically detects Part of Speech, Meaning, and Examples!'}
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-4 rounded-2xl bg-purple-50 text-center">
                        <h4 className="font-bold text-sm mb-1">
                          {isVI ? 'Nhập thủ công' : 'Add Manually'}
                        </h4>
                        <p className="text-[11px] text-slate-500 mb-3">
                          {isVI ? 'Điền 1 từ hoặc nhiều từ' : 'Type 1 or multiple words'}
                        </p>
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
                        <p className="text-[11px] text-slate-500 mb-3">
                          {isVI ? 'Có sẵn File mẫu gốc' : 'Includes original template'}
                        </p>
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
                    <div className="flex items-center gap-3 pb-1">
                      <div className="w-11 h-11 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                        <BookOpen className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-extrabold text-slate-900">Add a new word</h3>
                        <p className="text-xs text-slate-400">
                          Fill in the information below to add a new word
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-12 items-center gap-2">
                      <label className="col-span-4 text-xs font-bold text-slate-700">Word</label>
                      <input
                        required
                        placeholder="e.g. take"
                        value={newWordForm.word}
                        onChange={(e) => setNewWordForm({ ...newWordForm, word: e.target.value })}
                        className="col-span-8 px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-purple-500"
                      />
                    </div>

                    <div className="grid grid-cols-12 items-center gap-2">
                      <label className="col-span-4 text-xs font-bold text-slate-700">word</label>
                      <input
                        placeholder="e.g. medicine / part 2 (optional)"
                        value={newWordForm.word2}
                        onChange={(e) => setNewWordForm({ ...newWordForm, word2: e.target.value })}
                        className="col-span-8 px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-purple-500"
                      />
                    </div>

                    <div className="grid grid-cols-12 items-center gap-2">
                      <label className="col-span-4 text-xs font-bold text-slate-700">
                        Pronunciation
                      </label>
                      <input
                        placeholder="e.g. /ˈbjuː.tɪ.fəl/"
                        value={newWordForm.pronunciation}
                        onChange={(e) =>
                          setNewWordForm({ ...newWordForm, pronunciation: e.target.value })
                        }
                        className="col-span-8 px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-purple-500"
                      />
                    </div>

                    <div className="grid grid-cols-12 items-center gap-2">
                      <label className="col-span-4 text-xs font-bold text-slate-700">Meaning</label>
                      <input
                        placeholder="e.g. đẹp, xinh đẹp"
                        value={newWordForm.meaning}
                        onChange={(e) =>
                          setNewWordForm({ ...newWordForm, meaning: e.target.value })
                        }
                        className="col-span-8 px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-purple-500"
                      />
                    </div>

                    <div className="grid grid-cols-12 items-center gap-2">
                      <label className="col-span-4 text-xs font-bold text-slate-700">
                        Part of Speech
                      </label>
                      <select
                        value={newWordForm.pos}
                        onChange={(e) => setNewWordForm({ ...newWordForm, pos: e.target.value })}
                        className="col-span-8 px-3.5 py-2 rounded-xl border border-slate-200 text-xs bg-white text-slate-700 focus:outline-none focus:border-purple-500"
                      >
                        <option value="">Select type</option>
                        {PART_OF_SPEECH_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-12 items-center gap-2">
                      <label className="col-span-4 text-xs font-bold text-slate-700">
                        Expressions
                      </label>
                      <input
                        placeholder="e.g. a beautiful mind, look beautiful"
                        value={newWordForm.expressions}
                        onChange={(e) =>
                          setNewWordForm({ ...newWordForm, expressions: e.target.value })
                        }
                        className="col-span-8 px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-purple-500"
                      />
                    </div>

                    <div className="grid grid-cols-12 items-center gap-2">
                      <label className="col-span-4 text-xs font-bold text-slate-700">Example</label>
                      <input
                        placeholder="e.g. She is a beautiful girl."
                        value={newWordForm.example}
                        onChange={(e) =>
                          setNewWordForm({ ...newWordForm, example: e.target.value })
                        }
                        className="col-span-8 px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-purple-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="grid grid-cols-12 items-center gap-2">
                        <label className="col-span-4 text-xs font-bold text-slate-700">
                          Word list
                        </label>
                        <select
                          value={newWordForm.courseName}
                          onChange={(e) =>
                            setNewWordForm({ ...newWordForm, courseName: e.target.value })
                          }
                          className="col-span-8 px-3.5 py-2 rounded-xl border border-slate-200 text-xs bg-white text-slate-700 focus:outline-none focus:border-purple-500"
                        >
                          <option value="">
                            Auto new (Voca_U{courses.length + 1}_{(userLevel || 'B1').toUpperCase()})
                          </option>
                          {courses.map((c) => (
                            <option key={c.id} value={String(c.id)}>
                              {c.title}
                            </option>
                          ))}
                          <option value="__custom__">+ Tự đặt tên file mới...</option>
                        </select>
                      </div>

                      {newWordForm.courseName === '__custom__' && (
                        <div className="grid grid-cols-12 items-center gap-2">
                          <span className="col-span-4 text-[11px] font-semibold text-purple-700">
                            Tên file mới
                          </span>
                          <input
                            type="text"
                            required
                            autoFocus
                            placeholder={`VD: Voca_U${courses.length + 1}_${(
                              userLevel || 'B1'
                            ).toUpperCase()}_Topic`}
                            value={newWordForm.customListName}
                            onChange={(e) =>
                              setNewWordForm({ ...newWordForm, customListName: e.target.value })
                            }
                            className="col-span-8 px-3.5 py-2 rounded-xl border border-purple-300 bg-purple-50/40 text-xs focus:outline-none focus:border-purple-600"
                          />
                        </div>
                      )}
                    </div>

                    <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setAddModalStep(null)}
                        className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold cursor-pointer shadow-xs"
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

                    <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 space-y-2">
                      <p className="text-xs font-extrabold text-amber-900">
                        📋{' '}
                        {isVI
                          ? 'Hướng dẫn sử dụng File mẫu (7 cột A–G):'
                          : 'How to use the 7-Column Template:'}
                      </p>
                      <ol className="list-decimal list-inside text-[11px] text-amber-900/90 space-y-1">
                        <li>
                          {isVI
                            ? 'Bấm nút bên dưới để tải File mẫu (Word 1, Word 2, Pronunciation, Meaning, Part of Speech, Category, Example Sentence).'
                            : 'Click below to download the 7-column template.'}
                        </li>
                        <li>
                          {isVI
                            ? 'Mở file bằng Excel/Google Sheets, điền từ vựng vào và lưu lại.'
                            : 'Fill in your vocabulary in Excel/Google Sheets and save.'}
                        </li>
                        <li>
                          {isVI
                            ? 'Tải file lên tại đây (không cho phép trùng tên file hoặc chủ đề).'
                            : 'Upload the file here (duplicate file/topic names are blocked).'}
                        </li>
                      </ol>
                      <button
                        type="button"
                        onClick={handleDownloadTemplateCSV}
                        className="w-full py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition"
                      >
                        <Download className="w-4 h-4" />
                        {isVI ? 'Tải File mẫu (.CSV chuẩn Excel)' : 'Download Template (.CSV)'}
                      </button>
                    </div>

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
                            ? 'Ví dụ: IELTS Speaking (để trống sẽ lấy tên file)'
                            : 'e.g. IELTS Speaking (defaults to file name)'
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
                          ? 'Chọn file đã thêm từ vựng (.csv, .xlsx, .xls)'
                          : 'Select your updated file (.csv, .xlsx, .xls)'}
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
              <div className="bg-white rounded-3xl p-6 max-w-md w-full relative space-y-4 max-h-[90vh] overflow-y-auto">
                <button
                  onClick={() => setShowProfileModal(false)}
                  className="absolute top-5 right-5 text-slate-400"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-full bg-sky-500 text-white text-xl font-bold flex items-center justify-center uppercase shrink-0">
                    {userDisplayName.charAt(0) || 'U'}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-extrabold truncate">{userDisplayName}</h3>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-bold">
                        👑 {userLevel || 'B1'}
                      </span>
                      {userTargetLevel && (
                        <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200 text-[10px] font-bold">
                          Goal: {userTargetLevel}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 truncate">{currentUserEmail}</p>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-600">
                    {isVI ? 'Họ và tên hiển thị' : 'Full Name'}
                  </label>
                  <input
                    type="text"
                    value={editNameInput}
                    onChange={(e) => setEditNameInput(e.target.value)}
                    className="w-full mt-1 px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-xs font-bold text-slate-600">
                      {isVI ? 'Trình độ hiện tại' : 'Current Level'}
                    </label>
                    <select
                      value={userLevel || 'B1'}
                      onChange={(e) => {
                        const val = e.target.value;
                        setUserLevel(val);
                        localStorage.setItem(`4s_level_${currentUserEmail}`, val);
                      }}
                      className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                    >
                      {CEFR_LEVEL_OPTIONS.map((opt) => (
                        <option key={opt.code} value={opt.code}>
                          {opt.code}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-600">
                      {isVI ? 'Mục tiêu đầu ra' : 'Target Goal'}
                    </label>
                    <select
                      value={userTargetLevel || 'B2'}
                      onChange={(e) => {
                        const val = e.target.value;
                        setUserTargetLevel(val);
                        localStorage.setItem(`4s_target_${currentUserEmail}`, val);
                      }}
                      className="w-full mt-1 px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                    >
                      {CEFR_LEVEL_OPTIONS.map((opt) => (
                        <option key={opt.code} value={opt.code}>
                          {opt.code}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  onClick={() => {
                    const clean = editNameInput.trim();
                    if (clean) {
                      setCurrentUserFullName(clean);
                      localStorage.setItem('4s_current_user_name', clean);
                      const updatedUsers = registeredUsers.map((u) =>
                        u.email === currentUserEmail ? { ...u, fullName: clean } : u
                      );
                      setRegisteredUsers(updatedUsers);
                      localStorage.setItem('4s_registered_users_v2', JSON.stringify(updatedUsers));
                    }
                    setShowProfileModal(false);
                  }}
                  style={{ backgroundColor: themeColor }}
                  className="w-full py-2.5 rounded-xl text-white text-xs font-bold cursor-pointer"
                >
                  {isVI ? 'Lưu thay đổi' : 'Save Changes'}
                </button>
              </div>
            </div>
          )}

          {/* Modal System Settings (Sửa lỗi đọc 2 lần + Thêm điều chỉnh tốc độ phát dưới Volume) */}
          {showSettingsModal && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full relative space-y-5 shadow-2xl max-h-[92vh] overflow-y-auto">
                <button
                  onClick={() => setShowSettingsModal(false)}
                  className="absolute top-5 right-5 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
                <h3 className="text-xl font-extrabold flex items-center gap-2 text-slate-900">
                  ⚙️ {isVI ? 'Cài đặt hệ thống' : 'System Settings'}
                </h3>

                {/* Giọng đọc Nam / Nữ Anh - Anh & Anh - Mỹ */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-800">
                      {isVI ? 'Giọng đọc & Giới tính' : 'Voice Accent & Gender'}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        speakWord(
                          voiceOption.startsWith('en-GB')
                            ? 'Hello! This is British English pronunciation.'
                            : 'Hello! This is American English pronunciation.'
                        )
                      }
                      className="px-3 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-bold cursor-pointer"
                    >
                      ▶️ {isVI ? 'Nghe thử' : 'Test Voice'}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-2">
                      <p className="text-xs font-extrabold text-slate-700 text-center">
                        🇬🇧 English (UK)
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setVoiceOption('en-GB-female');
                          speakWord('British English female voice');
                        }}
                        style={
                          voiceOption === 'en-GB-female' ? { backgroundColor: themeColor } : {}
                        }
                        className={`w-full py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
                          voiceOption === 'en-GB-female'
                            ? 'text-white shadow-xs'
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        👩 Female
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setVoiceOption('en-GB-male');
                          speakWord('British English male voice');
                        }}
                        style={voiceOption === 'en-GB-male' ? { backgroundColor: themeColor } : {}}
                        className={`w-full py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
                          voiceOption === 'en-GB-male'
                            ? 'text-white shadow-xs'
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        👨 Male
                      </button>
                    </div>

                    <div className="p-3 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-2">
                      <p className="text-xs font-extrabold text-slate-700 text-center">
                        🇺🇸 English (US)
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setVoiceOption('en-US-female');
                          speakWord('American English female voice');
                        }}
                        style={
                          voiceOption === 'en-US-female' ? { backgroundColor: themeColor } : {}
                        }
                        className={`w-full py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
                          voiceOption === 'en-US-female'
                            ? 'text-white shadow-xs'
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        👩 Female
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setVoiceOption('en-US-male');
                          speakWord('American English male voice');
                        }}
                        style={voiceOption === 'en-US-male' ? { backgroundColor: themeColor } : {}}
                        className={`w-full py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
                          voiceOption === 'en-US-male'
                            ? 'text-white shadow-xs'
                            : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        👨 Male
                      </button>
                    </div>
                  </div>
                </div>

                {/* Display Language */}
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      {isVI ? 'Ngôn ngữ hiển thị' : 'Display Language'}
                    </p>
                  </div>
                  <select
                    value={displayLang}
                    onChange={(e) => setDisplayLang(e.target.value)}
                    className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white cursor-pointer"
                  >
                    <option value="en">🇺🇸 English</option>
                    <option value="vi">🇻🇳 Tiếng Việt</option>
                  </select>
                </div>

                {/* Volume */}
                <div className="flex justify-between items-center gap-4">
                  <div>
                    <p className="text-sm font-bold text-slate-800">
                      {isVI ? 'Âm thanh & Phát âm' : 'Background Audio'}
                    </p>
                    <p className="text-xs font-bold text-teal-700">Volume: {volume}%</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={volume}
                      onChange={(e) => setVolume(Number(e.target.value))}
                      className="w-28 accent-teal-600 cursor-pointer"
                    />
                    <input
                      type="checkbox"
                      checked={bgMusicOn}
                      onChange={(e) => setBgMusicOn(e.target.checked)}
                      className="w-4 h-4 accent-teal-600 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Playback Speed (Đặt ngay dưới Volume: 0.5x, 0.75x, 1x, 1.25x, 1.5x) */}
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                      <Gauge className="w-4 h-4 text-teal-700" />
                      {isVI ? 'Tốc độ phát âm' : 'Playback Speed'}
                    </p>
                    <span className="px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 text-xs font-extrabold">
                      {speechRate}x
                    </span>
                  </div>

                  <div className="grid grid-cols-5 gap-1.5">
                    {PLAYBACK_SPEED_OPTIONS.map((rate) => {
                      const isSelected = speechRate === rate;
                      return (
                        <button
                          key={rate}
                          type="button"
                          onClick={() => {
                            setSpeechRate(rate);
                            speakWord('Practice makes perfect', rate);
                          }}
                          style={isSelected ? { backgroundColor: themeColor } : {}}
                          className={`py-2 rounded-xl text-xs font-bold cursor-pointer transition ${
                            isSelected
                              ? 'text-white shadow-xs'
                              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {rate}x
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Delete Account */}
                <div className="p-4 rounded-2xl bg-red-50 border border-red-200 flex justify-between items-center">
                  <div>
                    <p className="text-sm font-bold text-red-700">
                      {isVI ? 'Xóa tài khoản' : 'Delete Account'}
                    </p>
                    <p className="text-[11px] text-red-500">
                      {isVI
                        ? 'Xóa vĩnh viễn toàn bộ từ vựng & chuỗi ngày học'
                        : 'Permanently erase phrases & streak'}
                    </p>
                  </div>
                  <button
                    onClick={() => setShowDeleteConfirm(true)}
                    className="px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold cursor-pointer"
                  >
                    {isVI ? 'Xóa' : 'Delete'}
                  </button>
                </div>

                {showDeleteConfirm && (
                  <div className="p-4 rounded-2xl bg-red-100 text-center space-y-2">
                    <p className="text-xs font-bold text-red-900">
                      {isVI ? 'Bạn chắc chắn muốn xóa toàn bộ tài khoản?' : 'Are you sure?'}
                    </p>
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => {
                          const remainingUsers = registeredUsers.filter(
                            (u) => u.email !== currentUserEmail
                          );
                          setRegisteredUsers(remainingUsers);
                          localStorage.setItem(
                            '4s_registered_users_v2',
                            JSON.stringify(remainingUsers)
                          );
                          localStorage.removeItem(`4s_courses_${currentUserEmail}`);
                          localStorage.removeItem(`4s_folders_${currentUserEmail}`);
                          localStorage.removeItem('4s_current_user');
                          localStorage.removeItem('4s_current_user_name');
                          setShowDeleteConfirm(false);
                          setShowSettingsModal(false);
                          setIsLoggedIn(false);
                        }}
                        className="px-3 py-1 bg-red-600 text-white rounded-lg text-xs font-bold"
                      >
                        Yes, Delete
                      </button>
                      <button
                        onClick={() => setShowDeleteConfirm(false)}
                        className="px-3 py-1 bg-white rounded-lg text-xs font-bold"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Modal Add Folder (Gom từ 2 file Voca trở lên thành 1 Folder) */}
          {showAddFolderModal && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-3xl p-6 max-w-sm w-full relative shadow-2xl space-y-4">
                <button
                  onClick={() => setShowAddFolderModal(false)}
                  className="absolute top-5 right-5 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                    <FolderPlus className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      {isVI ? 'Tạo Folder mới' : 'Create New Folder'}
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      {isVI
                        ? `Đang gom ${selectedVocaIds.length} thẻ Voca đã chọn`
                        : `Grouping ${selectedVocaIds.length} selected Voca files`}
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {isVI ? 'Tên Folder' : 'Folder Name'}
                  </label>
                  <input
                    type="text"
                    autoFocus
                    placeholder="e.g. Travel, IEM, IELTS Unit 1-3..."
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-teal-600"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowAddFolderModal(false)}
                    className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
                  >
                    {isVI ? 'Hủy' : 'Cancel'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const cleanName = newFolderName.trim();
                      if (!cleanName) return;
                      const newFolder = { id: Date.now(), name: cleanName };
                      saveFoldersToStorage([...folders, newFolder]);
                      const updatedCourses = courses.map((c) =>
                        selectedVocaIds.includes(c.id) ? { ...c, folderId: newFolder.id } : c
                      );
                      saveCoursesToStorage(updatedCourses);
                      setSelectedVocaIds([]);
                      setVocabFilterTab('all-folders');
                      setSelectedFolderId(null);
                      setShowAddFolderModal(false);
                    }}
                    style={{ backgroundColor: themeColor }}
                    className="px-5 py-2 rounded-xl text-white text-xs font-bold cursor-pointer"
                  >
                    {isVI ? 'Tạo Folder' : 'Create Folder'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Modal Đổi tên file Voca */}
          {renameCourseTarget && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-3xl p-6 max-w-sm w-full relative shadow-2xl space-y-4">
                <h3 className="text-base font-extrabold text-slate-900">
                  {isVI ? 'Đổi tên tệp từ vựng' : 'Rename Voca File'}
                </h3>
                <input
                  type="text"
                  autoFocus
                  value={renameCourseInput}
                  onChange={(e) => setRenameCourseInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-teal-600"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setRenameCourseTarget(null)}
                    className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
                  >
                    {isVI ? 'Hủy' : 'Cancel'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const clean = renameCourseInput.trim();
                      if (!clean) return;
                      const updated = courses.map((c) =>
                        c.id === renameCourseTarget.id ? { ...c, title: clean } : c
                      );
                      saveCoursesToStorage(updated);
                      setRenameCourseTarget(null);
                    }}
                    style={{ backgroundColor: themeColor }}
                    className="px-5 py-2 rounded-xl text-white text-xs font-bold cursor-pointer"
                  >
                    {isVI ? 'Lưu' : 'Save'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Modal Chuyển file Voca vào Folder */}
          {moveFolderTargetCourse && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-3xl p-6 max-w-sm w-full relative shadow-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-extrabold text-slate-900">
                    {isVI
                      ? `Chuyển "${moveFolderTargetCourse.title}" vào:`
                      : `Move "${moveFolderTargetCourse.title}" to:`}
                  </h3>
                  <button
                    onClick={() => setMoveFolderTargetCourse(null)}
                    className="text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  <button
                    type="button"
                    onClick={() => {
                      const updated = courses.map((c) =>
                        c.id === moveFolderTargetCourse.id ? { ...c, folderId: null } : c
                      );
                      saveCoursesToStorage(updated);
                      setMoveFolderTargetCourse(null);
                    }}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-left text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    📂 {isVI ? 'Ngoài thư mục chính (Không thuộc Folder)' : 'Root Library (No Folder)'}
                  </button>
                  {folders.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        const updated = courses.map((c) =>
                          c.id === moveFolderTargetCourse.id ? { ...c, folderId: f.id } : c
                        );
                        saveCoursesToStorage(updated);
                        setMoveFolderTargetCourse(null);
                      }}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-left text-xs font-bold text-teal-800 hover:bg-teal-50 cursor-pointer"
                    >
                      📁 {f.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Modal chọn Game khi bấm nút Learn trên thẻ Voca (Chơi riêng 1 Voca đó) */}
          {gameSelectCourseModal && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-3xl p-6 max-w-md w-full relative shadow-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600">
                      LEARN VOCA ({gameSelectCourseModal.words.length} WORDS)
                    </span>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      {gameSelectCourseModal.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setGameSelectCourseModal(null)}
                    className="text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    {
                      mode: 'flashcards',
                      title: 'Flashcards',
                      desc: 'Flip & memorize',
                      bg: 'bg-amber-50 border-amber-200 text-amber-900',
                    },
                    {
                      mode: 'matching',
                      title: 'Word Matching',
                      desc: 'Pair verb & meaning',
                      bg: 'bg-emerald-50 border-emerald-200 text-emerald-900',
                    },
                    {
                      mode: 'dictation',
                      title: 'Dictation',
                      desc: 'Listen & type',
                      bg: 'bg-blue-50 border-blue-200 text-blue-900',
                    },
                    {
                      mode: 'spelling',
                      title: 'Spelling',
                      desc: 'Write from context',
                      bg: 'bg-purple-50 border-purple-200 text-purple-900',
                    },
                  ].map((g) => (
                    <button
                      key={g.mode}
                      type="button"
                      onClick={() => {
                        const target = gameSelectCourseModal;
                        setGameSelectCourseModal(null);
                        setActiveTab('games');
                        beginGameSession(
                          { type: 'course', id: target.id, title: target.title },
                          g.mode
                        );
                      }}
                      className={`p-4 rounded-2xl border text-left hover:scale-[1.02] transition cursor-pointer ${g.bg}`}
                    >
                      <p className="font-extrabold text-sm">{g.title}</p>
                      <p className="text-[11px] opacity-80 mt-0.5">{g.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Modal Khảo sát Trình độ tiếng Anh hiện tại & Mục tiêu (Sau khi đăng nhập lần đầu) */}
          {showOnboardingModal && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-lg w-full relative shadow-2xl space-y-5">
                <div className="flex items-center gap-3">
                  <div
                    style={{ backgroundColor: themeColor }}
                    className="w-11 h-11 rounded-2xl text-white flex items-center justify-center shrink-0"
                  >
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      {isVI
                        ? `Chào ${userDisplayName}! Thiết lập lộ trình học`
                        : `Welcome ${userDisplayName}! Set Your English Goal`}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {isVI
                        ? 'Chọn trình độ hiện tại và mục tiêu để hệ thống đặt tên bài học chuẩn CEFR.'
                        : 'Select your current level and target goal to personalize your Voca units.'}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                      1. {isVI ? 'Trình độ tiếng Anh hiện tại của bạn:' : 'Current English Level:'}
                    </label>
                    <select
                      value={onboardingCurrentInput}
                      onChange={(e) => setOnboardingCurrentInput(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-white text-slate-800 focus:outline-none focus:border-teal-600"
                    >
                      {CEFR_LEVEL_OPTIONS.map((opt) => (
                        <option key={opt.code} value={opt.code}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-1.5">
                      2. {isVI ? 'Mục tiêu bạn muốn đạt được:' : 'Target Output Goal:'}
                    </label>
                    <select
                      value={onboardingTargetInput}
                      onChange={(e) => setOnboardingTargetInput(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-white text-slate-800 focus:outline-none focus:border-teal-600"
                    >
                      {CEFR_LEVEL_OPTIONS.map((opt) => (
                        <option key={opt.code} value={opt.code}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setUserLevel(onboardingCurrentInput);
                    setUserTargetLevel(onboardingTargetInput);
                    if (currentUserEmail) {
                      localStorage.setItem(`4s_level_${currentUserEmail}`, onboardingCurrentInput);
                      localStorage.setItem(`4s_target_${currentUserEmail}`, onboardingTargetInput);
                    }
                    setShowOnboardingModal(false);
                  }}
                  style={{ backgroundColor: themeColor }}
                  className="w-full py-3 rounded-xl text-white font-bold text-xs cursor-pointer hover:opacity-90 shadow-sm"
                >
                  {isVI ? 'Bắt đầu học ngay →' : 'Start Learning Now →'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
