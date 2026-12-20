import { existsSync, readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const buf = new Uint8Array(34);
const CC = [];
for (let i = 0; i < 26; i++)
  for (let j = 0; j < 26; j++) CC.push(String.fromCharCode(65 + i, 65 + j));

function run(data) {
  const out = [];
  let start = 0;
  const total = data.length;
  while (start < total) {
    let end = data.indexOf(10, start);
    if (end === -1) end = total;
    let n = 0;
    for (let i = start; i < end; i++) {
      let c = data[i];
      if (c === 32) continue;
      if (c >= 97 && c <= 122) c -= 32;
      if (n < 34) buf[n] = c;
      n++;
    }
    start = end + 1;

    const a = buf[0];
    const b = buf[1];
    if (n < 2 || a < 65 || a > 90 || b < 65 || b > 90) {
      out.push("XX INVALID\n");
      continue;
    }
    const cc = CC[(a - 65) * 26 + b - 65];
    if (n < 15 || n > 34 || buf[2] < 48 || buf[2] > 57 || buf[3] < 48 || buf[3] > 57) {
      out.push(cc + " INVALID\n");
      continue;
    }
    let rem = 0;
    let ok = true;
    for (let k = 0; k < n; k++) {
      const c = buf[k + 4 < n ? k + 4 : k + 4 - n];
      if (c >= 48 && c <= 57) rem = (rem * 10 + c - 48) % 97;
      else if (c >= 65 && c <= 90) rem = (rem * 100 + c - 55) % 97;
      else { ok = false; break; }
    }
    out.push(cc + (ok && rem === 1 ? " VALID\n" : " INVALID\n"));
  }
  return out.join("");
}

if (existsSync("/input")) {
  mkdirSync("/output", { recursive: true });
  for (const name of readdirSync("/input")) {
    if (!name.endsWith(".in")) continue;
    writeFileSync(`/output/${name.slice(0, -3)}.out`, run(readFileSync(`/input/${name}`)));
  }
} else {
  process.stdout.write(run(readFileSync(0)));
}
