function sumar (){
    let num1 = Number(document.getElementById("n1").value);
    let num2 = Number(document.getElementById("n2").value);

    document.getElementById("resultado").innerText= "resultado = " + (num1+num2);
}


function restar (){
    let num1 = Number(document.getElementById("n1").value);
    let num2 = Number(document.getElementById("n2").value);

    document.getElementById("resultado").innerText= "resultado = " + (num1-num2);
}


function multiplicar (){
    let num1 = Number(document.getElementById("n1").value);
    let num2 = Number(document.getElementById("n2").value);
    document.getElementById("resultado").innerText = "resultado = " + (num1*num2)
}


function dividir (){
    let num1 = Number(document.getElementById("n1").value);
    let num2 = Number(document.getElementById("n2").value);
    document.getElementById("resultado").innerText = "resultado = " + (num1 / num2 )
}
