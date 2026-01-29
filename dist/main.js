"use strict";

var alunos = ['Gustavo', 'Ana', 'Caio', 'Bruno', 'Maria'];
var notas = [10, 8, 7, 5, 3];
var notasDosAlunos = alunos.map(function (aluno, i) {
  return {
    nome: aluno,
    nota: notas[i]
  };
});

// console.log(notasDosAlunos);

function alunosComNotaAZul() {
  for (var i = 0; i < notasDosAlunos.length; i++) {
    if (notasDosAlunos[i].nota >= 6) {
      console.log("".concat(notasDosAlunos[i].nome, " passou na mat\xE9ria"));
    }
  }
}
alunosComNotaAZul();