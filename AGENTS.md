# Agentide juhised

Need reeglid kehtivad kõigile selle hoidla agentidele. Alamkausta `AGENTS.md` võib neid täiendada projekti enda käskude ja nõuetega.

## Issue ja vastuvõtukriteeriumid

- Enne töö alustamist otsi GitHubist avatud ja suletud issue’sid. Otsi funktsiooni, sümptomi ja täpse veateate järgi. Kasuta sobivat olemasolevat issue’t. Kui sama viga on tagasi, viita varasemale issue’le ja kirjelda, millal see uuesti ilmnes.
- Kui sobivat issue’t pole, loo uus. Selgita vajadust ja lisa kontrollitavate vastuvõtukriteeriumide loend. Sõnasta iga kriteerium jälgitava tulemusena.
- Kirjuta pealkiri Connextra vormis `<Rollina> soovin <muudatust>, et <kasu>`. Näiteks „Mängijana soovin valida maksimumarvu, et muuta mängu raskust“.
- Kasuta sama pealkirjavormi veateate puhul ja lisa silt `bug`. Kirjelda kordamise samme, oodatud ja tegelikku käitumist, täpset veateksti ning keskkonda koos asjakohaste versioonidega. Lisa vastuvõtukriteerium, mis näitab kordamise sammudega, et viga on parandatud.

## Harud ja avaldamine

- Tee iga issue töö eraldi harus, näiteks `feature/42-valitav-maksimum` või `fix/42-sisendi-kontroll`. Viita commit’is issue numbrile. Kontrolli enne kinnituse küsimist muudatusi ja vastuvõtukriteeriume.
- Pärast hooldaja kinnitust uuenda `main`, ühenda tööharu squash-merge’iga ühe commit’ina ning saada `main` GitHubi. Kui kasutad pull request’i, vali squash-merge ja lisa kirjeldusse `Closes #<issue>`.
- Veendu, et squash-commit jõudis harusse `origin/main`. Sulge issue, kui see on veel avatud, ning lisa sulgemiskommentaari squash-commit’i viide.
- Kustuta ühendatud tööharu kohalikult ja GitHubist, kui see on seal olemas. Enne kustutamist kontrolli, et kogu haru töö on ühendatud ja ükski worktree haru enam ei kasuta.
