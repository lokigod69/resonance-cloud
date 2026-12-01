import type { Locale } from '@/lib/translations'

export interface PictureBook {
  id: string
  target: Locale
  language: string
  title: string
  study?: { level: 'A1' | 'A2' | 'B1' | 'B2'; title: string }
  pages: string[]
  missingWord: string
  choices: string[]
}

// A reading and its recall sentence share the same final page.
export const pictureBooks: PictureBook[] = [
  {
    id: 'yellow-boat', target: 'en', language: 'English', title: "The smallest passenger",
    pages: [
      "Nell folds a piece of yellow paper. A boat!",
      "She puts the boat in a puddle. Off it goes.",
      "A leaf blocks the way. Nell gives it a nudge with a twig.",
      "Now the boat has a passenger. One brown leaf.",
    ],
    missingWord: "leaf", choices: ["twig","leaf","boat"],
  },
  {
    id: 'red-slipper', target: 'es', language: 'Spanish', title: "La zapatilla roja",
    pages: [
      "Nico saca una mandarina de la bolsa.",
      "¡Se le escapa! La mandarina rueda por el patio.",
      "Una zapatilla roja la para. Es la de su abuela.",
      "La abuela pela la mandarina. Un gajo para Nico y otro para ella.",
    ],
    missingWord: "mandarina", choices: ["zapatilla","bolsa","mandarina"],
  },
  {
    id: 'rain-dog', target: 'de', language: 'German', title: "Jetzt bin ich dran!",
    pages: [
      "Mia spannt ihren roten Schirm auf. Ihr Hund läuft neben ihr.",
      "Eine Windböe! Der Schirm klappt nach oben.",
      "Unter einem Dach schüttelt Mia den Schirm aus. Der Hund schaut zu.",
      "Jetzt schüttelt sich der Hund. Mia wird doch noch nass.",
    ],
    missingWord: "Hund", choices: ["Hund","Schirm","Wind"],
  },
  {
    id: 'jam-nose', target: 'fr', language: 'French', title: "Le bout du nez",
    pages: [
      "À la boulangerie, Lila prend un petit pain tout rond.",
      "Avec son doigt, elle fait un trou dans le pain.",
      "À la maison, elle met de la confiture dans le trou.",
      "Lila mord dans le pain. Tiens, de la confiture sur le bout du nez !",
    ],
    missingWord: "confiture", choices: ["farine","confiture","soupe"],
  },
  {
    id: 'runaway-sock', target: 'it', language: 'Italian', title: "Il calzino in fuga",
    pages: [
      "Dal balcone cade un calzino rosso.",
      "Atterra sul manubrio della bici di Leo.",
      "Leo alza il calzino. La signora si sporge e lo prende.",
      "Sul filo c'è già un calzino rosso. Adesso sono due.",
    ],
    missingWord: "calzino", choices: ["cappello","nastro","calzino"],
  },
  {
    id: 'bias-kite', target: 'pt', language: 'Portuguese', title: "A pipa da Bia",
    pages: [
      "Bia segura a pipa vermelha. Cadê o vento?",
      "A pipa fica na grama. Bia espera.",
      "As folhas começam a dançar. Um amigo levanta a pipa e Bia segura a linha.",
      "Lá vai a pipa! Bia olha para cima. A cauda dança também.",
    ],
    missingWord: "pipa", choices: ["pipa","folha","linha"],
  },
  {
    id: 'jumping-sandal', target: 'id', language: 'Indonesian', title: "Sandal yang melompat",
    pages: [
      "Sari melepas sandal hijaunya di depan pintu.",
      "Lho, satu sandal melompat sendiri!",
      "Ada katak kecil di dalam sandal. Kepalanya menyembul.",
      "Katak itu melompat keluar. Sekarang kedua sandal diam.",
    ],
    missingWord: "Katak", choices: ["Daun","Katak","Batu"],
  },
  {
    id: 'bears-scarf', target: 'ja', language: 'Japanese', title: "くまのハンカチ",
    pages: [
      "ゆいは青いハンカチをテーブルに広げます。",
      "半分に折ると、三角になります。",
      "ゆいはぬいぐるみのくまの首に、ハンカチを結びます。",
      "くまの首には青いハンカチ。お父さんの首にも！",
    ],
    missingWord: "ハンカチ", choices: ["ぼうし","リボン","ハンカチ"],
  },
  {
    id: 'red-boots', target: 'ko', language: 'Korean', title: "장화 속에 뭐가 있지?",
    pages: [
      "지우가 문 옆에 빨간 장화를 놓아요.",
      "장화 안에 나뭇잎이 하나 보여요.",
      "지우가 나뭇잎을 꺼내고 장화를 뒤집어요.",
      "톡! 장화 속에서 도토리 하나가 떨어져요.",
    ],
    missingWord: "장화", choices: ["장화","상자","가방"],
  },
  {
    id: 'linas-basket', target: 'ceb', language: 'Cebuano', title: "Kinsay naa sa bukag?",
    pages: [
      "Gidala ni Lina ang walay sulod nga bukag sa pultahan.",
      "Gibutangan niya og asul nga panapton ang bukag.",
      "Misulod ang puti nga iring sa bukag.",
      "Nangatulog ang iring sa bukag. Nagpahiyom si Lina ug ang iyang mama.",
    ],
    missingWord: "iring", choices: ["iro","iring","ilaga"],
  },
  {
    id: 'two-seats', target: 'es', language: 'Spanish', title: "Dos sillas",
    study: { level: 'A1', title: "The distance between lights" },
    pages: [
      "Inés tiene dos sillas en la azotea. «¿Ves bien desde aquí?»",
      "Pone su abrigo en una silla. «¿Y yo?», le pregunto.",
      "Me enseña una foto. Es de noche. Hay luces en el pasto. «Así empieza la película».",
      "Inés quita el abrigo. «¿Te sientas conmigo?»",
    ],
    missingWord: "conmigo", choices: ["aquí","conmigo","mañana"],
  },
  {
    id: 'under-the-awning', target: 'de', language: 'German', title: "Unter dem Vordach",
    study: { level: 'A2', title: "A terrain of light" },
    pages: [
      "In Hamburg regnet es. Nora wartet vor dem Fotoladen. Unter dem Vordach ist noch Platz.",
      "„Hast du lange gewartet?“ Sie schüttelt den Kopf und zieht ein Foto aus ihrer Mappe.",
      "Auf dem Foto glänzen Tropfen auf einer Schulter. „Und ich dachte, du magst keinen Regen.“ Nora lacht.",
      "Sie spannt ihren Schirm auf. „Kommst du mit?“",
    ],
    missingWord: "mit", choices: ["mit","an","aus"],
  },
  {
    id: 'one-more-track', target: 'ru', language: 'Russian', title: "Сторона Б",
    study: { level: 'B1', title: "The shape of quiet" },
    pages: [
      "Вера уже перевернула табличку на двери магазина, но для меня ставит ещё одну пластинку.",
      "«Послушай, как здесь слышно дыхание». Я подхожу ближе. Теперь я слышу и её дыхание.",
      "Из конверта выпадает фотография. На ней женщина лежит в узкой полосе света. Мы молчим до конца песни.",
      "Вера кладёт руку на проигрыватель. «Можно я тебя поцелую?»",
    ],
    missingWord: "поцелую", choices: ["провожу","позову","поцелую"],
  },
  {
    id: 'half-a-stop', target: 'ko', language: 'Korean', title: "두 번째 의자",
    study: { level: 'B1', title: "An impossible temperature" },
    pages: [
      "서울의 작은 암실. 지윤 씨가 불을 켜자 탁자 위에 사진 두 장이 보여요.",
      "“둘 중에 어느 쪽이 더 따뜻해 보여요?” 저는 잠깐 고민하다가 왼쪽 사진을 골라요.",
      "같은 사람의 뒷모습인데, 한 장은 보랏빛이고 다른 한 장은 얼굴에 주황빛이 돌아요. 지윤 씨도 왼쪽을 골랐대요.",
      "지윤 씨가 의자 하나를 더 꺼내요. “조금 더 있다 갈래요?”",
    ],
    missingWord: "갈래요", choices: ["볼까요","갈래요","왔어요"],
  },
  {
    id: 'tide-table', target: 'fr', language: 'French', title: "À l’envers",
    study: { level: 'B2', title: "Where the world doubles" },
    pages: [
      "Dans son atelier à Arles, Camille me tend un tirage à l’envers. Je le prends pour un ciel d’orage avant d’y reconnaître un reflet.",
      "Je retourne la photo. « Tu la préfères dans quel sens ? » Elle laisse passer un instant. « Ça dépend de qui la regarde. »",
      "Une femme se tient au bord de l’eau. J’avoue à Camille que j’aimerais surtout savoir qui tenait l’appareil. « Enfin une question qui m’intéresse. »",
      "Elle entoure une date au crayon. « Si je t’y emmenais dimanche, tu viendrais pour la lumière ou pour moi ? »",
    ],
    missingWord: "lumière", choices: ["route","lumière","marée"],
  },
]

export function bookArt(book: PictureBook, panel: string | number) {
  const collection = book.study ? 'after-hours' : 'first-stories'
  return `/worlds/${collection}/${book.id}-${panel}.webp`
}
