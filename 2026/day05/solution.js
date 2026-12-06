// MY BUTTONS:
// [/3] - floor the number by 3
// [1->9] - replace number 1 with number 9
// [oct] - convert num to octal representation
// [*5] - multiples the number by 5
// [2] - appends 2 to the end of the number (if 0, replace)
// [0->9] - replace number 0 with number 9
// [3] - appends 3 to the end of the number (if 0, replace)
// bksp - slice off the last digit of num - if it was already only one digit, turns to 0
// [*9] - multiples the number by 9

import { run } from '../../runner.js';

function parseButton(btn) {
    if (btn === 'oct') {
        return n => Number(n.toString(8));
    }

    if (btn === 'bksp') {
        return n => Math.floor(n / 10);
    }

    if (btn.startsWith('*')) {
        return n => n *  Number(btn.slice(1));
    }

    if (btn.startsWith('/')) {
        return n => Math.floor(n / Number(btn.slice(1)));
    }

    if (btn.includes('->')) {
        const [from, to] = btn.split('->');
        return n => Number(String(n).replaceAll(from, to));
    }

    return n => Number(String(n) + btn);
}

function dayFive(input, part) {
    const buttons = input.trim().split(' ').map(btn => parseButton(btn.slice(1, -1)));

    if (part === 1) {
        // store each unique reachable number and min btn press to reach
        const minPresses = new Map([[0, 0]]);

        // check numbers in order of btn presses, inc. new entries added to map up to three presses
        for (const [number, depth] of minPresses) {
            if (depth === 3) break;

            for (const btn of buttons) {
                const next = btn(number);
            
                if (!minPresses.has(next)) {
                    minPresses.set(next, depth + 1);
                }
            }
        }

        let total = 0;

        for (const number of minPresses.keys()) {
            total += number;
        }

        return total;
    }
    // store unique reachable number only, so no need for map
    const reachable = new Set([0]);

    for (const number of reachable) {
        for (const button of buttons) {
            const next = button(number);

            // screen caps at four digits
            if (next <= 9999) {
                reachable.add(next);
            }
        }
    }

    let total = 0;

    for (const number of reachable) {
        total += number;
    }

    return total;
}

run(input => ({ partOne: dayFive(input, 1), partTwo: dayFive(input, 2) }), import.meta.dirname);