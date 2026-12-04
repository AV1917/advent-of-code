import { run } from '../../runner.js';

// A ── B
// │    │
// D ── C

function dayThree(input) {
    const forest = input.trim().split('\n')
    let squares = 0;
    let moreSqaures = 0;
    for (let line = 0; line < forest.length; line++) {
        for (let char = 0; char < forest[line].length; char++) {
            if (forest[line][char] !== '#') { // A
                continue;
            }
            // increment horizontal displacement until B would exceed right boundary
            for (let step = 1; char + step < forest[line].length; step++) {
                // increment vertical displacement while C stays within bottom boundary and D within left boundary
                for (let offset = 0; line + offset + step < forest.length && char - offset >=0; offset++) {
                    if (
                        forest[line + offset][char + step] === '#' && // B
                        forest[line + step][char - offset] === '#' && // D
                        forest[line + offset + step][char + step - offset] === '#' // C
                    ) {
                        if (offset === 0) squares++;
                        moreSqaures++;
                    }

                }
            }
        }
    }
    return { squares, moreSqaures }
}

run(dayThree, import.meta.dirname);