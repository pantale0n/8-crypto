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
    if (arr === pass) {
        return joinArrToString(arr); 
    };

}

console.log(shifrator(crypto));