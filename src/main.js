const alunos = ['Gustavo', 'Ana', 'Caio', 'Bruno', 'Maria']

const notas = [10, 8, 7, 5, 3];

const notasDosAlunos = alunos.map((aluno, i) => ({
    nome: aluno,
    nota: notas[i]
}));

// notasDosAlunos.forEach(function(alunosComNotaAZul) {
//     if(alunosComNotaAZul.nota >= 6) {
//         console.log(`${alunosComNotaAZul.nome} passou na matéria`)
//     }
// })

const alunosComNotaAzul = notasDosAlunos.filter((aluno) => {
    return aluno.nota >= 6
})

console.log(alunosComNotaAzul);

