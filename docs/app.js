const days = [
  {
    title: "Læg mærke til tanken",
    category: "Tanker med lidt afstand",
    icon: "☁️",
    tip: "En tanke kan føles som en besked, men den er ikke altid et faktum. Bare det at opdage tanken kan give en lille smule luft.",
    exercise: "Når en tanke dukker op, så prøv at sige: “Jeg lægger mærke til, at jeg tænker …” Afslut sætningen uden at skulle løse noget.",
    picture: "Se på en sky i et halvt minut. Giv den et navn, og lad den drive videre."
  },
  {
    title: "Dit lille kontrolkort",
    category: "Fra bekymring til næste skridt",
    icon: "🧭",
    tip: "Nogle ting kan du påvirke, andre kan du ikke styre alene. At skelne mellem dem kan gøre næste skridt tydeligere.",
    exercise: "Tænk på én ting, der fylder. Spørg: “Hvad er én lille ting, jeg faktisk kan gøre ved det i dag?” Skriv den ned — eller lad resten vente.",
    picture: "Tegn en lille cirkel om det, du kan påvirke, og lad resten stå udenfor."
  },
  {
    title: "Et roligt åndedrag",
    category: "En pause i kroppen",
    icon: "🌬️",
    tip: "Du behøver ikke ændre på vejrtrækningen. Læg blot mærke til den, som den er lige nu.",
    exercise: "Sæt begge fødder i gulvet. Mærk tre rolige udåndinger, uden at presse eller tælle. Stop hvis det føles ubehageligt.",
    music: "Weightless — Marconi Union"
  },
  {
    title: "Bekymrings-postkassen",
    category: "Parkér tankemylderet",
    icon: "📮",
    tip: "En bekymring bliver ikke nødvendigvis væk af at blive tænkt på igen og igen. Nogle gange kan den få en aftale i stedet.",
    exercise: "Skriv bekymringen på en seddel, og læg den i en skuffe. Vælg et bestemt tidspunkt senere, hvis du vil kigge på den.",
    picture: "Forestil dig en lille postkasse. Du må lægge tanken dér og hente den senere — eller lade den ligge."
  },
  {
    title: "Skift fra problem til mulighed",
    category: "Et venligere næste skridt",
    icon: "🌱",
    tip: "Når vi taler om det, der ikke virker, kan næste mulighed blive svær at få øje på. Et lille løsningsspørgsmål kan åbne en dør.",
    exercise: "Byt “Det hele går galt” ud med “Hvad ville gøre de næste ti minutter en anelse lettere?” Find ét svar.",
    picture: "Tegn et lille frø ved siden af en udfordring. Hvilken første handling kunne hjælpe det med at spire?"
  },
  {
    title: "Sansesafari",
    category: "Tilbage til lige her",
    icon: "🔎",
    tip: "Opmærksomheden kan få en pause fra tankerne ved at lande på noget helt konkret omkring dig.",
    exercise: "Find 3 ting, du kan se, 2 lyde, du kan høre, og 1 sted, hvor kroppen hviler mod noget.",
    music: "Gymnopédie No. 1 — Erik Satie"
  },
  {
    title: "Giv skuldrene fri",
    category: "En pause i kroppen",
    icon: "🧣",
    tip: "Kroppen må gerne være med i pausen. Bevægelse behøver ikke være træning for at tælle.",
    exercise: "Løft skuldrene blidt op mod ørerne, og lad dem falde igen. Rul dem langsomt én gang frem og én gang tilbage.",
    picture: "Forestil dig, at skuldrene tager et varmt tørklæde af for et øjeblik."
  },
  {
    title: "En ting ad gangen",
    category: "Mindre mental støj",
    icon: "🧩",
    tip: "Når mange ting kalder på én gang, kan hjernen komme til at holde dem alle åbne. Vælg én lille brik at tage først.",
    exercise: "Skriv tre ting, der fylder. Sæt en stjerne ved den mindste næste handling — ikke den vigtigste for hele livet.",
    picture: "Tegn en enkelt puslespilsbrik. Den behøver ikke være hele billedet."
  },
  {
    title: "Et minuts vinduespause",
    category: "Ro med blikket",
    icon: "🪟",
    tip: "Et blødt blik ud i omgivelserne kan være en lille afbrydelse af skærm og fokus.",
    exercise: "Kig ud ad et vindue eller på et sted lidt længere væk. Find tre farver og lad blikket hvile, uden at lede efter noget bestemt.",
    music: "Nuvole Bianche — Ludovico Einaudi"
  },
  {
    title: "Hvad ville du sige til en ven?",
    category: "Tal venligt til dig selv",
    icon: "💌",
    tip: "Vi kan ofte møde andre med mere tålmodighed end os selv. Prøv at låne din egen venlighed tilbage.",
    exercise: "Tænk på noget, du bebrejder dig selv. Skriv én sætning til dig selv, som du ville skrive til en god ven i samme situation.",
    picture: "Tegn et lille hjerte på en seddel. Læg det et sted, du ser i morgen."
  },
  {
    title: "Lyt til rummet",
    category: "Tilbage til lige her",
    icon: "🎧",
    tip: "Du behøver ikke finde stilhed. Du kan bare lade lydene være der, uden at gøre dem til en opgave.",
    exercise: "Luk øjnene, hvis det føles rart, og lyt efter én lyd tæt på og én længere væk. Hold øjnene åbne, hvis det passer bedre.",
    music: "Clair de Lune — Claude Debussy"
  },
  {
    title: "Den venlige grænse",
    category: "Mindre mental støj",
    icon: "🚪",
    tip: "Et nej eller et “ikke lige nu” kan være en måde at skabe plads til det, der allerede er vigtigt.",
    exercise: "Find én lille ting, du kan udsætte, forenkle eller bede om hjælp til. Øv sætningen: “Jeg vender tilbage til det i morgen.”",
    picture: "Tegn en dør på klem. Hvad vil du gerne invitere ind — og hvad må vente udenfor?"
  },
  {
    title: "Ryst dagen af",
    category: "En pause i kroppen",
    icon: "✨",
    tip: "En lille bevægelse kan markere et skift mellem opgaver eller mellem arbejde og fritid.",
    exercise: "Rejs dig, hvis du har lyst. Ryst hænderne blidt i ti sekunder, og mærk så fødderne mod gulvet.",
    picture: "Forestil dig, at dagens små støvfnug drysser af som sne."
  },
  {
    title: "Tanker på papir",
    category: "Parkér tankemylderet",
    icon: "✍️",
    tip: "At få tankerne ud af hovedet og ned på papir kan gøre dem nemmere at se på — uden at du behøver finde løsningen med det samme.",
    exercise: "Sæt en timer på to minutter og skriv alt, der fylder. Stop, når tiden er gået. Du bestemmer selv, om papiret skal gemmes.",
    music: "River Flows in You — Yiruma"
  },
  {
    title: "Find din næste lille handling",
    category: "Fra bekymring til næste skridt",
    icon: "👣",
    tip: "Du behøver ikke kunne se hele vejen frem. Et lille, realistisk skridt er også en retning.",
    exercise: "Vælg en ting, du har udskudt. Gør kun den første handling: Find dokumentet, skriv overskriften, eller send ét spørgsmål.",
    picture: "Tegn ét fodspor. Det er dagens distance."
  },
  {
    title: "Giv pausen et navn",
    category: "En pause i kroppen",
    icon: "🍵",
    tip: "En lille overgangs-ritual kan minde dig om, at du ikke behøver gå direkte fra det ene til det næste.",
    exercise: "Lav en kop te, stræk benene, eller kig ud i luften. Sig stille: “Nu holder jeg en kort pause.”",
    music: "Have Yourself a Merry Little Christmas — Judy Garland"
  },
  {
    title: "Bekymring eller plan?",
    category: "Fra bekymring til næste skridt",
    icon: "🗺️",
    tip: "En bekymring spørger ofte “hvad nu hvis?”. En plan peger på noget konkret, du kan gøre. Du må gerne skifte spor.",
    exercise: "Skriv bekymringen som et spørgsmål. Tilføj derefter: “Hvis det sker, kan jeg …” Notér ét muligt svar og læg resten væk.",
    picture: "Tegn en lille vej fra “hvad nu hvis?” til “hvis det sker, så …”."
  },
  {
    title: "Se efter det, der allerede hjælper",
    category: "Et venligere perspektiv",
    icon: "🕯️",
    tip: "Det svære kan fylde meget, uden at det er det eneste, der findes. At lægge mærke til en lille støtte er ikke det samme som at fornægte problemer.",
    exercise: "Nævn én ting, der gør dagen en smule lettere: en person, en vane, et sted eller noget, du allerede har klaret.",
    music: "Holocene — Bon Iver"
  },
  {
    title: "Gør én ting langsommere",
    category: "Ro med sanserne",
    icon: "🍊",
    tip: "Et velkendt øjeblik kan blive en pause, når du giver det lidt mere opmærksomhed.",
    exercise: "Spis eller drik noget i tre langsomme bidder eller slurke. Læg mærke til temperatur, smag og tekstur.",
    picture: "Find en ting med en interessant overflade. Se på mønstret, som om du aldrig har set det før."
  },
  {
    title: "Et lille energitjek",
    category: "Lyt til dig selv",
    icon: "🔋",
    tip: "Energi svinger. Du behøver ikke presse dig selv til at føle dig anderledes for at tage hensyn til, hvordan du har det.",
    exercise: "Spørg dig selv: “Hvad ville være omsorgsfuldt lige nu — mere ro, lidt bevægelse, vand eller kontakt?” Vælg det, der er muligt.",
    music: "Spiegel im Spiegel — Arvo Pärt"
  },
  {
    title: "Spørg nysgerrigt",
    category: "Et venligere perspektiv",
    icon: "💭",
    tip: "Et spørgsmål kan åbne for flere muligheder end en hård dom over dig selv eller andre.",
    exercise: "Skift “Hvorfor kan jeg aldrig …?” ud med “Hvad gør det svært lige nu, og hvad kunne hjælpe lidt?”",
    picture: "Tegn et spørgsmålstegn som en lille snirklet sti — ikke som en fejl."
  },
  {
    title: "Luk én mental fane",
    category: "Mindre mental støj",
    icon: "🗂️",
    tip: "Ikke alt behøver blive færdigt i dag. At beslutte, hvad der må vente, er også en beslutning.",
    exercise: "Vælg én åben opgave. Skriv dens næste skridt og hvornår du vil vende tilbage. Luk så fanen — helt bogstaveligt eller i tankerne.",
    music: "The Heart Asks Pleasure First — Michael Nyman"
  },
  {
    title: "Send lidt god energi videre",
    category: "Ro sammen",
    icon: "📨",
    tip: "Stemninger påvirker hinanden. En lille venlig handling kan gøre samtalen eller rummet rarere for flere.",
    exercise: "Send en kort besked med tak, anerkendelse eller et ærligt “hvordan går det?”. Du behøver ikke løse noget for den anden.",
    picture: "Tegn en lille stjerne til en, der gjorde din dag en anelse lettere."
  },
  {
    title: "Din egen ro-opskrift",
    category: "Tag det med videre",
    icon: "🌟",
    tip: "Du har nu prøvet flere små måder at holde pause på. Gem kun det, der faktisk passede til dig — resten må gerne blive her.",
    exercise: "Vælg én øvelse fra kalenderen, du vil tage med dig. Skriv den på en seddel eller sig den højt. Det er din opskrift, ikke en regel.",
    music: "Merry Christmas, Mr. Lawrence — Ryuichi Sakamoto"
  }
];

