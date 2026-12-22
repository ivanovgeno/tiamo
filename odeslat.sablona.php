<?php
// Přijme poptávku z webu a pošle ji e-mailem. Nic neukládá.
$komu = '{{EMAIL}}';

function konec(int $kod, string $text): void {
    http_response_code($kod);
    if (strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $kod === 200, 'zprava' => $text], JSON_UNESCAPED_UNICODE);
    } else {
        header('Content-Type: text/html; charset=utf-8');
        echo '<!DOCTYPE html><html lang="cs"><meta charset="utf-8"><title>Tiamo</title><p>' . $text . '</p><p><a href="index.html">Zpět na web</a></p></html>';
    }
    exit;
}

// Jeden řádek textu, bez řídicích znaků, omezená délka
function pole(string $klic, int $max): string {
    return cisty($_POST[$klic] ?? '', $max);
}

// Víc zaškrtnutých možností spojí čárkou
function vyber(string $klic): string {
    $h = $_POST[$klic] ?? [];
    if (!is_array($h)) return '';
    $h = array_map(function ($x) { return cisty($x, 60); }, array_slice($h, 0, 12));
    return implode(', ', array_filter($h, 'strlen'));
}

function cisty($h, int $max): string {
    if (!is_string($h)) return '';
    $h = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $h) ?? '';
    preg_match('/^.{0,' . $max . '}/us', trim($h), $m);
    return $m[0] ?? '';
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') konec(405, 'Formulář najdete na webu.');
if (pole('web', 50) !== '') konec(200, 'Děkujeme.'); // skryté pole vyplní jen robot

$jmeno = pole('jmeno', 80);
$telefon = pole('telefon', 20);
$sluzba = vyber('sluzba');
$kdy = vyber('kdy');
if ($sluzba === '') konec(422, 'Vyberte prosím aspoň jednu službu.');
if ($jmeno === '' || !preg_match('/^[0-9+ ]{9,17}$/', $telefon)) {
    konec(422, 'Zkontrolujte prosím jméno a telefon.');
}

$radky = ['Nová poptávka z webu', '', 'Služba: ' . $sluzba];
if (pole('delka', 30) !== '') $radky[] = 'Délka vlasů: ' . pole('delka', 30);
if ($kdy !== '') $radky[] = 'Kdy se hodí: ' . $kdy;
array_push($radky, 'Jméno: ' . $jmeno, 'Telefon: ' . $telefon);
if (pole('poznamka', 400) !== '') $radky[] = 'Poznámka: ' . pole('poznamka', 400);

$predmet = '=?UTF-8?B?' . base64_encode('Poptávka z webu') . '?=';
$hlavicky = "From: $komu\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64";
$ok = mail($komu, $predmet, chunk_split(base64_encode(implode("\r\n", $radky))), $hlavicky);
$ok ? konec(200, 'Děkujeme, poptávka dorazila.') : konec(500, 'Poptávku se nepodařilo odeslat. Zavolejte nám prosím.');
