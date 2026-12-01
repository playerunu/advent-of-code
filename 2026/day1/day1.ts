import fs from 'fs';

namespace day5 {
  
    const part1 = () => {
        const content = fs.readFileSync("input1.txt", "utf-8");
        const ids = content.split('\n').map((idStr) => Number(idStr));

        const idsMap = new Map<number, number>();
        for (let id of ids) {
            const currentCount = idsMap.get(id) ?? 0;
            idsMap.set(id, currentCount + 1);
        }
        const sortedUniqueIds = 
            Array.from(idsMap.keys())
            // Part 2 is only to reversing the sort condition
            .sort((idA, idB) => idsMap.get(idA)! - idsMap.get(idB)!);

        const first = sortedUniqueIds[0]!;
        const second = sortedUniqueIds[1]!;
        const third = sortedUniqueIds[2]!;

        console.log(first * second * third);
    }

    const part2 = () => {
        const content = fs.readFileSync("input2.txt", "utf-8");
    }

    part1();
    //part2();
}