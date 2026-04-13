import fs from 'fs';

async function testFetch() {
  try {
    const url = "https://www.mahendrasalescorp.com/led-flood-light.html";
    const res = await fetch(url);
    const html = await res.text();
    fs.writeFileSync('led-flood-light.html', html);
    console.log("Saved led-flood-light.html");
  } catch (e) {
    console.error(e);
  }
}

testFetch();
