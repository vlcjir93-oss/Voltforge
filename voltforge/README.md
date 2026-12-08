# Voltforge

Školní úkol: návrh herního počítače pro zákazníka 2, Honzu Berana (16 let, hráč), s rozpočtem 50 000 Kč.

Statická webová stránka se zadáním zákazníka, kompletní sestavou s cenami a odkazy na produkty, rozpisem rozpočtu a kontrolou, jak sestava splňuje zadání.

## Sestava

| Součást | Model | Cena (Kč) |
|---|---|---:|
| Procesor | AMD Ryzen 5 7500X3D | 5 790 |
| Základní deska | GIGABYTE B650M D3HP | 2 369 |
| Paměť RAM | Corsair 32GB kit DDR5 6000 MHz | 12 690 |
| Grafická karta | AMD Radeon RX 9070 16 GB | 16 590 |
| Úložiště | SSD Apacer AS2280Q4X 1 TB | 3 899 |
| Zdroj | Raijintek Cratos 850 | 1 899 |
| Chlazení CPU | Arctic Freezer 36 | 749 |
| Skříň | Deepcool CG330 3F | 1 579 |
| Operační systém | Windows 11 Home | 3 490 |
| **Celkem** | | **49 055** |

Rozpočet 50 000 Kč, rozdíl 945 Kč.

## Spuštění

Stránka nepotřebuje build ani závislosti. Stačí otevřít `index.html` v prohlížeči.

Chcete-li ji spustit přes lokální server:

```bash
python3 -m http.server 8000
```

a otevřít <http://localhost:8000>.

## Struktura

```
voltforge/
├── index.html     struktura stránky a texty
├── css/style.css  vzhled
├── js/main.js     data sestavy, vykreslení karet, rozpočet, rozbalování popisů
└── README.md
```

Sestava je v poli `PARTS` na začátku `js/main.js`. Změna modelu, ceny, popisu nebo odkazu se dělá tam a celkový součet, graf rozpočtu i rozdíl se přepočítají samy.

## Poznámky

- Ceny jsou z našeho zadávacího listu, v obchodě se mohou lišit.
- Odkaz „Detail" vede na stránku výrobce nebo obchodu. „Hledat na Alze" otevře vyhledávání daného modelu.
- Písma Space Grotesk a Inter se načítají z Google Fonts.
