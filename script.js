const MORSE_CODE = {
    "dit-dah": "A",
    "dah-dit-dit-dit": "B",
    "dah-dit-dah-dit": "C",
    "dah-dit-dit": "D",
    "dit": "E",
    "dit-dit-dah-dit": "F",
    "dah-dah-dit": "G",
    "dit-dit-dit-dit": "H",
    "dit-dit": "I",
    "dit-dah-dah-dah": "J",
    "dah-dit-dah": "K",
    "dit-dah-dit-dit": "L",
    "dah-dah": "M",
    "dah-dit": "N",
    "dah-dah-dah": "O",
    "dit-dah-dah-dit": "P",
    "dah-dah-dit-dah": "Q",
    "dit-dah-dit": "R",
    "dit-dit-dit": "S",
    "dah": "T",
    "dit-dit-dah": "U",
    "dit-dit-dit-dah": "V",
    "dit-dah-dah": "W",
    "dah-dit-dit-dah": "X",
    "dah-dit-dah-dah": "Y",
    "dah-dah-dit-dit": "Z"
};

const longPressTime = 300;
const timeOut = 5;

let timePressed = 0;
let state = 'up';

function decoder(code){

    const pattern = code.join('-');
    
    if (code.length == 0) {
        return "";
    } else if (MORSE_CODE[pattern]) {
        return MORSE_CODE[pattern];
    } else {
        return '?';
    }

};

function pathLighting(location){

    if (location != '?'){
        document.getElementById(location).classList.add('active');
    }
        
}

function resetTreeGlow() {
    document.querySelectorAll('#morse-tree .active').forEach((node) => {
        node.classList.remove('active');
    });
}

function converter(code){

    let uncode = [];

    for(let i = 0; i<code.length; i++){

        if (code[i] == 'dit'){

            uncode.push('•');

        } else if (code[i] == 'dah'){

            uncode.push('—');

        } else if (code[i] == ' / '){

            uncode.push(' / ');

        } else {

            console.log("Invalid conversion");

        }

    }

    return uncode.join('');

}

document.addEventListener('DOMContentLoaded', () => {

    const btn = document.getElementById('btn');
    const backspace = document.getElementById('backspace');
    const confirm = document.getElementById('confirm');
    const output = document.getElementById('output');
    const output2 = document.getElementById('output2');

    let code = [];
    let decode = [];
    let converted = [];

    btn.addEventListener('pointerdown', (event) => {
        if (state != 'up') { return; }

        state = 'down';
        btn.classList.add('active');
        timePressed = Date.now();
    });

    btn.addEventListener('pointerup', (event) => {
        if (state != 'down') { return; }

        let holdTime = Date.now() - timePressed;

        if (holdTime >= longPressTime) {

            code.push('dah');

        } else {

            code.push('dit');
            
        }

        btn.classList.remove('active');
        state = 'up';

        if (decoder(code) == '?'){
            code.pop();
        }

        pathLighting(decoder(code));

    });


    backspace.addEventListener('pointerdown', (event) => {

        if (state != 'up') { return; }

        state = 'down';
        backspace.classList.add('active');
        timePressed = Date.now();

    });

    backspace.addEventListener('pointerup', (event) => {

        let holdTime = Date.now() - timePressed;

        if (holdTime >= longPressTime) {

            decode.length = 0;
            converted.length = 0;

        } else {

            decode.pop();
            converted.pop()
            
        }

        code.length = 0;

        output.textContent = converted.join(' ');
        output2.textContent = decode.join('');

        backspace.classList.remove('active');
        state = 'up';
        resetTreeGlow();

    });

    confirm.addEventListener('pointerdown', (event) =>{

        if (state != 'up') { return; }

        confirm.classList.add('active');
        state = 'down';
        timePressed = Date.now();

    });

    confirm.addEventListener('pointerup', (event) => {

        if (state != 'down') { return; }

        let holdTime = Date.now() - timePressed;

        if (holdTime >= longPressTime){

            converted.push('/');
            decode.push(' ');

        } else if(code.length > 0){

            converted.push(converter(code));
            decode.push(decoder(code));

        }

        output.textContent = converted.join(' ');
        output2.textContent = decode.join('');
        
        code.length = 0;

        confirm.classList.remove('active');
        state = 'up';
        resetTreeGlow();

    });

});