const englishDays = [
  {
    title: "Notice the thought",
    category: "Creating a little distance",
    tip: "A thought can feel like a message, but it isn't always a fact. Simply noticing the thought can create a little breathing room.",
    exercise: "When a thought shows up, try saying: “I notice that I'm thinking …” Finish the sentence without having to solve anything.",
    picture: "Watch a cloud for half a minute. Give it a name, then let it drift by."
  },
  {
    title: "Your little circle of control",
    category: "From worry to a next step",
    tip: "Some things are within your influence; others aren't yours to control alone. Telling the difference can make the next step clearer.",
    exercise: "Think of one thing that's on your mind. Ask: “What's one small thing I can actually do about this today?” Write it down, or let the rest wait.",
    picture: "Draw a small circle around what you can influence, and leave the rest outside it."
  },
  {
    title: "A calm breath",
    category: "A pause for your body",
    tip: "You don't need to change your breathing. Just notice it as it is right now.",
    exercise: "Put both feet on the floor. Notice three easy exhales without forcing or counting. Stop if it feels uncomfortable.",
    music: "Weightless — Marconi Union"
  },
  {
    title: "The worry mailbox",
    category: "Park the racing thoughts",
    tip: "Going over a worry again and again doesn't necessarily make it go away. Sometimes you can make an appointment with it instead.",
    exercise: "Write the worry on a note and put it in a drawer. If you like, choose a specific time to look at it later.",
    picture: "Imagine a little mailbox. You can put the thought there and pick it up later — or leave it there."
  },
  {
    title: "From problem to possibility",
    category: "A kinder next step",
    tip: "When we focus on what's not working, it can be hard to spot what might help. One small solution-focused question can open a door.",
    exercise: "Swap “Everything is going wrong” for “What would make the next ten minutes a little easier?” Find one answer.",
    picture: "Draw a tiny seed beside a challenge. What's the first thing that could help it grow?"
  },
  {
    title: "Sensory safari",
    category: "Back to right here",
    tip: "Your attention can take a break from thoughts by landing on something concrete around you.",
    exercise: "Find 3 things you can see, 2 sounds you can hear, and 1 place where your body is resting against something.",
    music: "Gymnopédie No. 1 — Erik Satie"
  },
  {
    title: "Give your shoulders a break",
    category: "A pause for your body",
    tip: "Your body can be part of the pause. Movement doesn't have to be a workout to count.",
    exercise: "Gently lift your shoulders towards your ears, then let them drop. Slowly roll them once forwards and once backwards.",
    picture: "Imagine taking a warm scarf off your shoulders for a moment."
  },
  {
    title: "One thing at a time",
    category: "Less mental noise",
    tip: "When many things call for your attention at once, your brain can end up holding them all open. Choose one small piece to start with.",
    exercise: "Write down three things on your mind. Star the smallest next action — not the most important thing in your whole life.",
    picture: "Draw one little puzzle piece. It doesn't have to be the whole picture."
  },
  {
    title: "A one-minute window break",
    category: "Rest your eyes",
    tip: "Gently looking at something around you can be a small break from screens and focus.",
    exercise: "Look out a window or at something farther away. Find three colours and let your eyes rest without searching for anything in particular.",
    music: "Nuvole Bianche — Ludovico Einaudi"
  },
  {
    title: "What would you say to a friend?",
    category: "Speak kindly to yourself",
    tip: "We can often be more patient with other people than with ourselves. Try offering some of your own kindness back to yourself.",
    exercise: "Think of something you blame yourself for. Write one sentence to yourself as you would to a good friend in the same situation.",
    picture: "Draw a little heart on a note and put it somewhere you'll see tomorrow."
  },
  {
    title: "Listen to the room",
    category: "Back to right here",
    tip: "You don't have to find silence. Just let the sounds be there without turning them into a task.",
    exercise: "Close your eyes if that feels comfortable, and listen for one nearby sound and one farther away. Keep your eyes open if that suits you better.",
    music: "Clair de Lune — Claude Debussy"
  },
  {
    title: "The kind boundary",
    category: "Less mental noise",
    tip: "Saying no or “not right now” can make room for the things that already matter.",
    exercise: "Find one small thing you can postpone, simplify, or ask for help with. Practise saying: “I'll come back to this tomorrow.”",
    picture: "Draw a door left ajar. What would you like to invite in — and what can wait outside?"
  },
  {
    title: "Shake off the day",
    category: "A pause for your body",
    tip: "A little movement can mark the shift between tasks, or between work and free time.",
    exercise: "Stand up if you'd like. Gently shake your hands for ten seconds, then notice your feet on the floor.",
    picture: "Imagine the day's little bits of dust falling away like snow."
  },
  {
    title: "Thoughts on paper",
    category: "Park the racing thoughts",
    tip: "Getting thoughts out of your head and onto paper can make them easier to look at — without having to find a solution right away.",
    exercise: "Set a timer for two minutes and write down everything on your mind. Stop when time is up. It's up to you whether to keep the paper.",
    music: "River Flows in You — Yiruma"
  },
  {
    title: "Find your next small action",
    category: "From worry to a next step",
    tip: "You don't need to see the whole way ahead. One small, realistic step is a direction too.",
    exercise: "Choose something you've been putting off. Do only the first action: find the document, write the heading, or send one question.",
    picture: "Draw one footprint. That's today's distance."
  },
  {
    title: "Give your pause a name",
    category: "A pause for your body",
    tip: "A small transition ritual can remind you that you don't have to move straight from one thing to the next.",
    exercise: "Make a cup of tea, stretch your legs, or gaze into the distance. Quietly say: “I'm taking a short break now.”",
    music: "Have Yourself a Merry Little Christmas — Judy Garland"
  },
  {
    title: "Worry or a plan?",
    category: "From worry to a next step",
    tip: "A worry often asks “what if?”. A plan points to something concrete you can do. You can switch tracks.",
    exercise: "Write your worry as a question. Then add: “If that happens, I can …” Note one possible answer and set the rest aside.",
    picture: "Draw a little path from “what if?” to “if it happens, then …”."
  },
  {
    title: "Notice what's already helping",
    category: "A kinder perspective",
    tip: "The hard things can take up a lot of space without being the only things that exist. Noticing a small source of support doesn't mean denying problems.",
    exercise: "Name one thing that makes today a little easier: a person, a habit, a place, or something you've already managed.",
    music: "Holocene — Bon Iver"
  },
  {
    title: "Slow one thing down",
    category: "Calm through the senses",
    tip: "A familiar moment can become a pause when you give it a little more attention.",
    exercise: "Eat or drink something in three slow bites or sips. Notice the temperature, flavour, and texture.",
    picture: "Find something with an interesting surface. Look at its pattern as if you've never seen it before."
  },
  {
    title: "A little energy check-in",
    category: "Listen to yourself",
    tip: "Energy comes and goes. You don't have to force yourself to feel differently in order to care for how you're doing.",
    exercise: "Ask yourself: “What would feel caring right now — more quiet, a little movement, water, or connection?” Choose what's possible.",
    music: "Spiegel im Spiegel — Arvo Pärt"
  },
  {
    title: "Ask with curiosity",
    category: "A kinder perspective",
    tip: "A question can open up more possibilities than a harsh judgement of yourself or someone else.",
    exercise: "Change “Why can I never …?” to “What's making this hard right now, and what might help a little?”",
    picture: "Draw a question mark as a winding little path — not as a mistake."
  },
  {
    title: "Close one mental tab",
    category: "Less mental noise",
    tip: "Not everything has to be finished today. Deciding what can wait is a decision too.",
    exercise: "Choose one open task. Write down its next step and when you'll return to it. Then close the tab — literally or in your mind.",
    music: "The Heart Asks Pleasure First — Michael Nyman"
  },
  {
    title: "Pass on a little kindness",
    category: "Calm together",
    tip: "Moods affect one another. A small kind gesture can make a conversation or a room feel better for more people.",
    exercise: "Send a short message with thanks, appreciation, or an honest “How are you?”. You don't have to solve anything for the other person.",
    picture: "Draw a little star for someone who made your day a bit easier."
  },
  {
    title: "Your own calm recipe",
    category: "Take it with you",
    tip: "You've now tried several small ways to pause. Keep only what worked for you — the rest can stay here.",
    exercise: "Choose one exercise from the calendar to take with you. Write it on a note or say it out loud. It's your recipe, not a rule.",
    music: "Merry Christmas, Mr. Lawrence — Ryuichi Sakamoto"
  }
];

