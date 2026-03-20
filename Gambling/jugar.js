import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js"
import { getDatabase, ref, onValue, update} from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js"

const appSettings = {
    databaseURL: "https://samulucahandsomefortune-default-rtdb.europe-west1.firebasedatabase.app/"
}


const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
const usuari = urlParams.get('usuari')
const pass = urlParams.get('password')

let saldo;
let img;
let pos;

const app = initializeApp(appSettings)
const database = getDatabase(app)
const UsuariRef = ref(database, "Usuaris")

onValue(UsuariRef, function (snapshot) {
    if (snapshot.exists()) {
        let resultats = Object.entries(snapshot.val())
        for (let i = 0; i < resultats.length; i++) {

            if(resultats[i][1].Usuari == usuari && resultats[i][1].Contra == pass){
                pos = resultats[i][0]
                saldo = resultats[i][1].Saldo;
                img = resultats[i][1].Url;
                document.getElementById("ima").src= img
                document.getElementById("sald").innerHTML = saldo
            }



            
        }
        


    }
})





document.getElementById("5f").addEventListener("click", function () {
    document.getElementById("5f").classList.toggle('pillao')
})
document.getElementById("10f").addEventListener("click", function () {
    document.getElementById("10f").classList.toggle('pillao')
})
document.getElementById("25f").addEventListener("click", function () {
    document.getElementById("25f").classList.toggle('pillao')
})
document.getElementById("50").addEventListener("click", function () {
    document.getElementById("50").classList.toggle('pillao')
})
document.getElementById("100").addEventListener("click", function () {
    document.getElementById("100").classList.toggle('pillao')
})
document.getElementById("200").addEventListener("click", function () {
    document.getElementById("200").classList.toggle('pillao')
})


document.getElementById("1").addEventListener("click", function () {
    document.getElementById("1").classList.toggle('selected')
})
document.getElementById("2").addEventListener("click", function () {
    document.getElementById("2").classList.toggle('selected')
})
document.getElementById("3").addEventListener("click", function () {
    document.getElementById("3").classList.toggle('selected')
})
document.getElementById("4").addEventListener("click", function () {
    document.getElementById("4").classList.toggle('selected')
})
document.getElementById("5").addEventListener("click", function () {
    document.getElementById("5").classList.toggle('selected')
})
document.getElementById("6").addEventListener("click", function () {
    document.getElementById("6").classList.toggle('selected')
})
document.getElementById("7").addEventListener("click", function () {
    document.getElementById("7").classList.toggle('selected')
})
document.getElementById("8").addEventListener("click", function () {
    document.getElementById("8").classList.toggle('selected')
})
document.getElementById("9").addEventListener("click", function () {
    document.getElementById("9").classList.toggle('selected')
})
document.getElementById("10").addEventListener("click", function () {
    document.getElementById("10").classList.toggle('selected')
})
document.getElementById("11").addEventListener("click", function () {
    document.getElementById("11").classList.toggle('selected')
})
document.getElementById("12").addEventListener("click", function () {
    document.getElementById("12").classList.toggle('selected')
})
document.getElementById("13").addEventListener("click", function () {
    document.getElementById("13").classList.toggle('selected')
})
document.getElementById("14").addEventListener("click", function () {
    document.getElementById("14").classList.toggle('selected')
})
document.getElementById("15").addEventListener("click", function () {
    document.getElementById("15").classList.toggle('selected')
})
document.getElementById("16").addEventListener("click", function () {
    document.getElementById("16").classList.toggle('selected')
})
document.getElementById("17").addEventListener("click", function () {
    document.getElementById("17").classList.toggle('selected')
})
document.getElementById("18").addEventListener("click", function () {
    document.getElementById("18").classList.toggle('selected')
})
document.getElementById("19").addEventListener("click", function () {
    document.getElementById("19").classList.toggle('selected')
})
document.getElementById("20").addEventListener("click", function () {
    document.getElementById("20").classList.toggle('selected')
})
document.getElementById("21").addEventListener("click", function () {
    document.getElementById("21").classList.toggle('selected')
})
document.getElementById("22").addEventListener("click", function () {
    document.getElementById("22").classList.toggle('selected')
})
document.getElementById("23").addEventListener("click", function () {
    document.getElementById("23").classList.toggle('selected')
})
document.getElementById("24").addEventListener("click", function () {
    document.getElementById("24").classList.toggle('selected')
})
document.getElementById("25").addEventListener("click", function () {
    document.getElementById("25").classList.toggle('selected')
})
document.getElementById("26").addEventListener("click", function () {
    document.getElementById("26").classList.toggle('selected')
})
document.getElementById("27").addEventListener("click", function () {
    document.getElementById("27").classList.toggle('selected')
})
document.getElementById("28").addEventListener("click", function () {
    document.getElementById("28").classList.toggle('selected')
})
document.getElementById("29").addEventListener("click", function () {
    document.getElementById("29").classList.toggle('selected')
})
document.getElementById("30").addEventListener("click", function () {
    document.getElementById("30").classList.toggle('selected')
})
document.getElementById("31").addEventListener("click", function () {
    document.getElementById("31").classList.toggle('selected')
})
document.getElementById("32").addEventListener("click", function () {
    document.getElementById("32").classList.toggle('selected')
})
document.getElementById("33").addEventListener("click", function () {
    document.getElementById("33").classList.toggle('selected')
})
document.getElementById("34").addEventListener("click", function () {
    document.getElementById("34").classList.toggle('selected')
})
document.getElementById("35").addEventListener("click", function () {
    document.getElementById("35").classList.toggle('selected')
})
document.getElementById("36").addEventListener("click", function () {
    document.getElementById("36").classList.toggle('selected')
})
document.getElementById("0").addEventListener("click", function () {
    document.getElementById("0").classList.toggle('selected')
})



document.getElementById("girar").addEventListener("click", function () {
    
    let resultado = Math.floor(Math.random()*37)

    let seleccionats = document.getElementsByClassName("selected");
    let pillao = document.getElementsByClassName("pillao")[0].getAttribute("data-value");;

    let guanyat=false;
    mostrarPopup("Ha salido el número: " + resultado);
    function mostrarPopup(texto) {
    const popup = document.getElementById("popup");
    const textoResultado = document.getElementById("resultado-texto");

    textoResultado.innerHTML = texto;
    popup.classList.remove("hidden");
}

document.getElementById("cerrar-popup").addEventListener("click", function () {
    document.getElementById("popup").classList.add("hidden");
});

    for(let i=0; i<seleccionats.length; i++){
        if(seleccionats[i].id == resultado){
            saldo =  saldo + pillao*36;
            guanyat=true;
        }
    }

    if(guanyat==false){
          saldo -= pillao*seleccionats.length;
        mostrarPopup("Has perdido panchito, ha salido el número: " + resultado);
    } else {
      mostrarPopup("¡GANASTE GAMBLER! Número: " + resultado);
    }
document.getElementById("sald").innerHTML = saldo



})







 

