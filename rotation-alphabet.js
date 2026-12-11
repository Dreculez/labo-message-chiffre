let btn_chiffrer, btn_dechiffrer;

let phrase = 'la lettre est sous la porte.';
let alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'

btn_chiffrer = document.querySelector('#chiffrer');
btn_dechiffrer = document.querySelector('#dechiffrer');

btn_chiffrer.onclick = chiffrer;
btn_dechiffrer.onclick = dechiffrer;



function canshift(character) {

    if (alphabet.indexOf(character) >= 0) {
        return true;
    }
    return false;
}

function shiftOne(letter) {
    let position = alphabet.indexOf(letter);
    position = position + 1;
    return alphabet.charAt(position);
}

function rotateOne(letter) {
    if (letter === "z") {
        return "a";
    }
    else if (letter === "Z") {
    return "A";
}
else {
    return shiftOne(letter);
}
}
function rotate(letter, rot) {
    let i = 0;

    while (i < rot) {
        letter = rotateOne(letter);

        i = i + 1;
    }

    return letter;
}
function chiffrer() {
    let i = 0;

    while (i < phrase.length) {

        if (canshift(phrase.charAt(i))) {
            console.log(phrase.charAt(i), 'Can shift');
        }
        else {
            console.log(phrase.charAt(i), 'Cannot shift');
        }

        i = i + 1;
    }
}

function dechiffrer() {
    
    console.log("je déchiffre");
}