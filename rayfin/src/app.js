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

const grid = document.querySelector("#calendarGrid");
const dialog = document.querySelector("#dayDialog");
const progressTrack = document.querySelector(".progress-track");
const completeButton = document.querySelector("#completeButton");
const storageNotice = document.querySelector("#storageNotice");
const progressKey = "hjernero-calendar-completed-v1";
let completedDays = new Set();
let activeDay = null;
let canSaveProgress = true;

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
  storageNotice.textContent = canSaveProgress ? "" : "Din browser tillader ikke lokal lagring, så fremdriften gemmes ikke efter besøget.";
}

function renderProgress() {
  const count = completedDays.size;
  const percent = Math.round((count / days.length) * 100);
  document.querySelector("#progressLabel").textContent = `${count} af 24 pauser prøvet`;
  document.querySelector("#progressPercent").textContent = `${percent}%`;
  document.querySelector("#progressFill").style.width = `${percent}%`;
  progressTrack.setAttribute("aria-valuenow", String(count));
}

function renderCalendar() {
  const today = new Date();
  const isDecember = today.getMonth() === 11;

  days.forEach((day, index) => {
    const number = index + 1;
    const button = document.createElement("button");
    const numberLabel = document.createElement("span");
    const icon = document.createElement("span");
    const title = document.createElement("span");
    const done = document.createElement("span");
    const isToday = isDecember && today.getDate() === number;

    button.type = "button";
    button.className = "door";
    button.setAttribute("aria-label", `Låge ${number}: ${day.title}${completedDays.has(number) ? ", prøvet" : ""}${isToday ? ", i dag" : ""}`);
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
    done.textContent = completedDays.has(number) ? "✓" : (isToday ? "I DAG" : "");
    button.append(numberLabel, icon, title, done);
    button.addEventListener("click", () => openDay(number));
    grid.append(button);
  });
}

function openDay(dayNumber) {
  const day = days[dayNumber - 1];
  activeDay = dayNumber;
  document.querySelector("#dialogIcon").textContent = day.icon;
  document.querySelector("#dialogDay").textContent = `Låge ${String(dayNumber).padStart(2, "0")} · 1.–24. december`;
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
  completeButton.textContent = isComplete ? "✓  Den her pause har jeg prøvet" : "Markér som prøvet";
  completeButton.classList.toggle("is-complete", isComplete);
  storageNotice.hidden = canSaveProgress;
  storageNotice.textContent = canSaveProgress ? "" : "Din browser tillader ikke lokal lagring, så fremdriften gemmes ikke efter besøget.";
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
loadProgress();
renderCalendar();
renderProgress();
