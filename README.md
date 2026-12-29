# Fokus – fotografická kalkulačka

**Projekt Jakub Šperka Photography**

Fokus je slovenská webová aplikácia na plánovanie záberov. Pomôže ti zistiť, aká časť scény zostane ostrá, či sa objekt zmestí do záberu a aký čas uzávierky zvoliť pri fotení z ruky alebo v pohybe.

![Náhľad kalkulačky Fokus s hodinovou vežou a expozičným trojuholníkom](preview.png)

## Spustenie

Stiahni a rozbaľ celý projekt. Otvor [index.html](index.html) v modernom prehliadači. Aplikácia funguje offline bez inštalácie, externých knižníc alebo servera.

## Prvý záber

1. Vyber scénu **Príroda**, **Portrét**, **Mesto** alebo **Architektúra**. Každá si počas práce pamätá vlastnú vzdialenosť.
2. Nastav snímač a vyber objekt (človek, vták, futbalová lopta, auto, strom alebo hodinová veža). Ohnisko môžeš nastaviť od 10 do 2 400 mm, vzdialenosť od 0,7 do 500 m a výšku od 0,01 do 25 m. Tlačidlom **Prispôsobiť vzdialenosť** upravíš vzdialenosť podľa veľkosti objektu, ohniska a snímača.
3. Vyber pohyb objektu a podľa výbavy zapni stabilizáciu.
4. V expozičnom trojuholníku nastav svetlo, clonu, čas a ISO. Tlačidlo **Vyrovnať časom** zvolí dostupný čas najbližší k odchýlke 0 EV.
5. Porovnaj nastavený čas s odporúčaným časom pre ostrý záber. V grafe skontroluj blízku a vzdialenú hranicu ostrosti.

**Vyskúšaj si vplyv clony.** Pri pôvodných nastaveniach zmeň clonu z f/2,8 na f/5,6. Hĺbka ostrosti sa zväčší a náhľad stmavne o 2 EV. Zvýšením ISO zo 100 na 400 obnovíš pôvodný jas bez zmeny času.

## Ako čítať výsledky

- **Hĺbka ostrosti** vychádza z modelu tenkej šošovky. Priemer rozptylového krúžku je 0,03 mm delený faktorom orezania snímača.
- **Hyperfokálna vzdialenosť** je najbližšia vzdialenosť zaostrenia, pri ktorej je prijateľne ostré aj nekonečno.
- **Odporúčaný čas** zohľadňuje prevrátenú hodnotu ekvivalentnej ohniskovej vzdialenosti a pohyb objektu naprieč záberom. Simulovaná stabilizácia 3 EV kompenzuje iba chvenie fotoaparátu.
- **Odchýlka expozície** porovnáva nastavenia so zvolenou úrovňou svetla pri referenčnom ISO 100. Záporná hodnota znamená podexponovanie, kladná preexponovanie.

Scény, jas a rozostrenie pozadia sú ilustračné. Skutočný výsledok závisí aj od osvetlenia, použitej techniky a spôsobu fotografovania.

## Publikovanie cez GitHub Pages

Nahraj rozbalené súbory do koreňového adresára repozitára tak, aby bol súbor `index.html` vedľa `README.md`. V **Settings → Pages** vyber **Deploy from a branch**, vetvu s projektom a priečinok **/ (root)**. Ulož nastavenia.

## Štruktúra projektu

| Súbor | Obsah |
| --- | --- |
| `index.html` | Rozhranie a pomocník v slovenčine |
| `style.css` | Responzívne rozloženie a fialová téma |
| `app.js` | Fotografické výpočty a ovládanie |
| `scene.js` | Kreslenie scén pomocou Canvas API |
| `logo.svg` | Logo a ikona stránky |
| `preview.png` | Náhľad aplikácie pre README |

## Licencia

© 2026 Jakub Šperka. Projekt je dostupný pod [licenciou MIT](LICENSE).

