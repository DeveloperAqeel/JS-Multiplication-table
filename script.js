
function call(){
    let val1 = document.getElementById("val1").value;
    let val2 = document.getElementById("val2").value;
    
    document.getElementById("result").innerHTML = "";

    for(let val3=1; val3 <= val2; val3++){
        document.getElementById("result").innerHTML += `${val1} x ${val3} = ${(val1*val3)}<br>`;
    }
}
