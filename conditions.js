
console.log('couocouy')
// EXO 1
//ecrivez une expression Javascript pour vérfier si un nombre est strictement égale a 10
console.log(9 === 10)


// EXO 2
//ecrivez une expression Javascript pour vérifier si la chaine de caractère "Hello" est différente de la chaine "hello"
console.log("Hello" !== "hello")


// EXO 3
//écrivez une expression Javascript pour vérifier si 8 est strictement supérieur a 12
console.log(8 > 12)



// si b = b -> bien joué
// sinon -> dommage
let b = 6;
let c = 6;

if (b === b) {
    console.log("bien joué !")
} else {
    console.log("dommage")
}

if (b === c) {
    console.log("c'est pareil")
} else if (b > c) {
    console.log("b est supérieur ou egal a  c ")
} else {
    console.log("b est inférieur a c")
}

let connect = false;

if (connect === true) {
    console.log("l'utilisateur est connecté")
} else {
    console.log("l'utilisateur est deconnecté")
}

// EXO 4


let nbr = 23

if (nbr % 2 === 0) {
    console.log("nombre pair! ")
} else {
    console.log("impair")
}

// EXO 5

let meteo = "pluie";

if (meteo === "neige") {
    console.log("Met des bottes");

} else if (meteo === "pluie") {
    console.log("N'oublie pas ton parapluie");

} else if (meteo === "soleil") {
    console.log("Prends une casquette");
}

// EXO 6

// Ecrivez un script qui prend un âge en entrée et affiche "enfant" si l'âge est inférieur à 12, "Adolescent" s'il est compris entre 12 et 18 inclus, et "Adulte" s'il est supérieur à 18.
let age = 25
if (age < 12) {
    console.log("enfant");
}
else if (age >= 12 & age <= 18) {
    console.log("adolescent")
} else if (age > 18 & age <= 70) {
    console.log("adulte")
} else {
    console.log("personne agée")
}

// EXO 7
// faire un script qui différencie les triangles pour pouvoir savoir les décrire et les utiliser

let m = 5;
let n = 5;
let o = 5;

// equilateral : les 3 cotés pareil
// qulconque : les 3 différents

if (m === n && n === o) {
    console.log("C'est un triangle équilatéral");
} else if (m != n && n != o && o != m) {
    console.log("C'est un triangle quelconque");

} else {
    console.log("C'est un triangle isocèle");
}

//EXO 8 reduction

// role : determine si une personne est eligible a une reduction 
//parametre : age (number), membre (boolean), achat (number)
//retour : "reduction accordée" ou "reduction refusée"

function reduction(age, membre, achat) {
    //si la personne a plus de 18 ans : 
    if (age > 18) {
        //si la personne est membre ou a fait plus de 100€ d'achat
        if (membre === true || achat > 100) {
            // reduction accordée
            return "reduction accordée"
        } else {

            //sinon : elle est pas membre ou elle a pas fait d'achat supérieur a 100€
            // reduction refusée
            return "reduction refusée"
        }



    } else {
        //Sinon (elle a pas 18 ans) :
        //reduction refusée
        return "reduction refusée : t'as pas 18 ans "
    }
}

let ticket = reduction(19, true, 80)
console.log(ticket)


//EXO 1 Condition 2 le feu tricolore :

//role : demander a lutilisateur la couleur du feu
//parametre : rien car c'est l'utilisateur qui le donne
//return : la reponse de l'utilisateur (rouge, vert,orange ou qu'elques chose d'autre)


function demanderCouleur() {
    let reponseUtilisateur = prompt("de quel couleur est le feu? ")
    return reponseUtilisateur;
}

//lui indiquer ce qu'il doit faire
//role : afficher une indication de conduite en fonction de la couleur du feu
//parametre : couleur du feu
//return : rien car elle affiche 

function afficherInfoConduite(couleurFeu) {
    //si la couleur du feu est vert -> je passe
    if (couleurFeu === "vert") {
        alert("je passe!")
    }
    //si la couleur du feu est orange -> je freine
    else if (couleurFeu === "orange") {
        alert("je freine !")
    }
    //si la couleur du feu est rouge -> je m'arette
    else if (couleurFeu === "rouge") {
        alert("je m'arette !")

    }
    //sinon y'a un soucis 
    else
        alert("il y'a un soucis")
}

function lancerFonctions() {
    let couleur = demanderCouleur();
    afficherInfoConduite(couleur);
}

lancerFonctions();

//EXO 2 LE BULLETIN DE NOTE
//calculer une moyenne general 
//role : Calucler sa moyenne générale
//parametre : les moyennes des differentes matières (4)
//return : a moyenne generale 

function calculerMoyenne(noteMath, noteHistoire, noteSvt, noteFrancais) {
    let moyenneG = (noteFrancais, noteHistoire, noteMath, noteSvt) / 4
    return moyenneG
}

//créer un commentaire 
//role ; créer un commentaire en fonction de la moyenne General
//parameetre : la moyenne G de l'eleve
//return : le commentaire

function genererCommentaire(moyenneGenerale) {

    //si la moyenne generale est inférieur ou égale a 10 -> travailler plus 
    if (moyenneGenerale <= 10) {
        return "travaillez plus"
    }

    //sinon la moyenne g est entre 10 & 13 -> poursuivez vos effort
    else if (moyenneGenerale>10) {
        return "Poursuivez vos efforts "
    }
    // sinon la moyenne g est entre 15 & 17 -> Bon travail
    else if (moyenneGenerale <=15) {
        return " Bravo "
    }
     //si la moyenne g est au dessus de 17 -> Bravo
     else if (moyenneGenerale  <17) {
        return "félicitations"
     }

     





}