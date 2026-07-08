// ---------- Spielerin ----------
const PLAYER = { name: "Jana", club: "EHC Chur" };

// ---------- Übungsdaten ----------
// level: 1 = Anfänger, 2 = Fortgeschritten, 3 = Profi
const LEVELS = {
  1: { label: "Anfänger", cls: "lvl-1" },
  2: { label: "Fortgeschritten", cls: "lvl-2" },
  3: { label: "Profi", cls: "lvl-3" }
};

const CATEGORIES = {
  stickhandling: {
    label: "Stickhandling",
    emoji: "🥅",
    subtitle: "Puckkontrolle, Führung und Handling verbessern",
    exercises: [
      { id: "sh1", title: "Acht-Führen (Figure 8)", dose: "2 x 2 Min", secs: 120, level: 1, desc: "Puck in einer liegenden Acht um beide Füsse führen. Blick nach vorne, nicht auf den Puck schauen." },
      { id: "sh2", title: "Vorhand-Rückhand-Wechsel", dose: "3 x 1 Min", secs: 60, level: 1, desc: "Puck so schnell wie möglich von Vorhand auf Rückhand wechseln, dabei die Handgelenke locker lassen." },
      { id: "sh3", title: "Toe Drag", dose: "3 x 10 pro Seite", secs: 90, level: 2, desc: "Puck mit der Schaufelspitze einziehen (Toe Drag) und sofort in die Gegenrichtung beschleunigen." },
      { id: "sh4", title: "Slalom durch Hindernisse", dose: "5 Durchgänge", secs: 120, level: 1, desc: "Flaschen oder Hütchen aufstellen und den Puck im Slalom eng an den Hindernissen vorbeiführen." },
      { id: "sh5", title: "Ein-Hand-Stickhandling", dose: "2 x 1 Min pro Hand", secs: 60, level: 2, desc: "Nur mit einer Hand am Stock den Puck kontrollieren – trainiert Kraft und Gefühl in Handgelenk und Unterarm." },
      { id: "sh6", title: "Kopf-hoch-Dribbling", dose: "3 x 1 Min", secs: 60, level: 2, desc: "Puck führen ohne nach unten zu schauen – Blick auf ein Ziel oder eine Person richten, wie im Spiel." },
      { id: "sh7", title: "Puck-Jonglieren auf der Schaufel", dose: "3 x 30 Sek", secs: 30, level: 3, desc: "Puck oder Ball auf der Schaufel hochhalten und jonglieren – ultimatives Gefühl für den Stock." },
      { id: "sh8", title: "Around the World", dose: "3 x 10", secs: 60, level: 3, desc: "Puck einmal komplett um den eigenen Körper führen, vorne mit Toe Drag einziehen, hinten blind übernehmen." },
      { id: "sh9", title: "Puck an der blauen Linie halten", dose: "3 x 45 Sek", secs: 45, level: 2, desc: "Seitlich der Linie entlang bewegen und den Puck kontrollieren, ohne dass er über die Linie rutscht – wie eine Verteidigerin an der blauen Linie. Kopf oben!" }
    ]
  },
  schiessen: {
    label: "Schiessen",
    emoji: "🎯",
    subtitle: "Schusstechnik, Präzision und Schnelligkeit trainieren",
    exercises: [
      { id: "sc1", title: "Wrist Shot Technik", dose: "3 x 10 Schüsse", secs: 120, level: 1, desc: "Gewicht von hinten nach vorne verlagern, Puck über die Schaufel rollen, Handgelenk peitscht am Ende durch." },
      { id: "sc2", title: "Snap Shot", dose: "3 x 10 Schüsse", secs: 120, level: 2, desc: "Kurzer, schneller Abschluss ohne grossen Ausholschwung – ideal für schnelle Abschlüsse aus dem Getümmel." },
      { id: "sc3", title: "Schiessen aus der Bewegung", dose: "3 x 10 Wiederholungen", secs: 120, level: 2, desc: "Puck erhalten und ohne Verzögerung sofort aufs Tor schiessen – simuliert Spielsituationen." },
      { id: "sc4", title: "Zielschiessen auf die Ecken", dose: "20 Schüsse", secs: 180, level: 1, desc: "Dosen oder Hütchen in die vier Torecken stellen und gezielt anvisieren. Treffer zählen und Highscore notieren." },
      { id: "sc5", title: "Backhand Shot", dose: "3 x 10 Schüsse", secs: 120, level: 2, desc: "Rückhand-Schusstechnik üben – Puck tief auf der Schaufel halten und aus der Hüfte schiessen." },
      { id: "sc6", title: "Schnelle Schussfolge", dose: "3 x 5 Pucks", secs: 90, level: 2, desc: "Mehrere Pucks nacheinander möglichst schnell und sauber verwerten – Rhythmus und Handgeschwindigkeit trainieren." },
      { id: "sc7", title: "One-Timer", dose: "3 x 10 Schüsse", secs: 120, level: 3, desc: "Direktabnahme eines zugespielten Pucks (oder von der Bande abprallen lassen) – Timing ist alles." },
      { id: "sc8", title: "Schuss nach Deke", dose: "3 x 8", secs: 120, level: 3, desc: "Erst ein Täuschungsmanöver (Deke) um ein Hindernis, dann sofort präziser Abschluss in eine gewählte Ecke." },
      { id: "sc9", title: "Slap Shot", dose: "3 x 8 Schüsse", secs: 150, level: 3, desc: "Ausholen, Gewicht aufs vordere Bein verlagern, kurz VOR dem Puck auftreffen und durchziehen – der Hammer von der blauen Linie." },
      { id: "sc10", title: "Flach & hart von der Distanz", dose: "3 x 10 Schüsse", secs: 120, level: 2, desc: "Aus grösserer Entfernung flach und hart aufs Tor – Verteidiger-Schüsse müssen durchs Getümmel ans Netz kommen, nicht in Brusthöhe hängen bleiben." }
    ]
  },
  passen: {
    label: "Passen",
    emoji: "🔄",
    subtitle: "Präzise Pässe und saubere Annahme – der schnellste Weg nach vorne",
    exercises: [
      { id: "pa1", title: "Wand-Passen", dose: "3 x 20 Pässe", secs: 90, level: 1, desc: "Pässe gegen eine Wand oder Bande spielen und die Rückgabe sauber annehmen. Schaufel im rechten Winkel zur Passrichtung." },
      { id: "pa2", title: "Rückhand-Pässe", dose: "3 x 15 Pässe", secs: 90, level: 1, desc: "Pässe mit der Rückhand gegen die Wand – die Rückhand muss genauso präzise werden wie die Vorhand." },
      { id: "pa3", title: "One-Touch-Pässe", dose: "3 x 15 Pässe", secs: 90, level: 2, desc: "Rückgabe von der Wand direkt wieder spielen, ohne den Puck zu stoppen – Tempo hoch halten." },
      { id: "pa4", title: "Saucer Pass", dose: "3 x 10 Pässe", secs: 120, level: 3, desc: "Flip-Pass über ein flaches Hindernis (z.B. einen Stock am Boden), der flach landet – die Königsdisziplin." },
      { id: "pa5", title: "Annahme in der Bewegung", dose: "3 x 10", secs: 90, level: 2, desc: "Seitlich bewegen, Pass von der Wand annehmen und sofort weiterführen – Annahme ohne Tempoverlust." }
    ]
  },
  kraft: {
    label: "Kraft",
    emoji: "💪",
    subtitle: "Athletik und Stabilität für mehr Power auf dem Eis",
    exercises: [
      { id: "kr1", title: "Kniebeugen (Squats)", dose: "3 x 15", secs: 90, level: 1, desc: "Füsse hüftbreit, Knie in Zehenrichtung, Rücken gerade halten – Basis für Schusskraft und Skating." },
      { id: "kr2", title: "Ausfallschritte (Lunges)", dose: "3 x 10 pro Bein", secs: 90, level: 1, desc: "Grosser Schritt nach vorne, Knie hinten fast bis zum Boden, Oberkörper aufrecht." },
      { id: "kr3", title: "Liegestütze (Push-ups)", dose: "3 x 8–12", secs: 90, level: 1, desc: "Körper in einer Linie halten, Ellbogen nah am Körper, kontrolliert runter und hoch." },
      { id: "kr4", title: "Unterarmstütz (Plank)", dose: "3 x 30 Sek", secs: 30, level: 1, desc: "Bauch anspannen, Rücken gerade, Hüfte nicht durchhängen lassen – Rumpfstabilität für den Schuss." },
      { id: "kr5", title: "Skater Jumps", dose: "3 x 10 pro Seite", secs: 60, level: 2, desc: "Seitliche Sprünge wie beim Schlittschuhschritt – landen und kurz stabilisieren, dann zur anderen Seite springen." },
      { id: "kr6", title: "Wandsitzen (Wall Sit)", dose: "3 x 30–45 Sek", secs: 45, level: 2, desc: "Rücken an der Wand, Oberschenkel parallel zum Boden halten – Ausdauer für die Beine." },
      { id: "kr7", title: "Einbeinige Kniebeuge (Pistol-Vorstufe)", dose: "3 x 5 pro Bein", secs: 90, level: 3, desc: "Auf einem Bein so tief wie möglich in die Hocke, das andere Bein nach vorne gestreckt – an Stuhl festhalten erlaubt." },
      { id: "kr8", title: "Burpees", dose: "3 x 8", secs: 60, level: 3, desc: "Liegestütz, aufspringen, Strecksprung – das Ganzkörper-Kraftpaket für Explosivität." },
      { id: "kr9", title: "Seitliches Shuffle", dose: "3 x 30 Sek", secs: 30, level: 2, desc: "In tiefer Position schnelle seitliche Schritte zwischen zwei Markierungen – genau die Beinarbeit, die eine Verteidigerin beim Rückwärtsskaten braucht." }
    ]
  },
  beweglichkeit: {
    label: "Beweglichkeit",
    emoji: "🤸",
    subtitle: "Mobilität für Skating, Schusskraft und Verletzungsvorbeugung",
    exercises: [
      { id: "bw1", title: "Hüftöffner", dose: "2 x 10 pro Seite", secs: 60, level: 1, desc: "Dynamisches Dehnen der Hüfte im Stand oder Ausfallschritt – wichtig für tiefe Skating-Position." },
      { id: "bw2", title: "Beinschwingen", dose: "2 x 10 pro Bein", secs: 60, level: 1, desc: "Bein locker nach vorne/hinten und seitlich schwingen, Halt an einer Wand oder Stuhl." },
      { id: "bw3", title: "Oberkörperrotation mit Stock", dose: "2 x 10", secs: 60, level: 1, desc: "Stock hinter dem Rücken über die Ellbogen legen und den Oberkörper kontrolliert nach links/rechts drehen." },
      { id: "bw4", title: "Waden- und Oberschenkeldehnung", dose: "je 30 Sek pro Seite", secs: 120, level: 1, desc: "Statisches Dehnen nach dem Training – Wade, vordere und hintere Oberschenkelmuskulatur." },
      { id: "bw5", title: "Schulteröffner / Armkreisen", dose: "2 x 10", secs: 45, level: 1, desc: "Grosse, langsame Armkreise vorwärts und rückwärts – lockert Schultern für den Schuss." },
      { id: "bw6", title: "Cat-Cow für den Rücken", dose: "10 Wiederholungen", secs: 60, level: 1, desc: "Im Vierfüsslerstand Rücken abwechselnd rund machen und durchhängen lassen – lockert die Wirbelsäule." },
      { id: "bw7", title: "Tiefe Hocke halten (Goalie Squat)", dose: "3 x 30 Sek", secs: 30, level: 2, desc: "In der tiefen Hocke bleiben, Fersen am Boden, Rücken gerade – Hüft- und Sprunggelenksmobilität wie ein Goalie." },
      { id: "bw8", title: "Spagat-Vorbereitung / Adduktoren", dose: "3 x 30 Sek pro Seite", secs: 30, level: 3, desc: "Seitlicher Ausfallschritt tief halten oder Richtung Seitspagat arbeiten – für lange Schrittweite beim Skating." }
    ]
  }
};

