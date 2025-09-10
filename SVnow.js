"use strict";
// TRABALHO FEITO POR HENRIQUE SAI DE OLIVEIRA | RA:2405654
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline-sync"));
const chamados = [];
var ChamadoStatus;
(function (ChamadoStatus) {
    ChamadoStatus["open"] = "Aberto";
    ChamadoStatus["closed"] = "Fechado";
    ChamadoStatus["inprogress"] = "Em progresso";
})(ChamadoStatus || (ChamadoStatus = {}));
function AbrirChamado(chamado) {
    chamados.push(chamado);
}
function ListarChamados() {
    chamados.forEach(c => console.log(`\nAberto por: ${c.nome}\nDescrição do chamado: ${c.description}\nStatus do chamado: ${c.status}\n Id do chamado: ${c.id} `));
}
function AtualizarStatusChamado() {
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
            encontrarChamado.status = newStatus;
            console.log(`Perfeito! O status do chamado foi alterado para\n ${encontrarChamado.status}`);
        }
        else {
            console.log(`Operação cancelada`);
        }
    }
    else {
        console.log(`Chamado não encontrado`);
    }
}
function Menu() {
    let running = true;
    while (running) {
        console.clear();
        console.log(`1 . Abrir chamados`);
        console.log(`2 . Visualizar chamados`);
        console.log(`3 . Alterar status dos chamados`);
        console.log(`4 . Sair`);
        const option = readline.questionInt(`Escolha uma das opcoes acima:`);
        switch (option) {
            case 1:
                const nome = readline.question(`Quem está abrindo o chamado?:`);
                const shortdesc = readline.question(`Escreva a razão da abertura do chamado brevemente:`);
                const description = readline.question(`Razão extensa para a abertura do chamado:`);
                const id = readline.questionInt(`id do chamado:`);
                const Idexistente = chamados.some(chamado => chamado.id === id);
                if (Idexistente) {
                    console.log(`${id} já existe na lista de chamados, tente outro`);
                }
                else {
                    AbrirChamado({ nome, shortdesc, description, id, status: ChamadoStatus.open });
                    readline.keyInPause(`Aperte qualquer tecla sem ser o enter para continuar...`);
                    break;
                }
            case 2:
                if (chamados.length > 0) {
                    ListarChamados();
                }
                else {
                    console.log(`Não existem chamados abertos no momento!`);
                }
                readline.keyInPause(`Aperte qualquer tecla sem ser o enter para continuar...`);
                break;
            case 3:
                AtualizarStatusChamado();
                readline.keyInPause(`Aperte qualquer tecla sem ser o enter para continuar...`);
                break;
            case 4:
                running = false;
                break;
            default:
                console.log(`Opcao invalida escolha numeros entre 1 a 3...`);
                readline.keyInPause(`Aperte qualquer tecla sem ser o enter para continuar...`);
                break;
        }
    }
}
Menu();
//# sourceMappingURL=SVnow.js.map