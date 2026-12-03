# prototypes

Klikkbare HTML-prototyper, publisert med GitHub Pages på
https://o-illiashenko.github.io/prototypes/

## Slik er siden bygget

| Fil | Hva den gjør |
| --- | --- |
| `index.html` | Startsiden. Ber om passord og viser listen over prototyper. Endres ikke når en prototype legges til. |
| `data.json` | Listen (navn, beskrivelse, dato), kryptert. Kan bare leses med startside-passordet. |
| `<mappe>/index.html` | Én prototype per mappe. Med passord er hele filen kryptert. |
| `_verktoy/proto.mjs` | Legger til, oppdaterer og fjerner prototyper (Node 20+, ingen pakker). |
| `_verktoy/laas.html` | Mal for passordsiden til en beskyttet prototype. |

## Legge til eller oppdatere en prototype

```sh
node _verktoy/proto.mjs add \
  --slug bank-v1 \
  --name "Bank v1" \
  --desc "Kort beskrivelse som vises på startsiden" \
  --file sti/til/prototype.html \
  --password "valgfritt-passord"      # utelat for en åpen prototype
```

Deretter: commit og push `data.json` og den nye mappen.

- `--slug` blir mappenavn og adresse: `…/prototypes/bank-v1/`. Små bokstaver, tall og bindestrek.
- Samme `--slug` en gang til oppdaterer prototypen.
- `--dir <mappe>` i stedet for `--file` kopierer en hel mappe (må ha `index.html`). Bare `index.html` krypteres.
- `add` og `remove` trenger ikke startside-passordet.
- Fjerne: `node _verktoy/proto.mjs remove --slug bank-v1`
- Bytte startside-passord: `node _verktoy/proto.mjs passwd --password <gammelt> --new <nytt>`

## Viktig

- Repoet er offentlig. Mappenavn og åpne prototyper kan ses av alle på GitHub.
- En prototype som skal ha passord, må **aldri** committes ukryptert, heller ikke midlertidig. Git-historikken er også offentlig.
- Passord lagres ikke i repoet. Mister du startside-passordet, lag ny `data.json` med `init` og legg til prototypene på nytt.