// Mentalübungen – nur im Tagestraining am "Motivation Monday" (nicht als eigener Tab)
const MENTAL = [
  { id: "me1", title: "Visualisierung: Dein bestes Spiel", dose: "2 Min", secs: 120, level: 1, desc: "Augen zu: Stell dir vor, wie du an der blauen Linie den Puck eroberst, aufschaust und den perfekten Pass spielst. Je mehr Details (Geräusche, Gefühl), desto besser." },
  { id: "me2", title: "Power-Sätze", dose: "3 Sätze laut sagen", secs: 60, level: 1, desc: "Sag dir drei starke Sätze laut vor, z.B.: 'Ich bin ruhig am Puck.' – 'Mein Schuss wird jede Woche härter.' – 'Ich gewinne meine Zweikämpfe.'" },
  { id: "me3", title: "Atem-Fokus (Box Breathing)", dose: "5 Runden", secs: 90, level: 1, desc: "4 Sekunden einatmen, 4 halten, 4 ausatmen, 4 halten. So beruhigst du dich vor einem Spiel oder Penalty." },
  { id: "me4", title: "Ziel der Woche setzen", dose: "1 Ziel aufschreiben", secs: 60, level: 1, desc: "Schreib ein konkretes Ziel für diese Woche auf, z.B. '50 Slap Shots' oder 'Toe Drag ohne hinzuschauen'. Häng es an den Kühlschrank!" }
];

// Wochen-Challenges für den Boss Friday
const CHALLENGES = [
  { id: "ch1", emoji: "⏱️", title: "Speed-Slalom", desc: "Schaffe 5 Slalom-Durchgänge (6 Hindernisse) in unter 60 Sekunden – ohne Puckverlust!" },
  { id: "ch2", emoji: "🎯", title: "Scharfschützin", desc: "Triff 10x eine Torecke deiner Wahl aus 15 Schüssen." },
  { id: "ch3", emoji: "🤹", title: "Jonglier-Queen", desc: "Halte den Ball 10x hintereinander auf der Schaufel, ohne dass er runterfällt." },
  { id: "ch4", emoji: "💯", title: "Hundert-Schuss-Tag", desc: "Schiesse heute insgesamt 100 Schüsse (Pausen erlaubt). Zähle mit!" },
  { id: "ch5", emoji: "🧱", title: "Eiserne Mitte", desc: "Halte den Plank 2 Minuten am Stück. Wenn du zitterst, arbeitest du!" },
  { id: "ch6", emoji: "🛡️", title: "Blue-Line-Wache", desc: "Halte den Puck 60 Sekunden an einer Linie in Bewegung, ohne dass er die Linie überquert – Kopf oben!" },
  { id: "ch7", emoji: "🔄", title: "Pass-Maschine", desc: "Spiele 50 One-Touch-Pässe an die Wand ohne Fehler. Bei einem Fehler: von vorne!" },
  { id: "ch8", emoji: "🦵", title: "Beinbrenner", desc: "3 Runden ohne Pause: 15 Kniebeugen + 10 Skater Jumps pro Seite + 30 Sek Wandsitzen." }
];

// ---------- Trainingsprogramme (inspiriert von strukturierten Programmen wie iTrain Hockey) ----------
const PROGRAMS = [
  {
    id: "blueline",
    title: "Blue Line Defenderin",
    emoji: "🛡️",
    goal: "Dein Programm: harter Schuss von der blauen Linie, seitliche Schnelligkeit und Stabilität – für Verteidigerinnen (13–15)",
    weeks: 3,
    days: [
      ["sc10", "kr9", "bw1"],
      ["sh9", "kr1", "bw3"],
      ["sc1", "kr5", "bw7"],
      ["sh6", "kr4", "bw2"],
      ["sc10", "sc4", "kr9"],
      ["kr2", "kr6", "bw4"],
      ["bw4", "bw6"],
      ["sc9", "kr1", "bw3"],
      ["sh9", "sh3", "kr9"],
      ["sc9", "sc10", "kr4"],
      ["kr5", "kr7", "bw7"],
      ["sc4", "sh6", "bw1"],
      ["sc9", "kr8", "kr9"],
      ["bw4", "bw6"],
      ["sc9", "sc10", "kr5"],
      ["sh9", "sh8", "kr9"],
      ["sc9", "sc3", "kr7"],
      ["kr8", "kr5", "bw7"],
      ["sc10", "sc4", "sh9"],
      ["sc9", "sc10", "sc3"],
      ["bw4", "bw6", "bw8"]
    ]
  },
  {
    id: "softhands",
    title: "Soft Hands Bootcamp",
    emoji: "🥅",
    goal: "Weichere Hände und schnelleres Stickhandling in 2 Wochen",
    weeks: 2,
    days: [
      ["sh1", "sh2", "bw5"],
      ["sh4", "sh2", "bw3"],
      ["sh1", "sh6", "bw5"],
      ["sh2", "sh5", "bw3"],
      ["sh4", "sh6", "bw5"],
      ["sh1", "sh2", "sh4"],
      ["bw4", "bw6"],
      ["sh3", "sh2", "bw5"],
      ["sh5", "sh6", "bw3"],
      ["sh3", "sh4", "bw5"],
      ["sh5", "sh1", "bw3"],
      ["sh3", "sh6", "bw5"],
      ["sh3", "sh5", "sh6"],
      ["bw4", "bw6"]
    ]
  },
  {
    id: "schusskraft",
    title: "Schusskraft-Programm",
    emoji: "🎯",
    goal: "Härterer und präziserer Schuss in 3 Wochen",
    weeks: 3,
    days: [
      ["sc1", "kr1", "bw3"],
      ["sc4", "kr4", "bw5"],
      ["sc1", "kr3", "bw3"],
      ["sc4", "kr1", "bw4"],
      ["sc1", "sc4", "kr4"],
      ["kr2", "kr6", "bw4"],
      ["bw4", "bw6"],
      ["sc2", "kr1", "bw3"],
      ["sc5", "kr5", "bw5"],
      ["sc2", "kr3", "bw3"],
      ["sc5", "sc4", "kr4"],
      ["sc2", "sc6", "kr5"],
      ["kr2", "kr6", "bw4"],
      ["bw4", "bw6"],
      ["sc3", "sc2", "kr5"],
      ["sc6", "sc5", "kr1"],
      ["sc3", "sc4", "kr3"],
      ["sc6", "sc2", "kr5"],
      ["sc3", "sc5", "sc4"],
      ["sc6", "sc3", "sc2"],
      ["bw4", "bw6"]
    ]
  },
  {
    id: "athletik",
    title: "Off-Ice Athletik",
    emoji: "💪",
    goal: "Mehr Kraft, Explosivität und Beweglichkeit in 2 Wochen",
    weeks: 2,
    days: [
      ["kr1", "kr3", "bw1"],
      ["kr2", "kr4", "bw2"],
      ["kr5", "kr6", "bw7"],
      ["kr1", "kr4", "bw1"],
      ["kr2", "kr5", "bw2"],
      ["kr3", "kr6", "bw7"],
      ["bw4", "bw6", "bw1"],
      ["kr5", "kr1", "bw7"],
      ["kr8", "kr4", "bw1"],
      ["kr7", "kr2", "bw2"],
      ["kr8", "kr5", "bw7"],
      ["kr7", "kr3", "bw1"],
      ["kr8", "kr7", "kr5"],
      ["bw4", "bw6", "bw8"]
    ]
  }
];

