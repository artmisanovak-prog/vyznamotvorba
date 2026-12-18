# Architektura a návaznosti
Pracovní technický návrh, 18. 12. 2026. Závazná autorská specifika jsou v AGENTS.md a kontraktu; tento návrh nevyplňuje dosud neurčené matematické či významové definice.

## Materiál a kontext
Stabilní ID jevu spojuje původní ilustraci, Křivou pohádku a další reprezentace. Nositel (zvíře) není zaměnitelný s datovým typem jevu. Každá reprezentace má ID, původ, typ, verzi a odkaz na jev. Mapu významu píše autorka; zachovat její text a verzi, oddělit od pracovních instrukcí a strojové konfigurace. Numerická data mají model, verzi, vstup, pořadí, instrukci, formát, dimenze a způsob výpočtu. Nejsou podmínkou první karty.

## Datová cesta
Index → karta s ID jevu a relace → společné načtení materiálu → operace (anotace, geometrie, vztahy, detekce, tvorba) → společné uložené objekty a historie → další nástroj/kognitivní mapa → export zkušenosti nebo další operace. Jde o obousměrně použitelný prostor, ne povinnou posloupnost. Kognitivní mapa čte společná data, nekopíruje je ručně. Výsledek lze znovu použít jako vstup. Model může vytvořit nástroj a po ověření jej zpřístupnit ostatním.

## Společné formáty — návrh k ověření první funkční jednotkou
Objekty: jev, reprezentace, fragment, anotace, vztah, konfigurace, pravidlo, zákon, mechanismus, operace, stav, událost, zkušenost. Každý má stabilní ID, typ, původ, verzi a odkazy. Vztah může mít vlastní ID. Fragment textu odkazuje na verzi originálu a rozsah znaků, obraz na relativní souřadnice v originálu. Geometrie odděluje úhel, vrstevnici a případný poloměr; topologie odděluje spojení od polohy. Operace má ID, verzi, vstupní a výstupní schéma, parametry a informaci o změně stavu. Registr má obsahovat pouze skutečně dostupné operace. Událost odkazuje na vstup, skutečný výstup, aktéra, čas, relaci a verze. Snímky stavu a události umožní obnovu a větvení. Zkušenost může zahrnovat struktury, operace, důsledky, soubory a oddělená pozorování.

## Rozhraní a závislosti
| Část | Přijímá | Předává | Proč |
|---|---|---|---|
| Karta | ID, materiál, stav | výběr, kontext, odkazy | jedno místo práce s jevem |
| Anotátor | reprezentace | fragmenty a anotace | přesná adresa pro další operace |
| Detektor | materiál, explicitní pravidla | výskyty, konfigurace, umístění | struktura bez hodnocení |
| Geometrie | objekty, kontrakt | polohy, transformace | společné výpočty a uspořádání |
| Topologie | ID objektů, vztahy | vztahové struktury | propojení nezávisle na kresbě |
| Mechanismy | struktury, podmínky, operace | abstrakce a realizace | přenos a další kombinace |
| Generativní nástroje | mechanismus, parametry, materiál | nová realizace nebo funkce | rozšiřování schopností |
| Kognitivní mapa | společné objekty a události | pohled, výběr pro další nástroj | vztahy napříč kartami a časem |
| Historie | skutečné události a stavy | obnovený stav, větev, export | pokračování bez ztráty průběhu |
| Modely | mapa, instrukce, stav, registr | požadavek na operaci, výstup | člověk i model používají stejné funkce |
| Správa dat | uložené záznamy | import, export, archiv | přenos mezi zařízeními a modely |

## Technické vrstvy
HTML/CSS rozhraní, samostatné JS funkce, společná datová vrstva. URL předává ID jevu/relace/výběru, localStorage menší stav (vlastní prefix vyznamotvorba:), IndexedDB případně větší strukturovaná a binární data, JSON a souborové balíčky přenos. GitHub uchovává originály, kód, konfiguraci a vědomě archivované výstupy; prohlížeč vlastní pracovní stav. Úložiště se nesynchronizují sama. Při importu validovat formát, verzi a odkazy; při chybě nic nepřepsat. Offline chování zvlášť testovat. Rozhraní v češtině, později jazykové slovníky, stejné identifikátory. Přímý modelový adaptér vyžaduje skutečný runtime; přenos souborem a čtení GitHubu jsou samostatné režimy bez nutnosti povinného API. Oprávnění a vykonávání nového kódu oddělit.

## Otevřené otázky
Poloměr, metrika vrstevnic, další topologické operace, formální zachycení konkrétních mechanismů, automatické připojení modelu, překlad embeddingů. Neodvozovat svévolně. Žádné automatické skóre významu, redukce na dominantní úhel ani zaměňování externí geometrie s latentním prostorem. Kontrakt je pracovní konfigurace, nikoli finální autorská mapa významu.
