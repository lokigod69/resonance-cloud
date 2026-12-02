import type { PictureBook } from './books'

export const gradedBooks: PictureBook[] = [
  {
    id: 'red-circle', target: 'ko', language: 'Korean', title: "커다란 빨간 원",
    study: { level: 'A1', title: "A small body turns a large plane", file: 'red-circle-study.webp' },
    pages: [
      "안녕하세요.",
      "빨간색이에요.",
      "여기요.",
      "좋아요.",
    ],
    earlierPractice: [
      { missingWord: "안녕하세요", choices: ["안녕하세요", "안녕히 가세요", "고마워요"] },
      { missingWord: "빨간색이에요", choices: ["파란색이에요", "노란색이에요", "빨간색이에요"] },
      { missingWord: "여기요", choices: ["밖이요", "여기요", "저기요"] },
    ],
    missingWord: "좋아요", choices: ["좋아요", "추워요", "어려워요"],
    reading: ["Annyeonghaseyo.", "Ppalgansaegieyo.", "Yeogiyo.", "Joayo."],
  },
  {
    id: 'clay-cup', target: 'ko', language: 'Korean', title: "젖은 흙",
    study: { level: 'A2', title: "The wet clay between two palms", file: 'clay-cup-study.webp' },
    pages: [
      "해인 씨가 물레로 작은 컵을 만들어요. 뒤쪽 선반에는 그릇이 가득해요.",
      "제가 물 한 잔을 건네요. 해인 씨는 손가락에 물을 묻혀요.",
      "“누드로 찍어 주세요. 제 손도 보이면 좋겠어요.” 해인 씨가 카메라를 놓을 자리를 골라요.",
      "해인 씨는 알몸으로 물레 앞에 앉아요. 두 손으로 젖은 흙을 감싸요.",
    ],
    earlierPractice: [
      { missingWord: "컵을", choices: ["꽃병을", "접시를", "컵을"] },
      { missingWord: "손가락에", choices: ["어깨에", "손가락에", "팔꿈치에"] },
      { missingWord: "카메라를", choices: ["카메라를", "물레를", "선반을"] },
    ],
    missingWord: "젖은", choices: ["마른", "굳은", "젖은"],
  },
  {
    id: 'green-water', target: 'ko', language: 'Korean', title: "초록빛은 어디에서 왔을까",
    study: { level: 'B2', title: "A pause between stone and water", file: 'green-water-study.webp' },
    pages: [
      "나는 물이 원래 초록색이라고 우겼다. 서연 씨는 물에 비친 낡은 벽부터 다시 보라고 했다.",
      "서연 씨가 물을 한 잔 떠서 햇빛이 비치는 벽 앞에 들어 보였다. 잔 속의 물은 거의 투명했다.",
      "잔을 내려놓은 서연 씨가 벽을 가리켰다. “물속에서 누드로 찍어 주실래요? 손이 저 벽에 닿을 때요.”",
      "서연 씨는 알몸으로 물속에 서서 한 손으로 벽을 짚었다. 그 사진을 보지 않았다면 나는 아직도 저 초록빛이 물 자체의 색인 줄 알았을 것이다.",
    ],
    earlierPractice: [
      { missingWord: "우겼다", choices: ["의심했다", "우겼다", "물었다"] },
      { missingWord: "투명했다", choices: ["투명했다", "불투명했다", "새까맸다"] },
      { missingWord: "닿을", choices: ["떨어질", "가려질", "닿을"] },
    ],
    missingWord: "사진을", choices: ["바닥을", "사진을", "천장을"],
  },
  {
    id: 'clay-spiral', target: 'es', language: 'Spanish', title: "La espiral de Lucía",
    study: { level: 'A2', title: "A small gesture beside deep time", file: 'clay-spiral-study.webp' },
    pages: [
      "Soy el fotógrafo de Lucía. Ella se arrodilla en el patio y dibuja un círculo en la arcilla roja.",
      "Me da un palito. Hago una raya corta en el borde del círculo. «Así está bien», dice.",
      "«Quiero una foto desnuda, aquí de rodillas», dice Lucía. Me pide una brocha para limpiar la espiral.",
      "Lucía está desnuda, de rodillas junto a la espiral. Pasa la brocha por la arcilla para quitar el polvo. Tomo la foto.",
    ],
    earlierPractice: [
      { missingWord: "arcilla", choices: ["arcilla", "nieve", "harina"] },
      { missingWord: "palito", choices: ["boleto", "cepillo", "palito"] },
      { missingWord: "rodillas", choices: ["espaldas", "rodillas", "puntillas"] },
    ],
    missingWord: "brocha", choices: ["brocha", "regla", "cuerda"],
  },
  {
    id: 'wind-sheet', target: 'es', language: 'Spanish', title: "El otro horizonte",
    study: { level: 'B1', title: "The cloth opens a second horizon", file: 'wind-sheet-study.webp' },
    pages: [
      "Cuando Elisa me contrató como fotógrafo, solo me pidió que llevara zapatos cómodos. Ahora entiendo por qué. Estamos desplegando una sábana blanca en medio de un salar.",
      "Antes de que pueda levantar la cámara, el viento levanta una esquina de la sábana. Intento atraparla, doy media vuelta y los dos nos reímos.",
      "Elisa agarra la sábana por dos puntas. «Sácame una foto de espaldas, desnuda. Quiero que la sábana parezca otro horizonte».",
      "Elisa camina desnuda con la sábana abierta y yo la sigo con la cámara. En la foto, la tela corta el cielo y su sombra cruza el suelo en diagonal.",
    ],
    earlierPractice: [
      { missingWord: "salar", choices: ["pasillo", "mercado", "salar"] },
      { missingWord: "viento", choices: ["reloj", "viento", "techo"] },
      { missingWord: "horizonte", choices: ["horizonte", "semáforo", "calendario"] },
    ],
    missingWord: "sombra", choices: ["orilla", "brisa", "sombra"],
  },
  {
    id: 'uninvited-cat', target: 'es', language: 'Spanish', title: "El gato da la señal",
    study: { level: 'B2', title: "Two separate crossings at the door", file: 'uninvited-cat-study.webp' },
    pages: [
      "Julia y yo llevábamos diez minutos encuadrando la puerta roja de su pasillo. Cuando se juntan dos fotógrafos, hasta una puerta termina teniendo un lado bueno.",
      "Justo cuando quedamos conformes, el gato se instaló en el umbral. Chasqueé los dedos para que viniera. Me miró con la paciencia que se le tiene a un principiante.",
      "«Sacame una foto desnuda, de espaldas», dijo Julia desde la puerta. «El gato da la señal». Le pregunté si al menos podía mirarla mientras esperábamos. «Para eso te invité».",
      "El gato terminó cruzando por delante de la cámara. Julia, desnuda junto a la puerta, volvió la cabeza y yo hice la foto. «¿Quién dirigió a quién?», me preguntó después.",
    ],
    earlierPractice: [
      { missingWord: "encuadrando", choices: ["desmontando", "encuadrando", "barnizando"] },
      { missingWord: "umbral", choices: ["umbral", "tejado", "respaldo"] },
      { missingWord: "señal", choices: ["hora", "cuenta", "señal"] },
    ],
    missingWord: "cruzando", choices: ["roncando", "cruzando", "durmiendo"],
  },
  {
    id: 'window-chair', target: 'de', language: 'German', title: "Der Hocker am Fenster",
    study: { level: 'A1', title: "Window cinematic study", file: 'window-chair-study.webp' },
    pages: [
      "Hallo!",
      "Ein Hocker.",
      "Hier, bitte.",
      "Das Licht ist gut.",
    ],
    earlierPractice: [
      { missingWord: "Hallo", choices: ["Hallo", "Tschüss", "Danke"] },
      { missingWord: "Hocker", choices: ["Schrank", "Spiegel", "Hocker"] },
      { missingWord: "Hier", choices: ["Später", "Hier", "Morgen"] },
    ],
    missingWord: "Licht", choices: ["Licht", "Wasser", "Essen"],
  },
  {
    id: 'last-ball', target: 'de', language: 'German', title: "Bevor die Kugel rollt",
    study: { level: 'B1', title: "The line before the ball moves", file: 'last-ball-study.webp' },
    pages: [
      "Im leeren Billardsaal legt Pia die weiße Kugel dicht an die Bande. »Komm mal auf meine Seite«, sagt sie zu mir.",
      "Das Queue gleitet zwischen Daumen und Zeigefinger. »Wenn du wartest, bis die Kugel rollt, bist du zu spät.«",
      "»Für das Foto spiele ich nackt«, sagt Pia. »Stell auf meine linke Hand scharf. Die bleibt auf dem Tisch.«",
      "Nackt beugt sie sich über das grüne Tuch, die linke Hand flach auf dem Tisch. Ich drücke ab. Vor der Spitze liegt die weiße Kugel noch still.",
    ],
    earlierPractice: [
      { missingWord: "Kugel", choices: ["Kreide", "Lampe", "Kugel"] },
      { missingWord: "rollt", choices: ["klingelt", "rollt", "blinkt"] },
      { missingWord: "Hand", choices: ["Hand", "Schulter", "Hüfte"] },
    ],
    missingWord: "still", choices: ["wach", "offen", "still"],
  },
  {
    id: 'brass-echo', target: 'de', language: 'German', title: "Der stumme Gong",
    study: { level: 'B2', title: "Brass arc: matched BAL pilot", file: 'brass-echo-study.webp' },
    pages: [
      "Als Maren im dunklen Probenraum den Filzschlägel hebt, ziehe ich unwillkürlich die Schultern hoch. Sie bemerkt es und grinst.",
      "Ich warte auf den Schlag, doch Maren legt den Schlägel auf den Boden. Über das Messing wandert ein Streifen Licht, als wäre doch etwas in Schwingung geraten.",
      "»Weißt du noch, wie still es nach dem letzten Ton wird?«, fragt sie und setzt sich vor den Gong. »Davon hätte ich gern ein Foto. Ich möchte nackt dafür sitzen.«",
      "Nackt sitzt sie im Profil vor der goldenen Scheibe, die Arme locker um die angezogenen Knie. Als ich die Kamera senke, ertappe ich mich dabei, wie ich dem Klang eines Tons nachlausche, den sie nie gespielt hat.",
    ],
    earlierPractice: [
      { missingWord: "Schultern", choices: ["Ärmel", "Schultern", "Fersen"] },
      { missingWord: "Schlägel", choices: ["Schlägel", "Vorhang", "Hocker"] },
      { missingWord: "Ton", choices: ["Bus", "Gast", "Ton"] },
    ],
    missingWord: "Knie", choices: ["Schuhe", "Knie", "Ohren"],
  },
  {
    id: 'paper-lamp', target: 'ru', language: 'Russian', title: "Бумажная лампа",
    study: { level: 'A1', title: "Paper lamps beyond the workbench", file: 'paper-lamp-study.webp' },
    pages: [
      "Здравствуйте.",
      "Это лампа.",
      "Вот здесь.",
      "Свет мягкий.",
    ],
    earlierPractice: [
      { missingWord: "Здравствуйте", choices: ["Здравствуйте", "До свидания", "Спасибо"] },
      { missingWord: "лампа", choices: ["свеча", "кисть", "лампа"] },
      { missingWord: "здесь", choices: ["снаружи", "здесь", "там"] },
    ],
    missingWord: "мягкий", choices: ["мягкий", "резкий", "холодный"],
  },
  {
    id: 'leaf-bed', target: 'ru', language: 'Russian', title: "Осенние листья",
    study: { level: 'A2', title: "A warm curve among broken leaves", file: 'leaf-bed-study.webp' },
    pages: [
      "В саду под ногами жёлтые листья. Алиса поднимает один красный лист.",
      "Я поднимаю камеру над головой. Пробую снимать прямо сверху.",
      "Алиса раскладывает листья. «Я лягу здесь без одежды. Сними меня так, чтобы и мои рыжие волосы были видны».",
      "На снимке Алиса лежит на боку без одежды. Её рыжие волосы рассыпались по осенним листьям.",
    ],
    earlierPractice: [
      { missingWord: "красный", choices: ["зелёный", "белый", "красный"] },
      { missingWord: "сверху", choices: ["сбоку", "сверху", "снизу"] },
      { missingWord: "волосы", choices: ["волосы", "ботинки", "рукава"] },
    ],
    missingWord: "боку", choices: ["спине", "животе", "боку"],
  },
  {
    id: 'one-count', target: 'ru', language: 'Russian', title: "За миг до «раз»",
    study: { level: 'B2', title: "A long line held above the lilac floor", file: 'one-count-study.webp' },
    pages: [
      "У станка Ирина считает вслух, а я жду, когда можно будет нажать на спуск. На «раз» она замирает.",
      "Она снова ловит равновесие на одной ноге. Я нажимаю на спуск и по её улыбке понимаю, что опоздал на полсчёта.",
      "«А теперь сними меня обнажённой, — предлагает Ирина. — Слушай паузу перед счётом. Дождёшься моего „раз“ — снова опоздаешь».",
      "В кадре обнажённая Ирина наклонилась вперёд, подняла ногу назад и одной рукой держится за станок. Её «раз» я услышал только после щелчка затвора.",
    ],
    earlierPractice: [
      { missingWord: "вслух", choices: ["шёпотом", "вслух", "про себя"] },
      { missingWord: "опоздал", choices: ["опоздал", "поторопился", "отвлёкся"] },
      { missingWord: "паузу", choices: ["фразу", "команду", "паузу"] },
    ],
    missingWord: "после", choices: ["вместо", "после", "до"],
  },
  {
    id: 'red-mask', target: 'fr', language: 'French', title: "Le fruit rouge",
    study: { level: 'A1', title: "The space between face and mask", file: 'red-mask-study.webp' },
    pages: [
      "Bonjour !",
      "Un fruit rouge.",
      "Ici, s’il te plaît.",
      "Comme ça ?",
    ],
    earlierPractice: [
      { missingWord: "Bonjour", choices: ["Bonjour", "Adieu", "Merci"] },
      { missingWord: "fruit", choices: ["livre", "sac", "fruit"] },
      { missingWord: "Ici", choices: ["Dehors", "Ici", "Demain"] },
    ],
    missingWord: "ça", choices: ["ça", "hier", "toi"],
  },
  {
    id: 'bike-bell', target: 'fr', language: 'French', title: "Un coup de sonnette",
    study: { level: 'A2', title: "A moving body holds inside the blurred road", file: 'bike-bell-study.webp' },
    pages: [
      "Léa pousse son vélo jusqu’au mur de briques rouges. Je l’attends là avec mon appareil photo.",
      "Elle me montre un trait blanc au bord de la route. Pendant que je règle mon appareil, elle donne un coup de sonnette.",
      "« La route est fermée. Je veux rouler nue pour la photo. Attends-moi près du trait. »",
      "Un coup de sonnette ! Léa passe devant moi, nue sur son vélo. Sur la photo, les briques forment de longues lignes rouges.",
    ],
    earlierPractice: [
      { missingWord: "vélo", choices: ["bus", "train", "vélo"] },
      { missingWord: "sonnette", choices: ["klaxon", "sonnette", "sifflet"] },
      { missingWord: "trait", choices: ["trait", "pont", "banc"] },
    ],
    missingWord: "briques", choices: ["roues", "lampes", "briques"],
  },
  {
    id: 'red-rail', target: 'fr', language: 'French', title: "Sur le palier",
    study: { level: 'B1', title: "A small pause inside the turning stair", file: 'red-rail-study.webp' },
    pages: [
      "Maud m’attend sur le palier. « Monte d’un étage avec ton appareil. Je veux te montrer quelque chose. »",
      "Je me penche un peu. D’ici, je vois enfin comment la rampe rouge tourne autour du vide, comme le trait que Maud dessine du doigt.",
      "Elle pose le pied sur une marche. « C’est ici que je veux poser nue. Si je garde la main sur la rampe, tu la vois encore ? »",
      "Sur la photo prise d’en haut, Maud se tient nue dans la courbe de l’escalier blanc. Je suis la rampe rouge du regard jusqu’à sa main.",
    ],
    earlierPractice: [
      { missingWord: "étage", choices: ["kilomètre", "étage", "mois"] },
      { missingWord: "rampe", choices: ["rampe", "porte", "lampe"] },
      { missingWord: "main", choices: ["robe", "joue", "main"] },
    ],
    missingWord: "blanc", choices: ["noir", "blanc", "vert"],
  },
]
