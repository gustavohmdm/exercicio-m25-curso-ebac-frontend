const alunos = ['Gustavo', 'Ana', 'Caio', 'Bruno', 'Maria']

const notas = [10, 8, 7, 5, 3];

const notasDosAlunos = alunos.map((aluno, i) => ({
    nome: aluno,
    nota: notas[i]
}));

// console.log(notasDosAlunos);

function alunosComNotaAZul() {
    for (let i= 0; i < notasDosAlunos.length; i++) {
        if(notasDosAlunos[i].nota >= 6) {
            console.log(`${notasDosAlunos[i].nome} passou na matéria`)
        }
    }
}

alunosComNotaAZul();
