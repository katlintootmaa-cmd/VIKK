import { createInterface } from "node:readline";

// ---------- Seaded ----------

const MIN = 1;
const VAIKIMISI_MAX = 10;
const VAIKSEIM_MAX = 2;
const SUURIM_MAX = 1000;
const KIIRVALIKUD = [10, 100, 1000];
const EDETABELI_PIKKUS = 10;
const edetabeliFail = Bun.file(new URL("./edetabel.json", import.meta.url));

// ---------- Värvid terminalis ----------

const varvid = Boolean(process.stdout.isTTY) && process.env.NO_COLOR === undefined;
const stiil = {
  pealkiri: (tekst) => varvid ? `\x1b[1;36m${tekst}\x1b[0m` : tekst,
  roheline: (tekst) => varvid ? `\x1b[32m${tekst}\x1b[0m` : tekst,
  hall: (tekst) => varvid ? `\x1b[2m${tekst}\x1b[0m` : tekst,
};

// ---------- Edetabel ----------

// Iga rida: { nimi, max, parimPakkumisteArv, mange }
async function loeEdetabel() {
  try {
    const andmed = await edetabeliFail.json();
    return Array.isArray(andmed) ? andmed : [];
  } catch {
    // Faili pole veel või see on katki – alustame tühjalt.
    return [];
  }
}

async function salvestaEdetabel(edetabel) {
  await Bun.write(edetabeliFail, JSON.stringify(edetabel, null, 2) + "\n");
}

function leiaMangija(edetabel, nimi, max) {
  return edetabel.find((rida) =>
    rida.nimi.toLowerCase() === nimi.toLowerCase() && (max === undefined || rida.max === max),
  );
}

async function salvestaTulemus(nimi, max, voidetiPakkumistega) {
  const edetabel = await loeEdetabel();
  let mangija = leiaMangija(edetabel, nimi, max);
  if (!mangija) {
    mangija = { nimi, max, mange: 0 };
    edetabel.push(mangija);
  }
  mangija.mange++;

  const uusRekord = mangija.parimPakkumisteArv === undefined || voidetiPakkumistega < mangija.parimPakkumisteArv;
  if (voidetiPakkumistega !== undefined && uusRekord) {
    mangija.parimPakkumisteArv = voidetiPakkumistega;
  }

  await salvestaEdetabel(edetabel);
  return { edetabel, mangija };
}

function naitaEdetabelit(edetabel, max, praeguneMangija) {
  console.log(stiil.pealkiri(`\n🏆 Edetabel (${MIN}–${max})`));

  const read = edetabel.filter((rida) => rida.max === max && rida.parimPakkumisteArv !== undefined);
  if (read.length === 0) {
    console.log(stiil.hall("Tulemusi veel pole."));
    return;
  }

  // Vähem pakkumisi on parem. Võrdse tulemuse korral järjestame nime järgi.
  read.sort((a, b) => a.parimPakkumisteArv - b.parimPakkumisteArv || a.nimi.localeCompare(b.nimi, "et"));

  const prindiRida = (rida, indeks) => {
    const koht = `${indeks + 1}.`.padStart(4);
    const nimi = rida.nimi.slice(0, 20).padEnd(20);
    const pakkumised = String(rida.parimPakkumisteArv).padStart(10);
    const mangud = String(rida.mange).padStart(7);
    const mina = rida.nimi === praeguneMangija?.nimi ? " ← sina" : "";
    console.log(`${koht}  ${nimi}${pakkumised}${mangud}${mina}`);
  };

  console.log("Koht  Mängija              Pakkumisi  Mänge");
  read.slice(0, EDETABELI_PIKKUS).forEach(prindiRida);

  // Kui mängija ei mahu esikümnesse, näitame tema rida eraldi.
  const minuKoht = read.findIndex((rida) => rida.nimi === praeguneMangija?.nimi);
  if (minuKoht >= EDETABELI_PIKKUS) {
    console.log(stiil.hall("-".repeat(46)));
    prindiRida(read[minuKoht], minuKoht);
  }
}

// ---------- Sisend ----------

const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: Boolean(process.stdin.isTTY) });
// Iteraator hoiab ridu järjekorras alles, nii et ka kleebitud või failist suunatud sisend ei kao.
const sisendiRead = rl[Symbol.asyncIterator]();

