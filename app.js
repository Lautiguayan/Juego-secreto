let ListaNumerosSorteados = [];
let numeromax =100;

let numeroSecreto = GenerarNumeroSecreto();
let Intentos = 1;





function GenerarNumeroSecreto() {
  let numero = Math.floor(Math.random() * numeromax) + 1;

  console.log(ListaNumerosSorteados); //Mostrar en consola 
  console.log(numero);
  //Si ya sorteamos los numeros
  if (ListaNumerosSorteados.length == numeromax) {

    AgrElemento(`p`, `Numero de intentos maximos posibles!`);

  } else {
    //Si el numero esta incluido en la lista
    if (ListaNumerosSorteados.includes(numero)) {
      return GenerarNumeroSecreto();
    } else {
      ListaNumerosSorteados.push(numero);
      return numero;
    }
  }
}



function AgrElemento(elemento, texto) {
  let elementoHTML = document.querySelector(elemento);
  elementoHTML.innerHTML = texto;
}

AgrElemento(`h1`, "Bienvenido al juego:");
AgrElemento(`p`, `Elige un número del 1 al ${numeromax}`);

function IntUsuario() {
  let numeroDeUsuario = parseInt(document.getElementById("Numerousuario").value);

  if (numeroDeUsuario === numeroSecreto) {
    AgrElemento("p", `¡Número correcto! Lo lograste en ${Intentos} intento(s).`);
    document.getElementById("reiniciar").removeAttribute("disabled");
  } else {
    if (numeroDeUsuario > numeroSecreto) {
      AgrElemento("p", "El número secreto es menor.");
    } else {
      AgrElemento("p", "El número secreto es mayor.");
    }
    Intentos++;
    LimpiarP();
  }
}

function LimpiarP() {
  document.querySelector("#Numerousuario").value = "";
}

function Mensaje() {
  AgrElemento(`h1`, `Bienvenido al juego:`);
  AgrElemento(`p`, `Elige un número del 1 al ${numeromax}`);
  numeroSecreto = GenerarNumeroSecreto(); // actualiza la variable global
  Intentos = 1;
  document.querySelector("#reiniciar").setAttribute("disabled", "true");
}

function Reiniciar() {
  Mensaje();
  LimpiarP();
}


