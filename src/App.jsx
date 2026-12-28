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

// Dữ liệu từ vựng trong Community (Gom chung không phân cách):
// - 2 bộ từ đề xuất của Admin (Cooking & Travel) -> author: 'Admin'
// - 6 bộ từ vựng cộng đồng (4 Public, 2 Private)
const COMMUNITY_TOPICS = [
  {
    id: 'dict-cooking',
    title: 'Cooking',
    icon: '🍳',
    iconBg: 'bg-amber-100 text-amber-700',
    sourceType: 'admin',
    visibility: 'Public',
    author: 'Admin',
    dictionarySource: 'Oxford Standard Dictionary',
    downloads: 128,
    subtitle: '7 word lists • Recommended by level',
    words: [
      {
        id: 701,
        word: 'cook a meal',
        word1: 'cook',
        word2: 'a meal',
        pronunciation: '/kʊk ə miːl/',
        meaning: 'nấu một bữa ăn',
        pos: 'verb',
        category: 'Collocation',
        example: 'I usually cook a meal for my family.',
      },
      {
        id: 702,
        word: 'prepare ingredients',
        word1: 'prepare',
        word2: 'ingredients',
        pronunciation: '/prɪˈpeər ɪnˈɡriː.di.ənts/',
        meaning: 'chuẩn bị nguyên liệu',
        pos: 'verb',
        category: 'Collocation',
        example: 'She prepares the ingredients before cooking.',
      },
      {
        id: 703,
        word: 'chop vegetables',
        word1: 'chop',
        word2: 'vegetables',
        pronunciation: '/tʃɒp ˈvedʒ.tə.bəlz/',
        meaning: 'thái rau củ',
        pos: 'verb',
        category: 'Collocation',
        example: 'He chops vegetables for the soup.',
      },
      {
        id: 704,
        word: 'cut up',
        word1: 'cut',
        word2: 'up',
        pronunciation: '/kʌt ʌp/',
        meaning: 'cắt nhỏ',
        pos: 'verb',
        category: 'Phrasal Verb',
        example: 'Cut up the carrots into small pieces.',
      },
      {
        id: 705,
        word: 'chop up',
        word1: 'chop',
        word2: 'up',
        pronunciation: '/tʃɒp ʌp/',
        meaning: 'băm, thái nhỏ',
        pos: 'verb',
        category: 'Phrasal Verb',
        example: 'Chop up the garlic before cooking.',
      },
      {
        id: 706,
        word: 'heat up',
        word1: 'heat',
        word2: 'up',
        pronunciation: '/hiːt ʌp/',
        meaning: 'hâm nóng',
        pos: 'verb',
        category: 'Phrasal Verb',
        example: 'Can you heat up the soup?',
      },
      {
        id: 707,
        word: 'warm up',
        word1: 'warm',
        word2: 'up',
        pronunciation: '/wɔːm ʌp/',
        meaning: 'làm ấm, hâm nóng',
        pos: 'verb',
        category: 'Phrasal Verb',
        example: 'I warmed up the leftover food.',
      },
    ],
  },
  {
    id: 'dict-travel',
    title: 'Travel',
    icon: '✈️',
    iconBg: 'bg-sky-100 text-sky-700',
    sourceType: 'admin',
    visibility: 'Public',
    author: 'Admin',
    dictionarySource: 'Oxford Standard Dictionary',
    downloads: 154,
    subtitle: '12 word lists • Recommended by level',
    words: [
      {
        id: 801,
        word: 'book a flight',
        word1: 'book',
        word2: 'a flight',
        pronunciation: '/bʊk ə flaɪt/',
        meaning: 'đặt vé máy bay',
        pos: 'verb',
        category: 'Collocation',
        example: 'I booked a flight to Bangkok for my holiday.',
      },
      {
        id: 802,
        word: 'book accommodation',
        word1: 'book',
        word2: 'accommodation',
        pronunciation: '/bʊk əˌkɒməˈdeɪʃən/',
        meaning: 'đặt chỗ ở',
        pos: 'verb',
        category: 'Collocation',
        example: 'We booked accommodation near the city centre.',
      },
      {
        id: 803,
        word: 'buy a ticket',
        word1: 'buy',
        word2: 'a ticket',
        pronunciation: '/baɪ ə ˈtɪkɪt/',
        meaning: 'mua vé',
        pos: 'verb',
        category: 'Collocation',
        example: 'You should buy a ticket before boarding the train.',
      },
      {
        id: 804,
        word: 'catch a bus',
        word1: 'catch',
        word2: 'a bus',
        pronunciation: '/kætʃ ə bʌs/',
        meaning: 'đón/bắt xe buýt',
        pos: 'verb',
        category: 'Collocation',
        example: 'We caught a bus to the beach.',
      },
      {
        id: 805,
        word: 'miss a flight',
        word1: 'miss',
        word2: 'a flight',
        pronunciation: '/mɪs ə flaɪt/',
        meaning: 'lỡ chuyến bay',
        pos: 'verb',
        category: 'Collocation',
        example: 'He missed his flight because he arrived late.',
      },
      {
        id: 806,
        word: 'pack your luggage',
        word1: 'pack',
        word2: 'your luggage',
        pronunciation: '/pæk jɔː ˈlʌɡɪdʒ/',
        meaning: 'đóng gói hành lý',
        pos: 'verb',
        category: 'Collocation',
        example: 'I packed my luggage the night before the trip.',
      },
      {
        id: 807,
        word: 'travel abroad',
        word1: 'travel',
        word2: 'abroad',
        pronunciation: '/ˈtrævəl əˈbrɔːd/',
        meaning: 'đi du lịch nước ngoài',
        pos: 'verb',
        category: 'Collocation',
        example: 'My family hopes to travel abroad next year.',
      },
      {
        id: 808,
        word: 'go sightseeing',
        word1: 'go',
        word2: 'sightseeing',
        pronunciation: '/ɡəʊ ˈsaɪtˌsiːɪŋ/',
        meaning: 'đi tham quan',
        pos: 'verb',
        category: 'Collocation',
        example: 'We went sightseeing around the old town.',
      },
      {
        id: 809,
        word: 'take a trip',
        word1: 'take',
        word2: 'a trip',
        pronunciation: '/teɪk ə trɪp/',
        meaning: 'đi một chuyến',
        pos: 'verb',
        category: 'Collocation',
        example: 'They are taking a trip to Da Lat this weekend.',
      },
      {
        id: 810,
        word: 'make a reservation',
        word1: 'make',
        word2: 'a reservation',
        pronunciation: '/meɪk ə ˌrezəˈveɪʃən/',
        meaning: 'đặt chỗ trước',
        pos: 'verb',
        category: 'Collocation',
        example: 'I made a reservation at a hotel near the station.',
      },
      {
        id: 811,
        word: 'rent a car',
        word1: 'rent',
        word2: 'a car',
        pronunciation: '/rent ə kɑːr/',
        meaning: 'thuê xe ô tô',
        pos: 'verb',
        category: 'Collocation',
        example: 'We rented a car to explore the countryside.',
      },
      {
        id: 812,
        word: 'exchange currency',
        word1: 'exchange',
        word2: 'currency',
        pronunciation: '/ɪksˈtʃeɪndʒ ˈkʌrənsi/',
        meaning: 'đổi ngoại tệ',
        pos: 'verb',
        category: 'Collocation',
        example: 'You can exchange currency at the airport.',
      },
    ],
  },
  {
    id: 'comm-1',
    title: 'Daily Communication',
    icon: '🌍',
    iconBg: 'bg-teal-50 text-teal-600',
    sourceType: 'user',
    visibility: 'Public',
    author: 'Huyền',
    downloads: 18,
    subtitle: '5 word lists • Everyday spoken phrases',
    words: [
      {
        id: 101,
        word: 'bring up',
        pronunciation: '/brɪŋ ʌp/',
        meaning: 'đề cập đến một chủ đề trong cuộc trò chuyện',
        pos: 'Phrasal verb',
        example: 'She brought up the travel plan during lunch.',
      },
      {
        id: 102,
        word: 'catch up',
        pronunciation: '/kætʃ ʌp/',
        meaning: 'trò chuyện để cập nhật tin tức mới nhất của nhau',
        pos: 'Phrasal verb',
        example: "Let's grab coffee and catch up soon!",
      },
      {
        id: 103,
        word: 'hang out',
        pronunciation: '/hæŋ aʊt/',
        meaning: 'dành thời gian thư giãn, đi chơi cùng bạn bè',
        pos: 'Phrasal verb',
        example: 'We usually hang out at the mall on weekends.',
      },
      {
        id: 104,
        word: 'figure out',
        pronunciation: '/ˈfɪɡjər aʊt/',
        meaning: 'tìm ra cách giải quyết hoặc hiểu được điều gì đó',
        pos: 'Phrasal verb',
        example: 'I finally figured out how to solve this bug.',
      },
    ],
  },
  {
    id: 'comm-2',
    title: 'Business English',
    icon: '💼',
    iconBg: 'bg-emerald-50 text-emerald-700',
    sourceType: 'user',
    visibility: 'Private',
    author: 'Đạt Phúc',
    downloads: 14,
    subtitle: '20 word lists • Workplace & meetings',
    words: [
      {
        id: 201,
        word: 'carry out',
        pronunciation: '/ˈkæri aʊt/',
        meaning: 'tiến hành, thực hiện một nhiệm vụ hoặc kế hoạch',
        pos: 'Phrasal verb',
        example: 'The team will carry out the market survey next week.',
      },
      {
        id: 202,
        word: 'set up',
        pronunciation: '/set ʌp/',
        meaning: 'sắp xếp cuộc hẹn hoặc thiết lập, thành lập',
        pos: 'Phrasal verb',
        example: 'Can you set up an appointment with the client?',
      },
      {
        id: 203,
        word: 'deal with',
        pronunciation: '/diːl wɪð/',
        meaning: 'xử lý, giải quyết một tình huống hoặc vấn đề',
        pos: 'Phrasal verb',
        example: 'She knows how to deal with difficult customers.',
      },
      {
        id: 204,
        word: 'take over',
        pronunciation: '/teɪk ˈəʊvər/',
        meaning: 'tiếp quản quyền kiểm soát hoặc trách nhiệm',
        pos: 'Phrasal verb',
        example: 'He will take over the project starting Monday.',
      },
    ],
  },
  {
    id: 'comm-3',
    title: 'Travel & Tourism',
    icon: '🧳',
    iconBg: 'bg-indigo-50 text-indigo-600',
    sourceType: 'user',
    visibility: 'Public',
    author: 'Ashley',
    downloads: 22,
    subtitle: '8 word lists • Airport & hotel phrases',
    words: [
      {
        id: 301,
        word: 'check in',
        pronunciation: '/tʃek ɪn/',
        meaning: 'làm thủ tục đăng ký tại sân bay hoặc khách sạn',
        pos: 'Phrasal verb',
        example: 'Passengers should check in two hours before departure.',
      },
      {
        id: 302,
        word: 'take off',
        pronunciation: '/teɪk ɒf/',
        meaning: 'cất cánh, rời mặt đất và bắt đầu bay',
        pos: 'Phrasal verb',
        example: 'Our flight will take off at 7:30 AM.',
      },
      {
        id: 303,
        word: 'get away',
        pronunciation: '/ɡet əˈweɪ/',
        meaning: 'đi nghỉ ngắn ngày để thư giãn',
        pos: 'Phrasal verb',
        example: 'We need a short trip to get away from work.',
      },
      {
        id: 304,
        word: 'look around',
        pronunciation: '/lʊk əˈraʊnd/',
        meaning: 'đi tham quan, ngắm cảnh xung quanh một địa điểm',
        pos: 'Phrasal verb',
        example: 'We spent the afternoon looking around the old town.',
      },
    ],
  },
  {
    id: 'comm-4',
    title: 'At home',
    icon: '🏠',
    iconBg: 'bg-rose-50 text-rose-600',
    sourceType: 'user',
    visibility: 'Public',
    author: 'Thanh Hà',
    downloads: 11,
    subtitle: '32 word lists • Daily Communication',
    words: [
      {
        id: 401,
        word: 'clean up',
        pronunciation: '/kliːn ʌp/',
        meaning: 'dọn dẹp, làm cho nơi ở gọn gàng và sạch sẽ',
        pos: 'Phrasal verb',
        example: 'Please clean up the kitchen after dinner.',
      },
      {
        id: 402,
        word: 'put away',
        pronunciation: '/pʊt əˈweɪ/',
        meaning: 'cất đồ vật về đúng vị trí của nó',
        pos: 'Phrasal verb',
        example: 'Put away your books before going to bed.',
      },
      {
        id: 403,
        word: 'turn off',
        pronunciation: '/tɜːn ɒf/',
        meaning: 'tắt thiết bị điện hoặc đèn',
        pos: 'Phrasal verb',
        example: "Don't forget to turn off the lights.",
      },
      {
        id: 404,
        word: 'wake up',
        pronunciation: '/weɪk ʌp/',
        meaning: 'thức dậy, ngừng ngủ',
        pos: 'Phrasal verb',
        example: 'I usually wake up at 6:30 every morning.',
      },
    ],
  },
  {
    id: 'comm-5',
    title: 'Food & Drinks',
    icon: '🍽️',
    iconBg: 'bg-purple-50 text-purple-600',
    sourceType: 'user',
    visibility: 'Private',
    author: 'Minh Anh',
    downloads: 9,
    subtitle: '4 word lists • Daily Communication',
    words: [
      {
        id: 501,
        word: 'eat out',
        pronunciation: '/iːt aʊt/',
        meaning: 'đi ăn bên ngoài tại nhà hàng, quán ăn',
        pos: 'Phrasal verb',
        example: "Let's eat out tonight instead of cooking.",
      },
      {
        id: 502,
        word: 'cut down on',
        pronunciation: '/kʌt daʊn ɒn/',
        meaning: 'cắt giảm lượng tiêu thụ thứ gì đó',
        pos: 'Phrasal verb',
        example: 'I am trying to cut down on sugary drinks.',
      },
      {
        id: 503,
        word: 'warm up',
        pronunciation: '/wɔːm ʌp/',
        meaning: 'hâm nóng lại thức ăn đã nấu chín',
        pos: 'Phrasal verb',
        example: 'Can you warm up the soup in the microwave?',
      },
      {
        id: 504,
        word: 'run out of',
        pronunciation: '/rʌn aʊt əv/',
        meaning: 'dùng hết sạch nguồn dự trữ thứ gì đó',
        pos: 'Phrasal verb',
        example: 'We ran out of milk this morning.',
      },
    ],
  },
  {
    id: 'comm-6',
    title: 'Logistics terms',
    icon: '📦',
    iconBg: 'bg-orange-50 text-orange-600',
    sourceType: 'user',
    visibility: 'Public',
    author: 'Anna',
    downloads: 16,
    subtitle: '2 word lists • Business English',
    words: [
      {
        id: 601,
        word: 'ship out',
        pronunciation: '/ʃɪp aʊt/',
        meaning: 'xuất kho, gửi hàng hóa đi giao',
        pos: 'Phrasal verb',
        example: 'All online orders are shipped out within 24 hours.',
      },
      {
        id: 602,
        word: 'pick up',
        pronunciation: '/pɪk ʌp/',
        meaning: 'lấy hàng hoặc nhận bưu kiện',
        pos: 'Phrasal verb',
        example: 'The courier will pick up the parcel at 2 PM.',
      },
      {
        id: 603,
        word: 'sort out',
        pronunciation: '/sɔːt aʊt/',
        meaning: 'phân loại và sắp xếp các lô hàng',
        pos: 'Phrasal verb',
        example: 'Staff are sorting out packages by destination.',
      },
      {
        id: 604,
        word: 'drop off',
        pronunciation: '/drɒp ɒf/',
        meaning: 'giao hàng đến địa điểm nhận',
        pos: 'Phrasal verb',
        example: 'The driver dropped off the containers at the port.',
      },
    ],
  },
];