const interfaceText = {
  da: {
    pageTitle: "HjerneRO · 24 små pauser",
    metaDescription: "24 små, venlige pauser til mere HjerneRO i december.",
    wordmarkAria: "HjerneRO julekalender, forsiden",
    navActionsAria: "Sprog og navigation",
    navAbout: "Om kalenderen",
    languageButton: "English",
    languageButtonAria: "Skift sprog til engelsk",
    heroEyebrow: "En venlig decemberpause",
    heroLineOne: "Lidt mere",
    heroHighlight: "ro",
    heroLineTwo: "mellem tankerne.",
    heroIntro: "24 små låger med HjerneRO-inspirerede idéer. Vælg én, der passer til dig i dag — det tager kun et øjeblik.",
    welcomeNote: "Ingen præstation, ingen perfekt jul. Bare et lille pusterum, når du har lyst.",
    artCaption: "find dit lille åndehul",
    calendarEyebrow: "Din lille pausekalender",
    calendarHeading: "Åbn en låge",
    progressAria: "Pauser prøvet",
    calendarHint: "Alle låger er åbne — vælg frit, spring rundt, og kom tilbage når som helst.",
    calendarGridAria: "Julekalenderens 24 låger",
    closingHeading: "Små skridt tæller også",
    closingBody: "Mindcamp beskriver HjerneRO som redskaber til færre bekymringer, mindre tankemylder og mere fokus på det, du kan påvirke. Kalenderens øvelser er selvstændige, generelle forslag — ikke gengivelse af kursusmateriale eller behandling. Hvis noget ikke føles rart, så stop eller vælg en anden pause.",
    backToDoors: "Til lågerne ↑",
    sourcesHeading: "Læs mere",
    sourceMindcamp: "Mindcamp · offentligt om HjerneRO",
    sourceCourse: "HjerneRO-forløbet · Mindcamp (login kan kræves)",
    sourceNhs: "NHS · breathing exercises for stress",
    sourceWho: "WHO · Doing What Matters in Times of Stress",
    footerUnofficial: "En uofficiel, HjerneRO-inspireret kalender",
    footerDisclaimer: "Generel inspiration — ikke behandling eller rådgivning · Fremdrift gemmes lokalt",
    closeDoorAria: "Luk lågen",
    practiceLabel: "Din lille øvelse",
    musicLabel: "Hvis du har lyst til et lydspor",
    progressLabel: (count) => `${count} af 24 pauser prøvet`,
    doorLabel: (number, title, complete, today) => `Låge ${number}: ${title}${complete ? ", prøvet" : ""}${today ? ", i dag" : ""}`,
    todayLabel: "I DAG",
    dialogDay: (number) => `Låge ${number} · 1.–24. december`,
    completeButton: "Markér som prøvet",
    completedButton: "✓  Den her pause har jeg prøvet",
    storageWarning: "Din browser tillader ikke lokal lagring, så fremdriften gemmes ikke efter besøget."
  },
  en: {
    pageTitle: "HjerneRO · 24 small pauses",
    metaDescription: "24 gentle pauses for a little more calm in December.",
    wordmarkAria: "HjerneRO Christmas calendar, home",
    navActionsAria: "Language and navigation",
    navAbout: "About this calendar",
    languageButton: "Dansk",
    languageButtonAria: "Switch language to Danish",
    heroEyebrow: "A kind December pause",
    heroLineOne: "A little more",
    heroHighlight: "calm",
    heroLineTwo: "between your thoughts.",
    heroIntro: "24 little doors with HjerneRO-inspired ideas. Choose one that feels right today — it only takes a moment.",
    welcomeNote: "No pressure, no perfect Christmas. Just a little breathing space whenever you feel like it.",
    artCaption: "find your little breathing space",
    calendarEyebrow: "Your little pause calendar",
    calendarHeading: "Open a door",
    progressAria: "Pauses tried",
    calendarHint: "All doors are open — choose freely, jump around, and come back whenever you like.",
    calendarGridAria: "The 24 doors of the calendar",
    closingHeading: "Small steps count, too",
    closingBody: "Mindcamp describes HjerneRO as tools for fewer worries, less overthinking, and more focus on what you can influence. The calendar's exercises are independent, general suggestions — not course material or treatment. If something doesn't feel right, stop or choose another pause.",
    backToDoors: "Back to the doors ↑",
    sourcesHeading: "Learn more",
    sourceMindcamp: "Mindcamp · public information about HjerneRO",
    sourceCourse: "The HjerneRO course · Mindcamp (login may be required)",
    sourceNhs: "NHS · breathing exercises for stress",
    sourceWho: "WHO · Doing What Matters in Times of Stress",
    footerUnofficial: "An unofficial, HjerneRO-inspired calendar",
    footerDisclaimer: "General inspiration — not treatment or advice · Progress is saved on this device",
    closeDoorAria: "Close door",
    practiceLabel: "A small exercise",
    musicLabel: "If you'd like a soundtrack",
    progressLabel: (count) => `${count} of 24 pauses tried`,
    doorLabel: (number, title, complete, today) => `Door ${number}: ${title}${complete ? ", tried" : ""}${today ? ", today" : ""}`,
    todayLabel: "TODAY",
    dialogDay: (number) => `Day ${number} · December 1–24`,
    completeButton: "Mark as tried",
    completedButton: "✓  I've tried this pause",
    storageWarning: "Your browser doesn't allow local storage, so progress won't be saved after you leave."
  }
};

