import { readFileSync } from "node:fs";

const input = readFileSync("day01/input.txt", "utf8");
const list = input.split(/\r?\n/);

if (list.at(-1) === "") list.pop();

const map = new Map<string, number>()

list.forEach((v) => map.set(v, (map.get(v) ?? 0) + 1))

const pairs = [...map.entries()]

const sorted = pairs
  .sort((a, b) => b[1] - a[1])

const reduced = sorted.reduce((res, current, index) => {
  if (index < 3) res *= Number(current[0]);
  return res;
}, 1)

console.log(reduced);
