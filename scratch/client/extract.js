import fs from 'fs';
try {
  const content = fs.readFileSync('msco_home.html', 'utf16le');
  const matches = content.match(/https:\/\/msco\.co\.in\/wp-content\/uploads\/[^\s"'>]+\.(?:jpg|png|jpeg)/g);
  if (matches) {
    console.log(Array.from(new Set(matches)).join('\n'));
  } else {
    console.log("No matches found in UTF-16 decoding. Trying UTF-8...");
    const contentUtf8 = fs.readFileSync('msco_home.html', 'utf8');
    const matchesUtf8 = contentUtf8.match(/https:\/\/msco\.co\.in\/wp-content\/uploads\/[^\s"'>]+\.(?:jpg|png|jpeg)/g);
    if (matchesUtf8) {
        fs.writeFileSync('urls.txt', Array.from(new Set(matchesUtf8)).join('\n'));
    } else {
        console.log("No matches found.");
    }
  }
} catch (e) {
  console.error(e);
}