if (englishDays.length !== days.length) {
  throw new Error("The English calendar must contain one entry for every day.");
}

const grid = document.querySelector("#calendarGrid");
const dialog = document.querySelector("#dayDialog");
const progressTrack = document.querySelector(".progress-track");
const completeButton = document.querySelector("#completeButton");
const storageNotice = document.querySelector("#storageNotice");
const progressKey = "hjernero-calendar-completed-v1";
let completedDays = new Set();
let activeDay = null;
let canSaveProgress = true;
let currentLanguage = "da";

function getCurrentDays() {
  return currentLanguage === "en" ? englishDays : days;
}

function applyLanguage() {
  const text = interfaceText[currentLanguage];
  document.documentElement.lang = currentLanguage;
  document.title = text.pageTitle;
  document.querySelector('meta[name="description"]').content = text.metaDescription;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const translation = text[element.dataset.i18n];
    if (typeof translation !== "string") {
      throw new Error(`Missing ${currentLanguage} translation: ${element.dataset.i18n}`);
    }
    element.textContent = translation;
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const translation = text[element.dataset.i18nAriaLabel];
    if (typeof translation !== "string") {
      throw new Error(`Missing ${currentLanguage} aria translation: ${element.dataset.i18nAriaLabel}`);
    }
    element.setAttribute("aria-label", translation);
  });
  document.querySelectorAll("[data-language-toggle]").forEach((button) => {
    button.textContent = text.languageButton;
    button.setAttribute("aria-label", text.languageButtonAria);
    button.lang = currentLanguage === "da" ? "en" : "da";
  });
}

