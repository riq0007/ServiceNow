// TRABALHO FEITO POR HENRIQUE SAI DE OLIVEIRA | RA:2405654

import * as readline from 'readline-sync'

interface Chamados{
    nome: string,
    shortdesc: string,
    description: string,
    status: ChamadoStatus,
    id: number,
}
const chamados: Chamados [] = [];

enum ChamadoStatus{
    open = 'Aberto',
    closed = 'Fechado',
    inprogress = 'Em progresso',
}
function AbrirChamado(chamado: Chamados){       
    chamados.push(chamado);
}
function ListarChamados(){
    chamados.forEach(c => console.log(`\nAberto por: ${c.nome}\nDescrição do chamado: ${c.description}\nStatus do chamado: ${c.status}\n Id do chamado: ${c.id} `))
}
function AtualizarStatusChamado(): void {
    console.clear();
    const IDchamado = readline.questionInt(`Digite o Id do chamado que você deseja alterar:`);
    const encontrarChamado = chamados.find(c => c.id === IDchamado);

    if (encontrarChamado) {
        console.clear();
        console.log(`\n////////// O chamado tem os seguintes status: ////////// \n\nNome do chamado: ${encontrarChamado.nome}\nStatus do chamado: ${encontrarChamado.status}`);
        console.log(`\n////////// Caso queira mudar o status, escolha uma das opções abaixo //////////\n`);
        const OpcoesDeStatus = Object.values(ChamadoStatus);
        const SelecaoDoStatus = readline.keyInSelect(OpcoesDeStatus, `Escolha o novo status:`);
        if (SelecaoDoStatus != -1) {
            console.clear();
            const newStatus = OpcoesDeStatus[SelecaoDoStatus];
            encontrarChamado.status = newStatus as ChamadoStatus;
            console.log(`Perfeito! O status do chamado foi alterado para\n ${encontrarChamado.status}`);
        } else {
            console.log(`Operação cancelada`);
        }
    } else {
        console.log(`Chamado não encontrado`);
    }
}
function Menu(): void{

let running = true;
while (running){
    console.clear();
    console.log(`1 . Abrir chamados`)
    console.log(`2 . Visualizar chamados`)
    console.log(`3 . Alterar status dos chamados`)
    console.log(`4 . Sair`)

    const option = readline.questionInt(`Escolha uma das opcoes acima:`)

    switch(option){
        case 1:
       
        const nome = readline.question(`Quem está abrindo o chamado?:`)
        const shortdesc = readline.question(`Escreva a razão da abertura do chamado brevemente:`)
        const description = readline.question(`Razão extensa para a abertura do chamado:`)
        const id = readline.questionInt(`id do chamado:`)
        const Idexistente = chamados.some(chamado => chamado.id === id)
        if(Idexistente){
            console.log(`${id} já existe na lista de chamados, tente outro`)
        }else{
            AbrirChamado({nome, shortdesc, description, id, status: ChamadoStatus.open})
            readline.keyInPause(`Aperte qualquer tecla sem ser o enter para continuar...`)
            break;          
        }
        case 2:
           if (chamados.length > 0){
            ListarChamados();
           }else{
            console.log(`Não existem chamados abertos no momento!`)
           }
           readline.keyInPause(`Aperte qualquer tecla sem ser o enter para continuar...`)
           break;
        

        case 3:
            AtualizarStatusChamado();
            readline.keyInPause(`Aperte qualquer tecla sem ser o enter para continuar...`);
            break;
        case 4: 
        running = false;
        break;
        default:
            console.log(`Opcao invalida escolha numeros entre 1 a 3...`)
            readline.keyInPause(`Aperte qualquer tecla sem ser o enter para continuar...`)
            break;
    }
    
}

}

Menu();