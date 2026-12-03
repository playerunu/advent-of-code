import fs from 'fs';

const TREE = '#';

const part1 = () => {
    const content = fs.readFileSync("input1.txt", "utf-8");
    const grid: string[][] = content.trim().split('\n').map(line => line.split(''));
    const m = grid.length;
    const n = grid[0].length;
    let total = 0;

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            const cell = grid[i][j];
            if (cell === TREE) {
                for (let squareSize = 1; squareSize < m - i && squareSize < n - j; squareSize++) {
                    if (
                        // Bottom left
                        grid[i + squareSize][j] === TREE
                        // Top right
                        && grid[i][j + squareSize] === TREE
                        // Bottm right
                        && grid[i + squareSize][j + squareSize] === TREE) {
                            total += 1;
                        }
                }
            }
        }
    }
    console.log(total);
}

const calculateLCoordinates = (i: number, j: number, l: number) => {
  return {
    botLeftX: i + l,
    topRightY: j + l,
  };
};

const calculatePCoordinates = (i: number, j: number, l: number, p: number) => {
  return {
    topRightX: i + p,
    botRightX: i + p + l,
    botLeftY: j - p,
    botRightY: j + l - p,
  };
};

const part2 = () => {
    const content = fs.readFileSync("input2.txt", "utf-8");
    const grid: string[][] = content.trim().split('\n').map(line => line.split(''));
    const m = grid.length;
    const n = grid[0].length;
    let total = 0;

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            const cell = grid[i][j];
            if (cell === TREE) {
                // working version but ugly
                //
                // for (let l = 1; i + l < m && j + l <m; l++) {
                //     for (let p = 0; i+p < m && i+l+p < m && j - p < n && j+l-p; p++) {
                //         if (
                //             grid[i+p][j+l] === TREE
                //         && grid[i+l+p][j+l-p] === TREE
                //         && grid[i+l][j-p] === TREE) {
                //                 total += 1;
                //             }
                //     }
                // }
                
                let l = 1;
                let { botLeftX, topRightY } = calculateLCoordinates(i, j, l);

                while (botLeftX < m && topRightY < m) {
                    let p = 0;
                    let { topRightX, botRightX, botLeftY, botRightY } = calculatePCoordinates(i, j, l, p);

                    while (topRightX < m && botRightX < m && botLeftY < n && botRightY < n) {
                        if (grid[topRightX][topRightY] === TREE
                            && grid[botRightX][botRightY] === TREE
                            && grid[botLeftX][botLeftY] === TREE) {
                                total += 1;
                        }
                        p += 1;
                        ({ topRightX, botRightX, botLeftY, botRightY } = calculatePCoordinates(i, j, l, p));
                    }
                    l += 1;
                    ({ botLeftX, topRightY } = calculateLCoordinates(i, j, l));
                }
            }
        }
    }
    console.log(total);
}

//part1();
part2();