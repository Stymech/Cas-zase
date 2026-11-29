# Čas zase — kaj je še treba izpolniti

## Kontaktni podatki
Vse je v **`podatki.js`** — spremenite tam in stran se posodobi povsod (kontakt + kartica na zemljevidu).

- [ ] `phone` — prava telefonska številka
- [ ] `email` — pravi e-naslov
- [ ] `address` — vpišite naslov (`<br>` = nova vrstica), npr. `Ulica 1<br>5271 Vipava`
- [ ] `hours` — prava razpoložljivost / delovni čas

## Kontaktni obrazec (`index.html`, razdelek Kontakt)
Obrazec pošlje e-pošto prek brezplačne storitve [Web3Forms](https://web3forms.com).

- [ ] Na web3forms.com vpišite e-naslov podjetja → po e-pošti dobite ključ
- [ ] Ključ prilepite namesto `VNESITE-WEB3FORMS-KLJUC`
- [ ] Pošljite testno povpraševanje in preverite, da pride v nabiralnik (tudi v neželeno pošto)

## Zemljevid (`index.html`, razdelek Zemljevid)
Za predogled zemljevid kaže širše območje Vipave brez oznake, povezava »Pot do nas« pa vodi le do Vipave.

- [ ] Koordinate naslova dobite v Google Maps (desni klik na točko → klik na številke)
- [ ] V `src` iframa nastavite `bbox` na lon−0.012, lat−0.004, lon+0.012, lat+0.004 in dodajte `&marker=lat%2Clon`
- [ ] V povezavi »Pot do nas« zamenjajte `Vipava%2C%20Slovenija` s `lat,lon`

## Vsebina
- [ ] **Fotografija terapevta** za razdelek »O meni« (zdaj je slika gozda) — največ pripomore k zaupanju
- [ ] **Besedilo »O meni«** — preveriti s stranko (napisano v prvi osebi)
- [ ] **Mnenja strank** — drugo in tretje mnenje sta izmišljena primera; zamenjajte s pravimi (z dovoljenjem strank)
- [ ] **Ocena 5,0** v traku pod naslovno sliko — preverite, ali drži (npr. Google ocene)
- [ ] **Opisi storitev** — vse štiri naj potrdi stranka
- [ ] **Pogosta vprašanja** — preverite trajanje obravnave (»približno eno uro«)
- [ ] **Citat** (Jon Kabat-Zinn) — obdržati ali zamenjati
- [ ] **Cenik** — ga stranka želi na strani?

## Slike
- [ ] Štiri slike storitev se še nalagajo z Unsplash — prenesite jih v `assets/img/` in posodobite povezave
- [ ] Slika za deljenje (`og:image` v `<head>`) — ko je znana domena, nastavite na `https://domena.si/assets/img/hero-vipava.jpg`

## Pravno / pred objavo
- [ ] Podatki s.p. v nogi (sedež, matična in davčna številka) — če jih stranka želi prikazati
- [ ] Kratko obvestilo o zasebnosti (kam gredo podatki iz obrazca) — priporočljivo, ni nujno kot potrditveno polje
- [ ] Domena in gostovanje (stran je statična — deluje npr. na Netlify, GitHub Pages ali katerem koli gostovanju)
- [ ] Letnica v nogi (`© 2026`) — posodobite po potrebi
