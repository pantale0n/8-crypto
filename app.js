let crypto = 'password';


function splitString(inString) {
    return inString.split('');
}

function reverseArr(inArr) {
    return inArr.reverse();
}

function joinArrToString(outArr) {
    return outArr.join('');
}

function shifrator (inPass) {
    let pass = splitString(inPass);
    let arr = reverseArr(pass);
    return joinArrToString(arr); 

}

function checkPassword(pass, cryptopass) {
    let rev = splitString(cryptopass);
    let uprev = reverseArr(rev);
    let fin = joinArrToString(uprev);
    return pass === fin;
}

let res1 = shifrator(crypto);
console.log(res1);

let res2 = checkPassword(crypto, res1)

console.log(res2);
