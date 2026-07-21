export function evaluateExp(val){
    let exp = val;
    if(exp !== ''){
        let result = 'syntax error...';
        let myX = "×";
        exp = exp.split(myX).join('*');
        
        if(exp.includes('//') || exp.includes('/*'))
            exp = 'syntax error...';

        try{
          console.log('evaluation...');
          console.log(exp);
             result = eval(exp);
             console.log(result);

        }catch(e){
            return 'syntax error...';
        }
        if(result === undefined || result === Infinity || result === -Infinity){
            result = 'syntax error...';
        }
        return result;
    }
}