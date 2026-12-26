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
  CheckSquare,
  Square,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

// Dữ liệu từ vựng trong Community:
// - 2 bộ demo đề xuất từ bộ từ điển chuẩn Oxford (Cooking & Travel) -> author: '4sTheCase Official'
// - 6 bộ từ vựng do người dùng cộng đồng tải lên chia sẻ -> author: Huyền, Đạt Phúc, Ashley, Thanh Hà, Minh Anh, Anna
const COMMUNITY_TOPICS = [
  {
    id: 'dict-cooking',
    title: 'Cooking',
    icon: '🍳',
    iconBg: 'bg-amber-50 text-amber-600',
    sourceType: 'official',
    author: '4sTheCase Official',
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
    iconBg: 'bg-sky-50 text-sky-600',
    sourceType: 'official',
    author: '4sTheCase Official',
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
        meaning: 'xử lý, giải quyết một vấn đề hoặc tình huống',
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


// Dữ liệu từ điển mẫu để mô phỏng quy trình 2 cấp (Chọn từ điển -> Chọn file/chủ đề -> Chọn từ)
const MOCK_DICTIONARY_SOURCES = [
  {
    id: 'oxford',
    name: "Oxford Learner's Dictionaries",
    badge: 'Chuẩn Anh - Anh / B1-C1',
    files: [
      {
        id: 'ox-comm-1',
        fileName: 'Oxford_Communication_Workplace_B1_B2.json',
        topic: 'Workplace & Meetings (Giao tiếp công sở)',
        level: 'B1 - B2',
        words: [
          {
            id: 'w1',
            word: 'touch base',
            ipa: '/tʌtʃ beɪs/',
            meaning: 'liên lạc nhanh, trao đổi ngắn gọn',
            pos: 'Phrasal verb',
            example: 'Let’s touch base next week to review the project.',
          },
          {
            id: 'w2',
            word: 'on the same page',
            ipa: '/ɒn ðə seɪm peɪdʒ/',
            meaning: 'cùng chung quan điểm, hiểu thống nhất',
            pos: 'Phrase / Idiom',
            example: 'We need to make sure everyone is on the same page.',
          },
          {
            id: 'w3',
            word: 'wrap up',
            ipa: '/ræp ʌp/',
            meaning: 'kết thúc, hoàn tất cuộc họp/công việc',
            pos: 'Phrasal verb',
            example: 'Let’s wrap up the meeting before 5 PM.',
          },
          {
            id: 'w4',
            word: 'follow up on',
            ipa: '/ˈfɒləʊ ʌp ɒn/',
            meaning: 'theo dõi tiếp, cập nhật tiến độ',
            pos: 'Phrasal verb',
            example: 'I will follow up on your request tomorrow.',
          },
          {
            id: 'w5',
            word: 'bring up',
            ipa: '/brɪŋ ʌp/',
            meaning: 'đề cập đến một vấn đề',
            pos: 'Phrasal verb',
            example: 'She brought up an important point during the call.',
          },
        ],
      },
      {
        id: 'ox-comm-2',
        fileName: 'Oxford_Daily_Socializing_B1.json',
        topic: 'Daily Socializing & Small Talk (Giao tiếp hằng ngày)',
        level: 'B1',
        words: [
          {
            id: 'w6',
            word: 'catch up with',
            ipa: '/kætʃ ʌp wɪð/',
            meaning: 'gặp gỡ, hàn huyên sau thời gian dài',
            pos: 'Phrasal verb',
            example: 'It was great to catch up with you over coffee.',
          },
          {
            id: 'w7',
            word: 'hang out',
            ipa: '/hæŋ aʊt/',
            meaning: 'đi chơi, tụ tập thư giãn',
            pos: 'Phrasal verb',
            example: 'Do you want to hang out this weekend?',
          },
          {
            id: 'w8',
            word: 'run into',
            ipa: '/rʌn ˈɪntuː/',
            meaning: 'tình cờ gặp ai đó',
            pos: 'Phrasal verb',
            example: 'I ran into my old classmate at the supermarket.',
          },
          {
            id: 'w9',
            word: 'make up for',
            ipa: '/meɪk ʌp fɔː/',
            meaning: 'bù đắp cho',
            pos: 'Phrasal verb',
            example: 'Let me buy you lunch to make up for being late.',
          },
        ],
      },
    ],
  },
  {
    id: 'cambridge',
    name: 'Cambridge English Dictionary',
    badge: 'Collocations & Phrasal Verbs',
    files: [
      {
        id: 'cam-comm-1',
        fileName: 'Cambridge_Negotiation_Persuasion_B2.json',
        topic: 'Negotiation & Opinions (Thương lượng & Bày tỏ ý kiến)',
        level: 'B2',
        words: [
          {
            id: 'w10',
            word: 'meet halfway',
            ipa: '/miːt ˌhɑːfˈweɪ/',
            meaning: 'nhượng bộ lẫn nhau để đạt thỏa thuận',
            pos: 'Phrase / Idiom',
            example: 'We are willing to meet you halfway on the price.',
          },
          {
            id: 'w11',
            word: 'point out',
            ipa: '/pɔɪnt aʊt/',
            meaning: 'chỉ ra, lưu ý điều gì',
            pos: 'Phrasal verb',
            example: 'He pointed out several flaws in the proposal.',
          },
          {
            id: 'w12',
            word: 'back up',
            ipa: '/bæk ʌp/',
            meaning: 'ủng hộ, đưa bằng chứng hỗ trợ',
            pos: 'Phrasal verb',
            example: 'Can you back up your claim with data?',
          },
          {
            id: 'w13',
            word: 'rule out',
            ipa: '/ruːl aʊt/',
            meaning: 'loại trừ khả năng',
            pos: 'Phrasal verb',
            example: 'We cannot rule out the possibility of delays.',
          },
        ],
      },
    ],
  },
];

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
  const [communityConfirmTopic, setCommunityConfirmTopic] = useState(null);
  const [communityError, setCommunityError] = useState('');

  // Modal Demo Lấy bộ từ 2 cấp từ Từ điển (Oxford / Cambridge)
  const [showDictDemoModal, setShowDictDemoModal] = useState(false);
  const [dictDemoStep, setDictDemoStep] = useState(1);
  const [dictSelectedId, setDictSelectedId] = useState('oxford');
  const [dictCustomTopicInput, setDictCustomTopicInput] = useState('');
  const [dictSelectedLevel, setDictSelectedLevel] = useState('B1 - B2');
  const [dictSelectedFileId, setDictSelectedFileId] = useState('ox-comm-1');
  const [dictSelectedWordIds, setDictSelectedWordIds] = useState(['w1', 'w2', 'w3', 'w4', 'w5']);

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
    setSelectedFolderId(null);
    setVocabFilterTab('all-courses');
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

                  {/* Daily Tasks (Bấm chọn được + mascot chú cún đọc sách trang trí góc) */}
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
                          onClick={() => {
                            setDictDemoStep(1);
                            setShowDictDemoModal(true);
                          }}
                          className="px-3.5 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-800 font-bold text-xs cursor-pointer transition inline-flex items-center gap-1.5"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          {isVI ? 'Lấy từ Từ điển' : 'Dictionary Import'}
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

                    {/* TAB 1: ALL FOLDERS — Chỉ hiển thị thư mục (trống khi chưa tạo folder) */}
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

                    {/* TAB 2: ALL COURSES (tất cả bộ từ/file) HOẶC các file bên trong 1 Folder đang mở */}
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
                                  onClick={() => setVocabView('community')}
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
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        onClick={() => setVocabView('main')}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-600 text-teal-700 text-xs font-bold cursor-pointer hover:bg-teal-50/60 transition"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" /> {isVI ? 'Quay lại' : 'Back'} &gt;
                        Community
                      </button>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setDictDemoStep(1);
                            setShowDictDemoModal(true);
                          }}
                          style={{ backgroundColor: themeColor }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-white text-xs font-bold hover:opacity-90 cursor-pointer transition shadow-2xs"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          {isVI ? '+ Lấy từ từ Từ điển (Demo 2 cấp)' : '+ Fetch from Dictionary (2-Step Demo)'}
                        </button>
                        <button
                          onClick={handleDownloadTemplateCSV}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold hover:bg-teal-100 cursor-pointer transition"
                        >
                          <Download className="w-3.5 h-3.5" />
                          {isVI ? 'Tải File mẫu gốc (7 cột chuẩn)' : 'Download 7-Col CSV Template'}
                        </button>
                      </div>
                    </div>

                    {/* PHẦN 1: ĐỀ XUẤT TỪ BỘ TỪ ĐIỂN CHUẨN OXFORD (DEMO 2 CHỦ ĐỀ: COOKING & TRAVEL) */}
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-teal-700 text-white text-[10px] font-extrabold uppercase tracking-wider">
                          Oxford Dictionary • Level {userLevel || 'B1'}
                        </span>
                      </div>

                      <div
                        className={`grid gap-4 ${
                          isMobileUI ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                        }`}
                      >
                        {COMMUNITY_TOPICS.filter((t) => t.sourceType === 'official').map((topic) => (
                          <div
                            key={topic.id}
                            onClick={() => {
                              setCommunityError('');
                              setCommunityConfirmTopic(topic);
                            }}
                            className={`bg-white p-5 ${cardRadiusClass} border border-teal-200/80 hover:border-teal-600 shadow-xs hover:shadow-md cursor-pointer transition flex flex-col justify-between min-h-[168px]`}
                          >
                            <div className="flex items-center justify-between">
                              <div
                                className={`w-10 h-10 rounded-xl ${
                                  topic.iconBg || 'bg-teal-50 text-teal-700'
                                } flex items-center justify-center text-lg`}
                              >
                                {topic.icon}
                              </div>
                              <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-200 text-[11px] font-bold">
                                Oxford Dict
                              </span>
                            </div>

                            <h4 className="font-extrabold text-base sm:text-lg text-slate-900 text-center my-4">
                              {topic.title}
                            </h4>

                            <div className="flex items-center justify-between text-xs pt-1">
                              <span className="text-slate-400 font-medium">
                                {topic.words.length} word lists
                              </span>
                              <span className="inline-flex items-center gap-1.5 text-teal-700 font-extrabold">
                                <Download className="w-3.5 h-3.5 text-teal-600" />
                                <span className="text-[11px] text-slate-700 font-bold">
                                  {topic.downloads}
                                </span>
                                <span>{topic.author}</span>
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* PHẦN 2: BỘ TỪ VỰNG DO NGƯỜI DÙNG TẢI LÊN CHIA SẺ CỘNG ĐỒNG */}
                    <div className="space-y-3 pt-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10px] font-extrabold uppercase tracking-wider">
                          Community Shared
                        </span>
                      </div>

                      <div
                        className={`grid gap-4 ${
                          isMobileUI ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                        }`}
                      >
                        {COMMUNITY_TOPICS.filter((t) => t.sourceType !== 'official').map((topic) => (
                          <div
                            key={topic.id}
                            onClick={() => {
                              setCommunityError('');
                              setCommunityConfirmTopic(topic);
                            }}
                            className={`bg-white p-5 ${cardRadiusClass} border border-slate-100 hover:border-purple-400 shadow-xs hover:shadow-md cursor-pointer transition flex flex-col justify-between min-h-[168px]`}
                          >
                            <div className="flex items-center justify-between">
                              <div
                                className={`w-10 h-10 rounded-xl ${
                                  topic.iconBg || 'bg-emerald-50 text-emerald-700'
                                } flex items-center justify-center text-lg`}
                              >
                                {topic.icon}
                              </div>
                              <span className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-[11px] font-bold">
                                Public
                              </span>
                            </div>

                            <h4 className="font-extrabold text-base sm:text-lg text-slate-900 text-center my-4">
                              {topic.title}
                            </h4>

                            <div className="flex items-center justify-between text-xs pt-1">
                              <span className="text-slate-400 font-medium">
                                {topic.words.length} word lists
                              </span>
                              <span className="inline-flex items-center gap-1.5 text-slate-500 font-semibold">
                                <Download className="w-3.5 h-3.5 text-slate-600" />
                                <span className="text-[11px] text-slate-700 font-bold">
                                  {topic.downloads}
                                </span>
                                <span>{topic.author}</span>
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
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
              const timerMins = String(Math.floor(matchElapsedSec / 60)).padStart(2, '0');
              const timerSecs = String(matchElapsedSec % 60).padStart(2, '0');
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

                  {/* Hàng điều khiển: Exit | Sub-mode switcher (Verb-Prep-Meaning / EN-VN / VN-EN) | Đồng hồ đếm giây 00:00 */}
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

                  {/* Bảng ghép từ (Đã tắt hoàn toàn phát âm khi bấm vào từ) */}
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

                  {/* Hàng điều hướng Exit | Progress Bar | pts */}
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
                          style={{ width: `${progressPct}%` }}
                          className="h-full bg-blue-600 rounded-full transition-all duration-300"
                        />
                      </div>
                    </div>

                    <span className="px-4 py-2 rounded-2xl bg-blue-50 text-blue-700 text-xs font-extrabold shrink-0 inline-flex items-center gap-1.5">
                      <Headphones className="w-3.5 h-3.5" />
                      {sessionMasteredIds.length * 10} pts
                    </span>
                  </div>

                  {/* Khung bài nghe lớn giống hình mẫu */}
                  <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-md text-center space-y-6">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                        Listen carefully and type the linked phrase
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
                        Notice how the verb links smoothly into the preposition and noun
                      </p>
                    </div>

                    {/* Thanh Audio Player với nút Play tròn, sóng âm và 1.0x / 0.75x */}
                    <div className="bg-blue-50/70 border border-blue-100 rounded-2xl px-5 py-4 flex items-center justify-between gap-4 max-w-lg mx-auto">
                      <button
                        type="button"
                        onClick={() => speakWord(currentWord.word)}
                        className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-sm hover:bg-blue-700 cursor-pointer shrink-0 transition"
                      >
                        <Play className="w-5 h-5 fill-white ml-0.5" />
                      </button>

                      {/* Sóng âm trực quan */}
                      <div
                        onClick={() => speakWord(currentWord.word)}
                        className="flex items-center justify-center gap-1.5 h-11 flex-1 cursor-pointer"
                        title="Click to play audio"
                      >
                        {waveBars.map((h, idx) => (
                          <span
                            key={idx}
                            style={{ height: `${h}px` }}
                            className={`w-1 rounded-full transition-all ${
                              idx < 7 ? 'bg-blue-500' : 'bg-blue-300'
                            }`}
                          />
                        ))}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => speakWord(currentWord.word, 1.0)}
                          className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold cursor-pointer transition"
                        >
                          1.0x
                        </button>
                        <button
                          type="button"
                          onClick={() => speakWord(currentWord.word, 0.75)}
                          className="px-3.5 py-2 rounded-xl bg-white border border-blue-200 hover:bg-blue-50 text-blue-700 text-xs font-extrabold cursor-pointer transition"
                        >
                          🐢 0.75x
                        </button>
                      </div>
                    </div>

                    <input
                      type="text"
                      placeholder="Type what you hear..."
                      value={userTypedAnswer}
                      onChange={(e) => {
                        setUserTypedAnswer(e.target.value);
                        setAnswerFeedback(null);
                      }}
                      className={`w-full max-w-lg mx-auto px-5 py-4 rounded-2xl border-2 text-center font-extrabold text-lg sm:text-xl focus:outline-none transition ${
                        answerFeedback === 'correct'
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                          : answerFeedback === 'wrong'
                          ? 'border-red-500 bg-red-50 text-red-700'
                          : 'border-blue-500 text-slate-900'
                      }`}
                    />

                    <div>
                      <span className="inline-block px-4 py-2 rounded-xl bg-slate-100 text-xs font-semibold text-slate-600">
                        Linking hint: {currentWord.pronunciation} ({currentWord.meaning})
                      </span>
                    </div>

                    {answerFeedback === 'wrong' && (
                      <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-left text-xs space-y-1 max-w-lg mx-auto">
                        <p className="font-extrabold text-red-700">
                          ❌ {isVI ? 'Chưa chính xác! Đáp án đúng là:' : 'Not quite! Correct answer:'}{' '}
                          <span className="underline text-emerald-700">{currentWord.word}</span>{' '}
                          <span className="text-slate-500 font-normal">
                            ({currentWord.pronunciation})
                          </span>
                        </p>
                        <p className="text-slate-700">
                          <strong>{isVI ? 'Nghĩa:' : 'Meaning:'}</strong> {currentWord.meaning}
                        </p>
                        <p className="text-slate-600 italic">
                          <strong>{isVI ? 'Ngữ cảnh:' : 'Example:'}</strong> "
                          {currentWord.example}"
                        </p>
                      </div>
                    )}

                    <div className="flex items-center justify-center gap-3 pt-1">
                      {answerFeedback === 'wrong' && (
                        <button
                          type="button"
                          onClick={() => {
                            const nextUnmastered = [...sessionUnmastered, currentWord];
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
                          className="px-6 py-3.5 rounded-2xl bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                        >
                          {isVI ? 'Bỏ qua câu này →' : 'Skip →'}
                        </button>
                      )}

                      <button
                        onClick={() => {
                          const target = currentWord.word.toLowerCase().trim();
                          const typed = userTypedAnswer.toLowerCase().trim();
                          if (typed === target) {
                            setAnswerFeedback('correct');
                            const nextMastered = [...sessionMasteredIds, currentWord.id];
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
                        className="px-12 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm cursor-pointer shadow-sm transition"
                      >
                        Check Answer
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}

            {activeTab === 'games' && activeGameMode === 'spelling' && gameWords.length > 0 && (() => {
              const currentWord = gameWords[gameQuestionIndex];
              const progressPct = Math.round(((gameQuestionIndex + 1) / gameWords.length) * 100);
              const parts = currentWord.word.trim().split(/\s+/);
              const targetVerb = currentWord.word1 || parts[0] || '';
              const targetPrep =
                currentWord.word2 || (parts.length > 1 ? parts.slice(1).join(' ') : '');
              const hasSecondPart = Boolean(targetPrep);

              // Gợi ý chữ cái khi bấm Reveal 1 Letter
              const verbHintLetters = targetVerb
                .split('')
                .map((ch, i) => (i < revealedLetterCount ? ch : '_'))
                .join(' ');
              const prepHintCount = Math.max(0, revealedLetterCount - targetVerb.length);
              const prepHintLetters = targetPrep
                .split('')
                .map((ch, i) => (i < prepHintCount ? ch : '_'))
                .join(' ');

              const handleSubmitSpelling = () => {
                const fullTarget = currentWord.word.toLowerCase().trim();
                const fullTyped = hasSecondPart
                  ? `${spellingVerbInput.trim()} ${spellingPrepInput.trim()}`
                      .toLowerCase()
                      .trim()
                  : spellingVerbInput.toLowerCase().trim();

                if (fullTyped === fullTarget) {
                  setAnswerFeedback('correct');
                  const nextMastered = [...sessionMasteredIds, currentWord.id];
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
                      setSpellingVerbInput('');
                      setSpellingPrepInput('');
                      setRevealedLetterCount(0);
                      setAnswerFeedback(null);
                    }
                  }, 500);
                } else {
                  setAnswerFeedback('wrong');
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

                  {/* Hàng điều hướng Exit | Progress Bar | pts */}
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
                          style={{ width: `${progressPct}%` }}
                          className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                        />
                      </div>
                    </div>

                    <span className="px-4 py-2 rounded-2xl bg-emerald-50 text-emerald-700 text-xs font-extrabold shrink-0">
                      ✍️ {sessionMasteredIds.length * 10} pts
                    </span>
                  </div>

                  {/* Khung Spelling lớn với 2 ô VERB + PREPOSITION giống hình mẫu */}
                  <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-11 border border-slate-200/80 shadow-md text-center space-y-6">
                    {/* Hộp Meaning & Context */}
                    <div className="p-6 rounded-2xl border border-slate-200/80 bg-slate-50/40 space-y-2.5">
                      <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-extrabold uppercase tracking-wider">
                        {(
                          currentWord._sourceCourseTitle ||
                          activeGameScope?.title ||
                          'VOCABULARY'
                        ).toUpperCase()}{' '}
                        • MEANING
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                        {currentWord.meaning}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500">
                        Context: "
                        {currentWord.example.replace(
                          new RegExp(escapeRegExp(currentWord.word), 'gi'),
                          hasSecondPart ? '____ ____' : '______'
                        )}
                        "
                      </p>
                    </div>

                    {/* 2 ô nhập VERB + PREPOSITION */}
                    {hasSecondPart ? (
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-xl mx-auto">
                        <div className="flex-1 w-full space-y-2">
                          <p className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider">
                            VERB ({targetVerb.length} LETTERS)
                          </p>
                          <input
                            type="text"
                            placeholder={verbHintLetters}
                            value={spellingVerbInput}
                            onChange={(e) => {
                              setSpellingVerbInput(e.target.value);
                              setAnswerFeedback(null);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleSubmitSpelling();
                            }}
                            className={`w-full px-4 py-4 rounded-2xl border-2 text-center font-extrabold text-xl focus:outline-none transition ${
                              answerFeedback === 'correct'
                                ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                                : answerFeedback === 'wrong'
                                ? 'border-red-500 bg-red-50 text-red-700'
                                : 'border-emerald-600 bg-white text-slate-900'
                            }`}
                          />
                        </div>

                        <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 font-extrabold flex items-center justify-center sm:mt-6 shrink-0">
                          +
                        </div>

                        <div className="flex-1 w-full space-y-2">
                          <p className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider">
                            PREPOSITION ({targetPrep.replace(/\s+/g, '').length} LETTERS)
                          </p>
                          <input
                            type="text"
                            placeholder={prepHintLetters}
                            value={spellingPrepInput}
                            onChange={(e) => {
                              setSpellingPrepInput(e.target.value);
                              setAnswerFeedback(null);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleSubmitSpelling();
                            }}
                            className={`w-full px-4 py-4 rounded-2xl border-2 text-center font-extrabold text-xl focus:outline-none transition ${
                              answerFeedback === 'correct'
                                ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                                : answerFeedback === 'wrong'
                                ? 'border-red-500 bg-red-50 text-red-700'
                                : 'border-slate-200 bg-slate-50/70 focus:bg-white focus:border-emerald-600 text-slate-900'
                            }`}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="max-w-md mx-auto space-y-2">
                        <p className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider">
                          WORD ({targetVerb.length} LETTERS)
                        </p>
                        <input
                          type="text"
                          placeholder={verbHintLetters}
                          value={spellingVerbInput}
                          onChange={(e) => {
                            setSpellingVerbInput(e.target.value);
                            setAnswerFeedback(null);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSubmitSpelling();
                          }}
                          className={`w-full px-4 py-4 rounded-2xl border-2 text-center font-extrabold text-xl focus:outline-none transition ${
                            answerFeedback === 'correct'
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                              : answerFeedback === 'wrong'
                              ? 'border-red-500 bg-red-50 text-red-700'
                              : 'border-emerald-600 bg-white text-slate-900'
                          }`}
                        />
                      </div>
                    )}

                    {/* 2 nút hỗ trợ: Reveal 1 Letter (-5 pts) & Hear Pronunciation */}
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          const totalLen = targetVerb.length + targetPrep.length;
                          if (revealedLetterCount >= totalLen) return;
                          setRevealedLetterCount((c) => c + 1);
                          setPoints((p) => Math.max(0, p - 5));
                        }}
                        className="px-4 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-xs font-extrabold cursor-pointer transition"
                      >
                        💡 Reveal 1 Letter (-5 pts)
                      </button>

                      <button
                        type="button"
                        onClick={() => speakWord(currentWord.word)}
                        className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition"
                      >
                        <Volume2 className="w-4 h-4 text-slate-600" />
                        Hear Pronunciation
                      </button>
                    </div>

                    {answerFeedback === 'wrong' && (
                      <div className="max-w-lg mx-auto p-4 rounded-2xl bg-red-50 border border-red-200 text-left text-xs space-y-1.5">
                        <p className="font-extrabold text-red-700">
                          ❌ {isVI ? 'Chưa đúng! Đáp án đúng là:' : 'Incorrect! Correct answer:'}{' '}
                          <span className="text-emerald-700 underline text-sm">
                            {currentWord.word}
                          </span>
                        </p>
                        <p className="text-slate-700">
                          <strong>{isVI ? 'Nghĩa:' : 'Meaning:'}</strong> {currentWord.meaning}
                        </p>
                        <p className="text-slate-600 italic">
                          <strong>{isVI ? 'Ví dụ:' : 'Example:'}</strong> "{currentWord.example}"
                        </p>
                      </div>
                    )}

                    {/* 2 nút chính bên dưới: Skip & Submit Spelling -> */}
                    <div className="flex items-center justify-center gap-4 pt-1 max-w-lg mx-auto">
                      <button
                        type="button"
                        onClick={() => {
                          const nextUnmastered = [...sessionUnmastered, currentWord];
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
                            setSpellingVerbInput('');
                            setSpellingPrepInput('');
                            setRevealedLetterCount(0);
                            setAnswerFeedback(null);
                          }
                        }}
                        className="w-36 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 font-extrabold text-sm cursor-pointer transition"
                      >
                        Skip
                      </button>

                      <button
                        type="button"
                        onClick={handleSubmitSpelling}
                        className="flex-1 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm cursor-pointer shadow-sm transition"
                      >
                        Submit Spelling →
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}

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
                  <img src="/cup.png" alt="Trophy Cup" className="w-14 h-14 object-contain shrink-0" />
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
              <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full relative shadow-2xl space-y-4">
                <button
                  onClick={() => setShowHelpCenterModal(false)}
                  className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <h3 className="text-lg font-extrabold text-slate-900">
                  🛠️ {isVI ? 'Trung tâm hỗ trợ' : 'Help Center'}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {isVI
                    ? 'Để được hỗ trợ kỹ thuật, giải đáp thắc mắc hoặc báo lỗi trong quá trình sử dụng hệ thống, vui lòng liên hệ qua địa chỉ email:'
                    : 'For technical support, inquiries, or bug reports while using the platform, please contact us via email:'}
                </p>

                <div className="p-4 rounded-2xl bg-teal-50/80 border border-teal-200 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                      {isVI ? 'Email hỗ trợ chính thức' : 'Official Support Email'}
                    </p>
                    <p className="font-extrabold text-sm sm:text-base text-slate-900 mt-0.5 truncate">
                      4sTheCase@gmail.com
                    </p>
                  </div>
                  <a
                    href="mailto:4sTheCase@gmail.com"
                    style={{ backgroundColor: themeColor }}
                    className="px-4 py-2.5 rounded-xl text-white text-xs font-bold hover:opacity-90 shrink-0 transition"
                  >
                    {isVI ? 'Gửi Email' : 'Send Email'}
                  </a>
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
                  {communityConfirmTopic.sourceType === 'official'
                    ? `Bộ từ vựng đề xuất từ từ điển chuẩn Oxford • ${communityConfirmTopic.words.length} cụm từ (${communityConfirmTopic.author})`
                    : `Chia sẻ bởi ${communityConfirmTopic.author} • ${communityConfirmTopic.words.length} cụm từ`}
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

          {/* Modal User Profile + ĐỒNG BỘ TÀI KHOẢN GIỮA MÁY TÍNH VÀ ĐIỆN THOẠI */}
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

          {/* Modal Demo Lấy bộ từ 2 cấp từ Từ điển (Oxford / Cambridge) */}
          {showDictDemoModal && (() => {
            const currentDict =
              MOCK_DICTIONARY_SOURCES.find((d) => d.id === dictSelectedId) ||
              MOCK_DICTIONARY_SOURCES[0];
            const currentFile =
              currentDict.files.find((f) => f.id === dictSelectedFileId) || currentDict.files[0];

            return (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
                <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
                  {/* Header */}
                  <div
                    style={{ backgroundColor: themeColor }}
                    className="flex items-center justify-between px-6 py-4 text-white"
                  >
                    <div className="flex items-center gap-2.5">
                      <BookOpen className="w-5 h-5 shrink-0" />
                      <div>
                        <h3 className="font-bold text-sm sm:text-base">
                          {isVI
                            ? 'Khám phá & Lấy bộ từ từ Từ điển (Demo Mô phỏng)'
                            : 'Explore & Fetch Word Sets from Dictionary (Demo)'}
                        </h3>
                        <p className="text-xs text-white/85">
                          {isVI
                            ? 'Luồng 2 cấp: Chọn nguồn từ điển & chủ đề → Chọn từ đóng gói thành bộ học'
                            : '2-Step Flow: Select dictionary & topic → Pick words to pack into a study set'}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowDictDemoModal(false)}
                      className="p-1.5 rounded-lg hover:bg-white/15 transition cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Stepper Indicator */}
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 px-6 py-3 bg-slate-50 border-b border-slate-200 text-xs font-semibold">
                    <span
                      className={`px-2.5 py-1 rounded-full ${
                        dictDemoStep === 1
                          ? 'bg-teal-600 text-white'
                          : 'bg-teal-100 text-teal-800'
                      }`}
                    >
                      {isVI
                        ? 'Cấp 1: Chọn Từ điển & Chủ đề / File'
                        : 'Step 1: Select Dictionary & Topic / File'}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                    <span
                      className={`px-2.5 py-1 rounded-full ${
                        dictDemoStep === 2
                          ? 'bg-teal-600 text-white'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {isVI
                        ? `Cấp 2: Duyệt & Chọn từ vựng (${dictSelectedWordIds.length} từ)`
                        : `Step 2: Review & Select Words (${dictSelectedWordIds.length} words)`}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-6 max-h-[65vh] overflow-y-auto space-y-5">
                    {dictDemoStep === 1 ? (
                      <>
                        {/* 1. Chọn nguồn từ điển */}
                        <div>
                          <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-2">
                            {isVI
                              ? '1. Chọn nguồn Từ điển liên kết (API Source)'
                              : '1. Select Linked Dictionary Source (API)'}
                          </label>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {MOCK_DICTIONARY_SOURCES.map((dict) => (
                              <button
                                key={dict.id}
                                type="button"
                                onClick={() => {
                                  setDictSelectedId(dict.id);
                                  if (dict.files && dict.files.length > 0) {
                                    const firstFile = dict.files[0];
                                    setDictSelectedFileId(firstFile.id);
                                    setDictSelectedWordIds(firstFile.words.map((w) => w.id));
                                  }
                                }}
                                className={`p-3.5 rounded-xl border text-left transition cursor-pointer ${
                                  dictSelectedId === dict.id
                                    ? 'border-teal-600 bg-teal-50/70 ring-2 ring-teal-500/20'
                                    : 'border-slate-200 hover:border-teal-300'
                                }`}
                              >
                                <div className="font-bold text-slate-800 text-sm">{dict.name}</div>
                                <div className="text-xs text-teal-700 mt-1">{dict.badge}</div>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* 2. Nhập chủ đề mong muốn & trình độ */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div className="sm:col-span-2">
                            <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-1.5">
                              {isVI
                                ? '2. Nhập chủ đề giao tiếp bạn muốn tìm'
                                : '2. Enter communication topic'}
                            </label>
                            <div className="relative">
                              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                              <input
                                type="text"
                                value={dictCustomTopicInput}
                                onChange={(e) => setDictCustomTopicInput(e.target.value)}
                                placeholder="VD: Job Interview, Ordering Food, Meeting..."
                                className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 focus:outline-none focus:border-teal-600"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-1.5">
                              {isVI ? 'Trình độ mục tiêu' : 'Target Level'}
                            </label>
                            <select
                              value={dictSelectedLevel}
                              onChange={(e) => setDictSelectedLevel(e.target.value)}
                              className="w-full px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:border-teal-600"
                            >
                              <option value="A2 - B1">A2 - B1 (Cơ bản)</option>
                              <option value="B1 - B2">B1 - B2 (Trung cấp)</option>
                              <option value="B2 - C1">B2 - C1 (Nâng cao)</option>
                            </select>
                          </div>
                        </div>

                        {/* 3. Chọn gói dữ liệu (File từ điển gợi ý) */}
                        <div>
                          <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-2">
                            {isVI
                              ? `3. Gói dữ liệu chuẩn từ ${currentDict.name} (Chọn 1 gói để xem từ)`
                              : `3. Standard datasets from ${currentDict.name} (Pick 1 to preview)`}
                          </label>
                          <div className="space-y-2">
                            {currentDict.files.map((file) => (
                              <div
                                key={file.id}
                                onClick={() => {
                                  setDictSelectedFileId(file.id);
                                  setDictSelectedWordIds(file.words.map((w) => w.id));
                                }}
                                className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition ${
                                  dictSelectedFileId === file.id
                                    ? 'border-teal-600 bg-teal-50'
                                    : 'border-slate-200 hover:bg-slate-50'
                                }`}
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <Layers className="w-4 h-4 text-teal-600 shrink-0" />
                                  <div className="min-w-0">
                                    <div className="text-xs sm:text-sm font-bold text-slate-800 truncate">
                                      {file.topic}
                                    </div>
                                    <div className="text-[11px] text-slate-500 font-mono truncate">
                                      {file.fileName}
                                    </div>
                                  </div>
                                </div>
                                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-700 shrink-0 ml-2">
                                  {file.words.length} {isVI ? 'mục từ' : 'items'}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Cấp 2: Danh sách từ vựng trong file để tick chọn */}
                        <div className="flex items-center justify-between bg-teal-50 border border-teal-200 rounded-xl px-4 py-2.5 gap-2">
                          <div className="min-w-0">
                            <div className="text-xs text-teal-700 font-semibold">
                              {isVI ? 'Nguồn:' : 'Source:'} {currentDict.name}
                            </div>
                            <div className="text-sm font-bold text-slate-800 truncate">
                              {dictCustomTopicInput.trim()
                                ? `${isVI ? 'Chủ đề:' : 'Topic:'} "${dictCustomTopicInput.trim()}"`
                                : currentFile.topic}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              if (dictSelectedWordIds.length === currentFile.words.length) {
                                setDictSelectedWordIds([]);
                              } else {
                                setDictSelectedWordIds(currentFile.words.map((w) => w.id));
                              }
                            }}
                            className="text-xs font-bold text-teal-700 hover:underline shrink-0 cursor-pointer"
                          >
                            {dictSelectedWordIds.length === currentFile.words.length
                              ? isVI
                                ? 'Bỏ chọn tất cả'
                                : 'Deselect all'
                              : isVI
                              ? 'Chọn tất cả'
                              : 'Select all'}
                          </button>
                        </div>

                        <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                          {currentFile.words.map((item) => {
                            const checked = dictSelectedWordIds.includes(item.id);
                            return (
                              <div
                                key={item.id}
                                onClick={() => {
                                  setDictSelectedWordIds((prev) =>
                                    prev.includes(item.id)
                                      ? prev.filter((id) => id !== item.id)
                                      : [...prev, item.id]
                                  );
                                }}
                                className={`flex items-start gap-3 p-3.5 cursor-pointer transition ${
                                  checked ? 'bg-teal-50/40' : 'bg-white hover:bg-slate-50'
                                }`}
                              >
                                <div className="mt-0.5 text-teal-600 shrink-0">
                                  {checked ? (
                                    <CheckSquare className="w-5 h-5" />
                                  ) : (
                                    <Square className="w-5 h-5 text-slate-400" />
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span className="font-bold text-slate-800 text-sm">
                                      {item.word}
                                    </span>
                                    <span className="text-xs text-slate-500 font-mono">
                                      {item.ipa}
                                    </span>
                                    <span className="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold">
                                      {dictSelectedLevel}
                                    </span>
                                  </div>
                                  <div className="text-xs sm:text-sm text-teal-800 font-semibold mt-0.5">
                                    {item.meaning}
                                  </div>
                                  <div className="text-xs text-slate-500 italic mt-1">
                                    "{item.example}"
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-t border-slate-200 gap-2">
                    {dictDemoStep === 1 ? (
                      <>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          {isVI
                            ? 'Chế độ Demo giao diện phục vụ báo cáo'
                            : 'Interactive Dictionary Demo Mode'}
                        </span>
                        <button
                          type="button"
                          onClick={() => setDictDemoStep(2)}
                          style={{ backgroundColor: themeColor }}
                          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-bold hover:opacity-90 transition cursor-pointer"
                        >
                          {isVI ? 'Tiếp tục: Chọn từ vựng' : 'Next: Select Words'}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => setDictDemoStep(1)}
                          className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-bold transition cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          {isVI ? 'Quay lại Cấp 1' : 'Back to Step 1'}
                        </button>
                        <button
                          type="button"
                          disabled={dictSelectedWordIds.length === 0}
                          onClick={() => {
                            const chosenWords = currentFile.words.filter((w) =>
                              dictSelectedWordIds.includes(w.id)
                            );
                            if (chosenWords.length === 0) return;

                            const baseTopic = dictCustomTopicInput.trim()
                              ? `${dictCustomTopicInput.trim()} (${currentDict.name.split(' ')[0]})`
                              : currentFile.topic;

                            const formattedWords = chosenWords.map((item, idx) => {
                              const parts = item.word.trim().split(/\s+/);
                              return {
                                id: Date.now() + idx + Math.random(),
                                word: item.word,
                                word1: parts[0] || item.word,
                                word2: parts.slice(1).join(' '),
                                pronunciation: item.ipa,
                                meaning: item.meaning,
                                pos: item.pos || 'Phrasal verb',
                                category: 'Communication',
                                example: item.example,
                                owned: false,
                              };
                            });

                            const newCourseObj = {
                              id: Date.now(),
                              title: baseTopic,
                              description: `${currentDict.name} • ${dictSelectedLevel}`,
                              fileName: currentFile.fileName,
                              bookmarked: false,
                              folderId: selectedFolderId || null,
                              words: formattedWords,
                            };

                            saveCoursesToStorage([...courses, newCourseObj]);
                            setDictDemoStep(1);
                            setDictCustomTopicInput('');
                            setShowDictDemoModal(false);
                            setActiveTab('vocabulary');
                            setVocabView('main');
                            if (!selectedFolderId) {
                              setVocabFilterTab('all-courses');
                            }
                          }}
                          style={{ backgroundColor: themeColor }}
                          className="flex items-center gap-1.5 px-5 py-2 rounded-xl disabled:opacity-50 text-white text-xs sm:text-sm font-bold hover:opacity-90 transition cursor-pointer"
                        >
                          <FolderPlus className="w-4 h-4" />
                          {isVI
                            ? `Tạo bộ từ (${dictSelectedWordIds.length} từ)`
                            : `Create Word Set (${dictSelectedWordIds.length} words)`}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}

        </div>
      </div>
    </div>
  );
}
