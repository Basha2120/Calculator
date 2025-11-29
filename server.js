let val=document.getElementById("sol");

let arg1=null;
let currentInput="";
let operator;

function executeEvent(num){
    currentInput+=num;
    val.innerText=currentInput;
}

function operatorInput(op){
    if(currentInput==="")
        return;
    arg1=Number(currentInput);
    operator=op;
    currentInput="";
}

function executeEquals(){
    if(arg1==null || currentInput==="")
        return;

    let arg2=Number(currentInput);
    let result;
    switch(operator){
        case '+':
            result=arg1+arg2;
            break;
        case '-':
            result=arg1-arg2;
            break;
        case '*':
            result=arg1*arg2;
            break;
        case '%':
            result=arg1%arg2;
            break;
        case '/':
            result = (arg2 === 0) ? "Error" : arg1 / arg2;
            break;
        default:
            result="Error";
    }
    val.innerText=result;

    arg1=null;
    currentInput=""+result;
    operator=null;
}

function clearEvent(inp)
{
    if(inp==="AC"){
        arg1=null;
        currentInput="";
        operator=null;
        val.innerText=0;
    } 
}
