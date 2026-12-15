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
  Trash2,
  Sparkles,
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

// Giải nén deflate-raw an toàn không bị deadlock buffer trên Chrome/Edge/Safari
async function inflateRawBytes(compData) {
  if (typeof DecompressionStream === 'undefined') {
    throw new Error('Trình duyệt không hỗ trợ DecompressionStream.');
  }
  const stream = new Blob([compData])
    .stream()
    .pipeThrough(new DecompressionStream('deflate-raw'));
  const decompressedBuf = await new Response(stream).arrayBuffer();
  return new TextDecoder('utf-8').decode(decompressedBuf);
}

// Bộ giải nén & đọc file Excel (.xlsx) thuần JavaScript (Không cần thư viện ngoài)
async function parseXlsxRows7Cols(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer);
  const view = new DataView(arrayBuffer);

  // Tìm End of Central Directory (EOCD)
  let eocdOffset = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65558); i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) {
    throw new Error('Không tìm thấy cấu trúc ZIP/XLSX hợp lệ (EOCD missing).');
  }

  const cdOffset = view.getUint32(eocdOffset + 16, true);
  const totalEntries = view.getUint16(eocdOffset + 10, true);
  const decoder = new TextDecoder('utf-8');
  const entries = {};

  let ptr = cdOffset;
  for (let idx = 0; idx < totalEntries; idx++) {
    if (ptr + 46 > bytes.length || view.getUint32(ptr, true) !== 0x02014b50) break;
    const method = view.getUint16(ptr + 10, true);
    const compSize = view.getUint32(ptr + 20, true);
    const nameLen = view.getUint16(ptr + 28, true);
    const extraLen = view.getUint16(ptr + 30, true);
    const commentLen = view.getUint16(ptr + 32, true);
    const localHeaderOffset = view.getUint32(ptr + 42, true);

    const fileName = decoder.decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen));
    ptr += 46 + nameLen + extraLen + commentLen;

    const normalizedName = fileName.replace(/\\/g, '/').toLowerCase();
    if (
      normalizedName === 'xl/sharedstrings.xml' ||
      /^xl\/worksheets\/sheet\d+\.xml$/.test(normalizedName)
    ) {
      const lhNameLen = view.getUint16(localHeaderOffset + 26, true);
      const lhExtraLen = view.getUint16(localHeaderOffset + 28, true);
      const dataStart = localHeaderOffset + 30 + lhNameLen + lhExtraLen;
      const compData = bytes.subarray(dataStart, dataStart + compSize);

      if (method === 0) {
        entries[normalizedName] = decoder.decode(compData);
      } else if (method === 8) {
        entries[normalizedName] = await inflateRawBytes(compData);
      }
    }
  }

  const sheetKey = Object.keys(entries)
    .filter((k) => /^xl\/worksheets\/sheet\d+\.xml$/.test(k))
    .sort()[0];
  if (!sheetKey) {
    throw new Error('Không tìm thấy sheet dữ liệu bên trong file .xlsx.');
  }

  const xmlParser = new DOMParser();

  // Đọc bảng chuỗi dùng chung (sharedStrings.xml) — loại bỏ thẻ phiên âm phụ <rPh> nếu có
  const sharedStrings = [];
  if (entries['xl/sharedstrings.xml']) {
    const ssDoc = xmlParser.parseFromString(entries['xl/sharedstrings.xml'], 'text/xml');
    const siNodes = ssDoc.getElementsByTagNameNS('*', 'si');
    for (let i = 0; i < siNodes.length; i++) {
      const si = siNodes[i];
      const rPhNodes = si.getElementsByTagNameNS('*', 'rPh');
      while (rPhNodes.length > 0) {
        rPhNodes[0].parentNode?.removeChild(rPhNodes[0]);
      }
      const tNodes = si.getElementsByTagNameNS('*', 't');
      let combined = '';
      for (let j = 0; j < tNodes.length; j++) {
        combined += tNodes[j].textContent || '';
      }
      sharedStrings.push(combined);
    }
  }

  // Đọc từng dòng và từng ô (A -> G) trong sheet1.xml
  const sheetDoc = xmlParser.parseFromString(entries[sheetKey], 'text/xml');
  const rowNodes = sheetDoc.getElementsByTagNameNS('*', 'row');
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
    const cNodes = rowNodes[r].getElementsByTagNameNS('*', 'c');
    for (let c = 0; c < cNodes.length; c++) {
      const cell = cNodes[c];
      const ref = cell.getAttribute('r') || '';
      const colMatch = ref.match(/^[A-Z]+/i);
      const colIdx = colMatch ? colLettersToIndex(colMatch[0].toUpperCase()) : c;
      if (colIdx < 0 || colIdx > 6) continue;

      const cellType = cell.getAttribute('t');
      let val = '';
      if (cellType === 'inlineStr') {
        const tNodes = cell.getElementsByTagNameNS('*', 't');
        for (let k = 0; k < tNodes.length; k++) {
          val += tNodes[k].textContent || '';
        }
      } else {
        const vNode = cell.getElementsByTagNameNS('*', 'v')[0];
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
  rawWord2 = '',
  customPron = '',
  customMeaning = '',
  customPos = '',
  customCategory = '',
  customExample = ''
) {
  const w1 = (rawWord1 || '').trim();
  const w2 = (rawWord2 || '').trim();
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

  const inferredPron =
    (customPron || '').trim() || `/${combinedWord}/`;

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

export default function App() {
  // 1. QUẢN LÝ TÀI KHOẢN (LƯU EMAIL + HỌ VÀ TÊN)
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

  // Settings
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

  // Khóa học & Theo dõi ngày học
  const [courses, setCourses] = useState([]);
  const [loginHistoryDates, setLoginHistoryDates] = useState([]);
  const [weeklyMinutes, setWeeklyMinutes] = useState([0, 0, 0, 0, 0, 0, 0]);
  const [recentSessions, setRecentSessions] = useState([]);

  // Khởi tạo dữ liệu & Sinh thông báo nhắc học hằng ngày theo Họ Tên người dùng
  useEffect(() => {
    if (!currentUserEmail) return;

    const savedCourses = localStorage.getItem(`4s_courses_${currentUserEmail}`);
    setCourses(savedCourses ? JSON.parse(savedCourses) : []);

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
    const prevVisitDate =
      savedDates.length > 0 ? savedDates[savedDates.length - 1] : null;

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

  // Vocabulary sub-views & modals
  const [vocabView, setVocabView] = useState('main');
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [selectedUnitIndex, setSelectedUnitIndex] = useState(0);
  const [addModalStep, setAddModalStep] = useState(null);
  const [communityConfirmTopic, setCommunityConfirmTopic] = useState(null);
  const [communityError, setCommunityError] = useState('');

  // Modal xác nhận XÓA CHỦ ĐỀ (chuột phải / nhấn giữ)
  const [courseToDelete, setCourseToDelete] = useState(null);
  const longPressTimerRef = useRef(null);

  const [newWordForm, setNewWordForm] = useState({
    courseName: '',
    word: '',
    quickWordsList: '',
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

  const chunkWordsIntoVocas = (wordList, chunkSize = 3) => {
    const chunks = [];
    for (let i = 0; i < wordList.length; i += chunkSize) {
      chunks.push(wordList.slice(i, i + chunkSize));
    }
    return chunks;
  };

  const currentAudioRef = useRef(null);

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
      audio.onerror = () => speakFallbackLocal();
      await audio.play();
    } catch (err) {
      speakFallbackLocal();
    }
  };

  // Đăng ký (Lưu Họ Tên + Email) & Đăng nhập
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
      setAuthError('Chưa đăng ký tài khoản');
      return;
    }

    setCurrentUserEmail(foundUser.email);
    setCurrentUserFullName(foundUser.fullName);
    localStorage.setItem('4s_current_user', foundUser.email);
    localStorage.setItem('4s_current_user_name', foundUser.fullName);
    localStorage.setItem('4s_device_type', deviceType);

    setIsLoggedIn(true);
    setAuthModalMode(null);
    setAuthError('');
    setEmailInput('');
    setFullNameInput('');
  };

  // Tải về File mẫu gốc (CSV chuẩn UTF-8 BOM để mở trên Excel không lỗi font)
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
    const extraWordsRaw = newWordForm.quickWordsList
      .split(/\r?\n|,/)
      .map((w) => w.trim())
      .filter(Boolean);

    if (!singleWord && extraWordsRaw.length === 0) return;

    const targetCourseName = newWordForm.courseName.trim() || 'My Vocabulary';
    const wordsToAdd = [];

    if (singleWord) {
      wordsToAdd.push(
        enrichWordDetails(
          singleWord,
          '',
          '',
          newWordForm.meaning,
          newWordForm.pos,
          '',
          newWordForm.example
        )
      );
    }

    extraWordsRaw.forEach((w) => {
      wordsToAdd.push(enrichWordDetails(w));
    });

    const existingIndex = courses.findIndex(
      (c) => c.title.toLowerCase() === targetCourseName.toLowerCase()
    );

    let updatedCourses;
    if (existingIndex >= 0) {
      updatedCourses = [...courses];
      updatedCourses[existingIndex] = {
        ...updatedCourses[existingIndex],
        words: [...updatedCourses[existingIndex].words, ...wordsToAdd],
      };
    } else {
      updatedCourses = [
        ...courses,
        {
          id: Date.now() + 1,
          title: targetCourseName,
          words: wordsToAdd,
        },
      ];
    }

    saveCoursesToStorage(updatedCourses);
    setNewWordForm({
      courseName: '',
      word: '',
      quickWordsList: '',
      meaning: '',
      pos: '',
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

  // Upload file CSV/Excel (Cấm trùng tên file & trùng tên chủ đề)
  const handleFileUpload = (e) => {
    const inputEl = e.target;
    const file = inputEl.files?.[0];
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
      inputEl.value = '';
      return;
    }

    const baseFileName = file.name.replace(/\.[^/.]+$/, '').trim();
    const courseTitle = importCourseName.trim() || baseFileName || 'Uploaded Topic';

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
      inputEl.value = '';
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
          inputEl.value = '';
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
          if (
            idx === 0 &&
            (lowerA === 'word 1' || lowerA === 'word1' || lowerA === 'word')
          ) {
            return;
          }

          if (/[a-zA-Z]/.test(colA)) {
            parsedWords.push(
              enrichWordDetails(colA, colB, colC, colD, colE, colF, colG)
            );
          }
        });

        if (parsedWords.length === 0) {
          setImportError(
            isVI
              ? 'Không tìm thấy từ vựng tiếng Anh hợp lệ. Hãy kiểm tra lại cột Word 1 (cột A) trong file của bạn!'
              : 'No valid English words found. Please check the Word 1 column (Column A) in your file!'
          );
          inputEl.value = '';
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
        inputEl.value = '';
        alert(
          isVI
            ? `Đã thêm thành công ${parsedWords.length} từ vào chủ đề "${courseTitle}"!`
            : `Added ${parsedWords.length} words to "${courseTitle}"!`
        );
      } catch (err) {
        console.error('Import file error:', err);
        inputEl.value = '';
        setImportError(
          isVI
            ? `Lỗi đọc file (${err?.message || 'Unknown'}): Hãy lưu file dưới dạng .xlsx hoặc .csv chuẩn UTF-8 rồi tải lại!`
            : `Error reading file (${err?.message || 'Unknown'}): Please save as .xlsx or UTF-8 .csv and try again!`
        );
      }
    };
    reader.readAsArrayBuffer(file);
  };

  // Thêm bộ từ mẫu từ Community (Chống trùng tên chủ đề)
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

  // Xử lý nhấn giữ trên điện thoại để mở hộp thoại xóa chủ đề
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

  // Bắt đầu chơi game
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
                  ? 'Nhập Họ Tên và Email để hệ thống cá nhân hóa lời nhắc học tập'
                  : 'Nhập email đã đăng ký và chọn giao diện thiết bị'}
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
  const activeCourseVocas = activeCourse ? chunkWordsIntoVocas(activeCourse.words, 3) : [];
  const currentVocaWords = activeCourseVocas[selectedUnitIndex] || [];

  const gameCourse = courses.find((c) => c.id === activeGameCourseId) || courses[0];
  const gameWords = gameCourse ? gameCourse.words : [];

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
                  className={`font-extrabold text-slate-900 truncate ${
                    isMobileUI ? 'text-sm' : 'text-xl'
                  }`}
                >
                  {isVI ? `👋 CHÀO ${userDisplayName.toUpperCase()}` : `👋 WELCOME BACK, ${userDisplayName.toUpperCase()}`}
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

              {/* CHUÔNG THÔNG BÁO (NHẮC HỌC HẰNG NGÀY + LỜI MỜI LỚP) */}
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
                  <Bell className="w-5 h-5 fill-red-500 text-red-600" />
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
                      <button
                        onClick={() => setActiveTab('vocabulary')}
                        style={{ backgroundColor: themeColor }}
                        className="inline-block px-5 py-2.5 rounded-full text-white text-xs font-bold cursor-pointer hover:opacity-90"
                      >
                        {isVI ? 'Bắt đầu học →' : 'Start Learning →'}
                      </button>
                    </div>
                    {!isMobileUI && <BookOpen className="w-20 h-20 text-teal-600/30" />}
                  </div>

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
                          {isVI ? 'THƯ VIỆN CÁ NHÂN' : 'PERSONAL LIBRARY'}
                        </span>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                          {isVI ? 'KHO TỪ VỰNG' : 'VOCABULARY'}
                        </h2>
                        <p className="text-xs text-slate-500">
                          {isVI
                            ? 'Nhấn chuột phải (PC) hoặc nhấn giữ (Điện thoại) vào thẻ chủ đề để xóa.'
                            : 'Right-click (PC) or long-press (Mobile) on any topic card to delete it.'}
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
                            ? 'Tải file mẫu CSV về điền từ vựng hoặc chọn bộ từ mẫu trong Community.'
                            : 'Download the CSV template to add words or pick a sample topic in Community.'}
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
                              onContextMenu={(e) => {
                                e.preventDefault();
                                setCourseToDelete(course);
                              }}
                              onTouchStart={() => handleCardTouchStart(course)}
                              onTouchEnd={handleCardTouchEnd}
                              onTouchMove={handleCardTouchEnd}
                              className={`bg-white ${cardRadiusClass} p-5 border border-slate-100 shadow-xs hover:shadow-md transition cursor-pointer relative group select-none`}
                            >
                              <div className="flex justify-between items-center mb-2">
                                <span className="text-lg">📘</span>
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                                    {vocaCount} Voca chapters
                                  </span>
                                  <button
                                    type="button"
                                    title={isVI ? 'Xóa chủ đề' : 'Delete topic'}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setCourseToDelete(course);
                                    }}
                                    className="p-1.5 rounded-lg text-slate-300 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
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
                            <th className="p-4">Category</th>
                            <th className="p-4">Part of speech</th>
                            <th className="p-4">Meaning</th>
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
                                <div>
                                  <div>{item.word}</div>
                                  <div className="text-[11px] font-normal text-slate-400">
                                    {item.pronunciation}
                                  </div>
                                </div>
                              </td>
                              <td className="p-4 text-xs font-bold text-teal-700">
                                {item.category || 'Collocation'}
                              </td>
                              <td className="p-4 text-xs font-semibold text-slate-500">
                                {item.pos}
                              </td>
                              <td className="p-4 text-slate-600">{item.meaning}</td>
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
                      ? 'Chọn chế độ chơi phù hợp với kỹ năng bạn muốn cải thiện hôm nay'
                      : 'Choose a game mode based on the skill you want to improve today'}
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

            {/* CÁC MÀN HÌNH CHƠI GAME & TỔNG KẾT */}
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

            {/* TAB 4: STREAK & LEADERBOARD */}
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
                  </div>
                  <Trophy className="w-12 h-12 text-amber-400" />
                </div>

                <div className={`bg-white p-5 ${cardRadiusClass} border border-slate-100`}>
                  <h4 className="font-bold text-slate-800 mb-3">
                    {isVI ? 'Bảng xếp hạng tuần này' : 'User Leaderboard (This Week)'}
                  </h4>
                  <div className="space-y-2.5 text-xs sm:text-sm">
                    {[
                      { rank: '01', name: 'Henry', xp: '2,840 XP' },
                      { rank: '02', name: 'Sophie', xp: '2,610 XP' },
                      { rank: '03', name: `${userDisplayName} (You)`, xp: `${points} XP`, me: true },
                    ].map((u) => (
                      <div
                        key={u.rank}
                        className={`flex justify-between items-center p-3 rounded-xl ${
                          u.me ? 'bg-indigo-50 font-bold text-indigo-900' : 'bg-slate-50/60'
                        }`}
                      >
                        <span className="truncate max-w-[220px]">
                          {u.rank}. {u.name}
                        </span>
                        <span className="text-xs font-bold">{u.xp}</span>
                      </div>
                    ))}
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
                              isEquipped
                                ? {}
                                : { backgroundColor: theme.color, color: '#ffffff' }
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
                        <p className="text-xs font-bold text-slate-700 mb-2.5">
                          Canvas Background
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { id: 'slate', label: '☀️ Soft Slate', bg: '#F4F8F8', dark: false },
                            { id: 'paper', label: '📜 Warm Paper', bg: '#FEF9EE', dark: false },
                            { id: 'night', label: '🌙 Deep Night', bg: '#0F172A', dark: true },
                          ].map((item) => {
                            const active =
                              studioCanvasBg.toLowerCase() === item.bg.toLowerCase();
                            return (
                              <button
                                type="button"
                                key={item.id}
                                onClick={() => setStudioCanvasBg(item.bg)}
                                className={`py-2 px-2 rounded-xl border text-[11px] font-bold cursor-pointer transition truncate ${
                                  active
                                    ? 'ring-2 ring-teal-600 border-teal-600'
                                    : 'border-slate-200'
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
                          <span className="text-[10px] text-white/75 px-2.5 py-1">
                            Vocabulary
                          </span>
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

          {/* Modal xác nhận XÓA CHỦ ĐỀ */}
          {courseToDelete && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-3xl p-6 max-w-sm w-full relative shadow-2xl space-y-4 text-center">
                <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto">
                  <Trash2 className="w-6 h-6" />
                </div>
                <h3 className="text-base font-extrabold text-slate-900">
                  {isVI ? `Xóa chủ đề "${courseToDelete.title}"?` : `Delete "${courseToDelete.title}"?`}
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

          {/* Modal xác nhận thêm bộ từ mẫu từ Community (Có kiểm tra trùng tên) */}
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
                    <h3 className="text-lg font-extrabold">
                      {isVI ? 'Thêm từ vựng mới' : 'Add New Vocabulary'}
                    </h3>
                    <input
                      required
                      placeholder={
                        isVI
                          ? 'Tên chủ đề (VD: Daily Communication)'
                          : 'Topic name (e.g. Daily Communication)'
                      }
                      value={newWordForm.courseName}
                      onChange={(e) => setNewWordForm({ ...newWordForm, courseName: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-teal-300 bg-teal-50/30 text-sm"
                    />

                    <div className="p-3 rounded-2xl bg-purple-50/60 border border-purple-100 space-y-2">
                      <label className="block text-[11px] font-extrabold text-purple-800">
                        1. {isVI ? 'Điền 1 từ / cụm từ chính' : 'Single Word / Phrase'}
                      </label>
                      <input
                        placeholder="English Word (e.g. carry out)"
                        value={newWordForm.word}
                        onChange={(e) => setNewWordForm({ ...newWordForm, word: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                      />
                    </div>

                    <div className="p-3 rounded-2xl bg-teal-50/70 border border-teal-200 space-y-1.5">
                      <label className="flex items-center gap-1.5 text-[11px] font-extrabold text-teal-800">
                        <Sparkles className="w-3.5 h-3.5" />
                        2.{' '}
                        {isVI
                          ? 'Điền thêm danh sách từ (Web tự nhận diện tất cả phần còn lại)'
                          : 'Quick-add more words (Auto-detects POS, Meaning & Example)'}
                      </label>
                      <textarea
                        rows={2}
                        placeholder={
                          isVI
                            ? 'Nhập thêm nhiều cụm từ cách nhau bởi dấu phẩy hoặc xuống dòng (VD: set up, deal with, pay attention to)...'
                            : 'Enter multiple phrases separated by commas or new lines (e.g. set up, deal with)...'
                        }
                        value={newWordForm.quickWordsList}
                        onChange={(e) =>
                          setNewWordForm({ ...newWordForm, quickWordsList: e.target.value })
                        }
                        className="w-full px-3.5 py-2 rounded-xl border border-teal-200 bg-white text-xs focus:outline-none focus:border-teal-500"
                      />
                    </div>

                    <p className="text-[11px] text-slate-400">
                      {isVI
                        ? 'Các mục dưới đây có thể để trống, hệ thống sẽ tự động điền:'
                        : 'Leave the fields below blank for automatic detection:'}
                    </p>
                    <input
                      placeholder="Part of speech (Tự nhận diện nếu để trống)"
                      value={newWordForm.pos}
                      onChange={(e) => setNewWordForm({ ...newWordForm, pos: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                    <input
                      placeholder="Meaning (Tự nhận diện nếu để trống)"
                      value={newWordForm.meaning}
                      onChange={(e) => setNewWordForm({ ...newWordForm, meaning: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                    <input
                      placeholder="Example (Tự nhận diện nếu để trống)"
                      value={newWordForm.example}
                      onChange={(e) => setNewWordForm({ ...newWordForm, example: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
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
                        Save Words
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
                        {isVI
                          ? 'Tải File mẫu (.CSV chuẩn Excel)'
                          : 'Download Template (.CSV)'}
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

          {/* Modal User Profile (Cho phép xem & sửa Họ Tên) */}
          {showProfileModal && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-3xl p-6 max-w-sm w-full relative space-y-4">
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
                        👑 PRO
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 truncate">{currentUserEmail}</p>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <label className="block text-xs font-bold text-slate-700">
                    {isVI ? 'Cập nhật Họ và Tên' : 'Update Full Name'}
                  </label>
                  <input
                    type="text"
                    value={editNameInput}
                    onChange={(e) => setEditNameInput(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                  <button
                    onClick={() => {
                      const trimmed = editNameInput.trim();
                      if (!trimmed) return;
                      setCurrentUserFullName(trimmed);
                      localStorage.setItem('4s_current_user_name', trimmed);
                      const updatedUsers = registeredUsers.map((u) =>
                        u.email === currentUserEmail ? { ...u, fullName: trimmed } : u
                      );
                      setRegisteredUsers(updatedUsers);
                      localStorage.setItem('4s_registered_users_v2', JSON.stringify(updatedUsers));
                      setShowProfileModal(false);
                    }}
                    style={{ backgroundColor: themeColor }}
                    className="w-full py-2 rounded-xl text-white text-xs font-bold cursor-pointer"
                  >
                    {isVI ? 'Lưu thay đổi' : 'Save Name'}
                  </button>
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

                <h3 className="text-lg font-extrabold">
                  ⚙️ {isVI ? 'Cài đặt hệ thống' : 'System Settings'}
                </h3>

                <div className="space-y-4 text-sm">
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
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setShowDeleteConfirm(false)}
                        className="px-3 py-1.5 rounded-lg bg-slate-700 cursor-pointer"
                      >
                        {isVI ? 'Hủy bỏ' : 'Cancel'}
                      </button>
                      <button
                        onClick={() => {
                          const remaining = registeredUsers.filter(
                            (u) => u.email !== currentUserEmail
                          );
                          setRegisteredUsers(remaining);
                          localStorage.setItem('4s_registered_users_v2', JSON.stringify(remaining));
                          localStorage.removeItem(`4s_courses_${currentUserEmail}`);
                          localStorage.removeItem('4s_current_user');
                          localStorage.removeItem('4s_current_user_name');
                          setCurrentUserEmail('');
                          setCurrentUserFullName('');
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
    </div>
  );
}
