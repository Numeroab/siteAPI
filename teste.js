function pegarValor() {
    // Método 1: getElementById
    const input = document.getElementById('meuInput');
    const valor = input.value;
    
    // Exibir resultado
    document.getElementById('resultado').textContent = `Você digitou: ${valor}`;
    
    // Manipular o valor
    manipularValor(valor);
}

function limparInput() {
    document.getElementById('meuInput').value = '';
    document.getElementById('resultado').textContent = '';
}

function manipularValor(valor) {
    console.log("Valor original:", valor);
    console.log("Em maiúsculas:", valor.toUpperCase());
    console.log("Número de caracteres:", valor.length);
    
    // Exemplo de manipulação
    const valorModificado = valor.split('').reverse().join('');
    console.log("Invertido:", valorModificado);
}