// ---------- Sommertrainingsplan U14 (aus dem Word-Dokument) ----------
// 8 Wochen, 4 Trainingstage (Mo/Di/Do/Sa) + 3 Ruhetage (Mi/Fr/So), 4 Phasen mit Progression
const SOMMERPLAN_START = "2026-07-13"; // Montag, Woche 1 – bei Bedarf anpassen

const SOMMER_PHASEN = {
  1: { name: "Grundlagen", motto: "Technik sauber aufbauen, Körper an Belastung gewöhnen." },
  2: { name: "Aufbau", motto: "Mehr Umfang, erste Intervalle, mehr Schüsse." },
  3: { name: "Intensität", motto: "Explosivität, Schnelligkeit, Schuss aus Bewegung." },
  4: { name: "Frische", motto: "Umfang halbieren, spielerisch – ausgeruht zum Saisonstart!" }
};

function sommerPhase(week) {
  return week <= 2 ? 1 : week <= 5 ? 2 : week <= 7 ? 3 : 4;
}

// dose: pro Phase (1–4); fehlt eine Phase, gilt Phase 1
const SOMMER_TAGE = {
  1: {
    name: "Tag 1 – Athletik & Schnelligkeit", emoji: "⛰️",
    exercises: [
      { base: "so_wu1", title: "Einlaufen + Lauf-ABC", secs: 600, dose: { 1: "10 Min" }, desc: "Locker einlaufen, dann Lauf-ABC: Skippings, Anfersen, Seitgalopp – zum Schluss dynamisches Dehnen." },
      { base: "so_sprint", title: "Hügelsprints", secs: 900, dose: { 1: "4–6 × 10–15 m", 2: "6–8 × 15–20 m", 3: "8–10 × 20 m", 4: "3–4 × 15 m locker" }, desc: "Bergauf sprinten, locker zurückgehen = Pause. Voller Einsatz, aber saubere Technik – aufhören, sobald die Sprints deutlich langsamer werden." },
      { base: "so_jump", title: "Sprungkraft", secs: 600, dose: { 1: "je 3 × 8", 4: "je 2 × 6 locker" }, desc: "Am flachen Stück: Standweitsprünge, Skater-Jumps (seitlich, eishockeyspezifisch) und einbeinige Sprünge – volle Erholung dazwischen." },
      { base: "so_core", title: "Rumpf/Core-Zirkel", secs: 480, dose: { 1: "2 Runden à 30–40 Sek", 2: "2–3 Runden à 30–40 Sek", 3: "3 Runden à 30–40 Sek", 4: "2 Runden locker" }, desc: "Unterarmstütz (Plank), Seitstütz je Seite, Dead Bug, Russian Twist." },
      { base: "so_cool1", title: "Auslaufen + Dehnen", secs: 300, dose: { 1: "5 Min" }, desc: "Locker auslaufen und die beanspruchte Muskulatur dehnen." }
    ]
  },
  2: {
    name: "Tag 2 – Schuss & Stickhandling", emoji: "🎯",
    exercises: [
      { base: "so_stick", title: "Stickhandling-Platte", secs: 1080, dose: { 1: "15–20 Min · Grundmuster, Tempo mittel", 2: "15–20 Min · Tempo hoch, Kopf oben", 3: "15–20 Min · Höchsttempo + Kombination", 4: "15 Min · locker & spielerisch" }, desc: "Enge Puckführung, weite Ausholbewegungen, Toe-Drags, Vorhand-Rückhand schnell – dabei Blick vom Puck lösen (Kopf oben!). Tempo wöchentlich steigern." },
      { base: "so_shot", title: "Schusstraining aufs Goal", secs: 1200, dose: { 1: "50–60 Schüsse", 2: "70–80 Schüsse", 3: "80–100 Schüsse", 4: "40–50 Schüsse" }, desc: "Von der Schussplatte: Handgelenkschuss und Snapshot auf die vier Ecken (Ziele markieren, z.B. mit Klebeband oder PET-Flaschen). Backhand nicht vergessen – Qualität vor Menge!" },
      { base: "so_combo", title: "Kombination: Stickhandling → Schuss", secs: 600, dose: { 1: "heute optional (fester Teil ab Phase 2)", 2: "10–15 Wiederholungen", 3: "15 Wiederholungen, Höchsttempo", 4: "10 locker" }, desc: "Stickhandling-Sequenz direkt in den Schuss überführen: Puck aus der Bewegung ziehen und schiessen." },
      { base: "so_zielspiel", title: "Abschlussspiel", secs: 300, dose: { 1: "10 Schüsse als Wettkampf" }, desc: "Die letzten 10 Schüsse zählen: Wie viele treffen die gewählte Ecke? Ergebnis notieren und nächste Woche schlagen!" }
    ]
  },
  4: {
    name: "Tag 3 – Inlineskating", emoji: "🛼",
    exercises: [
      { base: "so_roll", title: "Lockeres Einrollen", secs: 600, dose: { 1: "10 Min" }, desc: "Locker einrollen und warm werden. Sicherheit: immer mit Helm, Handgelenk-, Ellbogen- und Knieschutz!" },
      { base: "so_skate", title: "Skating-Technik", secs: 900, dose: { 1: "15 Min" }, desc: "Übersetzen vorwärts/rückwärts in beide Richtungen (Kreise fahren), enge Kurven, explosive Starts – tiefe Hockeyposition halten." },
      { base: "so_ausdauer", title: "Inline-Ausdauer", secs: 1800, dose: { 1: "20–30 Min locker", 2: "30 Min + 6 × 30 Sek schnell / 90 Sek locker", 3: "35–40 Min + 8 × 30 Sek schnell / 60 Sek locker", 4: "20 Min locker" }, desc: "Grundlagenausdauer rollen; ab Phase 2 mit schnellen Intervallen gemäss Dosierung." },
      { base: "so_stickroll", title: "Optional: Stickhandling beim Rollen", secs: 600, dose: { 1: "10 Min (optional)" }, desc: "Wer mag: Stock und Ball mitnehmen und Stickhandling beim Rollen einbauen." }
    ]
  },
  6: {
    name: "Tag 4 – Kraft & Kombitraining", emoji: "💪",
    exercises: [
      { base: "so_wu4", title: "Einlaufen + Mobilisation", secs: 600, dose: { 1: "10 Min" }, desc: "Locker einlaufen und Gelenke mobilisieren." },
      { base: "so_zirkel", title: "Kraftzirkel (Eigengewicht)", secs: 1200, dose: { 1: "2 Runden", 2: "3 Runden", 3: "3 Runden, kürzere Pausen", 4: "1–2 Runden locker" }, desc: "Kniebeugen (12×), Ausfallschritte (10× je Bein), Liegestütze (8–12×), Hip Thrusts (12×), Superman (12×). Saubere Ausführung vor Wiederholungszahl – keine Zusatzgewichte nötig." },
      { base: "so_huegel", title: "Hügel zügig bergauf", secs: 600, dose: { 1: "3–4 Durchgänge" }, desc: "Zügig bergauf gehen/laufen (Beinkraft), bergab bewusst langsam und kontrolliert (Bremskraft)." },
      { base: "so_spielformen", title: "Spielformen", secs: 1080, dose: { 1: "15–20 Min" }, desc: "Schussparcours (Stickhandling um Hindernisse, dann Abschluss aufs Goal), Zielwettbewerbe, Trickschüsse – dieser Teil darf einfach Spass machen!" }
    ]
  }
};

