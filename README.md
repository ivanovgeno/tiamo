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

Druhý příkaz vytvoří ostrou verzi a odmítne to, dokud chybí povinné údaje. Přidá k webu i `odeslat.php`, který pošle poptávku na `email` z `udaje.json`. Schránka by měla být na stejné doméně jako web.

## Nahrání na WEDOS

1. V `udaje.json` doplňte údaje a spusťte `node sestavit.js --ostra`.
2. Obsah složky `web/` nahrajte přes FTP do složky `www` na hostingu, včetně `.htaccess`.
3. V administraci zapněte HTTPS a přesměrování na něj.
4. Pošlete zkušební poptávku a ověřte, že dorazila.

## Logo

Překreslené do vektoru podle obrázku neonu: `web/logo.svg` (celé), `logo-napis.svg` a `logo-zlate.svg` (jen nápis), `logo-neon.svg` (pro záři v patičce), `ikona.svg` (ikona v prohlížeči).

## Videa

Soubor `.mp4` na výšku a náhledový obrázek dejte do `web/video` a přidejte je do `videa` v `udaje.json`. Doporučená velikost je 720 × 1280 a do 8 MB. Přehrávají se přímo na webu, bez vloženého Instagramu a jeho cookies.

## Fotografie

Fotky jsou dočasné z Unsplash a nezobrazují salon, jeho práci ani klientky. Zdroje jsou v `navrhy/2-fotograficke/foto/zdroje.txt`. Dokud je v `udaje.json` `vlastni_fotky: false`, web je označuje jako ilustrační a galerii uvádí jako inspiraci.
