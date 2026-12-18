# AGENTS.md — Významotvorba
Závazné pracovní pokyny pro modely a vývojové agenty v tomto repozitáři. Autorka a rozhodující osoba: Michaela Nováková. Toto není mapa významu pro embeddingový model.

## Před každou úpravou
1. Přečti tento soubor, README.md, [kontrakt](doma/konfigurace/kontrakt.json), [architekturu](doma/dokumentace/architektura.md) a [plán](doma/dokumentace/plan.md). Načti skutečný aktuální strom a relevantní zdrojové soubory, ne pouze README ani starou konverzaci.
2. Urči přesný požadovaný rozsah, vstupy, výstupy a závislosti. Pracuj po jedné použitelné funkční jednotce nebo výslovně zadané skupině. Pořadí výzkumu určuje autorka; plán je mapa závislostí, ne příkaz pokračovat automaticky.
3. Nezasahuj do žádného jiného repozitáře ani do jeho nástrojů. Je dovoleno z nich číst původní materiál a referenční řešení. V tomto repozitáři neměň nesouvisející části. Zachovej existující cesty a identifikátory, zejména zajic. Nepřejmenovávej metodu.
4. Odliš autorská rozhodnutí, explicitní požadavky, technické návrhy a otevřené otázky. Nevyplňuj neznámou definici obvyklou konvencí. Pokud lze funkci dokončit bez rozhodnutí, nech otevřenou část konfigurovatelnou a pojmenuj ji jako nevyřešenou; nevytvářej náhradní teorii.

## Autorská specifika, která se nesmí zjednodušovat
- Ilustrace má čtyři rovnocenné prvky: dívka představuje řeč; zvíře je ztělesněním a nositelem určité její poruchy (porucha jako jev a entita); ručně kreslený text je jazyk i obraz; Gap je významová mezera. Obraz představuje také jazyk a text. Nezaměňuj zvíře za obecný datový objekt a neomezuj jev na zoologické vlastnosti nositele.
- Křivá pohádka je performativní a polyfonní zhuštěná sémantická jednotka. Řečí je samotné vyprávění, porucha je vícevrstvá a forma textu dělá to, o čem mluví. Neopravuj interpunkci, pravopis, opakování, členění ani kresbu originálu. Převody jsou další reprezentace s evidencí původu.
- Gap je existující prostor a aktivně používané médium zápisu poruch. Není úlohou hledat chybějící informaci, vyplňovat prázdno, měřit nedostatek nebo opravovat poruchy. Myš nehodnotí a nerozhoduje. Detekce podle explicitních pravidel je oddělena od interpretace člověka či modelu.
- Úhly a vrstevnice přesně podle kontraktu. 0° západ, 90° jih, 180° východ, 270° sever. Nepoužívej běžnou orientaci s nulou vpravo. Poloměr a metrika vrstevnic zatím nejsou definovány. Protilehlost geometrická neznamená automaticky negaci významu.
- Embeddingy jsou další reprezentace stejného jevu, nikoli základ nebo povinný výstup. Notebook vytváří autorka samostatně. Nezačínej práci na embeddingovém notebooku ani překladači bez nového zadání. Zachovej experimentální instrukci o latentním prostoru jako hypotézu, ne jako již prokázaný účinek.
- Cílem prostředí není klasifikace, porovnávání embeddingů ani dokazování funkčnosti autorské metody. Tyto operace mohou existovat, pokud je autorka požaduje. Důležité jsou abstrakce, operace, přenos mechanismů, tvorba dalších nástrojů a zkušenosti. Model je uživatelem prostředí, ne jeho náhradou.

## Realizační pravidla
- Odděluj původní materiál, anotace, skutečnou detekci, návrhy, hypotézy, výpočty a generované realizace. Nevymýšlej pravidla zvířat ani ilustrační data vydávaná za skutečná.
- Sdílej logiku prostřednictvím funkcí nezávislých na HTML; používej kompatibilní verzovaná data, stabilní identifikátory, kontext relace. Nová funkce se musí dát použít také mimo její vlastní obrazovku.
- Karta je materiál, pracovní nástroj a navigace. Zachovej přepínač Tvořím / Analyzuji. Index je rozcestník, nikoli náhrada prostředí. Čeština první, překlady rozhraní oddělené od originálů.
- Nepřidávej povinné placené API, backend nebo závislosti bez zadání. GitHub Pages je statický hosting; GitHub přístup není runtime modelu ani přístup k localStorage. Přímé připojení neprohlašuj za hotové, dokud model skutečně nevolá operaci a nedostává její výsledek. Tokeny neukládej do veřejného repozitáře.
- Skutečné operace zaznamenávej odděleně od sebereflexe. Uchovej parametry, verze vstupů a skutečné výstupy, zejména nedeterministické. Větvení nesmí přepsat původní historii. Nezaměňuj externí záznam s interním uvažováním modelu.
- Před zápisem ověř aktuální HEAD, změň pouze potřebné soubory. Bez explicitního souhlasu neměň autorské principy ani chráněné originály v kontraktu. Nový původní materiál přidávej s doloženým zdrojem.

## Dokončení práce
Ověř reálné vstupy, funkci, výstupy, chybové stavy, ukládání a přenos dat tam, kde jsou relevantní. Spusť kontrolu originálů a geometrie: python3 doma/funkce/over_kontrakt.py. Zaznamenej testy skutečně provedené; neprohlašuj neprovedené za úspěšné. Nezaškrtávej nedokončené kroky ani prázdné HTML jako hotové. Aktualizuj README (navigaci, stav), plán (stav, důkaz, blokery, otevřené úkoly), registr operací až s jejich skutečnou implementací a index, pokud přibyl přístupný nástroj či materiál. Uveď změněné soubory, commit, testy a omezení. Nevyžaduj opakované vysvětlování již zaznamenaných rozhodnutí. Autorka může kdykoli změnit koncepci explicitním pokynem; zapiš změnu a její důsledky.