const ALL_EXERCISES = {};

function rebuildAllExercises() {
  Object.keys(ALL_EXERCISES).forEach(k => delete ALL_EXERCISES[k]);
  Object.entries(CATEGORIES).forEach(([catKey, cat]) => {
    cat.exercises.forEach(e => { ALL_EXERCISES[e.id] = { ...e, category: catKey }; });
  });
  MENTAL.forEach(e => { ALL_EXERCISES[e.id] = { ...e, category: "mental" }; });
  // Sommerplan-Übungen: pro Phase eigene Variante (Dosierung ändert sich mit der Phase)
  Object.values(SOMMER_TAGE).forEach(day => {
    day.exercises.forEach(e => {
      for (let p = 1; p <= 4; p++) {
        ALL_EXERCISES[e.base + "_p" + p] = {
          id: e.base + "_p" + p, title: e.title, dose: e.dose[p] || e.dose[1],
          secs: e.secs, level: 2, desc: e.desc, category: "sommer"
        };
      }
    });
  });
}
rebuildAllExercises();

// ---------- Eigene Übungen per Excel (Up-/Download) ----------
const CUSTOM_KEY = "hockeySkillsCustomUebungen";

function sanitizePrograms() {
  const fallback = Object.keys(ALL_EXERCISES)[0];
  PROGRAMS.forEach(p => {
    p.days = p.days.map(day => {
      const valid = day.filter(id => ALL_EXERCISES[id]);
      return valid.length > 0 ? valid : [fallback];
    });
  });
}

function applyExerciseRows(rows) {
  Object.values(CATEGORIES).forEach(c => { c.exercises = []; });
  MENTAL.length = 0;
  rows.forEach(r => {
    const ex = { id: r.id, title: r.title, dose: r.dose, secs: r.secs, level: r.level, desc: r.desc };
    if (r.cat === "mental") MENTAL.push(ex);
    else CATEGORIES[r.cat].exercises.push(ex);
  });
  rebuildAllExercises();
  sanitizePrograms();
}

const customRows = (() => {
  try { return JSON.parse(localStorage.getItem(CUSTOM_KEY)); } catch { return null; }
})();
if (Array.isArray(customRows) && customRows.length > 0) applyExerciseRows(customRows);

function exportExcel() {
  const rows = [];
  Object.entries(CATEGORIES).forEach(([k, c]) => {
    c.exercises.forEach(e => rows.push({ Kategorie: k, ID: e.id, Titel: e.title, Dosierung: e.dose, Sekunden: e.secs, Level: e.level, Beschreibung: e.desc }));
  });
  MENTAL.forEach(e => rows.push({ Kategorie: "mental", ID: e.id, Titel: e.title, Dosierung: e.dose, Sekunden: e.secs, Level: e.level, Beschreibung: e.desc }));
  const ws = XLSX.utils.json_to_sheet(rows);
  ws["!cols"] = [{ wch: 14 }, { wch: 6 }, { wch: 34 }, { wch: 20 }, { wch: 9 }, { wch: 6 }, { wch: 90 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Uebungen");
  XLSX.writeFile(wb, "hockey-uebungen.xlsx");
}

function importExcel(input) {
  const file = input.files[0];
  if (!file) return;
  file.arrayBuffer().then(buf => {
    const wb = XLSX.read(buf);
    const raw = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });
    const validCats = [...Object.keys(CATEGORIES), "mental"];
    const errors = [];
    const seen = new Set();
    const rows = [];
    raw.forEach((r, i) => {
      const zeile = i + 2; // Kopfzeile ist Zeile 1
      const cat = String(r.Kategorie || "").trim().toLowerCase();
      const id = String(r.ID || "").trim();
      const title = String(r.Titel || "").trim();
      const dose = String(r.Dosierung || "").trim();
      const secs = parseInt(r.Sekunden, 10);
      const level = parseInt(r.Level, 10);
      const desc = String(r.Beschreibung || "").trim();
      if (!cat && !id && !title) return; // leere Zeile
      if (!validCats.includes(cat)) { errors.push(`Zeile ${zeile}: unbekannte Kategorie "${r.Kategorie}" (erlaubt: ${validCats.join(", ")})`); return; }
      if (!id) { errors.push(`Zeile ${zeile}: ID fehlt`); return; }
      if (seen.has(id)) { errors.push(`Zeile ${zeile}: ID "${id}" kommt doppelt vor`); return; }
      if (!title) { errors.push(`Zeile ${zeile}: Titel fehlt`); return; }
      seen.add(id);
      rows.push({
        cat, id, title,
        dose: dose || "3 Sätze",
        secs: (secs >= 10 && secs <= 900) ? secs : 60,
        level: (level >= 1 && level <= 3) ? level : 1,
        desc
      });
    });
    Object.keys(CATEGORIES).forEach(k => {
      if (!rows.some(r => r.cat === k)) errors.push(`Kategorie "${k}" hat keine einzige Übung – mindestens eine wird gebraucht.`);
    });
    if (!rows.some(r => r.cat === "mental")) errors.push(`Kategorie "mental" hat keine einzige Übung – mindestens eine wird gebraucht.`);
    input.value = "";
    if (errors.length > 0) {
      alert("Excel konnte nicht übernommen werden:\n\n" + errors.slice(0, 10).join("\n") + (errors.length > 10 ? `\n… und ${errors.length - 10} weitere` : ""));
      return;
    }
    localStorage.setItem(CUSTOM_KEY, JSON.stringify(rows));
    applyExerciseRows(rows);
    render();
    alert(`✅ ${rows.length} Übungen übernommen! Die App nutzt jetzt deine Excel-Liste.`);
  }).catch(() => alert("Datei konnte nicht gelesen werden – bitte eine .xlsx-Datei hochladen."));
}

function resetCustomExercises() {
  if (!confirm("Eigene Excel-Übungen verwerfen und die Standard-Übungen wiederherstellen?")) return;
  localStorage.removeItem(CUSTOM_KEY);
  window.location.reload();
}

// ---------- Abzeichen ----------
const BADGES = [
  { id: "first", emoji: "🏒", title: "Erster Schritt", desc: "Erste Übung abgeschlossen", check: () => totalCompletions() >= 1 },
  { id: "ex25", emoji: "🎽", title: "Fleissig", desc: "25 Übungen abgeschlossen", check: () => totalCompletions() >= 25 },
  { id: "ex100", emoji: "🚀", title: "Trainingsmaschine", desc: "100 Übungen abgeschlossen", check: () => totalCompletions() >= 100 },
  { id: "streak3", emoji: "🔥", title: "Dranbleiberin", desc: "3 Tage Streak", check: () => getStreak() >= 3 },
  { id: "streak7", emoji: "⚡", title: "Eine Woche stark", desc: "7 Tage Streak", check: () => getStreak() >= 7 },
  { id: "streak14", emoji: "💎", title: "Eisern", desc: "14 Tage Streak", check: () => getStreak() >= 14 },
  { id: "level5", emoji: "🌟", title: "Aufsteigerin", desc: "Level 5 erreicht", check: () => totalPoints() >= 400 },
  { id: "boss1", emoji: "😎", title: "Boss Friday", desc: "Erste Wochen-Challenge geschafft", check: () => (state.challenges || []).length >= 1 },
  { id: "boss5", emoji: "👑", title: "Challenge-Königin", desc: "5 Wochen-Challenges geschafft", check: () => (state.challenges || []).length >= 5 },
  { id: "allround", emoji: "🎯", title: "Allrounderin", desc: "In jeder Kategorie 5+ Übungen", check: () => Object.values(completionsByCategory()).every(c => c >= 5) },
  { id: "firstprog", emoji: "🏆", title: "Durchgezogen", desc: "Erstes Programm abgeschlossen", check: () => PROGRAMS.some(p => programProgress(p).done >= p.days.length) },
  { id: "defender", emoji: "🛡️", title: "Blue Line Bossin", desc: "Verteidigerinnen-Programm abgeschlossen", check: () => { const p = PROGRAMS.find(x => x.id === "blueline"); return programProgress(p).done >= p.days.length; } }
];

function checkBadges() {
  if (!state.badges) state.badges = [];
  let earned = false;
  BADGES.forEach(b => {
    if (!state.badges.includes(b.id) && b.check()) {
      state.badges.push(b.id);
      earned = true;
    }
  });
  if (earned) saveState(state);
}

const STORAGE_KEY = "hockeySkillsTracker";

