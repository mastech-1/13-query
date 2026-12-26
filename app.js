const date = {
    search: 'Вася',
    take: 10,
}

function quary (dateOb) {
    const massKey = Object.keys(dateOb);
    let result = '';
    for (let element of massKey) {
        result += (element + '=' + dateOb[element]);
        if (element !== massKey[massKey.length - 1]) {
            result += '&';
        }
    }
    return result;
}

console.log(quary(date));
// search=Вася&take=10
