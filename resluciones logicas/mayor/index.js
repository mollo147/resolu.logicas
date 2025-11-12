let numero1 = parent(prompt("ingrese el primer numero: "));
let numero2 = parseInt(prompt("ingrese el segundo numero: "));
 if (numero1 > numero2) {
    console.log("el numero mayor es: " + numero1);

 } else if (numero2 > numero1){
    console.log("el numero mayor es: " + numero2);
 } else {
    console.log("ambos numeros son iguales");
 }