function loadProgress() {
  try {
    const saved = window.localStorage.getItem(progressKey);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        completedDays = new Set(parsed.filter((day) => Number.isInteger(day) && day >= 1 && day <= days.length));
      }
    }
  } catch {
    canSaveProgress = false;
  }
}

function saveProgress() {
  try {
    window.localStorage.setItem(progressKey, JSON.stringify([...completedDays]));
    canSaveProgress = true;
  } catch {
    canSaveProgress = false;
  }
  storageNotice.hidden = canSaveProgress;
  storageNotice.textContent = canSaveProgress ? "" : interfaceText[currentLanguage].storageWarning;
}

function renderProgress() {
  const count = completedDays.size;
  const percent = Math.round((count / days.length) * 100);
  document.querySelector("#progressLabel").textContent = interfaceText[currentLanguage].progressLabel(count);
  document.querySelector("#progressPercent").textContent = `${percent}%`;
  document.querySelector("#progressFill").style.width = `${percent}%`;
  progressTrack.setAttribute("aria-valuenow", String(count));
}

function renderCalendar() {
  const today = new Date();
  const isDecember = today.getMonth() === 11;
  const text = interfaceText[currentLanguage];
  const currentDays = getCurrentDays();

  currentDays.forEach((day, index) => {
    const number = index + 1;
    const button = document.createElement("button");
    const numberLabel = document.createElement("span");
    const icon = document.createElement("span");
    const title = document.createElement("span");
    const done = document.createElement("span");
    const isToday = isDecember && today.getDate() === number;

    button.type = "button";
    button.className = "door";
    button.setAttribute("aria-label", text.doorLabel(number, day.title, completedDays.has(number), isToday));
    if (completedDays.has(number)) button.classList.add("is-complete");
    if (isToday) button.classList.add("is-today");
    numberLabel.className = "door-number";
    numberLabel.textContent = String(number).padStart(2, "0");
    icon.className = "door-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = day.icon;
    title.className = "door-title";
    title.textContent = day.title;
    done.className = "door-check";
    done.setAttribute("aria-hidden", "true");
    done.textContent = completedDays.has(number) ? "✓" : (isToday ? text.todayLabel : "");
    button.append(numberLabel, icon, title, done);
    button.addEventListener("click", () => openDay(number));
    grid.append(button);
  });
}

