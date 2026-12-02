import { gradedBooks } from './gradedBooks'
import type { Locale } from '@/lib/translations'

export interface WordPractice {
  missingWord: string
  choices: string[]
}

export interface PictureBook extends WordPractice {
  id: string
  target: Locale
  language: string
  title: string
  study?: { level: 'A1' | 'A2' | 'B1' | 'B2'; title: string; file: string }
  pages: string[]
  earlierPractice?: WordPractice[]
  reading?: string[]
}

export function practiceForPage(book: PictureBook, page: number): WordPractice | undefined {
  return page === book.pages.length - 1 ? book : book.earlierPractice?.[page]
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
    id: 'two-seats', target: 'es', language: 'Spanish', title: "Sin flash",
    study: { level: 'A1', title: "The distance between lights", file: 'two-seats-study.webp' },
    pages: [
      "La cámara.",
      "¿La ves?",
      "Sin flash.",
      "Toma la foto.",
    ],
    earlierPractice: [
      { missingWord: "cámara", choices: ["cámara", "cuchara", "cama"] },
      { missingWord: "ves", choices: ["comes", "vendes", "ves"] },
      { missingWord: "flash", choices: ["hielo", "flash", "leche"] },
    ],
    missingWord: "foto", choices: ["foto", "maleta", "sopa"],
  },
  {
    id: 'under-the-awning', target: 'de', language: 'German', title: "Gelb auf Schwarz",
    study: { level: 'A2', title: "A line, still living", file: 'under-the-awning-paint-study.webp' },
    pages: [
      "Nora öffnet im Atelier einen Topf mit gelber Farbe. „Gib mir mal deine Hand.“ Sie malt mir einen Strich auf den Handrücken.",
      "Sie hält eine schwarze Karte hinter meine Hand. „So sieht man das Gelb besser.“ Ich schaue lieber sie an.",
      "Nora breitet ein schwarzes Tuch auf dem Boden aus. „Ich möchte nackt posieren. Die Linie male ich mir selbst.“",
      "Nora liegt nackt auf dem Tuch. Die Farbe leuchtet auf ihrem Arm und ihrem Bein. „Siehst du jetzt die Linie?“",
    ],
    missingWord: "Linie", choices: ["Hand","Linie","Karte"],
    earlierPractice: [
      { missingWord: "gelber", choices: ["roter", "gelber", "blauer"] },
      { missingWord: "Karte", choices: ["Lampe", "Tür", "Karte"] },
      { missingWord: "Tuch", choices: ["Tuch", "Bild", "Buch"] },
    ],
  },
  {
    id: 'one-more-track', target: 'ru', language: 'Russian', title: "Пока играет пластинка",
    study: { level: 'B1', title: "The shape of quiet", file: 'one-more-track-study.webp' },
    pages: [
      "Вера листает мой альбом. На каждом рисунке — пустой стул. «А людей ты рисуешь?» Она смотрит прямо на меня.",
      "Она ставит пластинку. «У тебя есть время, пока играет эта сторона». Я открываю альбом на чистой странице.",
      "Вера замечает узкую полоску солнца на полу и расстилает там тёмное одеяло. «Я хочу позировать без одежды. Отсюда тебе видно?»",
      "Вера лежит обнажённая, спиной ко мне. Я беру уголь. «С чего начнёшь?» — спрашивает она. «С твоей руки».",
    ],
    missingWord: "руки", choices: ["руки","тени","спины"],
    earlierPractice: [
      { missingWord: "стул", choices: ["шкаф", "стул", "лист"] },
      { missingWord: "пластинку", choices: ["пластинку", "тарелку", "чашку"] },
      { missingWord: "одеяло", choices: ["письмо", "пальто", "одеяло"] },
    ],
  },
  {
    id: 'half-a-stop', target: 'ko', language: 'Korean', title: "두 가지 빛",
    study: { level: 'B1', title: "An impossible temperature", file: 'half-a-stop-study.webp' },
    pages: [
      "서울의 작은 사진관에서 지윤 씨가 조명 두 개를 켜요. 보라색과 주황색 빛이 하얀 벽에 겹쳐요.",
      "“오늘은 제가 찍힐래요.” 늘 카메라 뒤에 있던 지윤 씨가 제 손에 카메라를 쥐여 줘요.",
      "“누드 사진을 찍어 보고 싶어요. 등에는 보라색 빛이, 얼굴에는 주황색 빛이 닿게 해 주세요.” 저는 조명을 옮겨요.",
      "지윤 씨가 옷을 벗고 등을 보인 채 서요. 고개를 살짝 돌리자 옆얼굴이 환해져요. “지금 찍어 주세요.”",
    ],
    missingWord: "지금", choices: ["다시","지금","멀리"],
    earlierPractice: [
      { missingWord: "조명", choices: ["의자", "조명", "컵"] },
      { missingWord: "손에", choices: ["손에", "귀에", "등에"] },
      { missingWord: "주황색", choices: ["초록색", "노란색", "주황색"] },
    ],
  },
  {
    id: 'tide-table', target: 'fr', language: 'French', title: "La deuxième silhouette",
    study: { level: 'B2', title: "Where the world doubles", file: 'tide-table-study.webp' },
    pages: [
      "À l’aube, Camille m’emmène au bord d’un étang de Camargue. J’ai apporté deux objectifs. Elle, une robe verte et une serviette.",
      "Elle me fait baisser l’appareil jusqu’à ce que le ciel et son reflet occupent chacun la moitié du cadre. « Tu vois pourquoi je voulais venir si tôt ? »",
      "Camille retire ses sandales. « J’aimerais poser nue, de dos. Mais si tu me coupes les pieds, tu perds aussi mon reflet. » Je recule d’un pas.",
      "Elle pose nue sur la rive. L’eau est si calme que sa silhouette s’y dessine une seconde fois. Sans se retourner, elle demande : « Tu nous vois toutes les deux ? »",
    ],
    missingWord: "deux", choices: ["deux","nuits","rives"],
    earlierPractice: [
      { missingWord: "verte", choices: ["bleue", "verte", "rouge"] },
      { missingWord: "moitié", choices: ["moitié", "fin", "couleur"] },
      { missingWord: "sandales", choices: ["lunettes", "bagues", "sandales"] },
    ],
  },
  ...gradedBooks,
]

export function bookArt(book: PictureBook, panel: string | number) {
  const collection = book.study ? 'after-hours' : 'first-stories'
  const file = book.study && panel === book.pages.length ? book.study.file : `${book.id}-${panel}.webp`
  return `/worlds/${collection}/${file}`
}
