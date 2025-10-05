//selectores
let solucion = document.getElementById("soluciones");
let jugadas = document.getElementById("jugadas");
let opcionesJugadas = document.getElementById("opciones-juego");
let contenedorBotones = document.getElementById("botones");
let botonBorrar = document.getElementById("retroceder");
let botonReiniciar = document.getElementById("reiniciar");

//Contadores de filas/columnas y variable booleana para determinar ganador (en falso)
let contadorFilas = 1;
let contadorColumnas = 1;
let ganador = false;

//1) Soluciones de los colores junto con sus valores
let colores = [
    ["celeste","#a3d0e4"],
    ["morado", "#a3afe4"],
    ["rosa", "#d8a3e4"],
    ["verde", "#a3e4c2"],
    ["coral", "#e4a3af"],
    ["violeta", "#b7a3e4"]
];

//2) Array de soluciones vacío para rellenar elementos al azar
let solucionArray = [];

// Función para crear posibles soluciones del juego
function crearPosiblesSoluciones() {
    let indice;
    for(let i = 0; i < 4; i++){
        indice = Math.floor(Math.random() * colores.length);
        solucionArray[i] = colores[indice];
    }
}

//3) Función para rellenar las soluciones
function crearSolucion() {
    crearPosiblesSoluciones(); //para que se ejecute, ya que tiene las soluciones y aca se implementan
    let thSolucion;
    //para generar espacio y quede alineada al resto de la tabla
    let tdSolucion = document.createElement("th");
    tdSolucion.id = "espacios";

    for(let i = 0; i < 4; i++){
        thSolucion = document.createElement("th");
        thSolucion.classList.add("circulo",solucionArray[i][0],"solucion");
        thSolucion.textContent = "🤔";
        thSolucion.style.fontSize = "30px";
        solucion.appendChild(thSolucion);
    }
    solucion.appendChild(tdSolucion);
}

//4) Función para rellenar el tablero de juego con los círculos
function rellenarJugadas() {
    //Para crear las filas y las columnas
    let trJugada;
    let tdJugada;
    //Para crear el semáforo, que indica si acertó color o jugada
    let semaforo;
    let semaforoCirculo

    //Tablero
    for (let i = 8; i > 0 ; i--) {
        trJugada =  document.createElement("tr");
        trJugada.id = `Fila-${i}`;
        for (let j = 0; j < 4; j++) {
            tdJugada =  document.createElement("td");
            tdJugada.id = `${i}-${j+1}`;
            tdJugada.classList.add("circulo");
            trJugada.appendChild(tdJugada);
        }
        //Semáforo
        semaforo = document.createElement("td");
        semaforo.classList.add("semaforo");
        for (let i = 0; i < 4; i++) {
            semaforoCirculo = document.createElement("div");
            semaforoCirculo.classList.add("semaforo-circulo");
            semaforo.appendChild(semaforoCirculo);
        }
        trJugada.appendChild(semaforo);
        jugadas.appendChild(trJugada);
    }
}

//5) Función para mostrar los colores para escoger en las jugadas
function MostrarOpcionesJuego() {
    let tfOpciones;
    let circulo;
    for(let i = 0; i < 6; i++){
        tfOpciones = document.createElement("th");
        circulo = document.createElement("div");
        circulo.classList.add(colores[i][0], "circulo", 'jugable');
        circulo.style.backgroundColor = colores[i][1];
        tfOpciones.appendChild(circulo);
        opcionesJugadas.appendChild(tfOpciones);
    }
}

//6) Función para agregar listener a los círculos de colores, correspondientes a las jugadas
function agregarListener() {
    let listaBotones  = document.getElementsByClassName('jugable');
    for (let i = 0; i < listaBotones.length; i++) {
        listaBotones[i].addEventListener("click", listenerBotones) //función 6.1)
    }
}

