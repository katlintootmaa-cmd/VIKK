# Numbrimäng (JavaScript)

Terminalis töötav numbri arvamise mäng. Arvuti mõtleb välja salanumbri ja mängija püüab selle võimalikult väheste pakkumistega ära arvata. Mäng käib [Bun](https://bun.sh/)iga.

## Käivitamine

Ava terminal selles kaustas ja käivita:

```
bun index.js
```

või

```
bun start
```

## Kuidas mängida

1. Sisesta oma nimi.
2. Vali suurim number (2–1000). Enter jätab vaikimisi väärtuse 10.
3. Paku numbreid. Iga vale pakkumise järel ütleb mäng, kas salanumber on **suurem** või **väiksem**, ja näitab vahemikku, kus see veel olla saab.
4. Pärast võitu vajuta Enter uue vooru jaoks, `m`, et suurimat numbrit muuta, või `q`, et väljuda.

## Edetabel

Tulemused salvestatakse faili `edetabel.json`. Iga suurima numbri kohta on eraldi edetabel. Kõrgemal on mängija, kes arvas numbri ära kõige väiksema arvu pakkumistega. Nime suurtähed ei loe: „Mari“ ja „mari“ on sama mängija.

## Failid

- `index.js` – kogu mängu kood
- `package.json` – käivitamise käsk
- `edetabel.json` – tekib mängimise käigus

## Autor

Kätlin Tootmaa
