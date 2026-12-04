import fs from 'fs';

const WILDCARD = '?';

const checkAndUpdate = (instruction: string, part: string): string  => {
    const colors = [...instruction];
    
    for (let index = 0; index < colors.length, index < part.length; index++) {
        const instructionColor = colors[index];
        const partColor = part[index];
        
        if (instructionColor === WILDCARD) {
            // Instruction is a wildcard
            if (partColor !== WILDCARD) {
                // Need to change it with the matching color
                colors[index] = partColor;
            }
        } else {
            // Instruction is a color
            if (partColor !== instructionColor && partColor !== WILDCARD) {
                // Colors don't match and the other color 
                // is not a wildcard, return early
                throw Error;
            }
        }
    }

    // Patterns match, return the updated instruction
    return colors.join('');
};

const part1 = () => {
    const content = fs.readFileSync("input1.txt", "utf-8");
    const lines: string[] = content.trim().split('\n');
    let total = 0;

    for (let line of lines) {
        for (let size = 1; size <= line.length; size++) {
            let instruction : string | undefined = line.slice(0, size);
            let pos = size;
            let isValid = true;

            while (pos < line.length) {
                let part = line.slice(pos, pos + size);
                try {
                  instruction = checkAndUpdate(instruction!, part);
                } catch {
                  isValid = false;
                  break;
                }
                pos += size;
            }

            if (isValid) {
                total += instruction!.length;
                break;
            }
        }
    }

    console.log(total);
}

const part2 = () => {
    const content = fs.readFileSync("input2.txt", "utf-8");
    const line: string = content.trim().split('\n').join('');
    let total = 0;

    for (let size = 1; size <= line.length; size++) {
      let instruction: string | undefined = line.slice(0, size);
      let pos = size;
      let isValid = true;

      while (pos < line.length) {
        let part = line.slice(pos, pos + size);
        try {
          instruction = checkAndUpdate(instruction!, part);
        } catch {
          isValid = false;
          break;
        }
        pos += size;
      }

      if (isValid) {
        total += instruction!.length;
        break;
      }
    }

    console.log(total);
}

// part1();
part2();
