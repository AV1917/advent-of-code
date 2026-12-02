import fs from 'node:fs';

const input = fs.readFileSync(`${import.meta.dirname}/input.txt`, 'utf8');

function dayTwo(input) {
    const colours = ['R', 'O', 'Y', 'G', 'B', 'V'];
    // map each colour pair to fwd distance
    const route = new Map();
    for (let i = 0; i < colours.length; i++) {
        for (let step = 1; step <= colours.length; step++) {
            // wrap to index 0-5; 6 mod 6 eq 0
            const next = (i + step) % colours.length;
            const pair = colours[i] + colours[next];
            route.set(pair, step);
        }
    };

    // always start at R; add distance between each pair
    function distance(arr) {
        let total = 0;
        let current = 'R';

        for (const next of arr) {
            total += route.get(current + next);
            current = next;
        }

        return total;
    }

    const arr = [...input.trim().toUpperCase()];
    const total = distance(arr);
    
    // group identical colours and maximise distance between groups anchored to dist from R
    arr.sort((a, b) => route.get('R' + b) - route.get('R' + a));
    const totalLong = distance(arr);

    return { total, totalLong };
}

console.log(dayTwo(input));