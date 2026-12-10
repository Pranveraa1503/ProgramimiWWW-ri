# Java XI — Katalogu i parë me React

## Çfarë mëson

JSX, komponentë, props, key dhe useState.

Referencë tematike: kap. 11 (bazat) të librit.

## Skenari

Rindërto një katalog të vogël si komponentë React, duke ruajtur sjelljen që tashmë kupton në JS.

## Kërkesat për studentin

1. Krijo projekt Vite me template react (JavaScript); ndiq udhëzuesin e konfigurimit.
2. Krijo App, ActivityCard dhe FilterBar; dërgo të dhënat përmes props.
3. Shto kërkim si input i kontrolluar me useState; filtro listën gjatë render-it.
4. Përdor key={activity.id}; shfaq numrin e rezultateve dhe gjendjen bosh.
5. Mos përdor querySelector, innerHTML ose ndryshim manual të DOM brenda komponentëve.

## Rastet e pranimit

- [ ] Në nisje shfaqen tetë aktivitete.
- [ ] Kërkimi "POSTER" jep një kartë; "zzzz" jep gjendjen bosh.
- [ ] Ndryshimi i një objekti në data.js ndryshon kartën përkatëse pa ndryshim në komponent.



## Dorëzimi dhe GitHub

Puno në JavaXI/ të repository-t individual. Dorëzo kodin, asetet lokale dhe README.md me: çfarë realizove, hapat e hapjes, hyrje → rezultat i pritur → rezultat i marrë për testet, përgjigjen e reflektimit dhe deklarimin e AI/burimeve. Për React dorëzo edhe package.json dhe lockfile; mos dorëzo node_modules/ ose dist/.

Nga rrënja e repository-t:

```sh
git status
git add JavaXI
git commit -m "JavaXI: realizimi dhe testet"
git push
```



