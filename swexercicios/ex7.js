function gerarTabuada (mutiplicador){
    conconsole.log ('---tabuada do ${mutipicador}---');
    for (let i=1; i<=10; i++){
        let resultado = multiplicador*i;
        console.log ('${multiplicador}' * i == resultado);
    }
}

export {gerarTabuada} from ex7.js;