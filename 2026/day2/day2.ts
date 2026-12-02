import fs from 'fs';

const colorMap: Record<string, number> = {
    'r': 1,
    'o': 2,
    'y': 3,
    'g': 4,
    'b': 5,
    'v': 6,
} as const;

const part1 = () => {
    const content = fs.readFileSync("input1.txt", "utf-8");

    // Start from red
    let currentPos = 1;
    let total: number = 0;

    for (let index = 0; index < content.length; index += 1) {
        const color = content.at(index);
        if (!color){ 
            continue;
        }
        const newPos = colorMap[color];
        if (newPos === currentPos) {
            total += 6;
        } else {
            total += (newPos - currentPos + 6) % 6;
        }
        
        currentPos = newPos;
    }
    console.log(total);
}

const part2 = () => {
    const content = fs.readFileSync("input2.txt", "utf-8");
}

part1();
//part2();