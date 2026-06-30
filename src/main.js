const alunos = [
    { nome: 'Tauane', nota: 8.7 },
    { nome: 'Samuel', nota: 5.2 },
    { nome: 'Guilherme', nota: 9.1 },
    { nome: 'Gustavo', nota: 6.5 },
    { nome: 'Cicero', nota: 7.8 },
    { nome: 'Victor', nota: 4.9 },
    { nome: 'Gabriel', nota: 8.0 },
    { nome: 'Jeferson', nota: 9.5 },
    { nome: 'Eduardo', nota: 10 },
    { nome: 'Kaio', nota: 8.5 },
    { nome: 'Felipe', nota: 7 },
    { nome: 'Luan', nota: 3 }
]

const alunosAprovados = alunos.filter(aprovados => aprovados.nota >= 6);

console.log(alunosAprovados);