const AUTO_DICTIONARY = {
  'bring up': {
    pos: 'Phrasal verb',
    meaning: 'đề cập đến một chủ đề trong cuộc trò chuyện',
    example: 'She brought up an interesting point during the meeting.',
  },
  'carry out': {
    pos: 'Phrasal verb',
    meaning: 'tiến hành, thực hiện một nhiệm vụ hoặc nghiên cứu',
    example: 'Researchers carried out a detailed study on language learning.',
  },
  'set up': {
    pos: 'Phrasal verb',
    meaning: 'sắp xếp cuộc hẹn hoặc thiết lập, thành lập',
    example: 'We need to set up an appointment for tomorrow.',
  },
  'deal with': {
    pos: 'Phrasal verb',
    meaning: 'xử lý, giải quyết một tình huống hoặc vấn đề',
    example: 'Managers have to deal with unexpected challenges every day.',
  },
  'check in': {
    pos: 'Phrasal verb',
    meaning: 'làm thủ tục đăng ký tại sân bay hoặc khách sạn',
    example: 'Please check in at the front desk upon arrival.',
  },
  'take over': {
    pos: 'Phrasal verb',
    meaning: 'tiếp quản quyền kiểm soát hoặc trách nhiệm',
    example: 'She will take over the marketing department next month.',
  },
  'look forward to': {
    pos: 'Phrasal verb',
    meaning: 'mong đợi, hào hứng về điều gì đó sắp xảy ra',
    example: 'I look forward to hearing from you soon.',
  },
  'brush up on': {
    pos: 'Phrasal verb',
    meaning: 'ôn tập và cải thiện kiến thức hoặc kỹ năng sẵn có',
    example: 'I need to brush up on my English before the interview.',
  },
  'make up for': {
    pos: 'Phrasal verb',
    meaning: 'bù đắp cho điều gì đó đã mất hoặc bỏ lỡ',
    example: 'Nothing can make up for the loss of a close friend.',
  },
  'take advantage of': {
    pos: 'Collocation',
    meaning: 'tận dụng tốt một cơ hội hoặc lợi thế',
    example: 'Students should take advantage of free online resources.',
  },
  'pay attention to': {
    pos: 'Collocation',
    meaning: 'chú ý, lắng nghe hoặc suy nghĩ kỹ về điều gì đó',
    example: 'Please pay attention to the pronunciation of linked words.',
  },
  beneficial: {
    pos: 'Adjective',
    meaning: 'có lợi, mang lại tác động tốt hoặc hữu ích',
    example: 'Daily reading is highly beneficial for expanding vocabulary.',
  },
  accommodation: {
    pos: 'Noun',
    meaning: 'chỗ ở, nơi lưu trú',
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

  // Community detail & selective word download states
  const [selectedCommunityTopic, setSelectedCommunityTopic] = useState(null);
  const [selectedCommWordIds, setSelectedCommWordIds] = useState([]);
  const [showSaveCommWordsModal, setShowSaveCommWordsModal] = useState(false);
  const [commSaveMode, setCommSaveMode] = useState('existing'); // 'existing' | 'new'
  const [commTargetCourseId, setCommTargetCourseId] = useState('');
  const [commNewCourseName, setCommNewCourseName] = useState('');
  const [commSaveError, setCommSaveError] = useState('');
  const [communitySearchQuery, setCommunitySearchQuery] = useState('');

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
  const [matchSubMode, setMatchSubMode] = useState('verb-prep-meaning'); // 'verb-prep-meaning' | 'en-vn' | 'vn-en'
  const [selectedVerbId, setSelectedVerbId] = useState(null);
  const [selectedPrepId, setSelectedPrepId] = useState(null);
  const [wrongHighlightIds, setWrongHighlightIds] = useState([]);
  const [matchedRowIds, setMatchedRowIds] = useState([]);
  const [matchElapsedSec, setMatchElapsedSec] = useState(0);

  const [gameQuestionIndex, setGameQuestionIndex] = useState(0);
  const [userTypedAnswer, setUserTypedAnswer] = useState('');
  const [spellingVerbInput, setSpellingVerbInput] = useState('');
  const [spellingPrepInput, setSpellingPrepInput] = useState('');
  const [revealedLetterCount, setRevealedLetterCount] = useState(0);
  const [answerFeedback, setAnswerFeedback] = useState(null);

  // Phím [Space] lật thẻ trong Flashcards
  useEffect(() => {
    if (activeTab !== 'games' || activeGameMode !== 'flashcards') return;
    const handleKeyDown = (e) => {
      if (e.code === 'Space' && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        setIsCardFlipped((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, activeGameMode]);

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

  // Đăng ký & Đăng nhập (Tự động kiểm tra và kéo dữ liệu đồng bộ Cloud theo Email nếu đăng nhập trên thiết bị mới)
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
      setAuthError('Email này chưa được đăng ký tài khoản. Vui lòng Đăng ký trước!');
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
    if (!selectedFolderId) {
      setVocabFilterTab('all-courses');
    }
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
        if (!selectedFolderId) {
          setVocabFilterTab('all-courses');
        }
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

  // Tải trực tiếp toàn bộ bộ từ từ Community vào kho Voca của người dùng khi nhấn nút Download
  const handleDirectDownloadCommunityTopic = (topic) => {
    if (!topic) return;
    const exists = courses.some(
      (c) => c.title.trim().toLowerCase() === topic.title.trim().toLowerCase()
    );
    if (exists) {
      alert(
        isVI
          ? `Bộ từ "${topic.title}" đã có trong kho từ vựng của bạn!`
          : `Topic "${topic.title}" already exists in your vocabulary!`
      );
      return;
    }

    const copiedWords = topic.words.map((w) => ({
      ...w,
      id: Date.now() + Math.random(),
      owned: false,
    }));

    saveCoursesToStorage([
      ...courses,
      {
        id: Date.now(),
        title: topic.title,
        description: topic.subtitle || `From ${topic.author}`,
        fileName: `${topic.title.toLowerCase()}.csv`,
        bookmarked: false,
        folderId: null,
        words: copiedWords,
      },
    ]);

    alert(
      isVI
        ? `Đã tải bộ từ "${topic.title}" (${copiedWords.length} từ) vào kho Voca của bạn!`
        : `Downloaded "${topic.title}" (${copiedWords.length} words) into your Voca!`
    );
  };

  // Lưu các từ đã chọn bên trong bộ từ Community vào Voca hiện có hoặc Voca mới
  const handleSaveSelectedCommunityWords = (e) => {
    e.preventDefault();
    if (!selectedCommunityTopic || selectedCommWordIds.length === 0) return;

    const chosenRawWords = selectedCommunityTopic.words.filter((w) =>
      selectedCommWordIds.includes(w.id)
    );
    if (chosenRawWords.length === 0) return;

    const copiedWords = chosenRawWords.map((w) => ({
      ...w,
      id: Date.now() + Math.random(),
      owned: false,
    }));

    if (commSaveMode === 'existing') {
      const targetId = Number(commTargetCourseId || courses[0]?.id);
      const targetCourse = courses.find((c) => c.id === targetId);
      if (!targetCourse) {
        setCommSaveError(
          isVI ? 'Vui lòng chọn một bộ Voca hiện có!' : 'Please select an existing Voca!'
        );
        return;
      }

      const updatedCourses = courses.map((c) => {
        if (c.id !== targetCourse.id) return c;
        const existingWordSet = new Set(c.words.map((w) => w.word.toLowerCase().trim()));
        const uniqueNewWords = copiedWords.filter(
          (w) => !existingWordSet.has(w.word.toLowerCase().trim())
        );
        return {
          ...c,
          words: [...c.words, ...uniqueNewWords],
        };
      });

      saveCoursesToStorage(updatedCourses);
      setShowSaveCommWordsModal(false);
      setSelectedCommWordIds([]);
      setCommSaveError('');
      alert(
        isVI
          ? `Đã thêm ${copiedWords.length} từ đã chọn vào "${targetCourse.title}"!`
          : `Added ${copiedWords.length} selected words to "${targetCourse.title}"!`
      );
    } else {
      const cleanName = commNewCourseName.trim();
      if (!cleanName) {
        setCommSaveError(
          isVI ? 'Vui lòng nhập tên Voca mới!' : 'Please enter a new Voca name!'
        );
        return;
      }

      const isDuplicate = courses.some(
        (c) => c.title.trim().toLowerCase() === cleanName.toLowerCase()
      );
      if (isDuplicate) {
        setCommSaveError(
          isVI
            ? `Tên Voca "${cleanName}" đã tồn tại! Vui lòng đặt tên khác.`
            : `Voca name "${cleanName}" already exists! Please choose another name.`
        );
        return;
      }

      saveCoursesToStorage([
        ...courses,
        {
          id: Date.now(),
          title: cleanName,
          description: `Selected from ${selectedCommunityTopic.title}`,
          bookmarked: false,
          folderId: null,
          words: copiedWords,
        },
      ]);

      setShowSaveCommWordsModal(false);
      setSelectedCommWordIds([]);
      setCommNewCourseName('');
      setCommSaveError('');
      alert(
        isVI
          ? `Đã tạo bộ Voca mới "${cleanName}" với ${copiedWords.length} từ!`
          : `Created new Voca "${cleanName}" with ${copiedWords.length} words!`
      );
    }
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
    setMatchElapsedSec(0);

    setGameQuestionIndex(0);
    setUserTypedAnswer('');
    setSpellingVerbInput('');
    setSpellingPrepInput('');
    setRevealedLetterCount(0);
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

        {/* MODAL ĐĂNG KÝ / ĐĂNG NHẬP + ĐỒNG BỘ THIẾT BỊ */}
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
                  ? 'Nhập Họ Tên và Email để hệ thống cá nhân hóa lộ trình học'
                  : 'Nhập Email đã đăng ký để vào không gian học tập của bạn'}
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
            setSelectedCommunityTopic(null);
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
                {activeTab === 'games' && activeGameMode ? (
                  <h2
                    className={`font-extrabold text-slate-900 uppercase tracking-wide truncate ${
                      isMobileUI ? 'text-sm' : 'text-lg'
                    }`}
                  >
                    GAMES /{' '}
                    {activeGameMode === 'matching'
                      ? 'WORD MATCHING'
                      : activeGameMode === 'dictation'
                      ? 'CONNECTED SPEECH'
                      : activeGameMode === 'spelling'
                      ? 'SPELLING'
                      : 'FLASHCARDS'}
                  </h2>
                ) : (
                  <>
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
                  </>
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
                    {isVI ? 'Thoát hồ sơ' : 'Exit profile'}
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
                      {Array.from({
                        length: (new Date(currentYear, currentMonthIndex, 1).getDay() + 6) % 7,
                      }).map((_, emptyIdx) => (
                        <div key={`empty-${emptyIdx}`} className="py-1.5" />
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

            {/* TAB 2: VOCABULARY */}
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
                          onClick={() => {
                            setSelectedCommunityTopic(null);
                            setCommunitySearchQuery('');
                            setVocabView('community');
                          }}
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

                    {/* Thanh chuyển tab gọn gàng: All Folders | All Courses (chứa tất cả file) + Search */}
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
                          All Folders ({folders.length})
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
                          placeholder={
                            vocabFilterTab === 'all-folders' && selectedFolderId === null
                              ? isVI
                                ? 'Tìm tên thư mục...'
                                : 'Search folder...'
                              : isVI
                              ? 'Tìm tên file Voca...'
                              : 'Search Voca file...'
                          }
                          className="w-full pl-3.5 pr-9 py-1.5 rounded-full bg-white border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-teal-600"
                        />
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>

                    {/* TAB 1: ALL FOLDERS */}
                    {vocabFilterTab === 'all-folders' && selectedFolderId === null && (
                      <>
                        {(() => {
                          const filteredFolders = folders.filter(
                            (f) =>
                              !vocabSearchQuery.trim() ||
                              f.name.toLowerCase().includes(vocabSearchQuery.trim().toLowerCase())
                          );

                          if (folders.length === 0) {
                            return (
                              <div
                                className={`bg-white ${cardRadiusClass} p-8 text-center border border-slate-100`}
                              >
                                <div className="w-11 h-11 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mx-auto mb-2.5">
                                  <Folder className="w-5 h-5" />
                                </div>
                                <p className="text-sm font-bold text-slate-700 mb-1">
                                  {isVI ? 'Chưa có thư mục nào' : 'No folders yet'}
                                </p>
                                <p className="text-xs text-slate-400 mb-4">
                                  {isVI
                                    ? 'Chuyển sang tab "All Courses", tick chọn từ 2 bộ từ trở lên rồi bấm "Add Folder" để tạo thư mục.'
                                    : 'Switch to "All Courses", select 2 or more word sets, and click "Add Folder" to create one.'}
                                </p>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setVocabFilterTab('all-courses');
                                    setSelectedFolderId(null);
                                  }}
                                  style={{ backgroundColor: themeColor }}
                                  className="px-4 py-2 rounded-xl text-white text-xs font-bold cursor-pointer"
                                >
                                  {isVI
                                    ? `Xem All Courses (${courses.length})`
                                    : `Go to All Courses (${courses.length})`}
                                </button>
                              </div>
                            );
                          }

                          if (filteredFolders.length === 0) {
                            return (
                              <div
                                className={`bg-white ${cardRadiusClass} p-6 text-center border border-slate-100 text-xs text-slate-500`}
                              >
                                {isVI
                                  ? `Không tìm thấy thư mục nào khớp với "${vocabSearchQuery}".`
                                  : `No folders found matching "${vocabSearchQuery}".`}
                              </div>
                            );
                          }

                          return (
                            <div
                              className={`grid gap-3.5 ${
                                isMobileUI
                                  ? 'grid-cols-1'
                                  : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                              }`}
                            >
                              {filteredFolders.map((folder) => {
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
                                              c.folderId === folder.id
                                                ? { ...c, folderId: null }
                                                : c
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
                          );
                        })()}
                      </>
                    )}

                    {/* TAB 2: ALL COURSES */}
                    {(vocabFilterTab === 'all-courses' || selectedFolderId !== null) &&
                      (() => {
                        const visibleCourses = courses.filter((c) => {
                          const matchFolder =
                            vocabFilterTab === 'all-courses'
                              ? true
                              : c.folderId === selectedFolderId;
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
                                  onClick={() => {
                                    setSelectedCommunityTopic(null);
                                    setCommunitySearchQuery('');
                                    setVocabView('community');
                                  }}
                                  className="px-4 py-2 rounded-xl bg-purple-100 text-purple-800 text-xs font-bold cursor-pointer"
                                >
                                  Community
                                </button>
                              </div>
                            </div>
                          );
                        }

                        if (visibleCourses.length === 0) {
                          return (
                            <div
                              className={`bg-white ${cardRadiusClass} p-6 text-center border border-slate-100 text-xs text-slate-500`}
                            >
                              {vocabSearchQuery.trim()
                                ? isVI
                                  ? `Không tìm thấy file nào khớp với "${vocabSearchQuery}".`
                                  : `No Voca files found matching "${vocabSearchQuery}".`
                                : isVI
                                ? 'Thư mục này chưa có bộ từ vựng nào.'
                                : 'This folder has no Voca files yet.'}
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
                                      title={isVI ? 'Cài đặt' : 'Settings'}
                                      onClick={(e) => e.stopPropagation()}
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

                {/* Bảng danh sách từ vựng khi bấm vào thẻ Voca hoặc nút Play (Đã xóa nút Practice 4 Games khoanh đỏ ở ảnh 3) */}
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

                {/* Community (Gom tất cả file lại không phân cách; Admin tô đậm; bấm vào thẻ hiện bộ từ luôn; bấm Download lưu vào Voca; cho phép chọn từ lẻ để tải vào Voca) */}
                {vocabView === 'community' && (
                  <div className="space-y-5">
                    {!selectedCommunityTopic ? (
                      <>
                        {/* Thanh điều hướng & Tìm kiếm trên Community */}
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setVocabView('main')}
                              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-600 bg-white text-teal-700 text-xs font-bold cursor-pointer hover:bg-teal-50/60 transition"
                            >
                              <ArrowLeft className="w-3.5 h-3.5" /> {isVI ? 'Quay lại' : 'Back'}
                            </button>
                            <span className="text-sm font-extrabold text-slate-800">
                              &gt; Community
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                            <div className="relative flex-1 sm:w-64">
                              <input
                                type="text"
                                value={communitySearchQuery}
                                onChange={(e) => setCommunitySearchQuery(e.target.value)}
                                placeholder={
                                  isVI
                                    ? 'Tìm bộ từ hoặc tác giả...'
                                    : 'Search word lists or author...'
                                }
                                className="w-full pl-3.5 pr-9 py-1.5 rounded-full bg-white border border-slate-200 text-xs text-slate-700 focus:outline-none focus:border-teal-600"
                              />
                              <Search className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                            </div>

                            <button
                              onClick={handleDownloadTemplateCSV}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold hover:bg-teal-100 cursor-pointer transition shrink-0"
                            >
                              <Download className="w-3.5 h-3.5" />
                              {isVI ? 'File mẫu' : 'Template'}
                            </button>
                          </div>
                        </div>

                        {/* Lưới hiển thị chung toàn bộ các bộ từ (Không phân cách) */}
                        <div
                          className={`grid gap-4 ${
                            isMobileUI ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                          }`}
                        >
                          {COMMUNITY_TOPICS.filter((topic) => {
                            if (!communitySearchQuery.trim()) return true;
                            const q = communitySearchQuery.trim().toLowerCase();
                            return (
                              topic.title.toLowerCase().includes(q) ||
                              topic.author.toLowerCase().includes(q)
                            );
                          }).map((topic) => {
                            const isAdmin = topic.sourceType === 'admin';
                            const isPrivate = topic.visibility === 'Private';
                            const isAlreadySaved = courses.some(
                              (c) =>
                                c.title.trim().toLowerCase() === topic.title.trim().toLowerCase()
                            );

                            return (
                              <div
                                key={topic.id}
                                onClick={() => {
                                  setSelectedCommunityTopic(topic);
                                  setSelectedCommWordIds([]);
                                }}
                                className={`p-5 ${cardRadiusClass} cursor-pointer transition flex flex-col justify-between min-h-[168px] ${
                                  isAdmin
                                    ? 'bg-gradient-to-br from-[#EAF7F6] via-white to-[#F2FAFA] border-2 border-[#2F6F6D] shadow-md hover:shadow-lg ring-2 ring-[#2F6F6D]/15'
                                    : 'bg-white border border-slate-100 hover:border-teal-400 shadow-xs hover:shadow-md'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <div
                                    className={`w-10 h-10 rounded-xl ${
                                      topic.iconBg || 'bg-emerald-50 text-emerald-700'
                                    } flex items-center justify-center text-lg ${
                                      isAdmin ? 'ring-2 ring-[#2F6F6D]/30 shadow-2xs' : ''
                                    }`}
                                  >
                                    {topic.icon}
                                  </div>

                                  {isAdmin ? (
                                    <span className="px-3 py-1 rounded-full bg-[#2F6F6D] text-white text-[11px] font-extrabold tracking-wide shadow-2xs">
                                      Admin
                                    </span>
                                  ) : isPrivate ? (
                                    <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-600 text-[11px] font-bold">
                                      Private
                                    </span>
                                  ) : (
                                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold">
                                      Public
                                    </span>
                                  )}
                                </div>

                                <h4
                                  className={`text-base sm:text-lg text-center my-4 ${
                                    isAdmin
                                      ? 'font-black text-[#173B3A]'
                                      : 'font-extrabold text-slate-900'
                                  }`}
                                >
                                  {topic.title}
                                </h4>

                                <div className="flex items-center justify-between text-xs pt-1">
                                  <span
                                    className={
                                      isAdmin
                                        ? 'text-[#2F6F6D] font-bold'
                                        : 'text-slate-400 font-medium'
                                    }
                                  >
                                    {topic.words.length} word lists
                                  </span>

                                  <div className="inline-flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleDirectDownloadCommunityTopic(topic);
                                      }}
                                      title={
                                        isAlreadySaved
                                          ? isVI
                                            ? 'Đã có trong Voca của bạn'
                                            : 'Already in your Voca'
                                          : isVI
                                          ? 'Tải toàn bộ file vào Voca'
                                          : 'Download full list into Voca'
                                      }
                                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg transition cursor-pointer ${
                                        isAlreadySaved
                                          ? 'bg-emerald-100 text-emerald-700 font-bold'
                                          : isAdmin
                                          ? 'bg-[#2F6F6D]/10 hover:bg-[#2F6F6D] text-[#2F6F6D] hover:text-white font-bold'
                                          : 'hover:bg-slate-100 text-slate-600 hover:text-teal-700 font-bold'
                                      }`}
                                    >
                                      {isAlreadySaved ? (
                                        <Check className="w-3.5 h-3.5" />
                                      ) : (
                                        <Download className="w-3.5 h-3.5" />
                                      )}
                                      <span className="text-[11px]">{topic.downloads}</span>
                                    </button>

                                    <span
                                      className={
                                        isAdmin
                                          ? 'font-black text-[#1E4D4B] bg-teal-100/80 px-2 py-0.5 rounded-md'
                                          : 'text-slate-500 font-semibold'
                                      }
                                    >
                                      {topic.author}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </>
                    ) : (
                      /* Màn hình chi tiết bộ từ trong Community: Mở ngay bộ từ & cho phép chọn từng từ để tải vào Voca */
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedCommunityTopic(null);
                                setSelectedCommWordIds([]);
                              }}
                              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-600 bg-white text-teal-700 text-xs font-bold cursor-pointer hover:bg-teal-50/60"
                            >
                              <ArrowLeft className="w-3.5 h-3.5" /> {isVI ? 'Quay lại' : 'Back'}{' '}
                              &gt; {selectedCommunityTopic.title}
                            </button>

                            <span
                              className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                                selectedCommunityTopic.sourceType === 'admin'
                                  ? 'bg-[#2F6F6D] text-white'
                                  : selectedCommunityTopic.visibility === 'Private'
                                  ? 'bg-rose-100 text-rose-600'
                                  : 'bg-emerald-100 text-emerald-700'
                              }`}
                            >
                              {selectedCommunityTopic.sourceType === 'admin'
                                ? 'Admin'
                                : selectedCommunityTopic.visibility}{' '}
                              • {selectedCommunityTopic.author}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            {selectedCommWordIds.length > 0 && (
                              <button
                                type="button"
                                onClick={() => {
                                  setCommSaveError('');
                                  setCommSaveMode(courses.length > 0 ? 'existing' : 'new');
                                  setCommTargetCourseId(
                                    courses[0]?.id ? String(courses[0].id) : ''
                                  );
                                  setCommNewCourseName('');
                                  setShowSaveCommWordsModal(true);
                                }}
                                style={{ backgroundColor: themeColor }}
                                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-white text-xs font-bold cursor-pointer shadow-xs hover:opacity-90"
                              >
                                <Download className="w-3.5 h-3.5" />
                                {isVI
                                  ? `Tải ${selectedCommWordIds.length} từ đã chọn vào Voca`
                                  : `Save ${selectedCommWordIds.length} selected words to Voca`}
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() =>
                                handleDirectDownloadCommunityTopic(selectedCommunityTopic)
                              }
                              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold hover:bg-teal-100 cursor-pointer"
                            >
                              <Download className="w-3.5 h-3.5" />
                              {isVI ? 'Tải cả bộ vào Voca' : 'Download Full Set'}
                            </button>
                          </div>
                        </div>

                        <div
                          className={`bg-white ${cardRadiusClass} border border-slate-100 shadow-xs overflow-x-auto`}
                        >
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="border-b border-slate-100 text-xs font-bold text-slate-600 bg-slate-50/60">
                                <th className="p-4 w-10 text-center">
                                  <input
                                    type="checkbox"
                                    checked={
                                      selectedCommunityTopic.words.length > 0 &&
                                      selectedCommWordIds.length ===
                                        selectedCommunityTopic.words.length
                                    }
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setSelectedCommWordIds(
                                          selectedCommunityTopic.words.map((w) => w.id)
                                        );
                                      } else {
                                        setSelectedCommWordIds([]);
                                      }
                                    }}
                                    title={isVI ? 'Chọn tất cả từ' : 'Select all words'}
                                    className="w-4 h-4 rounded border-slate-300 accent-teal-600 cursor-pointer"
                                  />
                                </th>
                                <th className="p-4">Word</th>
                                <th className="p-4">Meaning</th>
                                <th className="p-4">Part of speech</th>
                                <th className="p-4">Example</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-sm">
                              {selectedCommunityTopic.words.map((item) => {
                                const isWordChecked = selectedCommWordIds.includes(item.id);
                                return (
                                  <tr
                                    key={item.id}
                                    onClick={() => {
                                      setSelectedCommWordIds((prev) =>
                                        prev.includes(item.id)
                                          ? prev.filter((id) => id !== item.id)
                                          : [...prev, item.id]
                                      );
                                    }}
                                    className={`cursor-pointer transition ${
                                      isWordChecked ? 'bg-teal-50/60' : 'hover:bg-slate-50/70'
                                    }`}
                                  >
                                    <td
                                      className="p-4 text-center"
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      <input
                                        type="checkbox"
                                        checked={isWordChecked}
                                        onChange={() => {
                                          setSelectedCommWordIds((prev) =>
                                            prev.includes(item.id)
                                              ? prev.filter((id) => id !== item.id)
                                              : [...prev, item.id]
                                          );
                                        }}
                                        className="w-4 h-4 rounded border-slate-300 accent-teal-600 cursor-pointer"
                                      />
                                    </td>
                                    <td className="p-4 font-bold text-slate-800">
                                      <div className="flex items-center gap-2">
                                        <button
                                          type="button"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            speakWord(item.word);
                                          }}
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
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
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
            {activeTab === 'games' && activeGameMode === 'flashcards' && gameWords.length > 0 && (() => {
              const currentCard = gameWords[cardIndex];
              const progressPct = Math.round(((cardIndex + 1) / gameWords.length) * 100);
              return (
                <div className="max-w-5xl mx-auto space-y-5">
                  {/* Thanh Course / Folder selector góc trên bên phải */}
                  <div className="flex justify-end">
                    <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-slate-200/90 shadow-2xs text-xs">
                      <span className="text-slate-400 font-semibold">Course:</span>
                      <select
                        value={
                          activeGameScope?.type === 'all'
                            ? 'all'
                            : activeGameScope?.type === 'folder'
                            ? `folder:${activeGameScope.id}`
                            : `course:${activeGameScope?.id}`
                        }
                        onChange={(e) => {
                          const val = e.target.value;
                          if (val === 'all') {
                            beginGameSession(
                              { type: 'all', id: 'all', title: 'All Courses' },
                              'flashcards'
                            );
                          } else if (val.startsWith('folder:')) {
                            const fid = Number(val.split(':')[1]);
                            const fObj = folders.find((f) => f.id === fid);
                            if (fObj) {
                              beginGameSession(
                                { type: 'folder', id: fObj.id, title: fObj.name },
                                'flashcards'
                              );
                            }
                          } else if (val.startsWith('course:')) {
                            const cid = Number(val.split(':')[1]);
                            const cObj = courses.find((c) => c.id === cid);
                            if (cObj) {
                              beginGameSession(
                                { type: 'course', id: cObj.id, title: cObj.title },
                                'flashcards'
                              );
                            }
                          }
                        }}
                        className="font-extrabold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
                      >
                        {folders.map((f) => {
                          const cnt = courses.filter((c) => c.folderId === f.id).length;
                          return (
                            <option key={`f-${f.id}`} value={`folder:${f.id}`}>
                              📁 {f.name} ({cnt} lists)
                            </option>
                          );
                        })}
                        {courses.map((c) => (
                          <option key={`c-${c.id}`} value={`course:${c.id}`}>
                            📘 {c.title} ({c.words.length} words)
                          </option>
                        ))}
                        <option value="all">🗂️ All Courses ({courses.length} lists)</option>
                      </select>
                    </div>
                  </div>

                  {/* Hàng điều hướng Exit | Progress Bar | +pts */}
                  <div className="flex items-center justify-between gap-4">
                    <button
                      onClick={() => setActiveGameMode(null)}
                      className="px-5 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer shrink-0 shadow-2xs"
                    >
                      ← {isVI ? 'Thoát' : 'Exit'}
                    </button>

                    <div className="flex-1 max-w-xl mx-auto space-y-1.5 text-center">
                      <p className="text-xs font-extrabold text-slate-600">
                        Word {cardIndex + 1} of {gameWords.length} •{' '}
                        {String(activeGameScope?.title || '').replace(/^📁\s*/, '')}
                      </p>
                      <div className="w-full h-2.5 bg-slate-200/80 rounded-full overflow-hidden">
                        <div
                          style={{ width: `${progressPct}%`, backgroundColor: themeColor }}
                          className="h-full rounded-full transition-all duration-300"
                        />
                      </div>
                    </div>

                    <span className="px-4 py-2 rounded-2xl bg-amber-100/90 text-amber-800 text-xs font-extrabold shrink-0">
                      🔥 +{sessionMasteredIds.length * 10} pts
                    </span>
                  </div>

                  {/* Khung thẻ Flashcard lớn */}
                  <div className="max-w-3xl mx-auto pt-1">
                    <div
                      onClick={() => setIsCardFlipped(!isCardFlipped)}
                      className="bg-white rounded-3xl p-8 sm:p-12 border-2 border-slate-200/80 shadow-lg text-center cursor-pointer min-h-[390px] flex flex-col justify-between transition hover:border-teal-500/50"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700">
                          {currentCard.pos}
                          {currentCard._sourceCourseTitle
                            ? ` • ${currentCard._sourceCourseTitle}`
                            : ''}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            speakWord(currentCard.word);
                          }}
                          className="w-11 h-11 rounded-full bg-slate-100 hover:bg-teal-50 text-teal-700 flex items-center justify-center cursor-pointer transition"
                          title="Listen pronunciation"
                        >
                          <Volume2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="my-6 space-y-4">
                        <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                          {currentCard.word}
                        </h2>
                        {currentCard.pronunciation && (
                          <p className="text-base sm:text-lg text-slate-400 font-medium">
                            {currentCard.pronunciation}
                          </p>
                        )}

                        {isCardFlipped && (
                          <div className="pt-5 mt-5 border-t border-dashed border-slate-200 space-y-4 animate-fadeIn">
                            <h3
                              style={{ color: themeColor }}
                              className="text-2xl sm:text-3xl font-extrabold"
                            >
                              {currentCard.meaning}
                            </h3>
                            {currentCard.example && (
                              <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl text-xs sm:text-sm text-slate-700 max-w-xl mx-auto border border-slate-100">
                                <p className="font-semibold">"{currentCard.example}"</p>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      <p className="text-xs text-slate-400 font-medium">
                        {isVI
                          ? 'Nhấn vào thẻ hoặc phím [Space] để lật nghĩa & ví dụ'
                          : 'Click card or press [Space] to flip'}
                      </p>
                    </div>

                    {/* 3 nút đánh giá lớn bên dưới */}
                    <div className="grid grid-cols-3 gap-4 mt-6">
                      <button
                        onClick={() => {
                          const nextUnmastered = [...sessionUnmastered, currentCard];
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
                        className="py-4 rounded-2xl bg-red-50 hover:bg-red-100 border border-red-100 text-red-600 font-extrabold text-sm cursor-pointer transition"
                      >
                        ✕ Still Learning
                      </button>
                      <button
                        onClick={() => {
                          const nextUnmastered = [...sessionUnmastered, currentCard];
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
                        className="py-4 rounded-2xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 font-extrabold text-sm cursor-pointer transition"
                      >
                        Skip
                      </button>
                      <button
                        onClick={() => {
                          const nextMastered = [...sessionMasteredIds, currentCard.id];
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
                        className="py-4 rounded-2xl text-white font-extrabold text-sm cursor-pointer hover:opacity-90 transition shadow-sm"
                      >
                        ✓ Mastered
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}

            {activeTab === 'games' && activeGameMode === 'matching' && (() => {
              const cleanScopeTitle = String(activeGameScope?.title || '').replace(/^📁\s*/, '');
              const isTwoCol = matchSubMode === 'en-vn' || matchSubMode === 'vn-en';

              return (
                <div className="max-w-6xl mx-auto space-y-5">
                  {/* Thanh Course / Folder selector góc trên bên phải */}
                  <div className="flex justify-end">
                    <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-slate-200/90 shadow-2xs text-xs">
                      <span className="text-slate-400 font-semibold">Course:</span>
                      <select
                        value={
                          activeGameScope?.type === 'all'
                            ? 'all'
                            : activeGameScope?.type === 'folder'
                            ? `folder:${activeGameScope.id}`
                            : `course:${activeGameScope?.id}`
                        }
                        onChange={(e) => {
                          const val = e.target.value;
                          if (val === 'all') {
                            beginGameSession(
                              { type: 'all', id: 'all', title: 'All Courses' },
                              'matching'
                            );
                          } else if (val.startsWith('folder:')) {
                            const fid = Number(val.split(':')[1]);
                            const fObj = folders.find((f) => f.id === fid);
                            if (fObj) {
                              beginGameSession(
                                { type: 'folder', id: fObj.id, title: fObj.name },
                                'matching'
                              );
                            }
                          } else if (val.startsWith('course:')) {
                            const cid = Number(val.split(':')[1]);
                            const cObj = courses.find((c) => c.id === cid);
                            if (cObj) {
                              beginGameSession(
                                { type: 'course', id: cObj.id, title: cObj.title },
                                'matching'
                              );
                            }
                          }
                        }}
                        className="font-extrabold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
                      >
                        {folders.map((f) => {
                          const cnt = courses.filter((c) => c.folderId === f.id).length;
                          return (
                            <option key={`f-${f.id}`} value={`folder:${f.id}`}>
                              📁 {f.name} ({cnt} lists)
                            </option>
                          );
                        })}
                        {courses.map((c) => (
                          <option key={`c-${c.id}`} value={`course:${c.id}`}>
                            📘 {c.title} ({c.words.length} words)
                          </option>
                        ))}
                        <option value="all">🗂️ All Courses ({courses.length} lists)</option>
                      </select>
                    </div>
                  </div>

                  {/* Hàng điều khiển */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      onClick={() => setActiveGameMode(null)}
                      className="px-5 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer shadow-2xs"
                    >
                      ← {isVI ? 'Thoát' : 'Exit'}
                    </button>

                    <div className="inline-flex flex-wrap items-center bg-slate-200/70 p-1.5 rounded-2xl gap-1">
                      {[
                        { id: 'verb-prep-meaning', label: 'Verb - Preposition - Meaning' },
                        { id: 'en-vn', label: 'EN - VN' },
                        { id: 'vn-en', label: 'VN - EN' },
                      ].map((tab) => {
                        const active = matchSubMode === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                              setMatchSubMode(tab.id);
                              setSelectedVerbId(null);
                              setSelectedPrepId(null);
                              setWrongHighlightIds([]);
                              setMatchedRowIds([]);
                            }}
                            style={active ? { backgroundColor: themeColor } : {}}
                            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                              active
                                ? 'text-white shadow-xs'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs font-extrabold text-slate-800 inline-flex items-center gap-1.5 shadow-2xs">
                      <Clock className="w-4 h-4 text-slate-500" />
                      <span>00:21</span>
                    </div>
                  </div>

                  {/* Dòng hướng dẫn phụ */}
                  <p className="text-center text-xs sm:text-sm text-slate-500 font-medium">
                    {matchSubMode === 'verb-prep-meaning'
                      ? `Match the Verb, Preposition & Vietnamese Meaning from ${cleanScopeTitle}`
                      : matchSubMode === 'en-vn'
                      ? `Match the English Phrase & Vietnamese Meaning from ${cleanScopeTitle}`
                      : `Match the Vietnamese Meaning & English Phrase from ${cleanScopeTitle}`}{' '}
                    <span className="text-slate-400">
                      (Batch {matchBatchIndex + 1}/{matchBatches.length})
                    </span>
                  </p>

                  {/* Bảng ghép từ */}
                  {!isTwoCol ? (
                    <div className="grid grid-cols-3 gap-4 sm:gap-7 pt-1">
                      {/* CỘT 1: 1. VERB */}
                      <div className="space-y-3.5">
                        <p className="text-xs font-extrabold text-slate-500 text-center uppercase tracking-wider">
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
                              style={
                                isSelected && !isDone && !isWrong
                                  ? { backgroundColor: themeColor, borderColor: themeColor }
                                  : {}
                              }
                              className={`w-full min-h-[76px] px-4 py-5 rounded-2xl border-2 text-center font-extrabold text-sm sm:text-lg transition cursor-pointer shadow-2xs ${
                                isDone
                                  ? 'bg-emerald-50 border-emerald-400 text-emerald-600'
                                  : isWrong
                                  ? 'bg-red-50 border-red-500 text-red-600'
                                  : isSelected
                                  ? 'text-white shadow-md'
                                  : 'bg-white border-slate-200/80 text-slate-800 hover:border-teal-500'
                              }`}
                            >
                              {isDone ? `✓ ${verbPart}` : verbPart}
                            </button>
                          );
                        })}
                      </div>

                      {/* CỘT 2: 2. PREPOSITION */}
                      <div className="space-y-3.5">
                        <p className="text-xs font-extrabold text-slate-500 text-center uppercase tracking-wider">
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
                              style={
                                isSelected && !isDone && !isWrong
                                  ? { backgroundColor: themeColor, borderColor: themeColor }
                                  : {}
                              }
                              className={`w-full min-h-[76px] px-4 py-5 rounded-2xl border-2 text-center font-extrabold text-sm sm:text-lg transition cursor-pointer shadow-2xs ${
                                isDone
                                  ? 'bg-emerald-50 border-emerald-400 text-emerald-600'
                                  : isWrong
                                  ? 'bg-red-50 border-red-500 text-red-600'
                                  : isSelected
                                  ? 'text-white shadow-md'
                                  : 'bg-white border-slate-200/80 text-slate-800 hover:border-teal-500'
                              }`}
                            >
                              {isDone ? `✓ ${prepPart}` : prepPart}
                            </button>
                          );
                        })}
                      </div>

                      {/* CỘT 3: 3. VIETNAMESE MEANING */}
                      <div className="space-y-3.5">
                        <p className="text-xs font-extrabold text-slate-500 text-center uppercase tracking-wider">
                          3. VIETNAMESE MEANING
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
                              className={`w-full min-h-[76px] px-4 py-5 rounded-2xl border-2 text-center font-bold text-xs sm:text-base transition cursor-pointer shadow-2xs ${
                                isDone
                                  ? 'bg-emerald-50 border-emerald-400 text-emerald-600'
                                  : isWrong
                                  ? 'bg-red-50 border-red-500 text-red-600'
                                  : 'bg-white border-slate-200/80 text-slate-800 hover:border-teal-500'
                              }`}
                            >
                              {isDone ? `✓ ${item.meaning}` : item.meaning}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    /* Chế độ 2 cột: EN - VN hoặc VN - EN */
                    <div className="grid grid-cols-2 gap-5 sm:gap-8 max-w-4xl mx-auto pt-1">
                      <div className="space-y-3.5">
                        <p className="text-xs font-extrabold text-slate-500 text-center uppercase tracking-wider">
                          {matchSubMode === 'en-vn' ? '1. ENGLISH PHRASE' : '1. VIETNAMESE MEANING'}
                        </p>
                        {currentMatchBatch.map((item) => {
                          const label = matchSubMode === 'en-vn' ? item.word : item.meaning;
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
                              style={
                                isSelected && !isDone && !isWrong
                                  ? { backgroundColor: themeColor, borderColor: themeColor }
                                  : {}
                              }
                              className={`w-full min-h-[78px] px-5 py-5 rounded-2xl border-2 text-center font-extrabold text-sm sm:text-lg transition cursor-pointer shadow-2xs ${
                                isDone
                                  ? 'bg-emerald-50 border-emerald-400 text-emerald-600'
                                  : isWrong
                                  ? 'bg-red-50 border-red-500 text-red-600'
                                  : isSelected
                                  ? 'text-white shadow-md'
                                  : 'bg-white border-slate-200/80 text-slate-800 hover:border-teal-500'
                              }`}
                            >
                              {isDone ? `✓ ${label}` : label}
                            </button>
                          );
                        })}
                      </div>

                      <div className="space-y-3.5">
                        <p className="text-xs font-extrabold text-slate-500 text-center uppercase tracking-wider">
                          {matchSubMode === 'en-vn' ? '2. VIETNAMESE MEANING' : '2. ENGLISH PHRASE'}
                        </p>
                        {shuffledMeanings.map((item) => {
                          const label = matchSubMode === 'en-vn' ? item.meaning : item.word;
                          const isDone = matchedRowIds.includes(item.id);
                          const isWrong = wrongHighlightIds.includes(`m-${item.id}`);
                          return (
                            <button
                              key={item.id}
                              disabled={isDone}
                              onClick={() => {
                                if (!selectedVerbId) return;
                                if (selectedVerbId === item.id) {
                                  const nextMatched = [...matchedRowIds, item.id];
                                  setMatchedRowIds(nextMatched);
                                  setSelectedVerbId(null);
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
                                  setWrongHighlightIds([`v-${selectedVerbId}`, `m-${item.id}`]);
                                  setSelectedVerbId(null);
                                }
                              }}
                              className={`w-full min-h-[78px] px-5 py-5 rounded-2xl border-2 text-center font-bold text-sm sm:text-lg transition cursor-pointer shadow-2xs ${
                                isDone
                                  ? 'bg-emerald-50 border-emerald-400 text-emerald-600'
                                  : isWrong
                                  ? 'bg-red-50 border-red-500 text-red-600'
                                  : 'bg-white border-slate-200/80 text-slate-800 hover:border-teal-500'
                              }`}
                            >
                              {isDone ? `✓ ${label}` : label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            {activeTab === 'games' && activeGameMode === 'dictation' && gameWords.length > 0 && (() => {
              const currentWord = gameWords[gameQuestionIndex];
              const progressPct = Math.round(((gameQuestionIndex + 1) / gameWords.length) * 100);
              const waveBars = [18, 30, 42, 24, 48, 34, 22, 44, 36, 20, 32, 26];

              return (
                <div className="max-w-5xl mx-auto space-y-5">
                  {/* Thanh Course / Folder selector góc trên bên phải */}
                  <div className="flex justify-end">
                    <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-slate-200/90 shadow-2xs text-xs">
                      <span className="text-slate-400 font-semibold">Course:</span>
                      <select
                        value={
                          activeGameScope?.type === 'all'
                            ? 'all'
                            : activeGameScope?.type === 'folder'
                            ? `folder:${activeGameScope.id}`
                            : `course:${activeGameScope?.id}`
                        }
                        onChange={(e) => {
                          const val = e.target.value;
                          if (val === 'all') {
                            beginGameSession(
                              { type: 'all', id: 'all', title: 'All Courses' },
                              'dictation'
                            );
                          } else if (val.startsWith('folder:')) {
                            const fid = Number(val.split(':')[1]);
                            const fObj = folders.find((f) => f.id === fid);
                            if (fObj) {
                              beginGameSession(
                                { type: 'folder', id: fObj.id, title: fObj.name },
                                'dictation'
                              );
                            }
                          } else if (val.startsWith('course:')) {
                            const cid = Number(val.split(':')[1]);
                            const cObj = courses.find((c) => c.id === cid);
                            if (cObj) {
                              beginGameSession(
                                { type: 'course', id: cObj.id, title: cObj.title },
                                'dictation'
                              );
                            }
                          }
                        }}
                        className="font-extrabold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
                      >
                        {folders.map((f) => {
                          const cnt = courses.filter((c) => c.folderId === f.id).length;
                          return (
                            <option key={`f-${f.id}`} value={`folder:${f.id}`}>
                              📁 {f.name} ({cnt} lists)
                            </option>
                          );
                        })}
                        {courses.map((c) => (
                          <option key={`c-${c.id}`} value={`course:${c.id}`}>
                            📘 {c.title} ({c.words.length} words)
                          </option>
                        ))}
                        <option value="all">🗂️ All Courses ({courses.length} lists)</option>
                      </select>
                    </div>
                  </div>

                  {/* Hàng điều khiển Exit | Progress Bar | pts */}
                  <div className="flex items-center justify-between gap-4">
                    <button
                      onClick={() => setActiveGameMode(null)}
                      className="px-5 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer shrink-0 shadow-2xs"
                    >
                      ← {isVI ? 'Thoát' : 'Exit'}
                    </button>

                    <div className="flex-1 max-w-xl mx-auto space-y-1.5 text-center">
                      <p className="text-xs font-extrabold text-slate-600">
                        Question {gameQuestionIndex + 1} of {gameWords.length} •{' '}
                        {String(activeGameScope?.title || '').replace(/^📁\s*/, '')}
                      </p>
                      <div className="w-full h-2.5 bg-slate-200/80 rounded-full overflow-hidden">
                        <div
                          style={{ width: `${progressPct}%`, backgroundColor: '#2563EB' }}
                          className="h-full rounded-full transition-all duration-300"
                        />
                      </div>
                    </div>

                    <span className="px-4 py-2 rounded-2xl bg-blue-50 text-blue-700 text-xs font-extrabold shrink-0">
                      🎧 +{sessionMasteredIds.length * 10} pts
                    </span>
                  </div>

                  {/* Khung Dictation lớn */}
                  <div className="max-w-3xl mx-auto pt-1">
                    <div className="bg-white rounded-3xl p-8 sm:p-11 border border-slate-200/90 shadow-lg text-center space-y-6">
                      <div className="flex justify-center">
                        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-extrabold">
                          <Headphones className="w-3.5 h-3.5" /> Connected Speech •{' '}
                          {voiceOption.startsWith('en-GB') ? 'UK Accent' : 'US Accent'} ({speechRate}
                          x)
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                        {isVI
                          ? 'Nghe và gõ lại cụm từ tiếng Anh bạn nghe được'
                          : 'Listen & type the English phrase you hear'}
                      </h3>

                      {/* Khung sóng âm + nút phát chuẩn & phát chậm */}
                      <div className="bg-slate-50/90 rounded-2xl p-6 border border-slate-100 max-w-xl mx-auto space-y-4">
                        <div className="flex items-center justify-center gap-2 h-14">
                          {waveBars.map((h, i) => (
                            <span
                              key={i}
                              style={{ height: `${h}px` }}
                              className="w-1.5 rounded-full bg-blue-500/80 transition-all"
                            />
                          ))}
                        </div>

                        <div className="flex flex-wrap justify-center gap-3">
                          <button
                            type="button"
                            onClick={() => speakWord(currentWord.word)}
                            className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer shadow-sm"
                          >
                            <Volume2 className="w-4 h-4" /> Listen ({speechRate}x)
                          </button>
                          <button
                            type="button"
                            onClick={() => speakWord(currentWord.word, 0.75)}
                            className="px-5 py-3 rounded-2xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs sm:text-sm cursor-pointer"
                          >
                            🐢 Slow (0.75x)
                          </button>
                        </div>
                      </div>

                      <div className="max-w-xl mx-auto space-y-2">
                        <input
                          type="text"
                          value={userTypedAnswer}
                          onChange={(e) => setUserTypedAnswer(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && userTypedAnswer.trim() && !answerFeedback) {
                              const isCorrect =
                                userTypedAnswer.trim().toLowerCase() ===
                                currentWord.word.toLowerCase();
                              setAnswerFeedback(isCorrect ? 'correct' : 'wrong');
                            }
                          }}
                          placeholder="Type what you hear..."
                          className="w-full px-5 py-4 rounded-2xl border-2 border-slate-200 text-center text-xl font-extrabold text-slate-800 focus:outline-none focus:border-blue-600"
                        />
                        <p className="text-xs text-slate-400">
                          {isVI ? 'Gợi ý nghĩa:' : 'Meaning hint:'}{' '}
                          <strong className="text-slate-600">{currentWord.meaning}</strong>
                        </p>
                      </div>

                      {answerFeedback && (
                        <div
                          className={`p-4 rounded-2xl text-sm font-bold max-w-xl mx-auto ${
                            answerFeedback === 'correct'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-red-50 text-red-700 border border-red-200'
                          }`}
                        >
                          {answerFeedback === 'correct'
                            ? `✓ Chính xác! "${currentWord.word}" (${currentWord.meaning})`
                            : `✕ Đáp án đúng là: "${currentWord.word}" — ${currentWord.meaning}`}
                        </div>
                      )}

                      <div className="flex justify-center gap-3 pt-1">
                        {!answerFeedback ? (
                          <button
                            onClick={() => {
                              const isCorrect =
                                userTypedAnswer.trim().toLowerCase() ===
                                currentWord.word.toLowerCase();
                              setAnswerFeedback(isCorrect ? 'correct' : 'wrong');
                            }}
                            className="px-10 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm cursor-pointer shadow-sm"
                          >
                            Check Answer
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              const nextMastered =
                                answerFeedback === 'correct'
                                  ? [...sessionMasteredIds, currentWord.id]
                                  : sessionMasteredIds;
                              const nextUnmastered =
                                answerFeedback !== 'correct'
                                  ? [...sessionUnmastered, currentWord]
                                  : sessionUnmastered;

                              if (gameQuestionIndex + 1 >= gameWords.length) {
                                finishGameSession(
                                  activeGameScope,
                                  gameWords,
                                  nextMastered,
                                  nextUnmastered
                                );
                              } else {
                                setSessionMasteredIds(nextMastered);
                                setSessionUnmastered(nextUnmastered);
                                setGameQuestionIndex(gameQuestionIndex + 1);
                                setUserTypedAnswer('');
                                setAnswerFeedback(null);
                              }
                            }}
                            style={{ backgroundColor: themeColor }}
                            className="px-10 py-3.5 rounded-2xl text-white font-extrabold text-sm cursor-pointer shadow-sm"
                          >
                            Next Question →
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {activeTab === 'games' && activeGameMode === 'spelling' && gameWords.length > 0 && (() => {
              const currentWord = gameWords[gameQuestionIndex];
              const progressPct = Math.round(((gameQuestionIndex + 1) / gameWords.length) * 100);
              const tokens = currentWord.word.trim().split(/\s+/);
              const expectedVerb = currentWord.word1 || tokens[0] || currentWord.word;
              const expectedPrep =
                currentWord.word2 || (tokens.length > 1 ? tokens.slice(1).join(' ') : '');
              const hasTwoParts = Boolean(expectedPrep);

              // Gợi ý chữ cái đầu
              const verbHintDisplay =
                revealedLetterCount > 0
                  ? expectedVerb
                      .split('')
                      .map((ch, idx) => (idx < revealedLetterCount ? ch : '_'))
                      .join(' ')
                  : `${expectedVerb[0] || ''} ${'_ '.repeat(Math.max(1, expectedVerb.length - 1))}`.trim();

              const prepHintDisplay = hasTwoParts
                ? revealedLetterCount > 0
                  ? expectedPrep
                      .split('')
                      .map((ch, idx) => (idx < revealedLetterCount ? ch : '_'))
                      .join(' ')
                  : `${expectedPrep[0] || ''} ${'_ '.repeat(Math.max(1, expectedPrep.length - 1))}`.trim()
                : '';

              const maskedExample = currentWord.example
                ? currentWord.example.replace(
                    new RegExp(escapeRegExp(currentWord.word), 'gi'),
                    '_______'
                  )
                : '';

              const checkSpellingAnswer = () => {
                if (hasTwoParts) {
                  const vOk =
                    spellingVerbInput.trim().toLowerCase() === expectedVerb.trim().toLowerCase();
                  const pOk =
                    spellingPrepInput.trim().toLowerCase() === expectedPrep.trim().toLowerCase();
                  setAnswerFeedback(vOk && pOk ? 'correct' : 'wrong');
                } else {
                  const ok =
                    spellingVerbInput.trim().toLowerCase() === expectedVerb.trim().toLowerCase();
                  setAnswerFeedback(ok ? 'correct' : 'wrong');
                }
              };

              return (
                <div className="max-w-5xl mx-auto space-y-5">
                  {/* Thanh Course / Folder selector góc trên bên phải */}
                  <div className="flex justify-end">
                    <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-slate-200/90 shadow-2xs text-xs">
                      <span className="text-slate-400 font-semibold">Course:</span>
                      <select
                        value={
                          activeGameScope?.type === 'all'
                            ? 'all'
                            : activeGameScope?.type === 'folder'
                            ? `folder:${activeGameScope.id}`
                            : `course:${activeGameScope?.id}`
                        }
                        onChange={(e) => {
                          const val = e.target.value;
                          if (val === 'all') {
                            beginGameSession(
                              { type: 'all', id: 'all', title: 'All Courses' },
                              'spelling'
                            );
                          } else if (val.startsWith('folder:')) {
                            const fid = Number(val.split(':')[1]);
                            const fObj = folders.find((f) => f.id === fid);
                            if (fObj) {
                              beginGameSession(
                                { type: 'folder', id: fObj.id, title: fObj.name },
                                'spelling'
                              );
                            }
                          } else if (val.startsWith('course:')) {
                            const cid = Number(val.split(':')[1]);
                            const cObj = courses.find((c) => c.id === cid);
                            if (cObj) {
                              beginGameSession(
                                { type: 'course', id: cObj.id, title: cObj.title },
                                'spelling'
                              );
                            }
                          }
                        }}
                        className="font-extrabold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
                      >
                        {folders.map((f) => {
                          const cnt = courses.filter((c) => c.folderId === f.id).length;
                          return (
                            <option key={`f-${f.id}`} value={`folder:${f.id}`}>
                              📁 {f.name} ({cnt} lists)
                            </option>
                          );
                        })}
                        {courses.map((c) => (
                          <option key={`c-${c.id}`} value={`course:${c.id}`}>
                            📘 {c.title} ({c.words.length} words)
                          </option>
                        ))}
                        <option value="all">🗂️ All Courses ({courses.length} lists)</option>
                      </select>
                    </div>
                  </div>

                  {/* Hàng điều khiển Exit | Progress Bar | pts */}
                  <div className="flex items-center justify-between gap-4">
                    <button
                      onClick={() => setActiveGameMode(null)}
                      className="px-5 py-2.5 rounded-2xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer shrink-0 shadow-2xs"
                    >
                      ← {isVI ? 'Thoát' : 'Exit'}
                    </button>

                    <div className="flex-1 max-w-xl mx-auto space-y-1.5 text-center">
                      <p className="text-xs font-extrabold text-slate-600">
                        Word {gameQuestionIndex + 1} of {gameWords.length} •{' '}
                        {String(activeGameScope?.title || '').replace(/^📁\s*/, '')}
                      </p>
                      <div className="w-full h-2.5 bg-slate-200/80 rounded-full overflow-hidden">
                        <div
                          style={{ width: `${progressPct}%`, backgroundColor: '#10B981' }}
                          className="h-full rounded-full transition-all duration-300"
                        />
                      </div>
                    </div>

                    <span className="px-4 py-2 rounded-2xl bg-emerald-50 text-emerald-700 text-xs font-extrabold shrink-0">
                      ✍️ +{sessionMasteredIds.length * 10} pts
                    </span>
                  </div>

                  {/* Khung Spelling lớn */}
                  <div className="max-w-3xl mx-auto pt-1">
                    <div className="bg-white rounded-3xl p-8 sm:p-11 border border-slate-200/90 shadow-lg text-center space-y-6">
                      <div className="flex justify-center">
                        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-extrabold">
                          <PenTool className="w-3.5 h-3.5" /> Spelling (Verb – Preposition) •{' '}
                          {currentWord.pos}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                          VIETNAMESE MEANING
                        </p>
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                          "{currentWord.meaning}"
                        </h3>
                      </div>

                      {maskedExample && (
                        <div className="bg-slate-50/90 rounded-2xl p-4 sm:p-5 border border-slate-100 max-w-xl mx-auto">
                          <p className="text-xs sm:text-sm text-slate-600 italic">
                            Context: "{maskedExample}"
                          </p>
                        </div>
                      )}

                      {/* 2 ô nhập tách biệt: 1. VERB & 2. PREPOSITION */}
                      <div
                        className={`grid gap-4 max-w-xl mx-auto ${
                          hasTwoParts ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 max-w-sm'
                        }`}
                      >
                        <div className="space-y-1.5 text-left">
                          <label className="block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider text-center">
                            {hasTwoParts ? '1. VERB' : 'ENGLISH WORD'}
                          </label>
                          <input
                            type="text"
                            value={spellingVerbInput}
                            onChange={(e) => setSpellingVerbInput(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && !answerFeedback) checkSpellingAnswer();
                            }}
                            placeholder={verbHintDisplay}
                            className="w-full px-4 py-3.5 rounded-2xl border-2 border-slate-200 text-center text-lg font-extrabold text-slate-800 focus:outline-none focus:border-emerald-600"
                          />
                        </div>

                        {hasTwoParts && (
                          <div className="space-y-1.5 text-left">
                            <label className="block text-[11px] font-extrabold text-slate-500 uppercase tracking-wider text-center">
                              2. PREPOSITION
                            </label>
                            <input
                              type="text"
                              value={spellingPrepInput}
                              onChange={(e) => setSpellingPrepInput(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' && !answerFeedback) checkSpellingAnswer();
                              }}
                              placeholder={prepHintDisplay}
                              className="w-full px-4 py-3.5 rounded-2xl border-2 border-slate-200 text-center text-lg font-extrabold text-slate-800 focus:outline-none focus:border-emerald-600"
                            />
                          </div>
                        )}
                      </div>

                      {answerFeedback && (
                        <div
                          className={`p-4 rounded-2xl text-sm font-bold max-w-xl mx-auto ${
                            answerFeedback === 'correct'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-red-50 text-red-700 border border-red-200'
                          }`}
                        >
                          {answerFeedback === 'correct'
                            ? `✓ Chính xác! "${currentWord.word}"`
                            : `✕ Đáp án đúng là: "${currentWord.word}"`}
                        </div>
                      )}

                      <div className="flex flex-wrap justify-center gap-3 pt-1">
                        {!answerFeedback ? (
                          <>
                            <button
                              type="button"
                              onClick={() => setRevealedLetterCount((prev) => prev + 1)}
                              className="px-6 py-3.5 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 font-extrabold text-xs sm:text-sm cursor-pointer"
                            >
                              💡 Hint Letter
                            </button>
                            <button
                              type="button"
                              onClick={checkSpellingAnswer}
                              className="px-8 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm cursor-pointer shadow-sm"
                            >
                              Check Spelling
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              const nextMastered =
                                answerFeedback === 'correct'
                                  ? [...sessionMasteredIds, currentWord.id]
                                  : sessionMasteredIds;
                              const nextUnmastered =
                                answerFeedback !== 'correct'
                                  ? [...sessionUnmastered, currentWord]
                                  : sessionUnmastered;

                              if (gameQuestionIndex + 1 >= gameWords.length) {
                                finishGameSession(
                                  activeGameScope,
                                  gameWords,
                                  nextMastered,
                                  nextUnmastered
                                );
                              } else {
                                setSessionMasteredIds(nextMastered);
                                setSessionUnmastered(nextUnmastered);
                                setGameQuestionIndex(gameQuestionIndex + 1);
                                setSpellingVerbInput('');
                                setSpellingPrepInput('');
                                setRevealedLetterCount(0);
                                setAnswerFeedback(null);
                              }
                            }}
                            style={{ backgroundColor: themeColor }}
                            className="px-10 py-3.5 rounded-2xl text-white font-extrabold text-sm cursor-pointer shadow-sm"
                          >
                            Next Word →
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* MÀN HÌNH TỔNG KẾT SAU KHI CHƠI + BẢNG THỐNG KÊ TỪNG VOCA */}
            {activeTab === 'games' && sessionSummary && (
              <div className="max-w-2xl mx-auto space-y-5">
                <div className="bg-gradient-to-r from-[#2F6F6D] to-[#4A9B97] rounded-3xl p-6 text-white flex items-center justify-between shadow-md">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center text-2xl">
                      🏆
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider font-bold text-teal-100">
                        SESSION COMPLETE • {sessionSummary.courseTitle}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-extrabold">
                        Great job, {userDisplayName}!
                      </h2>
                      <p className="text-xs text-teal-100">
                        You reviewed {sessionSummary.totalReviewed} words and earned +
                        {sessionSummary.earnedPts} points.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className={`bg-white p-4 ${cardRadiusClass} border border-slate-100`}>
                    <p className="text-[10px] font-bold text-slate-400">COMPLETION TIME</p>
                    <p className="text-xl font-extrabold text-slate-900 mt-1">
                      {sessionSummary.completionTime}
                    </p>
                  </div>
                  <div className={`bg-white p-4 ${cardRadiusClass} border border-slate-100`}>
                    <p className="text-[10px] font-bold text-slate-400">AVERAGE PER WORD</p>
                    <p className="text-xl font-extrabold text-slate-900 mt-1">
                      {sessionSummary.avgPerWord}
                    </p>
                  </div>
                  <div className={`bg-white p-4 ${cardRadiusClass} border border-slate-100`}>
                    <p className="text-[10px] font-bold text-slate-400">MASTERED</p>
                    <p className="text-xl font-extrabold text-slate-900 mt-1">
                      {sessionSummary.masteredCount}/{sessionSummary.totalReviewed} (
                      {sessionSummary.learnedPct}%)
                    </p>
                  </div>
                </div>

                {/* BẢNG THỐNG KÊ CHI TIẾT THEO TỪNG VOCA TRONG FOLDER */}
                {sessionSummary.vocaBreakdown && sessionSummary.vocaBreakdown.length > 0 && (
                  <div
                    className={`bg-white p-5 ${cardRadiusClass} border border-slate-100 space-y-3`}
                  >
                    <h4 className="font-extrabold text-sm text-slate-800">
                      📊{' '}
                      {isVI
                        ? 'Thống kê mức độ thuộc theo từng Voca'
                        : 'Mastery Breakdown by Voca File'}
                    </h4>
                    <div className="space-y-2.5">
                      {sessionSummary.vocaBreakdown.map((vb) => (
                        <div
                          key={vb.courseId}
                          className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <span className="font-extrabold text-xs text-slate-900">
                                {vb.courseTitle}
                              </span>
                              <span className="ml-2 text-[11px] text-slate-500">
                                ({vb.mastered}/{vb.total}{' '}
                                {isVI ? 'từ đã thuộc' : 'mastered'})
                              </span>
                            </div>

                            {vb.unmasteredWords.length > 0 ? (
                              <button
                                onClick={() =>
                                  beginGameSession(
                                    {
                                      type: 'course',
                                      id: vb.courseId,
                                      title: vb.courseTitle,
                                    },
                                    sessionSummary.lastMode || 'flashcards'
                                  )
                                }
                                className="px-3 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-[11px] font-bold cursor-pointer"
                              >
                                {isVI
                                  ? `Ôn riêng ${vb.unmasteredWords.length} từ chưa thuộc →`
                                  : `Practice ${vb.unmasteredWords.length} weak words →`}
                              </button>
                            ) : (
                              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold">
                                ✓ 100% Mastered
                              </span>
                            )}
                          </div>

                          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                            <div
                              style={{
                                width: `${vb.pct}%`,
                                backgroundColor: vb.pct === 100 ? '#10B981' : '#F59E0B',
                              }}
                              className="h-full rounded-full"
                            />
                          </div>

                          {vb.unmasteredWords.length > 0 && (
                            <p className="text-[11px] text-red-600">
                              <strong>{isVI ? 'Chưa thuộc:' : 'Needs review:'}</strong>{' '}
                              {vb.unmasteredWords.map((uw) => uw.word).join(', ')}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    onClick={() => {
                      if (sessionSummary.scope) {
                        beginGameSession(
                          sessionSummary.scope,
                          sessionSummary.lastMode || 'flashcards'
                        );
                      }
                    }}
                    className="px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Study Again (Shuffle)
                  </button>
                  <button
                    onClick={() => setSessionSummary(null)}
                    style={{ backgroundColor: themeColor }}
                    className="px-6 py-2.5 rounded-xl text-white text-xs font-bold cursor-pointer"
                  >
                    Continue to Next Game →
                  </button>
                </div>
              </div>
            )}

            {/* TAB 4: CHALLENGES */}
            {activeTab === 'challenges' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-extrabold text-slate-900">CHALLENGES</h2>
                <div className={`bg-white p-6 ${cardRadiusClass} border border-slate-100 shadow-xs`}>
                  <h4 className="font-extrabold text-sm text-slate-800 mb-4 flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-amber-500" /> Streak Leaderboard
                  </h4>
                  <div className="divide-y divide-slate-100">
                    {[
                      {
                        rank: '🥇',
                        name: `${userDisplayName} (You)`,
                        streak: `${currentStreakCount} days`,
                        xp: `${points.toLocaleString()} XP`,
                        highlight: true,
                      },
                      { rank: '🥈', name: 'Huyền', streak: '10 days', xp: '2,420 XP' },
                      { rank: '🥉', name: 'Minh Anh', streak: '9 days', xp: '2,180 XP' },
                      { rank: '4', name: 'Thanh Hà', streak: '8 days', xp: '1,950 XP' },
                      { rank: '5', name: 'Đạt Phúc', streak: '7 days', xp: '1,820 XP' },
                      { rank: '6', name: 'Ashley', streak: '6 days', xp: '1,640 XP' },
                    ].map((row, idx) => (
                      <div
                        key={idx}
                        className={`py-3 flex items-center justify-between text-sm ${
                          row.highlight ? 'bg-teal-50/70 px-3 rounded-xl font-bold' : 'px-3'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-6 text-center font-bold">{row.rank}</span>
                          <span>{row.name}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-xs font-bold text-orange-500">🔥 {row.streak}</span>
                          <span className="text-xs font-bold text-teal-700">{row.xp}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: SHOP & CUSTOM THEME STUDIO */}
            {activeTab === 'shop' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-2xl font-extrabold text-slate-900">
                      THEME SHOP &amp; STUDIO
                    </h2>
                    <p className="text-xs text-slate-500">
                      Customize interface colors, backgrounds, and card styles
                    </p>
                  </div>
                  <span className="px-4 py-2 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs">
                    🪙 {points.toLocaleString()} Points
                  </span>
                </div>

                {/* Preset Themes */}
                <div
                  className={`grid gap-4 ${
                    isMobileUI ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                  }`}
                >
                  {[
                    {
                      name: 'Emerald Teal (Default)',
                      accent: '#2F6F6D',
                      bg: '#F4F8F8',
                      radius: 'rounded-2xl',
                      cost: 0,
                    },
                    {
                      name: 'Ocean Royal Blue',
                      accent: '#2563EB',
                      bg: '#EFF6FF',
                      radius: 'rounded-2xl',
                      cost: 150,
                    },
                    {
                      name: 'Sakura Rose',
                      accent: '#DB2777',
                      bg: '#FDF2F8',
                      radius: 'rounded-3xl',
                      cost: 200,
                    },
                    {
                      name: 'Midnight Lavender',
                      accent: '#7C3AED',
                      bg: '#F5F3FF',
                      radius: 'rounded-2xl',
                      cost: 250,
                    },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className={`bg-white p-5 ${cardRadiusClass} border border-slate-100 shadow-xs space-y-3`}
                    >
                      <div
                        style={{ backgroundColor: item.accent }}
                        className="h-20 rounded-xl flex items-center justify-center text-white font-bold text-xs shadow-inner"
                      >
                        {item.name}
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-500">
                          {item.cost === 0 ? 'Free' : `${item.cost} pts`}
                        </span>
                        <button
                          onClick={() => {
                            if (points >= item.cost) {
                              setPoints(points - item.cost);
                              setThemeColor(item.accent);
                              setCanvasBg(item.bg);
                              setCardRadiusClass(item.radius);
                              alert(`Applied ${item.name}!`);
                            } else {
                              alert('Not enough points!');
                            }
                          }}
                          style={{ backgroundColor: item.accent }}
                          className="px-3 py-1.5 rounded-lg text-white text-xs font-bold cursor-pointer"
                        >
                          Equip
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Custom Theme Studio */}
                <div
                  className={`bg-white p-6 ${cardRadiusClass} border border-slate-100 shadow-xs space-y-5`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900">
                        🎨 Custom Theme Studio
                      </h3>
                      <p className="text-xs text-slate-500">
                        Design your own personalized color palette and card corner style
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold">
                      Free Customization
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-700">
                        1. Primary Button &amp; Sidebar Accent
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {[
                          '#2F6F6D',
                          '#0F766E',
                          '#2563EB',
                          '#7C3AED',
                          '#DB2777',
                          '#EA580C',
                          '#1E293B',
                        ].map((hex) => (
                          <button
                            key={hex}
                            type="button"
                            onClick={() => setStudioAccent(hex)}
                            style={{ backgroundColor: hex }}
                            className={`w-8 h-8 rounded-full cursor-pointer transition ${
                              studioAccent === hex ? 'ring-4 ring-offset-2 ring-slate-400' : ''
                            }`}
                          />
                        ))}
                        <input
                          type="color"
                          value={studioAccent}
                          onChange={(e) => setStudioAccent(e.target.value)}
                          className="w-8 h-8 rounded-full cursor-pointer border border-slate-200"
                          title="Pick any color"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-700">
                        2. Workspace Background Tint
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { label: 'Mint', hex: '#F4F8F8' },
                          { label: 'Sky', hex: '#F0F7FF' },
                          { label: 'Cream', hex: '#FAF8F5' },
                          { label: 'Blush', hex: '#FDF2F8' },
                          { label: 'Lavender', hex: '#F5F3FF' },
                          { label: 'Pure White', hex: '#FFFFFF' },
                        ].map((bgOpt) => (
                          <button
                            key={bgOpt.hex}
                            type="button"
                            onClick={() => setStudioCanvasBg(bgOpt.hex)}
                            style={{ backgroundColor: bgOpt.hex }}
                            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                              studioCanvasBg === bgOpt.hex
                                ? 'border-teal-600 text-teal-800 font-bold'
                                : 'border-slate-200 text-slate-600'
                            }`}
                          >
                            {bgOpt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-700">
                        3. Card Corner Style
                      </label>
                      <div className="flex gap-2">
                        {[
                          { label: 'Sharp', cls: 'rounded-lg' },
                          { label: 'Soft', cls: 'rounded-2xl' },
                          { label: 'Pill / Bubbly', cls: 'rounded-3xl' },
                        ].map((rad) => (
                          <button
                            key={rad.cls}
                            type="button"
                            onClick={() => setStudioRadius(rad.cls)}
                            className={`px-3 py-1.5 ${rad.cls} border text-xs font-bold cursor-pointer ${
                              studioRadius === rad.cls
                                ? 'bg-teal-600 text-white border-teal-600'
                                : 'bg-white text-slate-600 border-slate-200'
                            }`}
                          >
                            {rad.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        style={{ backgroundColor: studioAccent }}
                        className={`px-4 py-2 ${studioRadius} text-white text-xs font-bold`}
                      >
                        Sample Button Preview
                      </span>
                      <span className="text-xs text-slate-500">
                        Accent: <strong>{studioAccent}</strong>
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setThemeColor(studioAccent);
                        setCanvasBg(studioCanvasBg);
                        setCardRadiusClass(studioRadius);
                        alert('Custom theme applied across your workspace!');
                      }}
                      style={{ backgroundColor: studioAccent }}
                      className="px-6 py-2.5 rounded-xl text-white text-xs font-bold cursor-pointer hover:opacity-90"
                    >
                      Apply Custom Theme
                    </button>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>

        {/* ========================================== */}
        {/* MODALS & POPUPS                            */}
        {/* ========================================== */}

        {/* Modal lưu các từ đã chọn trong Community vào Voca hiện có hoặc Voca mới */}
        {showSaveCommWordsModal && selectedCommunityTopic && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-6 max-w-md w-full relative space-y-4 shadow-2xl">
              <button
                type="button"
                onClick={() => {
                  setShowSaveCommWordsModal(false);
                  setCommSaveError('');
                }}
                className="absolute top-5 right-5 w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  {isVI ? 'Lưu từ vựng đã chọn vào Voca' : 'Save Selected Words to Voca'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {isVI
                    ? `Đã chọn ${selectedCommWordIds.length} từ từ "${selectedCommunityTopic.title}"`
                    : `${selectedCommWordIds.length} words selected from "${selectedCommunityTopic.title}"`}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl text-xs font-bold">
                <button
                  type="button"
                  onClick={() => {
                    setCommSaveMode('existing');
                    setCommSaveError('');
                  }}
                  className={`py-2 rounded-lg transition cursor-pointer ${
                    commSaveMode === 'existing'
                      ? 'bg-white text-teal-800 shadow-2xs'
                      : 'text-slate-500'
                  }`}
                >
                  {isVI ? 'Thêm vào Voca có sẵn' : 'Existing Voca'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCommSaveMode('new');
                    setCommSaveError('');
                  }}
                  className={`py-2 rounded-lg transition cursor-pointer ${
                    commSaveMode === 'new'
                      ? 'bg-white text-teal-800 shadow-2xs'
                      : 'text-slate-500'
                  }`}
                >
                  {isVI ? '+ Tạo Voca mới' : '+ New Voca'}
                </button>
              </div>

              <form onSubmit={handleSaveSelectedCommunityWords} className="space-y-4">
                {commSaveMode === 'existing' ? (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {isVI ? 'Chọn bộ Voca đích' : 'Choose destination Voca'}
                    </label>
                    {courses.length === 0 ? (
                      <p className="text-xs text-amber-700 bg-amber-50 p-3 rounded-xl border border-amber-200">
                        {isVI
                          ? 'Bạn chưa có bộ Voca nào. Hãy chọn tab "+ Tạo Voca mới" bên trên!'
                          : 'You have no existing Voca yet. Switch to "+ New Voca" above!'}
                      </p>
                    ) : (
                      <select
                        value={commTargetCourseId}
                        onChange={(e) => {
                          setCommTargetCourseId(e.target.value);
                          setCommSaveError('');
                        }}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-white focus:outline-none focus:border-teal-600"
                      >
                        {courses.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.title} ({c.words.length} words)
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {isVI ? 'Nhập tên Voca mới' : 'Enter new Voca name'}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={
                        isVI ? 'Ví dụ: Voca_Cooking_B2' : 'e.g. Voca_Cooking_B2'
                      }
                      value={commNewCourseName}
                      onChange={(e) => {
                        setCommNewCourseName(e.target.value);
                        setCommSaveError('');
                      }}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:border-teal-600"
                    />
                  </div>
                )}

                {commSaveError && (
                  <p className="text-xs text-red-600 font-bold bg-red-50 p-2.5 rounded-xl border border-red-200">
                    ⚠️ {commSaveError}
                  </p>
                )}

                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setShowSaveCommWordsModal(false);
                      setCommSaveError('');
                    }}
                    className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
                  >
                    {isVI ? 'Hủy' : 'Cancel'}
                  </button>
                  <button
                    type="submit"
                    style={{ backgroundColor: themeColor }}
                    className="flex-1 py-2.5 rounded-xl text-white text-xs font-bold cursor-pointer hover:opacity-90"
                  >
                    {isVI ? 'Lưu vào Voca' : 'Save to Voca'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal chọn Trình độ hiện tại & Trình độ mục tiêu sau khi đăng nhập */}
        {showOnboardingModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full relative space-y-5 shadow-2xl max-h-[92vh] overflow-y-auto">
              <div className="text-center space-y-1.5">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mx-auto">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  {isVI ? 'Thiết lập lộ trình học tập' : 'Set Up Your Learning Level'}
                </h3>
                <p className="text-xs text-slate-500">
                  {isVI
                    ? 'Chọn trình độ tiếng Anh hiện tại và mục tiêu của bạn'
                    : 'Select your current English proficiency and target level'}
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-extrabold text-slate-800 mb-2">
                    1.{' '}
                    {isVI
                      ? 'Trình độ hiện tại của bạn là gì?'
                      : 'What is your current English level?'}
                  </label>
                  <div className="space-y-1.5">
                    {CEFR_LEVEL_OPTIONS.map((opt) => {
                      const active = onboardingCurrentInput === opt.code;
                      return (
                        <button
                          key={opt.code}
                          type="button"
                          onClick={() => setOnboardingCurrentInput(opt.code)}
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-left text-xs transition cursor-pointer flex items-center justify-between gap-2 ${
                            active
                              ? 'bg-teal-50 border-teal-600 text-teal-900 font-bold'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span>{opt.label}</span>
                          {active && <Check className="w-4 h-4 text-teal-700 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-800 mb-2">
                    2. {isVI ? 'Trình độ mục tiêu của bạn:' : 'Your target level:'}
                  </label>
                  <div className="space-y-1.5">
                    {CEFR_LEVEL_OPTIONS.map((opt) => {
                      const active = onboardingTargetInput === opt.code;
                      return (
                        <button
                          key={`target-${opt.code}`}
                          type="button"
                          onClick={() => setOnboardingTargetInput(opt.code)}
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-left text-xs transition cursor-pointer flex items-center justify-between gap-2 ${
                            active
                              ? 'bg-emerald-50 border-emerald-600 text-emerald-900 font-bold'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span>{opt.label}</span>
                          {active && <Check className="w-4 h-4 text-emerald-700 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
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
                className="w-full py-3 rounded-xl text-white font-bold text-sm cursor-pointer hover:opacity-90"
              >
                {isVI ? 'Lưu trình độ & Bắt đầu học' : 'Save Level & Start Learning'}
              </button>
            </div>
          </div>
        )}

        {/* Modal tạo Folder từ các file Voca đã tick chọn (Add Folder) */}
        {showAddFolderModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold text-slate-900">
                  {isVI ? 'Tạo thư mục (Add Folder)' : 'Create New Folder'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowAddFolderModal(false)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-500">
                {isVI
                  ? `Gom ${selectedVocaIds.length} bộ từ đã chọn vào cùng 1 thư mục:`
                  : `Group ${selectedVocaIds.length} selected word lists into one folder:`}
              </p>
              <input
                type="text"
                autoFocus
                placeholder={isVI ? 'Nhập tên Folder (VD: Unit 1-3)' : 'Folder name (e.g. Unit 1-3)'}
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-teal-600"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddFolderModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
                >
                  {isVI ? 'Hủy' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const cleanName = newFolderName.trim() || `Folder ${folders.length + 1}`;
                    const newFolderId = Date.now();
                    const updatedFolders = [...folders, { id: newFolderId, name: cleanName }];
                    const updatedCourses = courses.map((c) =>
                      selectedVocaIds.includes(c.id) ? { ...c, folderId: newFolderId } : c
                    );
                    saveFoldersToStorage(updatedFolders);
                    saveCoursesToStorage(updatedCourses);
                    setSelectedVocaIds([]);
                    setShowAddFolderModal(false);
                  }}
                  style={{ backgroundColor: themeColor }}
                  className="flex-1 py-2.5 rounded-xl text-white text-xs font-bold cursor-pointer"
                >
                  {isVI ? 'Tạo Folder' : 'Create Folder'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal đổi tên file Voca (Rename file) */}
        {renameCourseTarget && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-slate-900">
                  {isVI ? 'Đổi tên tệp Voca' : 'Rename Voca File'}
                </h3>
                <button
                  type="button"
                  onClick={() => setRenameCourseTarget(null)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <input
                type="text"
                autoFocus
                value={renameCourseInput}
                onChange={(e) => setRenameCourseInput(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-teal-600"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setRenameCourseTarget(null)}
                  className="flex-1 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
                >
                  {isVI ? 'Hủy' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!renameCourseInput.trim()) return;
                    const updated = courses.map((c) =>
                      c.id === renameCourseTarget.id
                        ? { ...c, title: renameCourseInput.trim() }
                        : c
                    );
                    saveCoursesToStorage(updated);
                    setRenameCourseTarget(null);
                  }}
                  style={{ backgroundColor: themeColor }}
                  className="flex-1 py-2 rounded-xl text-white text-xs font-bold cursor-pointer"
                >
                  {isVI ? 'Lưu tên mới' : 'Save'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal chuyển tệp sang Folder khác (Move to Folder) */}
        {moveFolderTargetCourse && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-3 shadow-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-slate-900">
                  {isVI ? 'Chuyển vào Folder' : 'Move to Folder'}
                </h3>
                <button
                  type="button"
                  onClick={() => setMoveFolderTargetCourse(null)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-500">
                {moveFolderTargetCourse.title}
              </p>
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
                  📂 {isVI ? 'Ngoài thư mục (Không thuộc Folder)' : 'No Folder (Root)'}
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

        {/* Modal chọn 1 trong 4 Game khi bấm nút Learn trên thẻ Voca */}
        {gameSelectCourseModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {gameSelectCourseModal.title}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {isVI
                      ? 'Chọn trò chơi để luyện tập bộ từ này'
                      : 'Choose a game mode to practice this list'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setGameSelectCourseModal(null)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'flashcards', label: 'Flashcards', icon: '🗂️' },
                  { id: 'matching', label: 'Word Matching', icon: '🧩' },
                  { id: 'dictation', label: 'Dictation', icon: '🎧' },
                  { id: 'spelling', label: 'Spelling', icon: '✍️' },
                ].map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => {
                      const target = gameSelectCourseModal;
                      setGameSelectCourseModal(null);
                      setActiveTab('games');
                      beginGameSession(
                        { type: 'course', id: target.id, title: target.title },
                        g.id
                      );
                    }}
                    className="p-4 rounded-2xl border border-slate-200 hover:border-teal-600 hover:bg-teal-50/60 text-left transition cursor-pointer"
                  >
                    <div className="text-2xl mb-1">{g.icon}</div>
                    <div className="font-extrabold text-xs text-slate-800">{g.label}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Modal Profile */}
        {showProfileModal && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-6 max-w-md w-full relative space-y-4">
              <button
                onClick={() => setShowProfileModal(false)}
                className="absolute top-5 right-5 text-slate-400"
              >
                <X className="w-4 h-4" />
              </button>
              <h3 className="text-lg font-extrabold text-slate-800">
                {isVI ? 'Hồ sơ & Trình độ học tập' : 'Profile & Learning Level'}
              </h3>
              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-bold text-slate-500 block mb-1">
                    {isVI ? 'Họ và tên:' : 'Full Name:'}
                  </label>
                  <input
                    type="text"
                    value={editNameInput}
                    onChange={(e) => setEditNameInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 font-semibold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-500 block mb-1">
                    {isVI ? 'Email tài khoản:' : 'Account Email:'}
                  </label>
                  <input
                    type="text"
                    disabled
                    value={currentUserEmail}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-100 text-slate-500"
                  />
                </div>
                <div className="p-3 rounded-xl bg-teal-50/70 border border-teal-100 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold text-teal-800 block">
                      {isVI ? 'Trình độ hiện tại / Mục tiêu:' : 'Current / Target Level:'}
                    </span>
                    <span className="text-xs font-extrabold text-slate-900">
                      {userLevel || 'B1'} → {userTargetLevel || 'B2'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowProfileModal(false);
                      setOnboardingCurrentInput(userLevel || 'B1');
                      setOnboardingTargetInput(userTargetLevel || 'B2');
                      setShowOnboardingModal(true);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-white border border-teal-200 text-teal-700 font-bold text-[11px] cursor-pointer hover:bg-teal-50"
                  >
                    {isVI ? 'Đổi trình độ' : 'Change Level'}
                  </button>
                </div>
              </div>
              <button
                onClick={() => {
                  const trimmedName = editNameInput.trim();
                  if (trimmedName) {
                    setCurrentUserFullName(trimmedName);
                    localStorage.setItem('4s_current_user_name', trimmedName);
                    const updatedUsers = registeredUsers.map((u) =>
                      u.email === currentUserEmail ? { ...u, fullName: trimmedName } : u
                    );
                    setRegisteredUsers(updatedUsers);
                    localStorage.setItem('4s_registered_users_v2', JSON.stringify(updatedUsers));
                  }
                  setShowProfileModal(false);
                }}
                style={{ backgroundColor: themeColor }}
                className="w-full py-2.5 rounded-xl text-white font-bold text-xs cursor-pointer"
              >
                {isVI ? 'Lưu thay đổi' : 'Save Changes'}
              </button>
            </div>
          </div>
        )}

        {/* Modal Settings (Hỗ trợ đa giọng đọc + Tốc độ đọc) */}
        {showSettingsModal && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-6 max-w-md w-full relative space-y-5 max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setShowSettingsModal(false)}
                className="absolute top-5 right-5 text-slate-400"
              >
                <X className="w-4 h-4" />
              </button>
              <h3 className="text-lg font-extrabold text-slate-800">
                {isVI ? 'Cài đặt hệ thống' : 'System Settings'}
              </h3>

              {/* Ngôn ngữ hiển thị */}
              <div className="flex items-center justify-between text-xs font-bold">
                <span>🌐 {isVI ? 'Ngôn ngữ hiển thị:' : 'Display Language:'}</span>
                <select
                  value={displayLang}
                  onChange={(e) => setDisplayLang(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white font-semibold"
                >
                  <option value="en">English (US)</option>
                  <option value="vi">Tiếng Việt</option>
                </select>
              </div>

              {/* Giọng đọc đa dạng: Anh-Anh / Anh-Mỹ, Nam / Nữ */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>🗣️ {isVI ? 'Giọng đọc phát âm:' : 'Pronunciation Voice:'}</span>
                  <button
                    type="button"
                    onClick={() => speakWord('Brush up on your English vocabulary today!')}
                    className="px-2.5 py-1 rounded-lg bg-teal-50 text-teal-700 hover:bg-teal-100 font-bold text-[11px] cursor-pointer"
                  >
                    🔊 {isVI ? 'Nghe thử' : 'Test Voice'}
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'en-GB-female', label: '🇬🇧 UK Female (Sonia)' },
                    { id: 'en-GB-male', label: '🇬🇧 UK Male (Ryan)' },
                    { id: 'en-US-female', label: '🇺🇸 US Female (Aria)' },
                    { id: 'en-US-male', label: '🇺🇸 US Male (Guy)' },
                  ].map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setVoiceOption(v.id)}
                      className={`p-2.5 rounded-xl border text-left text-xs font-bold cursor-pointer transition ${
                        voiceOption === v.id
                          ? 'bg-teal-50 border-teal-600 text-teal-900'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tốc độ đọc (Playback Speed) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="inline-flex items-center gap-1.5">
                    <Gauge className="w-4 h-4 text-teal-700" />
                    {isVI ? 'Tốc độ giọng đọc:' : 'Playback Speed:'}
                  </span>
                  <span className="text-teal-700 font-extrabold">{speechRate}x</span>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {PLAYBACK_SPEED_OPTIONS.map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setSpeechRate(rate)}
                      className={`py-2 rounded-xl border text-xs font-bold cursor-pointer transition ${
                        speechRate === rate
                          ? 'bg-teal-700 border-teal-700 text-white'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Âm lượng phát âm */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>🔊 {isVI ? 'Âm lượng giọng đọc:' : 'Pronunciation Volume:'}</span>
                  <span className="text-teal-700 font-extrabold">
                    {volume === 0 ? 'Muted (0%)' : `${volume}%`}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={volume}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setVolume(val);
                    if (val === 0) {
                      stopAllSpeech();
                    }
                  }}
                  className="w-full accent-teal-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                  <span>0% (Tắt tiếng)</span>
                  <span>50%</span>
                  <span>100% (To nhất)</span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100">
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold cursor-pointer"
                >
                  {isVI ? 'Xóa tài khoản' : 'Delete Account'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal Help Center (Đã cập nhật email hỗ trợ 4sTheCase@gmail.com) */}
        {showHelpCenterModal && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-6 max-w-md w-full relative space-y-4">
              <button
                onClick={() => setShowHelpCenterModal(false)}
                className="absolute top-5 right-5 text-slate-400"
              >
                <X className="w-4 h-4" />
              </button>
              <h3 className="text-lg font-extrabold text-slate-800">
                {isVI ? 'Trung tâm hỗ trợ & Liên hệ' : 'Help Center & Support'}
              </h3>
              <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-100 space-y-2.5 text-xs">
                <p className="font-extrabold text-teal-900">
                  {isVI ? 'Đội ngũ hỗ trợ 4sTheCase:' : '4sTheCase Support Team:'}
                </p>
                <div className="space-y-2 text-slate-700">
                  <p className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-teal-700" />
                    <strong>Nguyễn Đức Phúc:</strong> 0355686173
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-teal-700" />
                    <strong>Nguyễn Thị Minh Thư:</strong> 0358122424
                  </p>
                  <p className="flex items-center gap-2 pt-1 border-t border-teal-200/70">
                    <span>✉️</span>
                    <strong>Email:</strong>{' '}
                    <a
                      href="mailto:4sTheCase@gmail.com"
                      className="text-teal-700 font-bold underline"
                    >
                      4sTheCase@gmail.com
                    </a>
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowHelpCenterModal(false)}
                style={{ backgroundColor: themeColor }}
                className="w-full py-2.5 rounded-xl text-white font-bold text-xs cursor-pointer"
              >
                {isVI ? 'Đóng' : 'Close'}
              </button>
            </div>
          </div>
        )}

        {/* Modal Delete Account */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full text-center space-y-4">
              <h4 className="font-extrabold text-slate-800">
                {isVI ? 'Xóa vĩnh viễn tài khoản?' : 'Delete your account permanently?'}
              </h4>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    const updated = registeredUsers.filter((u) => u.email !== currentUserEmail);
                    setRegisteredUsers(updated);
                    localStorage.setItem('4s_registered_users_v2', JSON.stringify(updated));
                    localStorage.removeItem(`4s_courses_${currentUserEmail}`);
                    localStorage.removeItem(`4s_folders_${currentUserEmail}`);
                    localStorage.removeItem('4s_current_user');
                    localStorage.removeItem('4s_current_user_name');
                    setShowDeleteConfirm(false);
                    setShowSettingsModal(false);
                    setIsLoggedIn(false);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-red-600 text-white font-bold text-xs cursor-pointer"
                >
                  {isVI ? 'Xóa' : 'Delete'}
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 font-bold text-xs cursor-pointer"
                >
                  {isVI ? 'Hủy' : 'Cancel'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal xác nhận XÓA CHỦ ĐỀ */}
        {courseToDelete && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full text-center space-y-4 shadow-2xl">
              <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
                <Trash2 className="w-6 h-6" />
              </div>
              <h4 className="font-extrabold text-slate-800 text-base">
                {isVI ? 'Xóa bộ từ vựng này?' : 'Delete this vocabulary topic?'}
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                {isVI ? (
                  <>
                    Bạn có chắc muốn xóa bộ từ <strong>"{courseToDelete.title}"</strong> (
                    {courseToDelete.words.length} từ) không?
                  </>
                ) : (
                  <>
                    Are you sure you want to delete <strong>"{courseToDelete.title}"</strong> (
                    {courseToDelete.words.length} words)?
                  </>
                )}
              </p>
              <div className="flex gap-3 pt-1">
                <button
                  onClick={() => setCourseToDelete(null)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 font-bold text-xs text-slate-600 cursor-pointer"
                >
                  {isVI ? 'Hủy' : 'Cancel'}
                </button>
                <button
                  onClick={handleDeleteCourse}
                  className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs cursor-pointer"
                >
                  {isVI ? 'Xóa bộ từ' : 'Delete Topic'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal Add Vocabulary (Thêm từ mới / Nhập CSV-Excel) */}
        {addModalStep && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-lg w-full relative max-h-[90vh] overflow-y-auto shadow-2xl">
              <button
                onClick={() => {
                  setAddModalStep(null);
                  setImportError('');
                }}
                className="absolute top-5 right-5 w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {addModalStep === 'choose' && (
                <div className="space-y-4">
                  <div className="text-center space-y-1">
                    <h3 className="text-xl font-extrabold text-slate-900">
                      {isVI ? 'Thêm từ vựng mới' : 'Add New Vocabulary'}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {isVI
                        ? 'Chọn cách thêm từ vựng vào thư viện cá nhân của bạn'
                        : 'Choose how you want to add vocabulary to your library'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setAddModalStep('manual')}
                      className="p-5 rounded-2xl border-2 border-slate-200 hover:border-teal-600 hover:bg-teal-50/40 text-left space-y-2 transition cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                        <Plus className="w-5 h-5" />
                      </div>
                      <h4 className="font-extrabold text-sm text-slate-900">
                        {isVI ? 'Thêm từ thủ công' : 'Manual Entry'}
                      </h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {isVI
                          ? 'Nhập từng từ hoặc cụm từ kèm nghĩa, từ loại và câu ví dụ.'
                          : 'Enter individual words or phrases with meaning, POS, and examples.'}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setAddModalStep('import')}
                      className="p-5 rounded-2xl border-2 border-slate-200 hover:border-teal-600 hover:bg-teal-50/40 text-left space-y-2 transition cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center">
                        <Upload className="w-5 h-5" />
                      </div>
                      <h4 className="font-extrabold text-sm text-slate-900">
                        {isVI ? 'Tải lên file CSV / Excel' : 'Import CSV / Excel'}
                      </h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {isVI
                          ? 'Nhập hàng loạt từ vựng từ file bảng tính .csv hoặc .xlsx.'
                          : 'Bulk import vocabulary from a .csv or .xlsx spreadsheet file.'}
                      </p>
                    </button>
                  </div>
                </div>
              )}

              {addModalStep === 'manual' && (
                <form onSubmit={handleSaveNewWord} className="space-y-3.5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAddModalStep('choose')}
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      {isVI ? 'Nhập từ vựng mới' : 'Add Word Manually'}
                    </h3>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {isVI ? 'Chọn bộ Voca hoặc tạo mới:' : 'Select Voca or create new:'}
                    </label>
                    <select
                      value={newWordForm.courseName}
                      onChange={(e) =>
                        setNewWordForm({ ...newWordForm, courseName: e.target.value })
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white"
                    >
                      <option value="">
                        {isVI
                          ? `+ Tạo bộ mới (${formatAutoVocaName(courses, '')})`
                          : `+ Create New (${formatAutoVocaName(courses, '')})`}
                      </option>
                      <option value="__custom__">
                        {isVI ? '✏️ Tự đặt tên bộ Voca mới...' : '✏️ Enter custom Voca name...'}
                      </option>
                      {courses.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title} ({c.words.length} words)
                        </option>
                      ))}
                    </select>
                  </div>

                  {newWordForm.courseName === '__custom__' && (
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        {isVI ? 'Tên bộ Voca mới:' : 'New Voca title:'}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Voca_Unit1_IELTS"
                        value={newWordForm.customListName}
                        onChange={(e) =>
                          setNewWordForm({ ...newWordForm, customListName: e.target.value })
                        }
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Word 1 (Verb / Main) *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. bring"
                        value={newWordForm.word}
                        onChange={(e) => setNewWordForm({ ...newWordForm, word: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Word 2 (Preposition / Collocate)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. up"
                        value={newWordForm.word2}
                        onChange={(e) => setNewWordForm({ ...newWordForm, word2: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Pronunciation (IPA)
                      </label>
                      <input
                        type="text"
                        placeholder="/brɪŋ ʌp/"
                        value={newWordForm.pronunciation}
                        onChange={(e) =>
                          setNewWordForm({ ...newWordForm, pronunciation: e.target.value })
                        }
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Part of Speech
                      </label>
                      <select
                        value={newWordForm.pos}
                        onChange={(e) => setNewWordForm({ ...newWordForm, pos: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                      >
                        <option value="">Auto-detect</option>
                        {PART_OF_SPEECH_OPTIONS.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Meaning (Vietnamese)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. đề cập đến một chủ đề"
                      value={newWordForm.meaning}
                      onChange={(e) => setNewWordForm({ ...newWordForm, meaning: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Example Sentence
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. She brought up the travel plan during lunch."
                      value={newWordForm.example}
                      onChange={(e) => setNewWordForm({ ...newWordForm, example: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {isVI
                        ? 'Hoặc nhập nhanh nhiều từ (mỗi từ 1 dòng):'
                        : 'Or quick-add multiple words (one per line):'}
                    </label>
                    <textarea
                      rows={2}
                      placeholder={'carry out\nlook forward to\nbeneficial'}
                      value={newWordForm.quickWordsList}
                      onChange={(e) =>
                        setNewWordForm({ ...newWordForm, quickWordsList: e.target.value })
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>

                  <button
                    type="submit"
                    style={{ backgroundColor: themeColor }}
                    className="w-full py-3 rounded-xl text-white font-bold text-xs cursor-pointer hover:opacity-90"
                  >
                    {isVI ? 'Lưu từ vựng' : 'Save Vocabulary'}
                  </button>
                </form>
              )}

              {addModalStep === 'import' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setAddModalStep('choose');
                        setImportError('');
                      }}
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <h3 className="text-lg font-extrabold text-slate-900">
                      {isVI ? 'Tải lên file CSV / Excel' : 'Import CSV / Excel File'}
                    </h3>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {isVI ? 'Tên chủ đề / bộ từ (không bắt buộc):' : 'Topic / Voca name (optional):'}
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Unit 1 - Travel"
                      value={importCourseName}
                      onChange={(e) => setImportCourseName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>

                  <label className="block border-2 border-dashed border-teal-300 rounded-2xl p-6 text-center bg-teal-50/40 hover:bg-teal-50 transition cursor-pointer">
                    <Upload className="w-8 h-8 text-teal-600 mx-auto mb-2" />
                    <p className="text-xs font-bold text-slate-800">
                      {isVI
                        ? 'Nhấn để chọn file .csv hoặc .xlsx từ thiết bị'
                        : 'Click to select a .csv or .xlsx file from your device'}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1">
                      Columns: Word 1, Word 2, IPA, Meaning, POS, Category, Example
                    </p>
                    <input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>

                  {importError && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-bold">
                      ⚠️ {importError}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={handleDownloadTemplateCSV}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:underline cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      {isVI ? 'Tải file mẫu CSV' : 'Download CSV Template'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Modal chọn Folder hoặc Voca để bắt đầu Game (Từ tab Games) */}
        {pendingGameMode && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl max-h-[85vh] overflow-y-auto">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {isVI ? 'Chọn phạm vi từ vựng' : 'Select Vocabulary Scope'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {isVI
                      ? 'Chọn Folder để trộn tất cả từ bên trong hoặc chọn 1 Voca cụ thể'
                      : 'Pick a Folder to shuffle all its words or choose a single Voca file'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPendingGameMode(null)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() =>
                    beginGameSession(
                      { type: 'all', id: 'all', title: 'All Courses' },
                      pendingGameMode
                    )
                  }
                  className="w-full p-3.5 rounded-2xl border-2 border-teal-200 bg-teal-50/60 hover:bg-teal-100/70 text-left flex items-center justify-between cursor-pointer"
                >
                  <span className="font-extrabold text-xs text-teal-900">
                    🗂️ {isVI ? 'Tất cả bộ từ (All Courses)' : 'All Courses (Shuffle All)'}
                  </span>
                  <span className="text-[11px] font-bold text-teal-700">
                    {allUserWords.length} words
                  </span>
                </button>

                {folders.map((f) => {
                  const fWords = courses
                    .filter((c) => c.folderId === f.id)
                    .reduce((sum, c) => sum + c.words.length, 0);
                  return (
                    <button
                      key={`f-${f.id}`}
                      type="button"
                      onClick={() =>
                        beginGameSession(
                          { type: 'folder', id: f.id, title: f.name },
                          pendingGameMode
                        )
                      }
                      className="w-full p-3.5 rounded-2xl border border-slate-200 hover:border-teal-600 hover:bg-slate-50 text-left flex items-center justify-between cursor-pointer"
                    >
                      <span className="font-extrabold text-xs text-slate-800">📁 {f.name}</span>
                      <span className="text-[11px] font-bold text-slate-500">{fWords} words</span>
                    </button>
                  );
                })}

                {courses.map((c) => (
                  <button
                    key={`c-${c.id}`}
                    type="button"
                    onClick={() =>
                      beginGameSession(
                        { type: 'course', id: c.id, title: c.title },
                        pendingGameMode
                      )
                    }
                    className="w-full p-3.5 rounded-2xl border border-slate-200 hover:border-teal-600 hover:bg-slate-50 text-left flex items-center justify-between cursor-pointer"
                  >
                    <span className="font-bold text-xs text-slate-800">📘 {c.title}</span>
                    <span className="text-[11px] font-bold text-slate-500">
                      {c.words.length} words
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
