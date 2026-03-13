function consultarRotina (dia){
    switch (dia.LowerCase()){
        case "sabado":
        case "domingo":
        return "final de semana";
        case "segunda":
        case "terça":
        case "quarta":
        case "quinta":
        case "sexta":
        return "dia de trabalhar";

        default:
            return "dia inválido, verifique ortografia";
    }
}

export {consultarRotina} from ex6.js;