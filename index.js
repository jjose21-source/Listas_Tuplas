// Listas

console.log("##########")
console.log("# LISTAS #")
console.log("##########")
console.log()

// 1

console.log("Atividade 1 -------------------")

let list_fruits = ["Maçã","Banana","Abacate","Laranja","Abacaxi"];

console.log(list_fruits)
console.log(list_fruits[0])
console.log(list_fruits[list_fruits.length-1])
console.log()

// 2

console.log("Atividade 2 -------------------")

let numbers = [1,2,3,4,5,6];
let result = 0;

numbers.forEach((num) => {
    result += num;
})

console.log(result);
console.log()

// 3

console.log("Atividade 3 ---------------------")

let numeros = [12,54,51,36,85,23,64,24,89,80,34,86,23,56];

let max = 0;

numeros.forEach((num) => {
    if (num > max){
        max = num
    }
})

console.log(max)
console.log()

// Tuplas

console.log("##########")
console.log("# TUPLAS #")
console.log("##########")
console.log()

// 1

console.log("Atividade 1 ---------------------")

const aluno = ["Mateus",16,"3ºTDS"];

console.log(aluno)
console.log()

// 2

console.log("Atividade 2 ---------------------")

const produto = ["Bolacha",19.99,12];

console.log(produto)
console.log()

// 3

console.log("Atividade 3 ---------------------")

const filmes = [
    ["Jumanji",2008,"Ação"],
    ["Hello World!",1990,"Ficção Científica"],
    ["Missão Impossível",2023,"Ação"],
];

for (let i = 0; i < filmes.length; i++){
    let filme = filmes[i];
    console.log(filme)
}