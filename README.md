# Tiamo

Web dámského kadeřnictví Tiamo v Hradci Králové. Pracovní verze: chybí údaje, ceny a fotky salonu.

- `web/`: hotové stránky, tato složka se nahrává na hosting
- `udaje.json`: kontakty, otevírací doba, ceny, tým a recenze
- `sestavit.js`: sestaví stránky z `udaje.json` (stačí Node.js, nic se neinstaluje)
- `podklady-od-salonu.txt`: seznam toho, co má dodat salon
- `navrhy/`: předchozí návrhy; vybraný je `2-fotograficke/a7.html`

## Úpravy

Údaje změňte v `udaje.json`, vzhled ve `web/styl.css`, texty a rozvržení v `sestavit.js`. Soubory `web/*.html` ručně neupravujte, při sestavení se přepíšou.

```
node sestavit.js
node sestavit.js --ostra
```

Druhý příkaz vytvoří ostrou verzi a odmítne to, dokud chybí povinné údaje. Do `formular_url` patří adresa služby, která přijímá poptávky z formuláře.

## Fotografie

Fotky jsou dočasné z Unsplash a nezobrazují salon, jeho práci ani klientky. Zdroje jsou v `navrhy/2-fotograficke/foto/zdroje.txt`. Před spuštěním je nahradí fotky salonu.