function loadState() {
  try {
    const s = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    return { days: s.days || {}, programs: s.programs || {}, badges: s.badges || [], challenges: s.challenges || [], rewards: s.rewards || [], sommerAktiv: s.sommerAktiv !== false };
  } catch {
    return { days: {}, programs: {}, badges: [], challenges: [], rewards: [], sommerAktiv: true };
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

let state = loadState();
let activeTab = "heute";
let levelFilter = 0; // 0 = alle

// ---------- Tagestraining (inspiriert vom Heroskills-Wochenrhythmus) ----------
function seededRandom(seedStr) {
  let h = 1779033703;
  for (let i = 0; i < seedStr.length; i++) {
    h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return function () {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

function seededPick(pool, n, rnd) {
  const arr = [...pool];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, n);
}

const SKILLS_THEME = { name: "Skills Day", motto: "Stickhandling, Schiessen, Passen – dein 10-Minuten-Training.", emoji: "⚡" };
const DAY_THEMES = {
  0: { name: "Ruhetag", motto: "Erholung macht dich stärker – heute ist frei.", emoji: "😴", rest: true },
  1: { name: "Motivation Monday", motto: "Starke Beine beginnen im Kopf – heute mit Mentaltraining.", emoji: "🧠" },
  3: { name: "Muscle Wednesday", motto: "Skills plus Athletik – heute wird geschwitzt.", emoji: "💪" },
  4: { name: "Recovery Thursday", motto: "Lockerer Tag: Beweglichkeit für frische Beine.", emoji: "🧘" },
  5: { name: "Boss Friday", motto: "Vier Übungen und die Wochen-Challenge. Zeig, was du drauf hast!", emoji: "😎" }
};

// Skill-Auswahl mit Schwerpunkt Stickhandling (wie bei Heroskills: "vor allem Stickhandling")
function pickSkills(n, rnd) {
  const sh = seededPick(CATEGORIES.stickhandling.exercises.map(e => e.id), 2, rnd);
  const other = seededPick([...CATEGORIES.schiessen.exercises, ...CATEGORIES.passen.exercises].map(e => e.id), n - 2, rnd);
  return [...sh, ...other];
}

function sommerInfoForDate(d) {
  if (state && state.sommerAktiv === false) return null;
  const start = new Date(SOMMERPLAN_START + "T00:00:00");
  const days = Math.floor((d - start) / 86400000 + 0.05); // +0.05 gegen Sommerzeit-Verschiebung
  if (days < 0 || days >= 56) return null;
  const week = Math.floor(days / 7) + 1;
  return { week, phase: sommerPhase(week) };
}

function sommerSessionForDate(d) {
  const info = sommerInfoForDate(d);
  if (!info) return null;
  const dow = d.getDay();
  const phase = SOMMER_PHASEN[info.phase];
  if (dow === 3 || dow === 0) {
    return { theme: { name: "Ruhetag", motto: "Kompletter Ruhetag – hier passiert die eigentliche Anpassung. Schlaf: 9+ Stunden anstreben!", emoji: "😴", rest: true }, ids: [], isBossFriday: false, isRest: true, sommer: info };
  }
  if (dow === 5) {
    return { theme: { name: "Aktive Erholung", motto: "Frei – oder leichte aktive Erholung: Schwimmen, lockeres Velofahren, 15 Min Dehnen. Keine Anstrengung!", emoji: "🏊", rest: true }, ids: [], isBossFriday: false, isRest: true, sommer: info };
  }
  const day = SOMMER_TAGE[dow];
  const ids = day.exercises.map(e => e.base + "_p" + info.phase);
  return {
    theme: { name: day.name, emoji: day.emoji, motto: `Phase ${info.phase} – ${phase.name}: ${phase.motto}` },
    ids, isBossFriday: false, isRest: false, sommer: info
  };
}

function sessionForDate(d) {
  const so = sommerSessionForDate(d);
  if (so) return so;
  const dow = d.getDay();
  const rnd = seededRandom(d.toISOString().slice(0, 10));
  const theme = DAY_THEMES[dow] || SKILLS_THEME;
  let ids;
  if (dow === 0) {
    ids = []; // Ruhetag
  } else if (dow === 1) {
    ids = [...pickSkills(3, rnd), ...seededPick(MENTAL.map(e => e.id), 2, rnd)];
  } else if (dow === 3) {
    ids = [...pickSkills(3, rnd), ...seededPick(CATEGORIES.kraft.exercises.map(e => e.id), 2, rnd)];
  } else if (dow === 4) {
    ids = seededPick(CATEGORIES.beweglichkeit.exercises.map(e => e.id), 3, rnd);
  } else if (dow === 5) {
    ids = pickSkills(4, rnd);
  } else {
    ids = [...pickSkills(4, rnd), ...seededPick(CATEGORIES.beweglichkeit.exercises.map(e => e.id), 1, rnd)];
  }
  return { theme, ids, isBossFriday: dow === 5, isRest: dow === 0 };
}

function todaySession() {
  return sessionForDate(new Date());
}

function weekNumberFor(d) {
  const jan1 = new Date(d.getFullYear(), 0, 1);
  return Math.ceil((((d - jan1) / 86400000) + jan1.getDay() + 1) / 7);
}

function weekKey() {
  const d = new Date();
  return d.getFullYear() + "-W" + weekNumberFor(d);
}

function challengeForDate(d) {
  return CHALLENGES[weekNumberFor(d) % CHALLENGES.length];
}

function currentChallenge() {
  return challengeForDate(new Date());
}

// ---------- Belohnungen (Eltern setzen Ziele, wie bei Heroskills) ----------
function activeDaysSince(startKey) {
  return Object.entries(state.days).filter(([key, list]) => key >= startKey && list.length > 0).length;
}

function rewardProgress(r) {
  return r.type === "streak" ? getStreak() : activeDaysSince(r.start);
}

function addReward() {
  const title = document.getElementById("rewardTitle").value.trim();
  const type = document.getElementById("rewardType").value;
  const target = parseInt(document.getElementById("rewardTarget").value, 10);
  if (!title || !target || target < 1) {
    alert("Bitte Belohnung und Ziel (mindestens 1) angeben.");
    return;
  }
  if (!state.rewards) state.rewards = [];
  state.rewards.push({ id: "rw" + Date.now(), title, type, target, start: todayKey() });
  saveState(state);
  render();
}

function deleteReward(id) {
  if (!confirm("Diese Belohnung wirklich löschen?")) return;
  state.rewards = (state.rewards || []).filter(r => r.id !== id);
  saveState(state);
  render();
}

function claimReward(id) {
  const r = (state.rewards || []).find(r => r.id === id);
  if (!r) return;
  state.rewards = state.rewards.filter(x => x.id !== id);
  saveState(state);
  render();
  setTimeout(() => alert("🎉 Belohnung eingelöst: " + r.title + " – viel Spass!"), 50);
}

function renderRewards() {
  const rewards = state.rewards || [];
  return `
    <div class="section-title" style="font-size:1.1rem; margin-top:24px;">🎁 Belohnungen</div>
    <div class="section-sub" style="margin-bottom:10px;">Setzt gemeinsam ein Ziel – wer es schafft, spielt die Belohnung frei!</div>
    <div class="reward-list">
      ${rewards.length === 0 ? `<div class="reward-empty">Noch keine Belohnung gesetzt. Legt unten die erste an – z.B. "Kino-Abend" für 10 Trainings.</div>` : ""}
      ${rewards.map(r => {
        const prog = rewardProgress(r);
        const pct = Math.min(100, Math.round((prog / r.target) * 100));
        const unlocked = prog >= r.target;
        return `
          <div class="reward-row ${unlocked ? "unlocked" : ""}">
            <div class="reward-info">
              <div class="reward-title">${unlocked ? "🎉 " : "🎁 "}${r.title}</div>
              <div class="reward-goal">${prog} / ${r.target} ${r.type === "streak" ? "Tage am Stück" : "Trainings"}</div>
              <div class="bar-bg"><div class="bar-fill" style="width:${pct}%"></div></div>
            </div>
            <div class="reward-actions">
              ${unlocked
                ? `<button class="btn btn-challenge" onclick="claimReward('${r.id}')">Einlösen!</button>`
                : `<button class="btn-reset" onclick="deleteReward('${r.id}')">✕</button>`}
            </div>
          </div>
        `;
      }).join("")}
    </div>
    <div class="reward-form">
      <input type="text" id="rewardTitle" placeholder="Belohnung, z.B. Kino-Abend" maxlength="40">
      <select id="rewardType">
        <option value="trainings">Trainings</option>
        <option value="streak">Tage am Stück</option>
      </select>
      <input type="number" id="rewardTarget" placeholder="Ziel" min="1" max="99" value="10">
      <button class="btn btn-done" onclick="addReward()">+ Setzen</button>
    </div>
  `;
}

function challengeDoneThisWeek() {
  return (state.challenges || []).includes(weekKey());
}

function completeChallenge() {
  if (!challengeDoneThisWeek()) {
    state.challenges.push(weekKey());
    saveState(state);
    checkBadges();
  }
  render();
}

// ---------- Tracking ----------
function isDoneToday(exId) {
  const day = state.days[todayKey()];
  return !!(day && day.includes(exId));
}

function markDone(exId) {
  const key = todayKey();
  if (!state.days[key]) state.days[key] = [];
  if (!state.days[key].includes(exId)) state.days[key].push(exId);
  saveState(state);
  checkBadges();
}

function toggleExercise(exId) {
  const key = todayKey();
  if (!state.days[key]) state.days[key] = [];
  const idx = state.days[key].indexOf(exId);
  if (idx >= 0) state.days[key].splice(idx, 1);
  else state.days[key].push(exId);
  saveState(state);
  checkBadges();
  render();
}

function totalCompletions() {
  return Object.values(state.days).reduce((sum, list) => sum + list.length, 0);
}

function completionsByCategory() {
  const counts = {};
  Object.keys(CATEGORIES).forEach(cat => (counts[cat] = 0));
  Object.values(state.days).forEach(list => {
    list.forEach(exId => {
      const ex = ALL_EXERCISES[exId];
      if (ex && counts[ex.category] !== undefined) counts[ex.category]++;
    });
  });
  return counts;
}

function totalPoints() {
  return totalCompletions() * 10 + (state.challenges || []).length * 50;
}

function getStreak() {
  let streak = 0;
  let d = new Date();
  while (true) {
    const key = d.toISOString().slice(0, 10);
    const list = state.days[key];
    if (list && list.length > 0) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else if (key === todayKey()) {
      d.setDate(d.getDate() - 1);
    } else if (sessionForDate(d).isRest) {
      // Ruhetage (So, im Sommerplan auch Mi/Fr) brechen den Streak nicht
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

function youtubeSearchUrl(query) {
  return "https://www.youtube.com/results?search_query=" + encodeURIComponent(query);
}

// ---------- Programme ----------
function programProgress(prog) {
  const done = (state.programs[prog.id] && state.programs[prog.id].completedDays) || [];
  return { done: done.length, total: prog.days.length };
}

function currentProgramDay(prog) {
  const done = (state.programs[prog.id] && state.programs[prog.id].completedDays) || [];
  for (let i = 0; i < prog.days.length; i++) {
    if (!done.includes(i)) return i;
  }
  return -1; // fertig
}

function completeProgramDay(progId, dayIdx) {
  if (!state.programs[progId]) state.programs[progId] = { completedDays: [] };
  if (!state.programs[progId].completedDays.includes(dayIdx)) {
    state.programs[progId].completedDays.push(dayIdx);
  }
  saveState(state);
  checkBadges();
}

// ---------- Geführtes Training (Session-Player) ----------
let session = null; // { exercises: [ids], step, progId, dayIdx, timerLeft, timerRunning, timerHandle }

function startSession(exIds, progId, dayIdx) {
  stopTimer();
  session = {
    exercises: exIds,
    step: 0,
    progId: progId != null ? progId : null,
    dayIdx: dayIdx != null ? dayIdx : null,
    timerLeft: ALL_EXERCISES[exIds[0]].secs,
    timerRunning: false,
    timerHandle: null
  };
  renderSession();
}

function startDay(progId, dayIdx) {
  const prog = PROGRAMS.find(p => p.id === progId);
  startSession(prog.days[dayIdx], progId, dayIdx);
}

function stopTimer() {
  if (session && session.timerHandle) {
    clearInterval(session.timerHandle);
    session.timerHandle = null;
    session.timerRunning = false;
  }
}

function toggleTimer() {
  if (!session) return;
  if (session.timerRunning) {
    stopTimer();
  } else {
    session.timerRunning = true;
    session.timerHandle = setInterval(() => {
      session.timerLeft--;
      if (session.timerLeft <= 0) {
        stopTimer();
        session.timerLeft = 0;
        try { navigator.vibrate && navigator.vibrate(300); } catch {}
      }
      updateTimerDisplay();
    }, 1000);
  }
  updateTimerDisplay();
}

function resetTimer() {
  if (!session) return;
  stopTimer();
  session.timerLeft = ALL_EXERCISES[session.exercises[session.step]].secs;
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const el = document.getElementById("timerDisplay");
  const btn = document.getElementById("timerToggleBtn");
  if (!el || !session) return;
  const m = Math.floor(session.timerLeft / 60);
  const s = session.timerLeft % 60;
  el.textContent = m + ":" + String(s).padStart(2, "0");
  el.classList.toggle("timer-done", session.timerLeft === 0);
  if (btn) btn.textContent = session.timerRunning ? "⏸ Pause" : "▶ Start";
}

function nextExercise() {
  if (!session) return;
  markDone(session.exercises[session.step]);
  if (session.step < session.exercises.length - 1) {
    session.step++;
    stopTimer();
    session.timerLeft = ALL_EXERCISES[session.exercises[session.step]].secs;
    renderSession();
  } else {
    // Session fertig
    if (session.progId != null) completeProgramDay(session.progId, session.dayIdx);
    const wasProgram = session.progId != null;
    stopTimer();
    session = null;
    renderSessionComplete(wasProgram);
  }
}

function cancelSession() {
  stopTimer();
  session = null;
  render();
}

function renderSession() {
  const app = document.getElementById("app");
  const ex = ALL_EXERCISES[session.exercises[session.step]];
  const lvl = LEVELS[ex.level];
  app.innerHTML = `
    <div class="session-player">
      <div class="session-progress">Übung ${session.step + 1} von ${session.exercises.length}</div>
      <div class="session-dots">
        ${session.exercises.map((_, i) => `<span class="s-dot ${i < session.step ? "done" : ""} ${i === session.step ? "current" : ""}"></span>`).join("")}
      </div>
      <div class="session-card">
        <span class="level-badge ${lvl.cls}">${lvl.label}</span>
        <h2>${ex.title}</h2>
        <div class="exercise-dose">${ex.dose}</div>
        <p>${ex.desc}</p>
        <div class="timer-box">
          <div class="timer-display" id="timerDisplay"></div>
          <div class="timer-controls">
            <button class="btn btn-done" id="timerToggleBtn" onclick="toggleTimer()">▶ Start</button>
            <button class="btn btn-video" onclick="resetTimer()">↺ Zurücksetzen</button>
          </div>
        </div>
        ${ex.category === "mental" ? "" : `<a class="btn btn-video" target="_blank" rel="noopener"
           href="${youtubeSearchUrl("Eishockey " + ex.title + " Übung")}">▶ Video-Tipps</a>`}
      </div>
      <div class="session-actions">
        <button class="btn btn-next" onclick="nextExercise()">
          ${session.step < session.exercises.length - 1 ? "✓ Fertig – nächste Übung" : "🏁 Training abschliessen"}
        </button>
        <button class="btn-reset" onclick="cancelSession()">Abbrechen</button>
      </div>
    </div>
  `;
  updateTimerDisplay();
  updateHeaderStats();
}

function renderSessionComplete(wasProgram) {
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="session-player">
      <div class="session-card session-complete">
        <div class="complete-emoji">🎉🏒</div>
        <h2>Training geschafft!</h2>
        <p>Super gemacht! ${wasProgram ? "Der Programmtag ist abgehakt." : "Alle Übungen erledigt."} Punkte und Streak wurden gutgeschrieben.</p>
        <button class="btn btn-next" onclick="activeTab='${wasProgram ? "programme" : "heute"}'; syncTabs(); render();">Weiter</button>
      </div>
    </div>
  `;
  updateHeaderStats();
}

// ---------- Seiten ----------
function levelBadge(level) {
  const lvl = LEVELS[level];
  return `<span class="level-badge ${lvl.cls}">${lvl.label}</span>`;
}

function renderExerciseCard(exercise) {
  const done = isDoneToday(exercise.id);
  return `
    <div class="exercise-card ${done ? "done" : ""}">
      <div class="exercise-title">
        <span>${exercise.title}</span>
        <span class="exercise-dose">${exercise.dose}</span>
      </div>
      <div>${levelBadge(exercise.level)}</div>
      <div class="exercise-desc">${exercise.desc}</div>
      <div class="card-actions">
        <a class="btn btn-video" target="_blank" rel="noopener"
           href="${youtubeSearchUrl("Eishockey " + exercise.title + " Übung")}">
          ▶ Video-Tipps
        </a>
        <button class="btn btn-done ${done ? "is-done" : ""}" onclick="toggleExercise('${exercise.id}')">
          ${done ? "✓ Erledigt" : "Als erledigt markieren"}
        </button>
      </div>
    </div>
  `;
}

function setLevelFilter(lvl) {
  levelFilter = lvl;
  render();
}

function renderCategoryPage(catKey) {
  const cat = CATEGORIES[catKey];
  const exercises = cat.exercises.filter(e => levelFilter === 0 || e.level === levelFilter);
  return `
    <div class="section-title">${cat.emoji} ${cat.label}</div>
    <div class="section-sub">${cat.subtitle}</div>
    <div class="level-filter">
      <button class="filter-btn ${levelFilter === 0 ? "active" : ""}" onclick="setLevelFilter(0)">Alle</button>
      <button class="filter-btn ${levelFilter === 1 ? "active" : ""}" onclick="setLevelFilter(1)">🟢 Anfänger</button>
      <button class="filter-btn ${levelFilter === 2 ? "active" : ""}" onclick="setLevelFilter(2)">🟡 Fortgeschritten</button>
      <button class="filter-btn ${levelFilter === 3 ? "active" : ""}" onclick="setLevelFilter(3)">🔴 Profi</button>
    </div>
    <div class="quick-session-row">
      <button class="btn btn-next" onclick='startSession(${JSON.stringify(exercises.map(e => e.id))})'>
        ▶ Alle ${exercises.length} Übungen als geführtes Training starten
      </button>
    </div>
    <div class="exercise-grid">
      ${exercises.map(renderExerciseCard).join("")}
    </div>
  `;
}

function toggleSommer() {
  state.sommerAktiv = !state.sommerAktiv;
  saveState(state);
  render();
}

function sommerBanner(sommer) {
  if (!sommer) return "";
  return `<div class="sommer-banner">🌞 Sommerplan U14 · Woche ${sommer.week} / 8 · Phase ${sommer.phase}: ${SOMMER_PHASEN[sommer.phase].name}</div>`;
}

function sommerToggleBtn() {
  const heute = sommerInfoForDate(new Date());
  const inRange = (() => { const s = state.sommerAktiv; state.sommerAktiv = true; const r = sommerInfoForDate(new Date()); state.sommerAktiv = s; return !!r; })();
  if (!inRange) return "";
  return `<button class="btn-reset sommer-toggle" onclick="toggleSommer()">${state.sommerAktiv !== false ? "Sommerplan pausieren (normaler Rhythmus)" : "🌞 Sommerplan wieder aktivieren"}</button>`;
}

function renderHeutePage() {
  const { theme, ids, isBossFriday, isRest, sommer } = todaySession();
  if (isRest) {
    const rnd = seededRandom(todayKey());
    const stretchIds = seededPick(CATEGORIES.beweglichkeit.exercises.map(e => e.id), 2, rnd);
    const stretched = stretchIds.every(isDoneToday);
    return `
      <div class="heute-hero">
        <div class="heute-greeting">Hey ${PLAYER.name}! 🏒 ${PLAYER.club}</div>
        ${sommerBanner(sommer)}
        <div class="heute-day">${theme.emoji} ${theme.name}</div>
        <p class="heute-motto">${theme.motto} Dein Streak bleibt heute auch ohne Training erhalten.</p>
        <div class="heute-done-banner" style="margin-top:14px;">😴 Beine hochlegen, Akku laden – Erholung ist auch Training!</div>
        ${stretched
          ? `<p class="heute-motto">✅ Lockeres Dehnen erledigt – perfekter Ruhetag!</p>`
          : `<button class="btn btn-video" style="width:100%; margin-top:10px; justify-content:center;" onclick='startSession(${JSON.stringify(stretchIds)})'>
              🧘 Optional: 5 Min lockeres Dehnen (${stretchIds.map(id => ALL_EXERCISES[id].title).join(" + ")})
            </button>`}
      </div>
      <div class="reset-row">${sommerToggleBtn()}</div>
    `;
  }
  const doneCount = ids.filter(isDoneToday).length;
  const allDone = doneCount === ids.length;
  const openIds = ids.filter(id => !isDoneToday(id));
  const totalMin = Math.round(ids.reduce((s, id) => s + ALL_EXERCISES[id].secs, 0) / 60) + ids.length;
  const ch = currentChallenge();
  const chDone = challengeDoneThisWeek();
  return `
    <div class="heute-hero">
      <div class="heute-greeting">Hey ${PLAYER.name}! 🏒 ${PLAYER.club}</div>
      ${sommerBanner(sommer)}
      <div class="heute-day">${theme.emoji} ${theme.name}</div>
      <p class="heute-motto">${theme.motto} Ca. ${totalMin} Minuten.</p>
      ${allDone ? `<div class="heute-done-banner" style="margin-top:14px;">🎉 Tagestraining geschafft! Bis morgen, Heldin!</div>` : ""}
      <div class="heute-list">
        ${ids.map((id, i) => {
          const ex = ALL_EXERCISES[id];
          const done = isDoneToday(id);
          return `
            <div class="heute-item ${done ? "done" : ""}">
              <span class="num">${i + 1}</span>
              <span class="txt">${ex.title}</span>
              <span class="exercise-dose">${ex.dose}</span>
              <span class="check">${done ? "✅" : ""}</span>
            </div>
          `;
        }).join("")}
      </div>
      ${allDone ? "" : `
        <button class="btn btn-next" style="width:100%;" onclick='startSession(${JSON.stringify(openIds)})'>
          ▶ ${doneCount > 0 ? "Weitermachen" : "Training starten"} (${openIds.length} Übung${openIds.length === 1 ? "" : "en"})
        </button>
      `}
    </div>
    ${isBossFriday ? `
      <div class="challenge-card">
        <span class="challenge-tag">Wochen-Challenge</span>
        <div class="challenge-title">${ch.emoji} ${ch.title}</div>
        <div class="challenge-desc">${ch.desc}</div>
        <button class="btn btn-challenge ${chDone ? "is-done" : ""}" onclick="completeChallenge()" ${chDone ? "disabled" : ""}>
          ${chDone ? "✓ Challenge geschafft! +50 Punkte" : "Challenge geschafft? Abhaken! (+50 Punkte)"}
        </button>
      </div>
    ` : ""}
    <div class="reset-row">${sommerToggleBtn()}</div>
  `;
}

function renderPlanPage() {
  const today = new Date();
  const todayStr = todayKey();
  // Montag der aktuellen Woche als Startpunkt
  const start = new Date(today);
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));

  let weeksHtml = "";
  for (let w = 0; w < 8; w++) {
    const friday = new Date(start);
    friday.setDate(start.getDate() + w * 7 + 4);
    const ch = challengeForDate(friday);
    const soWeek = sommerInfoForDate(friday);
    const weekTag = soWeek
      ? `🌞 Sommerplan Phase ${soWeek.phase}: ${SOMMER_PHASEN[soWeek.phase].name}`
      : `${ch.emoji} ${ch.title}`;
    const monday = new Date(start);
    monday.setDate(start.getDate() + w * 7);
    const sunday = new Date(start);
    sunday.setDate(start.getDate() + w * 7 + 6);
    const fmt = d => d.getDate() + "." + (d.getMonth() + 1) + ".";

    let daysHtml = "";
    for (let i = 0; i < 7; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + w * 7 + i);
      const key = d.toISOString().slice(0, 10);
      const s = sessionForDate(d);
      const isToday = key === todayStr;
      const isPast = key < todayStr;
      const wasActive = isPast && (state.days[key] || []).length > 0;
      if (s.isRest) {
        daysHtml += `
          <div class="plan-day plan-rest ${isToday ? "plan-today" : ""} ${isPast ? "plan-past" : ""}">
            <span class="plan-date">${["So","Mo","Di","Mi","Do","Fr","Sa"][d.getDay()]} ${fmt(d)}</span>
            <span class="plan-theme">${s.theme.emoji} ${s.theme.name}</span>
            <span class="plan-meta">${isToday ? "HEUTE" : isPast ? (wasActive ? "✅" : "😴") : "frei"}</span>
          </div>
        `;
        continue;
      }
      daysHtml += `
        <details class="plan-day ${isToday ? "plan-today" : ""} ${isPast ? "plan-past" : ""}">
          <summary>
            <span class="plan-date">${["So","Mo","Di","Mi","Do","Fr","Sa"][d.getDay()]} ${fmt(d)}</span>
            <span class="plan-theme">${s.theme.emoji} ${s.theme.name}</span>
            <span class="plan-meta">${isToday ? "HEUTE" : isPast ? (wasActive ? "✅" : "–") : s.ids.length + " Übungen"}</span>
          </summary>
          <ul class="plan-exlist">
            ${s.ids.map(id => { const ex = ALL_EXERCISES[id]; return `<li>${ex.title} <span class="exercise-dose">${ex.dose}</span></li>`; }).join("")}
            ${s.isBossFriday ? `<li class="plan-challenge-li">${ch.emoji} Wochen-Challenge: <strong>${ch.title}</strong> – ${ch.desc}</li>` : ""}
          </ul>
        </details>
      `;
    }

    weeksHtml += `
      <div class="plan-week">
        <div class="plan-week-head">
          <span class="plan-week-title">Woche ${w + 1}</span>
          <span class="plan-week-range">${fmt(monday)} – ${fmt(sunday)}</span>
          <span class="plan-week-challenge">${weekTag}</span>
        </div>
        ${daysHtml}
      </div>
    `;
  }

  const progHtml = PROGRAMS.map(p => {
    const { done, total } = programProgress(p);
    const remaining = total - done;
    if (remaining <= 0) {
      return `<div class="plan-prog"><span>${p.emoji} ${p.title}</span><span class="plan-prog-info">🏆 abgeschlossen</span></div>`;
    }
    const end = new Date(today);
    end.setDate(end.getDate() + remaining - 1);
    const fmt = d => d.getDate() + "." + (d.getMonth() + 1) + ".";
    return `
      <div class="plan-prog">
        <span>${p.emoji} ${p.title}</span>
        <span class="plan-prog-info">${done > 0 ? "läuft, " : ""}noch ${remaining} Tag${remaining === 1 ? "" : "e"} · bei 1 Tag/Tag fertig am ${fmt(end)}</span>
      </div>
    `;
  }).join("");

  return `
    <div class="section-title">📆 Dein 8-Wochen-Plan</div>
    <div class="section-sub">Jeden Tag antippen, um die Übungen zu sehen. Die Trainings stehen schon fest – so weisst du immer, was kommt.</div>
    <div class="section-title" style="font-size:1.05rem;">Programme</div>
    <div class="plan-prog-list">${progHtml}</div>
    <div class="section-title" style="font-size:1.05rem; margin-top:20px;">Tagestrainings</div>
    ${weeksHtml}
  `;
}

function renderProgramsPage() {
  return `
    <div class="section-title">📅 Trainingsprogramme</div>
    <div class="section-sub">Strukturierte Programme mit klarem Ziel – Tag für Tag durchziehen wie die Profis!</div>
    <div class="program-list">
      ${PROGRAMS.map(prog => {
        const { done, total } = programProgress(prog);
        const curDay = currentProgramDay(prog);
        const pct = Math.round((done / total) * 100);
        const finished = curDay === -1;
        const dayExercises = finished ? [] : prog.days[curDay].map(id => ALL_EXERCISES[id]);
        return `
          <div class="program-card">
            <div class="program-head">
              <div>
                <div class="program-title">${prog.emoji} ${prog.title}</div>
                <div class="program-goal">${prog.goal}</div>
              </div>
              <div class="program-week">${prog.weeks} Wochen</div>
            </div>
            <div class="bar-bg"><div class="bar-fill" style="width:${pct}%"></div></div>
            <div class="program-status">
              ${finished
                ? `🏆 Programm abgeschlossen! Stark!`
                : `Tag ${curDay + 1} von ${total} · ${pct}% geschafft`}
            </div>
            ${finished ? "" : `
              <div class="day-preview">
                Heute: ${dayExercises.map(e => e.title).join(" · ")}
              </div>
              <button class="btn btn-next" onclick="startDay('${prog.id}', ${curDay})">
                ▶ Tag ${curDay + 1} starten
              </button>
            `}
            ${done > 0 ? `<button class="btn-reset prog-reset" onclick="resetProgram('${prog.id}')">Programm zurücksetzen</button>` : ""}
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function resetProgram(progId) {
  if (confirm("Dieses Programm wirklich von vorne beginnen?")) {
    delete state.programs[progId];
    saveState(state);
    render();
  }
}

function renderDashboard() {
  const streak = getStreak();
  const points = totalPoints();
  const level = Math.floor(points / 100) + 1;
  const totalExercisesToday = Object.values(CATEGORIES).reduce((s, c) => s + c.exercises.length, 0);
  const doneToday = (state.days[todayKey()] || []).length;
  const catCounts = completionsByCategory();

  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const list = state.days[key] || [];
    days.push({
      label: d.toLocaleDateString("de-DE", { weekday: "short" }),
      dateNum: d.getDate(),
      active: list.length > 0
    });
  }

  const activePrograms = PROGRAMS.map(p => ({ p, prog: programProgress(p), cur: currentProgramDay(p) }))
    .filter(x => x.prog.done > 0 && x.cur !== -1);

  return `
    <div class="section-title">📊 Deine Übersicht</div>
    <div class="section-sub">So läuft dein Training gerade</div>

    <div class="dash-grid">
      <div class="dash-card">
        <div class="big">${doneToday} / ${totalExercisesToday}</div>
        <div class="label">Übungen heute</div>
      </div>
      <div class="dash-card">
        <div class="big">🔥 ${streak}</div>
        <div class="label">Tage-Streak</div>
      </div>
      <div class="dash-card">
        <div class="big">⭐ ${points}</div>
        <div class="label">Punkte gesamt</div>
      </div>
      <div class="dash-card">
        <div class="big">🏆 ${level}</div>
        <div class="label">Level</div>
      </div>
    </div>

    ${activePrograms.length > 0 ? `
      <div class="section-title" style="font-size:1.1rem;">Laufende Programme</div>
      <div class="category-progress" style="margin-bottom:20px;">
        ${activePrograms.map(({ p, prog, cur }) => `
          <div class="cat-row">
            <div class="cat-name">${p.emoji} ${p.title}</div>
            <div class="bar-bg"><div class="bar-fill" style="width:${Math.round((prog.done / prog.total) * 100)}%"></div></div>
            <button class="btn btn-done" style="padding:6px 10px;" onclick="startDay('${p.id}', ${cur})">Tag ${cur + 1} ▶</button>
          </div>
        `).join("")}
      </div>
    ` : ""}

    <div class="section-title" style="font-size:1.1rem;">Letzte 7 Tage</div>
    <div class="calendar-strip">
      ${days.map(d => `
        <div class="day-dot ${d.active ? "active" : ""}">
          <span class="d">${d.label}</span>${d.dateNum}
        </div>
      `).join("")}
    </div>

    <div class="section-title" style="font-size:1.1rem; margin-top:24px;">Fortschritt pro Kategorie</div>
    <div class="category-progress">
      ${Object.entries(CATEGORIES).map(([key, cat]) => {
        const count = catCounts[key] || 0;
        const pct = Math.min(100, (count / (cat.exercises.length * 4)) * 100);
        return `
          <div class="cat-row">
            <div class="cat-name">${cat.emoji} ${cat.label}</div>
            <div class="bar-bg"><div class="bar-fill" style="width:${pct}%"></div></div>
            <div class="cat-count">${count}x</div>
          </div>
        `;
      }).join("")}
    </div>

    ${renderRewards()}

    <div class="section-title" style="font-size:1.1rem; margin-top:24px;">🏅 Abzeichen (${(state.badges || []).length} / ${BADGES.length})</div>
    <div class="badge-grid">
      ${BADGES.map(b => {
        const unlocked = (state.badges || []).includes(b.id);
        return `
          <div class="badge-tile ${unlocked ? "unlocked" : "locked"}" title="${b.desc}">
            <div class="badge-emoji">${unlocked ? b.emoji : "🔒"}</div>
            <div class="badge-title">${b.title}</div>
            <div class="badge-desc">${b.desc}</div>
          </div>
        `;
      }).join("")}
    </div>

    <div class="section-title" style="font-size:1.1rem; margin-top:24px;">📋 Übungen per Excel anpassen</div>
    <div class="section-sub" style="margin-bottom:10px;">Liste herunterladen, in Excel anpassen (Zeilen ändern, ergänzen, löschen) und wieder hochladen. Spalten: Kategorie, ID, Titel, Dosierung, Sekunden, Level (1–3), Beschreibung.</div>
    <div class="excel-row">
      <button class="btn btn-done" onclick="exportExcel()">⬇️ Übungen als Excel herunterladen</button>
      <button class="btn btn-done" onclick="document.getElementById('excelUpload').click()">⬆️ Excel hochladen</button>
      <input type="file" id="excelUpload" accept=".xlsx,.xls" style="display:none" onchange="importExcel(this)">
      ${localStorage.getItem(CUSTOM_KEY) ? `<button class="btn-reset" onclick="resetCustomExercises()">Eigene Liste verwerfen (Standard wiederherstellen)</button>` : ""}
    </div>
    ${localStorage.getItem(CUSTOM_KEY) ? `<div class="excel-note">✏️ Aktiv: deine eigene Excel-Übungsliste (${Object.keys(ALL_EXERCISES).length} Übungen)</div>` : ""}

    <div class="reset-row">
      <button class="btn-reset" onclick="resetProgress()">Fortschritt zurücksetzen</button>
    </div>
  `;
}

function resetProgress() {
  if (confirm("Wirklich den gesamten Fortschritt löschen?")) {
    state = { days: {}, programs: {}, badges: [], challenges: [], rewards: [] };
    saveState(state);
    render();
  }
}

function updateHeaderStats() {
  document.getElementById("streakValue").textContent = getStreak();
  document.getElementById("pointsValue").textContent = totalPoints();
  document.getElementById("levelValue").textContent = Math.floor(totalPoints() / 100) + 1;
}

function syncTabs() {
  document.querySelectorAll(".tab-btn").forEach(b =>
    b.classList.toggle("active", b.dataset.tab === activeTab)
  );
}

function render() {
  if (session) { renderSession(); return; }
  const app = document.getElementById("app");
  if (activeTab === "heute") app.innerHTML = renderHeutePage();
  else if (activeTab === "dashboard") app.innerHTML = renderDashboard();
  else if (activeTab === "programme") app.innerHTML = renderProgramsPage();
  else if (activeTab === "plan") app.innerHTML = renderPlanPage();
  else app.innerHTML = renderCategoryPage(activeTab);
  updateHeaderStats();
}

document.getElementById("tabs").addEventListener("click", (e) => {
  const btn = e.target.closest(".tab-btn");
  if (!btn) return;
  if (session && !confirm("Laufendes Training abbrechen?")) return;
  stopTimer();
  session = null;
  activeTab = btn.dataset.tab;
  levelFilter = 0;
  syncTabs();
  render();
});

render();
