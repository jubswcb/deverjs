var nome = prompt("Digite o nome do candidato: ");
var primeiraLetra = nome.charAt(0).toUpperCase();

if(
    primeiraLetra == "A" ||
    primeiraLetra == "E" ||
    primeiraLetra == "I" ||
    primeiraLetra == "O" ||
    primeiraLetra == "U"
){
    console.log("Entrevista na segunda feira!");
} else{
    console.log("Entrevista na terça!")
}