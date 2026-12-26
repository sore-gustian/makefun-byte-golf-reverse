import fs from "node:fs";

const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");
const reversed = lines.map((line) => [...line].reverse().join(""));
let output = reversed.join("\n");

if (text && !text.endsWith("\n")) {
  output += "\n";
}

fs.writeFileSync("/output/" + name.replace(".in", ".out"), output);
