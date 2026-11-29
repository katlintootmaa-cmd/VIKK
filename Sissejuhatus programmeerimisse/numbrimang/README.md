# Guess the Number

Buniga terminalis töötav TypeScripti mäng. Sisesta oma nimi ja vali maksimumiks täisarv 2–1000. Kiirvalikud on 10, 100 ja 1000. Esimeses voorus jätab Enter maksimumiks 10. Arvuti valib juhusliku täisarvu ühest valitud maksimumini. `Higher` tähendab, et õige number on suurem, ning `Lower`, et see on väiksem. Maksimumi valimisel või pakkumise ajal saad väljuda käsuga `q` või `quit`.

Tulemus on kehtivate pakkumiste koguarv koos õige pakkumisega. Esimesel katsel võites on tulemus 1. Vigased sisestused pakkumiste arvu ei suurenda. Pärast esimest kehtivat pakkumist läheb ka pooleli jäetud voor mängude arvestusse. Parim tulemus tuleb võidetud voorust.

Pärast valet pakkumist kuvab mäng ka allesjäänud vahemiku. Näiteks kui 50 järel tuleb `Higher` ja 75 järel `Lower`, kuvatakse `Possible range: 51–74`.

Pärast võitu alustab Enter sama nime ja maksimumiga uut vooru. Maksimumi muutmiseks sisesta `c`. Seejärel jätab Enter senise maksimumi. Mängu lõpetamiseks sisesta `q` või `quit`.

Edetabel kuvab sama maksimumiga voorude kümme parimat mängijat. Väiksem pakkumiste arv annab parema koha. Võrdse tulemuse korral määrab järjestuse nimi. Kui sinu koht jääb esikümnest välja, kuvatakse see eraldusjoone all. `leaderboard.json` salvestab sinu parima tulemuse, mängude arvu ja viimase mängu aja iga maksimumi kohta eraldi. Nime suurtähed ja väiketähed kuuluvad samale mängijale.

Vanad kirjed ja mängude arv säilivad failis. Vana skoor 0 läheb ühe pakkumisega võiduna edetabelisse, kui vahemik on teada. Negatiivse skooriga kirje võis tulla ka pooleli jäetud voorust, seega saab mängija sellise kirje puhul edetabelikoha järgmise võiduga.

Käivita hoidla juurkaustast PowerShellis järgmiste käskudega.

```powershell
Set-Location 'Sissejuhatus programmeerimisse/numbrimang'
bun start
```

Samas kaustas töötab ka `bun run index.ts`.

## Esitluse näidisvoor

1. Käivita `bun start`, sisesta nimi ja proovi maksimumiks `1`. Mäng küsib maksimumi uuesti.
2. Vali maksimumiks `20`. Mäng kuvab vahemiku 1–20 ning lükkab pakkumise `21` tagasi.
3. Paku `10` ja järgi vihjet kuni õige vastuseni. Näita tulemust ja edetabelit.
4. Vajuta Enterit, et alustada uut vooru samas vahemikus. Pärast järgmist võitu sisesta `c` ja vali maksimumiks 10.
