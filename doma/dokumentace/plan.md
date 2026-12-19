# Průběžný plán Významotvorby
Aktualizováno 18. 12. 2026. Nejde o povinné pořadí výzkumu. Každá položka je zaškrtnutelná až po splnění jejího kritéria; přidej datum, odkazy na soubory/commit a skutečné ověření. Rozlišuj uložené, implementované, otestované a nasazené.

## Základ a materiál
- [x] Repozitář, český index a README, commit 78dc0170f93d06fa77bd419d7ef0fd9aaffa5946. Ověřen zápis, nikoli běh Pages.
- [x] Inventář: 33 JPG a 3 TXT (Kocour, Ryba, Zaječice), ověřen strom souborů.
- [x] Pokyny modelům, pracovní kontrakt, plán, architektura a kontrolní skript (tato dokumentační změna). Neznamená spuštěný systém.
- [x] Uložit automatický workflow kontroly při push/PR (commit 62af5a14addd84640ab6180216d2ee1b0b0e59c3).
- [ ] Potvrdit běh Actions a nastavit povinnou ochranu větve, pokud oprávnění dovolí.
- [ ] Spustit kontrolní skript nad skutečným checkoutem; zaznamenat výsledek.
- [ ] Ověřit GitHub Pages a navigaci v mobilním prohlížeči.
- [ ] Doplnit původní texty/ilustrace z doložených zdrojů bez přepisu existujících. Aktualizovat inventář, index, README a kontrolní otisky.
- [ ] Uložit finální autorskou mapu významu bez svévolného přepisování, s verzí. Pracovní kontrakt není náhrada mapy.
## Společný základ a pilot
- [ ] Datový formát v1, validace, ID, kontext relace a společné načítání. Kritérium: načte zajic z existujících cest a oznámí chybějící reprezentaci bez fake dat.
- [ ] Sdílené funkce geometrie. Kritérium: 0 vlevo, 90 dole, 180 vpravo, 270 nahoře, všech 12 úhlů, sousedství a protilehlost; bez vymyšlených poloměrů.
- [ ] Funkční karta Zaječice s originálním JPG a TXT, přepínačem Tvořím/Analyzuji a skutečnou navigací. Kritérium: mobilní použití, načtení reálných dat, žádné nefunkční ovládání vydávané za hotové.
- [ ] Sdílené úložiště a import/export. Kritérium: uložený stav přežije obnovení stránky, export lze importovat bez ztráty; vadný import nic nepřepíše.
## Navazující funkční jednotky
- [ ] Anotace textu/obrazu: přesná vazba na originál a jeho verzi, zobrazit/skrýt, předat dál.
- [ ] Geometrický nástroj: reálné operace nad sdílenými objekty, zapisuje výsledek a původ.
- [ ] Topologický nástroj: vztahy se stabilními ID; přesun zobrazení nemění spojení.
- [ ] Detektory: explicitní pravidla, skutečné výskyty a umístění, bez automatického hodnocení významu.
- [ ] Historie: skutečné události, stav před/po, obnova a větev bez přepsání historie.
- [ ] Kognitivní mapa: načítá stejné objekty ze dvou nástrojů bez přepisování; předává vybraný objekt dalšímu nástroji.
- [ ] Správa reprezentací: evidence původu, podporované formáty, místo pro embeddingy bez závislosti na notebooku.
- [ ] Správa modelů: skutečný souborový přenos, registr existujících funkcí, dokumentace oprávnění.
- [ ] Přímé volání operací modelem: skutečný požadavek, validace, výpočet a odpověď; zvolený runtime a adaptér.
- [ ] Mechanismy: evidence zdroje, abstrakce a realizace samostatně; bez předem vymyšleného obsahu.
- [ ] Generativní operace a tvorba nástrojů: ověřená kombinace funkcí, zaznamenaný výstup, kontrola nového kódu.
- [ ] Přenos zkušeností: export reálné relace včetně podmínek, operací a důsledků, import a použití v další relaci.
- [ ] Jazykový přepínač: změní rozhraní, nikoli ID, originály ani pracovní stav.
- [ ] Offline režim (pokud zadán): ověřit načítání souborů a sdílení stavu mimo Pages.
## Otevřené a oddělené linie
Embeddingový notebook vytváří autorka samostatně. Překladač embeddingů je samostatný výzkumný záměr. Poloměr a metrika vrstevnic, formalizace mechanismů a účinek instrukce o latentním prostoru nejsou rozhodnuté. Složka doma/mapa/ obsahuje tři jednobajtové soubory; nejsou hotovými mapami.
## Záznam změn
- 16. 12. 2026: rozcestník, README, Pavouk z kořene zkopírován do ilustrací, bez odstranění originálu.
- 18. 12. 2026: ověřen strom, vytvořena pravidla a pracovní konfigurace. Žádné nové pracovní karty ani výpočetní/modelové funkce; kontrolní skript dosud neověřen nad checkoutem.
## Šablona dalšího záznamu
Datum | úkol | změněné soubory | vstup → výstup | commit | skutečné testy a jejich výsledky | co zbývá | nová rozhodnutí autorky.

## Realizace první pracovní jednotky – 18. 12. 2026
- [x] Uložen manifest Zaječice a funkce načtení, validace, geometrie, relace a lokálního zápisu; čisté funkce ověřeny při přípravě (orientace, protilehlost, manifest, stav, chybná revize).
- [x] Uložená karta Zaječice s režimy, ručním záznamem, volitelným textovým fragmentem, úhlem/vrstevnicí, historií změn a importem/exportem. Index a README doplněny.
- [ ] Ověřit skutečné načtení originálů přes Pages, mobilní výběr textu, obnovu relace, přenos souboru mezi zařízeními a chybové stavy v prohlížeči. Teprve poté zaškrtnout příslušná úplná kritéria výše.
- [ ] Doplnit obrazový anotátor, další samostatné nástroje a přístup modelu. Bez předstírané implementace.

## Doplnění materiálu – 19. 12. 2026
- [x] Doplněno 36 TXT a 6 JPG z games_gen (zdroj f910c5a9cbf2f9c96c337336181d540c24195420); celkem 39 TXT, 39 JPG. Aktualizovány index, README, inventář a chráněné otisky. Původní soubory zachovány.
- [ ] Doplnit zbývající originály a přepisy z doložených zdrojů; společnou pohádku Pandy a Vlka nerozdělovat bez autorky.
