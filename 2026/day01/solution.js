import fs from 'node:fs';

const input = fs.readFileSync(`${import.meta.dirname}/input.txt`, 'utf8');

function dayOne(input) {
    const ids = input.trim().split('\r\n').map(Number);
    const counts = new Map();
    for (const id of ids) {
        counts.set(id, (counts.get(id) ?? 0) + 1);
    }

    const sorted = [...counts].sort((a, b) => b[1] - a[1]);

    const top = sorted.slice(0, 3);
    let topResult = 1;
    for (const t of top) {
        topResult *= t[0];
    }

    const bottom = sorted.slice(-3)
    let bottomResult = 1;
    for (const b of bottom) {
        bottomResult *= b[0];
    }
    
    return { topResult, bottomResult }
}

console.log(dayOne(input));