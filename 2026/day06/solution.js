import { run } from '../../runner.js';

function daySix(input) {
    const graph = new Map();
    // build map of all connections
    for (const line of input.trim().split('\n')) {
        const [vertex, neighbours] = line.split('-');
        const a = Number(vertex);

        for (const neighbour of neighbours.split(',')) {
            const b = Number(neighbour);

            // create new set in map for both v and its neighbour cross-directionally if not yet represented
            if (!graph.has(a)) {
                graph.set(a, new Set())
            }

            if (!graph.has(b)) {
                graph.set(b, new Set())
            }

            graph.get(a).add(b);
            graph.get(b).add(a);
        }
    }

    const queue = [];
    const passed = new Set();

    // start with all boundary lights only in queue to work out to in
    for (const [vertex, neighbour] of graph) {
        if (neighbour.size < 4) {
            queue.push(vertex);
            passed.add(vertex);
        }
    }

    // moving inwards from all sides; add undiscovered neighbours to queue
    for (let i = 0; i < queue.length; i++) {
        for (const neighbour of graph.get(queue[i])) {
            if (passed.has(neighbour)) continue;

            passed.add(neighbour);
            queue.push(neighbour);
        }
    }

    // the last discovered light is the deepest layer
    return { partOne: queue.at(-1), partTwo: daySixPartTwo(graph) }
}

function daySixPartTwo(graph) {
    // sqrt graph eq width of grid; min 1 because need cubes not points
    const len = graph.size ** 0.5 - 1
    console.log(len)
    // find two adjacent vertices on the same side
    // d1 + d2 = grid + (y * 2)
    const corners = [...graph.keys()].filter(c => graph.get(c).size === 2);

    function distancesFrom(c) {
        const queue = [c];
        const distances = new Map([[c, 0]])

        for (let i = 0; i < queue.length; i++) {
            for (const neighbour of graph.get(queue[i])) {
                if (distances.has(neighbour)) continue;
                // map each light and its shortest distance from p
                distances.set(neighbour, distances.get(queue[i]) + 1);
                queue.push(neighbour);
            }
        }
        return distances
    }

    // shortest distance to every light from corner 2 * len away
    const d1 = distancesFrom(corners[0]);

    let adjacentCorner;
    for (const c of corners) {
        if (d1.get(c) === len) {
            adjacentCorner = c;
            break
        }
    }

    const d2 = distancesFrom(adjacentCorner);

    // taxicab geometry for coords
    function position(v) {
        const a = d1.get(v);
        const b = d2.get(v);
        const y = (a + b - len) / 2;
        const x = a - y;
        return [x, y];
    }

    // got the pity draw i see
    const [x1, y1] = position(1); // 27, 4 --> 47, 30
    const [x2, y2] = position(2); // 9, 33 --> 29, 59
    const [x3, y3] = position(3); // 36, 9 --> 56, 35
    let [x, y] = position(2026); // 26, 12 --> 46, 38
    console.log(x1, y1, x2, y2, x3, y3, x, y)

    return [x + 20, y + 26].join(',')
}

run(daySix, import.meta.dirname);