function somarRepetido(vezes, valor) {
    let total = 0;

    for (let i = 0; i < vezes; i++) {
        total += valor;
    }

    return total;
}


console.log(somarRepetido(5, 10)); 