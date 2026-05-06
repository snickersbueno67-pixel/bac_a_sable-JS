//EXO 2

let francais = 12;
let geographie = 13;
let musique = 11;
let math = 13;

let moyenne = (francais + geographie + math + musique) / 4
console.log(`la moyenne de l'élève est : ${12.25}`)

//role : ecrire bonjour dans la console 
//parametre : prenom de la personna a saluer
//retourner : rien

function direbonjour(prenom) {
console.log(`bonjour ${prenom} `) 
}

direbonjour("Ludivine")
direbonjour("Akram")
direbonjour("Ryan")


//role : additionner deux chiffres
//parametre : deux chiffres
//retun: le resultat

function addition (a , b){
    return a+b;
}

let valeur = addition(5,2) ;

console.log(valeur) ;

//role: calculer moyenne de l'eleve
//parametre : 4 notes
//retun : la moyenne
function moyenne ( a , b , c , d){
  return  (a+b+c+d)/4;
}
let valeur = moyenne (18,16,14,17) ;
console.log(valeur) ;

//EXO 2 :

//role : décremente-> retirer une pomme au stock 
//parametres : rien ( nombre a enlever)
//retun : rien

let stock = 6 ;
console.log(stock)

function decremente(){
     stock --;
}

decremente ()
console.log(stock)