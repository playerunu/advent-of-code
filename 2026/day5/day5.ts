import fs from 'fs';

//
// Manually built on regex101.com
//
const BUTTONS_REGEX = /\[(.*?)\]/g;
const OCTAL = 'oct';
const BACKSPACE = 'bksp';

enum ButtonType {
    Number,
    Multiply,
    Divide,
    Replace,
    Octal,
    Backspace
};

type Button = {
    type: ButtonType.Number,
    value: number,
 } | {
    type: ButtonType.Multiply,
    value: number,
 } | {
    type: ButtonType.Divide,
    value: number,
 } | { 
    type: ButtonType.Replace,
    oldValue: string,
    newValue: string,
 } | {
    type: ButtonType.Octal,
 } | {
    type: ButtonType.Backspace
 };

const toOctal = (decimal: number): number => { 
    let result = 0;
    let pos = 1;

    while (decimal !== 0) {
        const quotient = Math.floor(decimal / 8);
        const reminder = decimal % 8;
        result += reminder * pos;
        pos *= 10;
        decimal = quotient;
    }

    return result;
}
const parseButtons = (buttonsStr: string[]) : Button[] => {
    const buttons: Button[] = [];
    for (let buttonStr of buttonsStr) {
        if (buttonStr === BACKSPACE) {
            buttons.push({
                type: ButtonType.Backspace,
            });
        } else if (buttonStr === OCTAL) {
            buttons.push({
                type: ButtonType.Octal,
            });
        } else if (buttonStr.includes('/')) {
            buttons.push({
                type: ButtonType.Divide,
                value: Number(buttonStr.slice(1)),
            });
        } else if (buttonStr.includes('*')) {
            buttons.push({
                type: ButtonType.Multiply,
                value: Number(buttonStr.slice(1)),
            });
        } else if (buttonStr.includes('->')) {
            const pos = buttonStr.indexOf('->');
            buttons.push({
                type: ButtonType.Replace,
                oldValue: buttonStr.slice(0, pos),
                newValue: buttonStr.slice(pos + 2),
            });
        } else {
            buttons.push({
                type: ButtonType.Number,
                value: Number(buttonStr),
            });
        }
    }

    return buttons;
};

const parseSequence = (buttons: Button[]): number => {
    let result = 0;

    for (let button of buttons) {
        switch (button.type) {
            case ButtonType.Number:
                if (result === 0) {
                    result = button.value
                } else {
                    result = result * 10 + button.value;
                }
                break;
            case ButtonType.Multiply:
                result = result * button.value;
                break;
            case ButtonType.Divide:
                result = Math.floor(result / button.value); 
                break;
            case ButtonType.Replace:
                const resultStr = result.toString();
                result = Number(resultStr.replaceAll(button.oldValue, button.newValue))
                break;
            case ButtonType.Octal:
                result = toOctal(result);
                break;
            case ButtonType.Backspace:
                if (result !== 0) {
                    result = Math.floor(result / 10);
                }
                break;
        }
    }
    return result;
}

const part1 = () => {
    const content = fs.readFileSync("input1.txt", "utf-8");
    const line: string = content.trim().split('\n').join('');
    const buttonsStr = [
        ...line.matchAll(BUTTONS_REGEX)]
        // result[0] is the full match, including [], result[1] is what is inside
        .map((result) => result[1]);
    
    const buttons = parseButtons(buttonsStr);
    let total = 0;
    const sequence: Button[] = [];
    const uniques = new Set<number>();
    
    const back = (n: number) => {
        if (n <= 3) {
            const result = parseSequence(sequence);
            if (!uniques.has(result)) {
                uniques.add(result);
                total += result;
            }
            for (let i = 0; i < buttons.length; i++) {
                sequence.push(buttons[i]);
                back(n + 1);
                sequence.pop();
            }
        }
    };

    back(0);
}

const part2 = () => {
    const content = fs.readFileSync("input2.txt", "utf-8");
    const line: string = content.trim().split('\n').join('');
    const buttonsStr = [
        ...line.matchAll(BUTTONS_REGEX)]
        // result[0] is the full match, including [], result[1] is what is inside
        .map((result) => result[1]);
    
    const buttons = parseButtons(buttonsStr);
    let total = 0;
    const sequence: Button[] = [];
    const uniques = new Set<number>();
    
    const back = () => {
        const result = parseSequence(sequence);
        if (result <= 9999) {
            if (!uniques.has(result)) {
                uniques.add(result);
                total += result;

                 for (let i = 0; i < buttons.length; i++) {
                   sequence.push(buttons[i]);
                   back();
                   sequence.pop();
                 }
            }
        }
    };

    back();
    console.log(total);
}

//part1();
part2();