async function kusi(kusimus) {
  process.stdout.write(kusimus);
  const rida = await sisendiRead.next();
  if (!process.stdin.isTTY || rida.done) process.stdout.write("\n");
  return rida.done ? undefined : rida.value.trim();
}

function tahabLopetada(vastus) {
  return vastus === undefined || ["q", "välju"].includes(vastus.toLowerCase());
}

function onTaisarv(tekst) {
  return /^\d+$/.test(tekst);
}

// ---------- Mäng ----------

async function valiMaksimum(vaikimisi) {
  console.log(`Kiirvalikud: ${KIIRVALIKUD.join(", ")}.`);
  while (true) {
    const vastus = await kusi(`Suurim number (${VAIKSEIM_MAX}–${SUURIM_MAX}, Enter = ${vaikimisi}, q = välju): `);
    if (tahabLopetada(vastus)) return undefined;
    if (vastus === "") return vaikimisi;

    const max = Number(vastus);
    if (onTaisarv(vastus) && max >= VAIKSEIM_MAX && max <= SUURIM_MAX) return max;
    console.log(`Palun sisesta täisarv ${VAIKSEIM_MAX} kuni ${SUURIM_MAX}.`);
  }
}

async function mangiVoor(nimi, max) {
  const salanumber = Math.floor(Math.random() * (max - MIN + 1)) + MIN;
  let pakkumisi = 0;
  let voitis = false;
  let vahemikuAlgus = MIN;
  let vahemikuLopp = max;

  console.log(`\nArva ära number ${MIN} kuni ${max}! Väljumiseks kirjuta q.`);

  while (true) {
    const vastus = await kusi("Sinu pakkumine: ");
    if (tahabLopetada(vastus)) {
      console.log(`Salanumber oli ${salanumber}.`);
      break;
    }

    const pakkumine = Number(vastus);
    if (!onTaisarv(vastus) || pakkumine < MIN || pakkumine > max) {
      console.log(`Palun sisesta täisarv ${MIN} kuni ${max}.`);
      continue;
    }

    pakkumisi++;
    if (pakkumine === salanumber) {
      voitis = true;
      console.log(stiil.roheline(`🎉 Õige! Number oli ${salanumber}.`));
      break;
    }

    if (pakkumine < salanumber) {
      vahemikuAlgus = Math.max(vahemikuAlgus, pakkumine + 1);
      console.log("⬆️  Suurem!");
    } else {
      vahemikuLopp = Math.min(vahemikuLopp, pakkumine - 1);
      console.log("⬇️  Väiksem!");
    }
    console.log(stiil.hall(`Võimalik vahemik: ${vahemikuAlgus}–${vahemikuLopp}`));
  }

  console.log(`Pakkumisi: ${pakkumisi}`);

  // Salvestame ainult siis, kui mängija tegi vähemalt ühe pakkumise.
  let edetabel = await loeEdetabel();
  let mangija = leiaMangija(edetabel, nimi, max);
  if (pakkumisi > 0) {
    try {
      ({ edetabel, mangija } = await salvestaTulemus(nimi, max, voitis ? pakkumisi : undefined));
    } catch {
      console.log(stiil.hall("Edetabelit ei õnnestunud salvestada."));
    }
  }

  naitaEdetabelit(edetabel, max, mangija);
  return voitis;
}

async function mangi() {
  console.log(stiil.pealkiri("🎮 NUMBRIMÄNG"));

  let nimi = await kusi("Mis on sinu nimi? ");
  while (nimi === "") nimi = await kusi("Palun sisesta oma nimi: ");
  if (nimi === undefined) return;

  const vanaMangija = leiaMangija(await loeEdetabel(), nimi);
  console.log(vanaMangija ? `Tere tulemast tagasi, ${vanaMangija.nimi}! 😎` : `Tere, ${nimi}! 😎`);

  let max = await valiMaksimum(VAIKIMISI_MAX);
  while (max !== undefined && await mangiVoor(nimi, max)) {
    let vastus = await kusi("\nEnter = uus voor, m = muuda suurimat numbrit, q = välju: ");
    while (!tahabLopetada(vastus) && vastus !== "" && vastus.toLowerCase() !== "m") {
      vastus = await kusi("Vajuta Enter või kirjuta m või q: ");
    }
    if (tahabLopetada(vastus)) break;
    if (vastus.toLowerCase() === "m") max = await valiMaksimum(max);
  }

  console.log(`\n👋 Aitäh mängimast, ${nimi}!`);
}

try {
  await mangi();
} finally {
  rl.close();
}
