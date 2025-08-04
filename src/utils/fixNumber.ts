export default (number: string) =>{
    const arrn = number.split("");
    const codemex = "52";
    const arcode = "54";
    const codenmx = arrn[0]+arrn[1];
    // var_dump($arrn, $numero, $codenmx);exit;
    let fixed = arrn[0]+arrn[1]+arrn[2];
    switch(codenmx){
        case codemex: 
            if(fixed == "521") return number;
            else{
                arrn.splice(0, 2);
                return "521"+arrn.join("");
            }
            break;
        case arcode:
            if(fixed == "549") return number;
            else{
                arrn.splice(0, 2);
                return "549"+arrn.join("")
            }
            break;
        default: return number;
    }
}