function openDay(dayNumber) {
  const day = getCurrentDays()[dayNumber - 1];
  const text = interfaceText[currentLanguage];
  activeDay = dayNumber;
  document.querySelector("#dialogIcon").textContent = day.icon;
  document.querySelector("#dialogDay").textContent = text.dialogDay(String(dayNumber).padStart(2, "0"));
  document.querySelector("#dialogCategory").textContent = day.category;
  document.querySelector("#dialogTitle").textContent = day.title;
  document.querySelector("#dialogTip").textContent = day.tip;
  document.querySelector("#dialogExercise").textContent = day.exercise;

  const musicLink = document.querySelector("#dialogMusic");
  if (day.music) {
    document.querySelector("#musicTitle").textContent = day.music;
    musicLink.href = `https://open.spotify.com/search/${encodeURIComponent(day.music)}`;
    musicLink.hidden = false;
  } else {
    musicLink.hidden = true;
    musicLink.removeAttribute("href");
  }

  const picturePrompt = document.querySelector("#dialogImage");
  if (day.picture) {
    picturePrompt.querySelector("p").textContent = day.picture;
    picturePrompt.hidden = false;
  } else {
    picturePrompt.hidden = true;
  }

  const isComplete = completedDays.has(dayNumber);
  completeButton.textContent = isComplete ? text.completedButton : text.completeButton;
  completeButton.classList.toggle("is-complete", isComplete);
  storageNotice.hidden = canSaveProgress;
  storageNotice.textContent = canSaveProgress ? "" : text.storageWarning;
  if (!dialog.open) dialog.showModal();
}

function toggleCompleted() {
  if (completedDays.has(activeDay)) {
    completedDays.delete(activeDay);
  } else {
    completedDays.add(activeDay);
  }
  saveProgress();
  renderProgress();
  grid.replaceChildren();
  renderCalendar();
  openDay(activeDay);
}

completeButton.addEventListener("click", toggleCompleted);
document.querySelectorAll("[data-language-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    currentLanguage = currentLanguage === "da" ? "en" : "da";
    applyLanguage();
    grid.replaceChildren();
    renderCalendar();
    renderProgress();
    if (activeDay !== null && dialog.open) openDay(activeDay);
  });
});
loadProgress();
applyLanguage();
renderCalendar();
renderProgress();
