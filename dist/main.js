"use strict";

var alunos = ['Gustavo', 'Ana', 'Caio', 'Bruno', 'Maria'];
var notas = [10, 8, 7, 5, 3];
var notasDosAlunos = alunos.map(function (aluno, i) {
  return {
    nome: aluno,
    nota: notas[i]
  };
});

// notasDosAlunos.forEach(function(alunosComNotaAZul) {
//     if(alunosComNotaAZul.nota >= 6) {
//         console.log(`${alunosComNotaAZul.nome} passou na matéria`)
//     }
// })

var alunosComNotaAzul = notasDosAlunos.filter(function (aluno) {
  return aluno.nota >= 6;
});
console.log(alunosComNotaAzul);