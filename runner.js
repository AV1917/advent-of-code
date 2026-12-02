import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export function run(solution, dir) {
    const args = process.argv.slice(2);
    const file = args.includes('-e') ? 'example.txt' : 'input.txt';
    const input = readFileSync(join(dir, file), 'utf8');

    console.log(solution(input));
}