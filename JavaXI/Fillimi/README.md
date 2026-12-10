# Java XI — Katalogu i parë me React



Ndërtova një katalog aktivitetesh me React dhe Vite. Projekti ka tre komponentë:

- **App**: mban gjendjen e kërkimit me `useState` dhe filtron listën gjatë render-it.
- **ActivityCard**: shfaq një aktivitet (titulli, kategoria, çmimi, vendet e lira) që e merr përmes props.
- **FilterBar**: fusha e kërkimit si input i kontrolluar dhe numri i rezultateve.

Listat shfaqen me `key={activity.id}`. Kur kërkimi nuk gjen asgjë, shfaqet mesazhi për rezultat bosh. Kodi nuk përdor `querySelector`, `innerHTML` ose ndryshim manual të DOM.

## Hapat e hapjes

1. Hap terminalin në këtë dosje.
2. `npm install`
3. `npm run dev`
4. Hap adresën që tregon Vite (p.sh. http://127.0.0.1:5173/).

Për kontroll prodhimi: `npm run build`.

## Testet

| Hyrja | Rezultati i pritur | Rezultati i marrë |
|---|---|---|
| Hapja e faqes pa kërkim | Shfaqen 8 aktivitete | Shfaqen 8 aktivitete, "Rezultate: 8" |
| Kërkimi "POSTER" | Shfaqet 1 kartë | Shfaqet vetëm "Poster me tipografi" |
| Kërkimi "zzzz" | Gjendja bosh | Shfaqet "Asnjë aktivitet nuk përputhet me kërkimin." |
| Ndryshimi i `price` te `data.js` (5 → 15) | Karta përkatëse ndryshon pa ndryshuar komponentin | Karta "Riparo biçikletën" tregoi 15 € |

## Reflektimi
## Reflektimi

Në versionin me JavaScript të thjeshtë duhej ta gjeja elementin me `querySelector`, ta fshija listën dhe ta ndërtoja përsëri me dorë sa herë ndryshonte kërkimi. Me React përshkruaj vetëm si duhet të duket faqja për një gjendje të caktuar, dhe React e përditëson DOM-in vetë. Kur ndryshon `search`, komponenti rishfaqet dhe lista filtrohet përsëri.

Mësova që të dhënat rrjedhin nga prindi te fëmijët përmes props. `ActivityCard` nuk di asgjë për kërkimin, vetëm shfaq aktivitetin që i jepet. Për këtë arsye, kur ndryshova një çmim te `data.js`, karta u përditësua pa prekur komponentin. Kuptova gjithashtu pse duhet `key={activity.id}`: React i dallon kartat me të kur lista ndryshon.


## Deklarimi i AI dhe burimeve

- Komponentët `App`, `ActivityCard` dhe `FilterBar` i shkrova me ndihmën e Claude (AI). Kodin e lexova dhe e testova vetë.
- Claude më ndihmoi edhe me gabimet e terminalit (npm në PowerShell, dosja e gabuar).
- Burime të tjera: [p.sh. libri, kap. 11; ose "asnjë"].

