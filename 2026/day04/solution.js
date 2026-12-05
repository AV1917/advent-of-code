import { run } from '../../runner.js';

function dayFour(input, part) {
    const lines = input.trim().toLowerCase().split(/\r?\n/);
    const barcodes = part === 1 ? lines : [lines.join('')];
    let total = 0;

    for (const barcode of barcodes) {
        const barcodeLength = barcode.length;
        const conflictingDistances = new Set();

        // collect distances between pairs of different known colours
        for (let first = 0; first < barcodeLength; first++) {
            if (barcode[first] === '?') {
                continue;
            }

            for (let second = first + 1; second < barcodeLength; second++) {
                if (barcode[second] === '?' || barcode[first] === barcode[second]) {
                    continue;
                }

                conflictingDistances.add(second - first);
            }
        }

        for (let instructionsLength = 1; instructionsLength <= barcodeLength; instructionsLength++) {
            let valid = true;

            // a length is invalid if any of its multiples is a conflicting distance
            for (let distance = instructionsLength; distance < barcodeLength; distance += instructionsLength) {
                if (conflictingDistances.has(distance)) {
                    valid = false;
                    break;
                }
            }

            if (valid) {
                total += instructionsLength;
                break;
            }
        }
    }
    return total;
}

run(input => ({ partOne: dayFour(input, 1), partTwo: dayFour(input, 2) }), import.meta.dirname);