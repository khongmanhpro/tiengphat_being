import type { Lesson } from './curriculum'

export const a1: Lesson[] = [
  {
    id: 'bonjour', level: 'A1', minutes: 7,
    context: 'Bạn gặp một người bạn mới trước giờ học ở Paris.',
    role: 'Camille, bạn cùng lớp', opening: 'Bonjour ! Moi, c’est Camille. Et toi ?', hint: 'Bonjour ! Je m’appelle …',
    listen: { prompt: 'Người mới gặp Linh tên gì?', options: ['Camille', 'Nora', 'Lou'], correct: 0 },
    dialogue: [
      ['Camille', 'Bonjour ! Je m’appelle Camille. Et toi ?', 'Chào bạn! Mình tên là Camille. Còn bạn?'],
      ['Linh', 'Bonjour ! Moi, c’est Linh. Enchantée !', 'Chào bạn! Mình là Linh. Rất vui được gặp bạn!'],
      ['Camille', 'Enchantée, Linh ! Comment ça va ?', 'Rất vui được gặp bạn, Linh! Bạn khỏe không?'],
      ['Linh', 'Ça va bien, merci. Et toi ?', 'Mình khỏe, cảm ơn. Còn bạn?'],
      ['Camille', 'Très bien, merci. À bientôt !', 'Mình rất khỏe, cảm ơn. Hẹn gặp lại nhé!'],
    ],
    chunks: [
      ['Je m’appelle…', 'Mình tên là…', '/ʒə ma.pɛl/', 'giơ ma-pel', '👋', 'Je m’appelle Linh.', 'Mình tên là Linh.'],
      ['Moi, c’est…', 'Mình là…', '/mwa sɛ/', 'moa se', '💬', 'Moi, c’est Camille.', 'Mình là Camille.'],
      ['Comment ça va ?', 'Bạn khỏe không?', '/kɔ.mɑ̃ sa va/', 'co-măng sa va', '😊', 'Salut, comment ça va ?', 'Chào bạn, bạn khỏe không?'],
      ['À bientôt !', 'Hẹn gặp lại!', '/a bjɛ̃.to/', 'a biêng-tô', '🗓️', 'Merci et à bientôt !', 'Cảm ơn và hẹn gặp lại!'],
    ],
    pronunciation: { title: 'Âm mũi /ɑ̃/ và /ɛ̃/', tip: 'Ở âm cuối của comment, há miệng và để hơi đi qua mũi, đừng bật thêm âm n. Trong bientôt, môi mở ngang hơn. Cách đọc viết bằng tiếng Việt chỉ để gợi nhớ, hãy ưu tiên nghe mẫu.', target: 'Comment ça va ?', pairs: [['bas', 'banc'], ['paix', 'pain']] },
    grammar: {
      examples: [['Je m’appelle Linh.', 'Mình tên là Linh.'], ['Moi, c’est Camille.', 'Mình là Camille.'], ['Et toi ?', 'Còn bạn?']],
      question: 'Phần nào giữ nguyên nếu bạn đổi Linh và Camille thành tên của mình?',
      rule: 'Giữ nguyên Je m’appelle hoặc Moi, c’est rồi thêm tên. Et toi ? dùng với bạn bè hoặc người ngang tuổi. Khi cần lịch sự, dùng Et vous ?',
      rows: [['Je m’appelle + tên', 'Giới thiệu tên trong nhiều hoàn cảnh'], ['Moi, c’est + tên', 'Tự giới thiệu thân mật'], ['Et toi ? / Et vous ?', 'Hỏi lại người đối diện']],
    },
    exercises: {
      fill: { prompt: 'Bonjour ! Je ___ Linh.', options: ['m’appelle', 't’appelles', 's’appelle'], answer: 'm’appelle', feedback: 'Với je, dùng m’appelle. Ví dụ: Je m’appelle Linh.' },
      order: [
        { prompt: 'Xếp câu hỏi “Bạn khỏe không?”', words: ['va', 'ça', 'Comment'], answer: 'Comment ça va ?', feedback: 'Trong cụm này, Comment đứng trước ça va. Ví dụ: Comment ça va ?' },
        { prompt: 'Xếp câu “Mình là Linh.”', words: ['c’est Linh', 'Moi'], answer: 'Moi, c’est Linh.', feedback: 'Moi, c’est + tên là cách tự giới thiệu thân mật.' },
      ],
      dictate: [
        { answer: 'Ça va bien, merci.', feedback: 'Ça va bien là “mình khỏe”. Dấu móc dưới ç giữ âm /s/ trước a.' },
        { answer: 'Très bien, merci. À bientôt !', feedback: 'À bientôt dùng để tạm biệt, hẹn gặp lại.' },
      ],
      translate: { prompt: 'Chào bạn! Mình tên là Linh.', answer: 'Bonjour ! Je m’appelle Linh.', variants: ['Bonjour ! Je suis Linh.', 'Salut ! Je suis Linh.', 'Salut ! Je m’appelle Linh.', 'Bonjour ! Moi, c’est Linh.', 'Salut ! Moi, c’est Linh.'], feedback: 'Bonjour là lời chào. Je m’appelle theo sau bởi tên của bạn.' },
    },
    mission: { prompt: 'Bạn vừa gặp bạn cùng lớp mới. Hãy chào, giới thiệu tên rồi hỏi thăm họ.', criteria: ['Có lời chào', 'Có tên của bạn', 'Có một câu hỏi thăm'], sample: 'Bonjour ! Je m’appelle Linh. Comment ça va ?' },
  },
  {
    id: 'sons', level: 'A1', minutes: 7,
    context: 'Bạn đánh vần tên để lễ tân ghi vào danh sách.',
    role: 'Camille, lễ tân', opening: 'Bonjour ! Votre prénom, s’il vous plaît ?', hint: 'Je m’appelle … Ça s’écrit …',
    listen: { prompt: 'Camille nhờ Linh làm gì?', options: ['Đọc số điện thoại', 'Đánh vần tên', 'Hỏi giờ'], correct: 1 },
    dialogue: [
      ['Camille', 'Bonjour ! Votre prénom, s’il vous plaît ?', 'Xin chào! Cho tôi xin tên của bạn.'],
      ['Linh', 'Je m’appelle Linh.', 'Tôi tên là Linh.'],
      ['Camille', 'Vous pouvez épeler, s’il vous plaît ?', 'Bạn có thể đánh vần giúp tôi được không?'],
      ['Linh', 'Oui. Ça s’écrit L, I, N, H.', 'Vâng. Tên tôi viết là L, I, N, H.'],
      ['Camille', 'L, I, N, H. Très bien, merci !', 'L, I, N, H. Được rồi, cảm ơn!'],
    ],
    chunks: [
      ['Votre prénom, s’il vous plaît ?', 'Cho tôi xin tên của bạn?', '/vɔtʁ pʁe.nɔ̃ sil vu plɛ/', 'vot(r) prê-nông sin(l) vu ple', '🪪', 'Votre prénom, s’il vous plaît ?', 'Cho tôi xin tên của bạn?'],
      ['Vous pouvez épeler ?', 'Bạn có thể đánh vần không?', '/vu pu.ve e.ple/', 'vu pu-vê ê-plê', '🔡', 'Vous pouvez épeler votre prénom ?', 'Bạn có thể đánh vần tên mình không?'],
      ['Ça s’écrit…', 'Từ đó viết là…', '/sa se.kʁi/', 'sa sê-kri', '✍️', 'Ça s’écrit L, I, N, H.', 'Tên ấy viết là L, I, N, H.'],
    ],
    pronunciation: { title: 'Phân biệt u /y/ và ou /u/', tip: 'Giữ lưỡi ở vị trí khi nói “i”, rồi tròn môi như nói “u” để phát /y/. Với /u/, lưỡi lùi về sau. Âm /ʁ/ trong prénom phát nhẹ ở phía sau miệng, không cần rung đầu lưỡi.', target: 'Vous pouvez épeler, s’il vous plaît ?', pairs: [['tu', 'tout'], ['dessus', 'dessous']] },
    grammar: {
      examples: [['Vous pouvez épeler ?', 'Bạn có thể đánh vần không?'], ['Vous pouvez répéter ?', 'Bạn có thể nhắc lại không?']],
      question: 'Để đổi yêu cầu từ “đánh vần” sang “nhắc lại”, bạn thay phần nào?',
      rule: 'Trong cấu trúc Vous pouvez + động từ nguyên mẫu, phần sau pouvez cho biết bạn muốn người kia làm gì. Thêm s’il vous plaît để nói lịch sự.',
      rows: [['Vous pouvez + épeler ?', 'Nhờ đánh vần'], ['Vous pouvez + répéter ?', 'Nhờ nhắc lại']],
    },
    exercises: {
      fill: { prompt: 'Vous pouvez ___ votre prénom ?', options: ['épelé', 'épeler', 'épelez'], answer: 'épeler', feedback: 'Sau pouvez dùng động từ nguyên mẫu: Vous pouvez épeler ?' },
      order: [
        { prompt: 'Xếp câu “Tên đó viết là L, I, N, H.”', words: ['L, I, N, H', 's’écrit', 'Ça'], answer: 'Ça s’écrit L, I, N, H.', feedback: 'Bắt đầu bằng Ça s’écrit rồi đọc từng chữ cái trong tên.' },
        { prompt: 'Xếp câu “Cho tôi xin tên của bạn?”', words: ['s’il vous plaît', 'Votre prénom'], answer: 'Votre prénom, s’il vous plaît ?', feedback: 'Votre là sở hữu lịch sự (vous), dùng khi nói chuyện trang trọng.' },
      ],
      dictate: [
        { answer: 'Vous pouvez répéter ?', feedback: 'Pouvez là dạng chia của pouvoir đi với vous. Répéter có hai dấu é.' },
        { answer: 'Je m’appelle Linh.', feedback: 'M’appelle dùng động từ phản thân, viết liền m’ trước nguyên âm.' },
      ],
      translate: { prompt: 'Bạn có thể đánh vần tên của mình không?', answer: 'Vous pouvez épeler votre prénom ?', variants: ['Pouvez-vous épeler votre prénom ?', 'Est-ce que vous pouvez épeler votre prénom ?'], feedback: 'Votre prénom là tên riêng của bạn, còn épeler nghĩa là đánh vần.' },
    },
    mission: { prompt: 'Hãy nói tên và đánh vần tên của bạn cho lễ tân.', criteria: ['Giới thiệu tên', 'Dùng Ça s’écrit', 'Đọc từng chữ cái'], sample: 'Bonjour ! Je m’appelle Linh. Ça s’écrit L, I, N, H.' },
  },
  {
    id: 'heure', level: 'A1', minutes: 8,
    context: 'Bạn và Camille chốt lịch gặp ở thư viện.',
    role: 'Camille, bạn hẹn gặp ở thư viện', opening: 'On se voit lundi ?', hint: 'Oui ! À quelle heure ?',
    listen: { prompt: 'Hai người hẹn lúc mấy giờ?', options: ['Tám giờ', 'Chín giờ', 'Mười hai giờ'], correct: 1 },
    dialogue: [
      ['Camille', 'On se voit lundi ?', 'Thứ Hai mình gặp nhau nhé?'],
      ['Linh', 'Oui ! À quelle heure ?', 'Được! Mấy giờ?'],
      ['Camille', 'À neuf heures, devant la bibliothèque.', 'Lúc chín giờ, trước thư viện.'],
      ['Linh', 'Lundi, c’est le douze mai ?', 'Thứ Hai là ngày mười hai tháng Năm phải không?'],
      ['Camille', 'Oui, à neuf heures. À lundi !', 'Đúng rồi, lúc chín giờ. Hẹn thứ Hai!'],
    ],
    chunks: [
      ['On se voit lundi ?', 'Thứ Hai mình gặp nhau nhé?', '/ɔ̃ sə vwa lœ̃.di/', 'ông sơ voa lâng-đi', '📅', 'On se voit mardi ?', 'Thứ Ba mình gặp nhau nhé?'],
      ['À quelle heure ?', 'Vào lúc mấy giờ?', '/a kɛ.lœʁ/', 'a ke-lơ(r)', '🕘', 'On se voit à quelle heure ?', 'Mình gặp nhau lúc mấy giờ?'],
      ['À neuf heures', 'Vào lúc chín giờ', '/a nœ.vœʁ/', 'a nơ-vơ(r)', '⏰', 'On se voit à neuf heures.', 'Mình gặp nhau lúc chín giờ.'],
      ['Le douze mai', 'Ngày mười hai tháng Năm', '/lə duz mɛ/', 'lơ đuz me', '🗓️', 'C’est le douze mai.', 'Hôm đó là ngày mười hai tháng Năm.'],
    ],
    pronunciation: { title: 'Âm nối trong les amis', tip: 'Chữ s cuối les nối sang amis thành /z/. Trong neuf heures, chữ f của neuf được đọc /v/. Hãy nghe cả cụm rồi nhại theo.', target: 'À neuf heures, devant la bibliothèque.', pairs: [['tu', 'tout'], ['beau', 'bon']] },
    grammar: {
      examples: [['On se voit lundi.', 'Mình gặp nhau thứ Hai.'], ['On se voit à neuf heures.', 'Mình gặp nhau lúc chín giờ.'], ['C’est le douze mai.', 'Đó là ngày mười hai tháng Năm.']],
      question: 'Từ nào đứng trước giờ hẹn? Từ nào đứng trước ngày trong tháng?',
      rule: 'Dùng à trước giờ hẹn. Dùng le trước số chỉ ngày trong tháng. Với ngày đầu tháng, nói le premier.',
      rows: [['à + giờ', 'à huit heures'], ['le + số ngày + tháng', 'le quinze juin'], ['thứ cho một cuộc hẹn cụ thể', 'On se voit lundi.']],
    },
    exercises: {
      fill: { prompt: 'On se voit ___ neuf heures.', options: ['le', 'à', 'en'], answer: 'à', feedback: 'Hẹn vào một giờ cụ thể dùng à. Ví dụ: à neuf heures.' },
      order: [
        { prompt: 'Xếp câu “Thứ Hai mình gặp nhau nhé?”', words: ['lundi', 'voit', 'On', 'se'], answer: 'On se voit lundi ?', feedback: 'On se voit là một cụm. Đặt lundi ở cuối để nói ngày hẹn.' },
        { prompt: 'Xếp câu “Lúc chín giờ, trước thư viện.”', words: ['devant la bibliothèque', 'À neuf heures'], answer: 'À neuf heures, devant la bibliothèque.', feedback: 'Devant + địa điểm nói vị trí trước một nơi.' },
      ],
      dictate: [
        { answer: 'C’est le douze mai.', feedback: 'Douze là số 12. Tên tháng mai viết thường.' },
        { answer: 'À quelle heure ?', feedback: 'À quelle heure dùng để hỏi giờ cụ thể.' },
      ],
      translate: { prompt: 'Mình gặp nhau lúc chín giờ.', answer: 'On se voit à neuf heures.', variants: ['Nous nous voyons à neuf heures.', 'On se voit à 9 heures.'], feedback: 'Dùng On se voit để hẹn gặp, rồi thêm à neuf heures.' },
    },
    mission: { prompt: 'Hãy đề xuất một ngày và một giờ để gặp bạn ở thư viện.', criteria: ['Nêu thứ hoặc ngày', 'Có giờ hẹn', 'Dùng một cụm đã học'], sample: 'On se voit lundi à neuf heures, devant la bibliothèque ?' },
  },
  {
    id: 'cafe', level: 'A1', minutes: 8,
    context: 'Bạn gọi bữa sáng ở một quán cà phê.',
    role: 'Camille, nhân viên quán cà phê', opening: 'Bonjour ! Vous désirez ?', hint: 'Je voudrais un café et un croissant, s’il vous plaît.',
    listen: { prompt: 'Linh dùng bữa sáng ở đâu?', options: ['Tại quán', 'Mang đi', 'Chưa quyết định'], correct: 0 },
    dialogue: [
      ['Camille', 'Bonjour ! Vous désirez ?', 'Xin chào! Bạn muốn dùng gì?'],
      ['Linh', 'Je voudrais un café et un croissant, s’il vous plaît.', 'Cho tôi một cà phê và một bánh sừng bò.'],
      ['Camille', 'Sur place ou à emporter ?', 'Dùng tại chỗ hay mang đi?'],
      ['Linh', 'Sur place, merci.', 'Dùng tại chỗ, cảm ơn.'],
      ['Linh', 'L’addition, s’il vous plaît.', 'Cho tôi xin hóa đơn.'],
    ],
    chunks: [
      ['Je voudrais…', 'Tôi muốn gọi…', '/ʒə vu.dʁɛ/', 'giơ vu-đre', '☕', 'Je voudrais un thé, s’il vous plaît.', 'Cho tôi một trà.'],
      ['Sur place', 'Dùng tại chỗ', '/syʁ plas/', 'suy(r) plas', '🪑', 'Un café sur place, merci.', 'Một cà phê dùng tại chỗ, cảm ơn.'],
      ['À emporter', 'Mang đi', '/a ɑ̃.pɔʁ.te/', 'a ăng-po(r)-tê', '🥡', 'Un croissant à emporter.', 'Một bánh sừng bò mang đi.'],
      ['L’addition, s’il vous plaît.', 'Cho tôi xin hóa đơn.', '/la.di.sjɔ̃ sil vu plɛ/', 'la-đi-xiông sin(l) vu ple', '🧾', 'Excusez-moi, l’addition, s’il vous plaît.', 'Xin lỗi, cho tôi xin hóa đơn.'],
    ],
    pronunciation: { title: 'Đọc liền l’addition', tip: 'Mạo từ l’ gắn liền với addition. Khi đến âm /ɔ̃/, để hơi đi qua mũi, đừng thêm âm n ở cuối. Khi nói sur, tròn môi trong khi giữ lưỡi ở vị trí “i”.', target: 'Je voudrais un café, s’il vous plaît.', pairs: [['tu', 'tout'], ['dessus', 'dessous']] },
    grammar: {
      examples: [['Je voudrais un café.', 'Tôi muốn gọi một cà phê.'], ['Je voudrais une crêpe.', 'Tôi muốn gọi một bánh crêpe.']],
      question: 'Phần nào của câu giữ nguyên khi đổi món?',
      rule: 'Je voudrais là cách gọi món lịch sự, gần với I’d like. Dùng un hoặc une tùy giống của danh từ chỉ món.',
      rows: [['Je voudrais + un café', 'Café là danh từ giống đực'], ['Je voudrais + une crêpe', 'Crêpe là danh từ giống cái']],
    },
    exercises: {
      fill: { prompt: 'Je ___ un café, s’il vous plaît.', options: ['suis', 'voudrais', 'ai'], answer: 'voudrais', feedback: 'Je voudrais theo sau bởi món bạn muốn gọi.' },
      order: [
        { prompt: 'Xếp câu “Một bánh sừng bò mang đi.”', words: ['à emporter', 'croissant', 'Un'], answer: 'Un croissant à emporter.', feedback: 'Nói món trước rồi thêm à emporter để nói mang đi.' },
        { prompt: 'Xếp câu “Dùng tại chỗ hay mang đi?”', words: ['ou à emporter', 'Sur place'], answer: 'Sur place ou à emporter ?', feedback: 'Ou nối hai lựa chọn: tại chỗ hay mang đi.' },
      ],
      dictate: [
        { answer: 'Sur place, merci.', feedback: 'Sur place nghĩa là tại chỗ. Từ sur có âm /y/.' },
        { answer: 'Vous désirez ?', feedback: 'Vous désirez ? là cách hỏi lịch sự trong quán ăn/cà phê.' },
      ],
      translate: { prompt: 'Cho tôi xin hóa đơn.', answer: 'L’addition, s’il vous plaît.', variants: ['Je voudrais l’addition, s’il vous plaît.', 'Puis-je avoir l’addition, s’il vous plaît ?'], feedback: 'Dùng l’ trước addition vì addition bắt đầu bằng nguyên âm.' },
    },
    mission: { prompt: 'Gọi một bữa sáng gồm đồ uống và đồ ăn. Nói bạn sẽ dùng tại chỗ hay mang đi.', criteria: ['Có hai món', 'Dùng Je voudrais', 'Nói rõ dùng tại chỗ hay mang đi'], sample: 'Je voudrais un thé et un croissant, à emporter, s’il vous plaît.' },
  },
]
