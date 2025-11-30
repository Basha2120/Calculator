let val=document.getElementById("sol");

let expression="";

function executeEvent(num){
    expression+=num;
    val.innerText=expression;
}

function operatorInput(op){
    expression+=op;
    val.innerText=expression;
}

function backSpace(){
    if(expression.length>0){
    expression=expression.substring(0,expression.length-1);
    val.innerText=expression;
    }
}

function executeEquals(){
    try{
        let result=eval(expression);
        val.innerText=result;
        expression=""+result;
    }
    catch{
        val.innerText="Error";
        expression="";
    }

}

function clearEvent(inp)
{
    if(inp==="AC"){
        expression="";
        val.innerText=0;
    } 
}