// 6.1) Función listener para usarlo en la función anterior
function listenerBotones(event) {
    // primer nombre de clase (color). Lo usaremos para tomar el parametro y hacer el cambio del color.
    let botonColor = event.target.classList.item(0);
    cambiarColor(botonColor); //hacemos uso de la función 6.2) -> cambiarColor
}

// 6.2) Función que accede a la columna y a la fila, para darle el color
function cambiarColor(color) {
    let seleccion = document.getElementById(`${contadorFilas}-${contadorColumnas}`);
    seleccion.classList.add(color);
    colores.forEach(c => {
        if (c[0] == color) {
            seleccion.classList.add(c[0]);
            seleccion.style.backgroundColor = c[1];
            console.log(contadorColumnas)
            verificarContador();// 6.3) verifica si avanza la fila
        }
    });
}

// 6.3) Función para verificar el contador de filas y columnas
function verificarContador() {
    //Para poder eliminar los emojis de las soluciones
    let soluciones = document.getElementsByClassName("solucion");
    if(contadorColumnas < 4){
        contadorColumnas ++;
    } else if (contadorColumnas == 4 && contadorFilas < 8) {
        semaforo(); //6.6) para mostrar semaforo y ver si las soluciones van bien (blanco/negro)
        contadorColumnas = 1;
        contadorFilas++;
    } else {
        removerListeners(); //6.4) eliminar click botones
        mostrarSoluciones();//6.5) Mostrar solución al final del juego
        //Quitando los emojis
        for (let solucion of soluciones) {
            solucion.textContent = "";
        }
    }
}
// 6.4) Función para eliminar los eventos listener al finalizar el juego (eliminar click botones)
function removerListeners() {
    let listaBotones = document.getElementsByClassName('jugable');
    for (let i = 0; i < listaBotones.length; i++) {
        listaBotones[i].removeEventListener('click', listenerBotones)//función 6.1)
    }
}

//6.5) Función para poder mostrar las soluciones del juego, al final de la verificación
function mostrarSoluciones() {
    let soluciones =  document.getElementById("soluciones").children; //lo que está adentro de soluciones
    for (let i = 0; i < soluciones.length - 1; i++) {
        soluciones[i].classList.add(solucionArray[i][0]);
        soluciones[i].style.backgroundColor = solucionArray[i][1];
    }
}

//6.6) Función dar utilidad al semáforo, indicando si ha acertado al color o la posición (funciona en la verificación)
function semaforo() {
    let filas = document.getElementById(`Fila-${contadorFilas}`).children; // lo que está adentro
    let contadorNegros = verificarColorPosicion(filas, solucionArray);
    let contadorBlancos = verificarColor(filas,solucionArray) - contadorNegros;
    let soluciones = document.getElementsByClassName("solucion"); //para quitar los emojis

    if (contadorNegros == 4) {
        ganador = true;
        removerListeners();
        mostrarSoluciones();
        for (let solucion of soluciones) {
            solucion.textContent = "";
        }
    }

    let semaforo = filas[4].children // para tomar los círculos del semáforo (array)
    for (let i = 0; i < semaforo.length; i++) {
        if(contadorNegros > 0) {
            semaforo[i].style.backgroundColor = "black";
            contadorNegros --;
        }else if(contadorBlancos > 0) {
            semaforo[i].style.backgroundColor = "white";
            contadorBlancos --;
        }
    }
}

