let rank = getRank(110, 5);
let level = getLevel(rank);

console.log("O Herói tem de saldo de " + rank + " está no nível de " + level)

function getRank(win, loss) {
    let result = win - loss;
    return result
};

function getLevel(result) {
    if (result <= 10) {
        return "Ferro";
    } else if (result <= 20) {
        return "Bronze";
    } else if (result <= 50) {
        return "Prata";
    } else if (result <= 80) {
        return "Ouro";
    } else if (result <= 90) {
        return "Diamante";
    } else if (result <= 100) {
        return "Lendário";
    } else {
        return "Imortal";
    }
}


