import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js"
import { getDatabase, onValue, ref  } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js"

const appSettings = {
    databaseURL: "https://samulucahandsomefortune-default-rtdb.europe-west1.firebasedatabase.app/"
}

const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
const usuari = urlParams.get('usuari')
const pass = urlParams.get('password')

const app = initializeApp(appSettings)
const database = getDatabase(app)
const UsuariRef = ref(database, "Usuaris")

let contenidor = document.getElementById("mongo");



function addElement(e) {

    
    let nom = document.createElement("h1");
    nom.innerHTML = e[1].Usuari;
    let contra = document.createElement("h3");
    contra.innerHTML = e[1].Contra;
    console.log(e[1].Usuari)
    contenidor.append(nom)
    let imatge = document.createElement("img");
    imatge.src = e[1].Url
    imatge.classList.add("perfil-img")
    contenidor.append(imatge)
    let saldo = document.createElement("p")
    saldo.innerHTML = e[1].Saldo;
    contenidor.append(saldo)

}


onValue(UsuariRef, function (snapshot) {
    if (snapshot.exists()) {
        let resultats = Object.entries(snapshot.val())
                      console.log(resultats.length)
        for (let i = 0; i < resultats.length; i++) {

            if(resultats[i][1].Usuari == usuari && resultats[i][1].Contra == pass){
                addElement(resultats[i])

            }



            
        }
        
            let boto = document.createElement("a");
            boto.href = "./index.html"
            boto.innerHTML = "VUELVE AL INICIO"
            boto.classList.add("btn-volver")
            contenidor.append(boto)
              let botoJugar = document.createElement("a");
            botoJugar.href = "./Jugar.html?usuari="+usuari+"&password="+pass;

            botoJugar.innerHTML = "Jugar"
            botoJugar.classList.add("btn-jugar")
            contenidor.append(botoJugar)

    }
})