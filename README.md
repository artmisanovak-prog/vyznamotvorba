# Významotvorba

Autorka: Michaela Nováková. Pracovní prostředí pro autorský experiment s významotvorbou, pro lidi a modely.

## Pokyny pro pokračování práce

Před jakoukoli změnou přečíst [AGENTS.md](AGENTS.md), [pracovní kontrakt JSON](doma/konfigurace/kontrakt.json), [architekturu a návaznosti](doma/dokumentace/architektura.md) a [průběžný plán s odškrtáváním](doma/dokumentace/plan.md). Kontrola původních dat a geometrie: `python3 doma/funkce/over_kontrakt.py`. Skript je uložený, dosud nebyl spuštěn nad skutečným checkoutem. Tyto soubory jsou dokumentací a konfiguračním základem, nikoli hotovým pracovním prostředím.

## Navigace

- [Rozcestník – GitHub Pages](https://artmisanovak-prog.github.io/vyznamotvorba/)
- [Zdroj rozcestníku](index.html)
- [Ilustrace](doma/ilustrace/)
- [Křivé pohádky](doma/kriva_pohadka/)
- [Pracovní karta Zaječice](doma/karty/zajic.html) · [otevřít přes Pages](https://artmisanovak-prog.github.io/vyznamotvorba/doma/karty/zajic.html)
- [Mapy](doma/mapa/) – tři jednobajtové soubory, nikoli hotové mapy.

## Materiál

Křivá pohádka: performativní a polyfonní zhuštěná sémantická jednotka ve formě pohádky. Dívka = řeč. Zvíře je ztělesnění a nositel určité poruchy řeči; porucha jako jev a entita. Ručně kreslený text je jazyk i obraz. Gap je čtvrtý rovnocenný prvek a aktivně používané médium zápisu. Embeddingy jsou další datová reprezentace, nikoli podmínka fungování prostředí.

| Karta | Ilustrace | Křivá pohádka |
|---|---|---|
| Čáp | [JPG](doma/ilustrace/cap.jpg) |  |
| Drak | [JPG](doma/ilustrace/drak.jpg) |  |
| Had | [JPG](doma/ilustrace/had.jpg) |  |
| Husy | [JPG](doma/ilustrace/husy.jpg) |  |
| Hvězdice | [JPG](doma/ilustrace/hvezdice.jpg) |  |
| Hyena | [JPG](doma/ilustrace/hyena.jpg) |  |
| Jednorožec | [JPG](doma/ilustrace/jednorozec.jpg) |  |
| Klíště | [JPG](doma/ilustrace/kliste.jpg) |  |
| Kocour | [JPG](doma/ilustrace/kocour.jpg) | [TXT](doma/kriva_pohadka/kocour.txt) |
| Kozel | [JPG](doma/ilustrace/kozel.jpg) |  |
| Krávy | [JPG](doma/ilustrace/kravy.jpg) |  |
| Krokodýl | [JPG](doma/ilustrace/krokodyl.jpg) |  |
| Lemur | [JPG](doma/ilustrace/lemur.jpg) |  |
| Liška | [JPG](doma/ilustrace/liska.jpg) |  |
| Motýl | [JPG](doma/ilustrace/motyl.jpg) |  |
| Myš | [JPG](doma/ilustrace/mys.jpg) |  |
| Netopýr | [JPG](doma/ilustrace/netopyr.jpg) |  |
| Osel | [JPG](doma/ilustrace/osel.jpg) |  |
| Panda | [JPG](doma/ilustrace/panda.jpg) |  |
| Parohy | [JPG](doma/ilustrace/parohy.jpg) |  |
| Páv | [JPG](doma/ilustrace/pav.jpg) |  |
| Pavouk | [JPG](doma/ilustrace/pavouk.jpg) |  |
| Plameňák | [JPG](doma/ilustrace/plamenak.jpg) |  |
| Prase | [JPG](doma/ilustrace/prase.jpg) |  |
| Ryba | [JPG](doma/ilustrace/ryba.jpg) | [TXT](doma/kriva_pohadka/ryba.txt) |
| Slon | [JPG](doma/ilustrace/slon.jpg) |  |
| Tygr | [JPG](doma/ilustrace/tygr.jpg) |  |
| Veverka | [JPG](doma/ilustrace/veverka.jpg) |  |
| Vlk | [JPG](doma/ilustrace/vlk.jpg) |  |
| Zaječice | [JPG](doma/ilustrace/zajic.jpg) | [TXT](doma/kriva_pohadka/zajic.txt) |
| Želva | [JPG](doma/ilustrace/zelva.jpg) |  |
| Žížala | [JPG](doma/ilustrace/zizala.jpg) |  |
| Žralok | [JPG](doma/ilustrace/zralok.jpg) |  |

## Stav projektu – 16. 12. 2026

Rozcestník v češtině s vyhledáváním a odkazy na existující materiál. Původní soubory zachovány. Ilustrace Pavouka z kořene zkopírována do složky ilustrací. Chybějící texty budou doplněny z autorských zdrojů. Pracovní karty, historie, stavy, správa localStorage, kognitivní mapa, připojení modelů a jazykový přepínač zatím nejsou implementovány. Při doplnění nástrojů a dat aktualizovat README i rozcestník. Koncepci určuje autorka; nevkládat domnělé interpretace jako původní data. Ostatní repozitáře používat pouze jako zdroje, bez úprav.

## Stav – 18. 12. 2026

Přidány instrukce pro modely, pracovní kontrakt, architektura, průběžný plán a kontrolní skript. Původní materiál beze změny. Nové pracovní nástroje nebyly v této změně implementovány. Stav dalších kroků vést v plánu a README aktualizovat při každém dokončení.

## První pracovní jednotka a automatické kontroly

- [Manifest Zaječice](doma/data/zajic.json), [sdílené funkce](doma/funkce/data.mjs), [testy](doma/testy/data.test.mjs), [workflow](.github/workflows/kontrakt.yml).
- Karta načítá původní JPG/TXT a ověřuje jejich Git otisky. Umožňuje ruční záznam s volitelným textovým fragmentem, úhlem a vrstevnicí, dva režimy, lokální relace, záznam změn a JSON import/export. Neprovádí interpretaci, neodvozuje mechanismy ani nepřipojuje model.
- Základní kontrola čistých funkcí provedena při přípravě; automatický běh GitHub Actions a zobrazení Pages v prohlížeči dosud nepotvrzeny. Workflow spouští kontrolu při push a pull requestu; povinné blokování merge vyžaduje samostatné nastavení pravidel větve.
