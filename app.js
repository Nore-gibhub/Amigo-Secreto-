

let nombres = [];
let nombresSorteados = [];


//Agregar nombres a la lista de amigo secreto

function agregarAmigo(){
    let nombreDeAmigo = document.getElementById('amigo').value;

    if (nombreDeAmigo != ''){
        nombres.push(nombreDeAmigo);
    } else {
        alert('El campo esta vacio, por favor ingrese un nombre valido');
    }
       //console.log(nombres);
       limpiarCaja ();
return;
}


//Sortear amigo

function sortearAmigo (){

    let Jugar = document.getElementById('jugar').value;
    let resultado = document.getElementById('resultado');
    let indiceAleatorio = Math.floor(Math.random() * nombres.length);
    let nombreAleatorio = nombres[indiceAleatorio];

    console.log (nombreAleatorio);
    console.log(nombresSorteados);

    //Si ya se sortearon todos los nombres
    if(nombresSorteados.length == nombres.length && nombres.length !== 0){
        resultado.innerHTML = "Ya se sortearon todos los nombres";

    }else{

    //Si el nombre sorteado esta en la lista
   if (nombresSorteados.includes(nombreAleatorio)){
    return sortearAmigo ();

    //Si el nombre sorteado no esta en la lista
    } if (nombres.length === 0) {
        resultado.innerHTML = "No hay nombres para sortear.";

    }else {
        nombresSorteados.push(nombreAleatorio);
        resultado.innerHTML = (`${nombreAleatorio}`);
    } 
    
return;
}
}


//Limpiar caja al agregar amigos a la lista

function limpiarCaja() {
    document.querySelector('#amigo').value = "";
return;
}