//6.6.1) Función para verificar el color y la posición de una jugada (funciona en semáforo)
function verificarColorPosicion(filaJugada, solucionArray) {
    let contadorAciertosNegros = 0;
    for (let i = 0; i < filaJugada.length-1; i++) {
        if (filaJugada[i].classList[1] == solucionArray[i][0]) {
            contadorAciertosNegros ++;
        }
    }
    return contadorAciertosNegros;
}
//6.6.2) Función para verificar solamente el color de una jugada (funciona en semáforo)
function verificarColor(filaJugada, solucionArray) {
    let contadorColores = 0;
    let filaJugadaSR = [];//jugada sin repetir
    let solucionArraySR = []; //solución sin repetir
    let encontrado;

    //Para la fila jugada, para que se vea "comprimida" [color,cantidad]
    for (let i = 0; i < filaJugada.length-1; i++) {
        encontrado = false;
        for (let j = 0; j < filaJugadaSR.length; j++) {
            if(filaJugadaSR[j][0] == filaJugada[i].classList[1]) {
                filaJugadaSR[j][1]++;
                encontrado = true;
                break;
            }
        }
        //Si el color no está dentro de filaJugadaSR, lo agrega
        if(!encontrado) {
            filaJugadaSR.push([filaJugada[i].classList[1], 1]);
        }
    }

    //Para las soluciones, para que se vea "comprimida" [color,cantidad]
    for (let i = 0; i < solucionArray.length; i++) {
        encontrado = false;
        for (let j = 0; j < solucionArraySR.length; j++) {
            if(solucionArraySR[j][0] == solucionArray[i][0]) {
                solucionArraySR[j][1]++;
                encontrado = true;
                break;
            }
        }
        //Si el color no está dentro de solucionArraySR, lo agrega
        if(!encontrado) {
            solucionArraySR.push([solucionArray[i][0], 1]);
        }
    }
    //Comparamos los array SR (sin repetir) para poder trabajar con los contadores y posteriormente, en función semáforo hacer cambio de color
    for (let i = 0; i < filaJugadaSR.length; i++) {
        for (let j = 0; j < solucionArraySR.length; j++) {
            if(filaJugadaSR[i][0] == solucionArraySR[j][0]) {
                if (filaJugadaSR[i][1] >= solucionArraySR[j][1]) {
                    //Al contador le agregamos el mínimo requerido
                    contadorColores += solucionArraySR[j][1];
                } else {
                    //Al contador le agregamos el minimo jugado
                    contadorColores += filaJugadaSR[j][1];
                }
            }
        }
    }
    return contadorColores;
}

//7) Función para dar evento click al botón "Atrás", con la intención de borrar la jugada anterior solo en la fila actual
function BorrarJugada() {
    botonBorrar.addEventListener('click',() => {
        // Si vamos en la última fila y última columna, no permite borrar y finaliza la función
        if(contadorFilas == 8 && contadorColumnas == 4) {
            return;
        }
        //Verifica que estemos en el rango valido de las columnas en la fila actual del juego
        if(contadorColumnas > 1 && contadorColumnas <= 4) {
            //Corresponde al círculo, en la posición anterior de la fila actual, para poder borrar el contenido
            let elemento = document.getElementById(`${contadorFilas}-${contadorColumnas -1}`);
            elemento.classList.remove(elemento.classList[1]); //Elimina la clase "del color"
            elemento.removeAttribute('style'); //Elimina el style aplicado
            contadorColumnas--; //retrocede un lugar
        }
    })
}

//8) Función para dar evento click al botón "Reiniciar", con la intención de "resetear" la partida y empezar de nuevo a jugar
function ReiniciarPartida() {
    botonReiniciar.addEventListener('click',() => {
        //Borramos las soluciones y las jugadas
        solucion.innerHTML = "";
        jugadas.innerHTML = "";

        //Creamos soluciones y jugadas nuevas
        crearSolucion();
        rellenarJugadas();

        //En caso de que la partida fue ganada, vuelve a agregar Listeners de los botones y cambia el ganador a false, de manera de reiniciar y volver a jugar
        if (contadorFilas == 8 && contadorColumnas == 4 || ganador) {
            agregarListener();
            ganador = false;
        }

        //Reseteamos los contadores de filas y columnas a 1
        contadorFilas = 1;
        contadorColumnas = 1;
    })
}

window.onload = function () {
    crearSolucion();
    rellenarJugadas();
    MostrarOpcionesJuego();
    agregarListener();
    BorrarJugada();
    ReiniciarPartida();
}