 // Leer numero 1
 let numero1 = 5; // Asignar un valor al numero1
 // Escribir numero 2
 let numero2 = 10; // Asignar un valor al numero2

 // Si numero 1 MOD 2 == 1 y numero 2 MOD 2 == 1 entonces
 if (numero1 % 2 == 1 && numero2 % 2 == 1) {
   // Escribir "Ambos numeros son impares"
   console.log("Ambos numeros son impares:", numero1, "y", numero2);
 } else {
   // Si numero 1 MOD 2 == 0 y numero 2 MOD 2 == 1 entonces
  if (numero1 % 2 == 0 && numero2 % 2 == 1) {
     // Escribir "El numero impar es, numero 2"
    console.log("El numero impar es:", numero2);
   } else {
     // Si numero 1 MOD 2 == 1 y numero 2 MOD 2 == 0 entonces
     if (numero1 % 2 == 1 && numero2 % 2 == 0) {
       // Escribir "El numero impar es, numero 1"
       console.log("El numero impar es:", numero1);
    } else {
       // Sino
       // Escribir "Ambos numeros son pares"
       console.log("Ambos numeros son pares:", numero1, "y", numero2);
     }
   }
 }