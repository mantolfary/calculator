const inputCalcu = document.getElementById("display");

function appendDisplay(num){
    inputCalcu.value += num;
}

function calcu(num){
    try{
        inputCalcu.value = eval(inputCalcu.value)
    }
    catch(err){
        inputCalcu.value = "Error click C to clear";
    }
}

function delAll(){
    inputCalcu.value = "";
}