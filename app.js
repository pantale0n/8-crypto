const ORDER = [3, 0, 5, 1, 4, 2, 7, 6];
const INDEX = [1, 3, 5, 0, 4, 2, 7, 6];

let crypto = 'password';

function inCrypto(password) {
    return password[ORDER[0]]+password[ORDER[1]]+password[ORDER[2]]+password[ORDER[3]]
    +password[ORDER[4]]
    +password[ORDER[5]]
    +password[ORDER[6]]+password[ORDER[7]];
}

function unCrypto(password) {
    return password[INDEX[0]]+password[INDEX[1]]+password[INDEX[2]]+password[INDEX[3]]
    +password[INDEX[4]]
    +password[INDEX[5]]
    +password[INDEX[6]]+password[INDEX[7]];
}

function checkPassword(pass, inshifr) {
    return unCrypto(inshifr) === pass;
}

let inShifr = inCrypto(crypto);
console.log(inShifr);

let unShifr = unCrypto(inShifr);
console.log(unShifr);

console.log(checkPassword(crypto, inShifr));


