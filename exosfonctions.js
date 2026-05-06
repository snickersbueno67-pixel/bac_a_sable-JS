
//role: calculer moyenne de l'eleve
//parametre : 4 notes
//retun : la moyenne
function moyenne(a, b, c, d) {
    return (a + b + c + d) / 4;
}
let valeur = moyenne(18, 16, 14, 17);
console.log(valeur);

//EXO 2 

//role : décremente-> retirer une pomme au stock 
//parametres : rien ( nombre a enlever)
//retun : rien

let stock = 6;
console.log(stock)

function decremente() {
    stock--;
}

decremente()
console.log(stock)

//EXO 3 

//role : afficher la derniere lettre du mot
//parametre : le mot
//return : rien

function dernierelettre(mot) {
    let dernierePos = mot
    console.log(mot.charAt(dernierePos))
}
dernierelettre("bravo a vous");


//EXO 4

//role : affichez la nouvelle offre après avoir remplacer le produit bubble tea par un autre
//parametre : le nouveau produit et la liste initiale "thé, café, tisane, bubble tea"
//return : rien 

function nouvelleOffre(nouveauProduit, listeInitiale) {
    console.log(listeInitiale.replace("bubble tea",
        nouveauProduit))

}
nouvelleOffre("matcha", "café, bubble tea, tisane")

//EXO BONUS

//role : ajouter des balises a ma page html
//parametre : la balise a ajouter
//return : rien

function ajouterBalise(balise) {
    document.querySelector("body").innerHTML += balise

}
ajouterBalise("<h1> Coucou </h1>")

ajouterBalise("<p> On est vraiment trop fort en JS")

ajouterBalise('<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFT81zznFjEYtaNEi_8UmhjOd6Hgh5SxwVKgQEmOBAEanNfcdQYSCQLX8&s">')

//BONUS

//role : afficher l'addition de deux chiffres
//parametre : les chiffres a additionner
//return : rien

function afficherAddition(a, b) {
    ajouterBalise(`<p> ${a + b}) <p/>`)
}
afficherAddition = (7.5)
// role : afficher le prénom dans le body
//parametre : prenom
//return : rien

function afficherPrenom(prenom) {
    ajouterBalise(`<p>Salut ${prenom}, comment ca va ? </p>`)
}
afficherPrenom("Kakashi")

//EXO 5

//role : afficher si l'adresse mail contient ou non un @
//parametre : l'adresse mail a verifier
//return : rien car elle affiche

function verifMail(mailAverif) {
    console.log(mailAverif.includes("@"))
}
verifMail("contactgmail.com")

//EXO 6

//role : prendre deux nombre et donner leur somme en additionnant
//parametre : les données qu'on donne a la fonction
//return : renvoie le resultat du calcul

function addition(a, b) {
    //je prend deux nombre et les additionne
    return a + b;
}
//je calcule les données qu'on donne a la fonction
let resultat = addition(10, 4);
//je renvoie le resultat du calcul
console.log(resultat);


//EXO 7

//role : poser une question
//parametre : question a poser
//return : la reponse de l'utilis

//une fonctionne qui pose une question
function poserQuestion(question) {
    //on utilise prompt qui aura besoin du parametre
    let reponse = prompt("Quel est ton nom ?");
    //cette fonction promet va me retourner la question 
    //je vais stocker le retour de la fonction prompt
    return reponse;
}

let resultat2 = poserQuestion();
console.log(resultat2);

//EXO 8

//role : Convertir un prix en dollar
//parametre :le prix a convertir et le taux de change
//return : le prix convertit

function convertion(prix, taux) {
    return prix * taux;
}

let result = convertion(3, 1.17)
console.log(`le prix convertit est de ${result}dollars`)

//role : demander un prix et un taux de change à l'utilisateur et convertit le prix 
//parametre : pas besoin car c'est lutilisateur qui les donne
//return : prix convertit

function convertisseur() {
    //demande le prix a convertir 
    let prix = parseFloat(prompt("quel prix veux tu convertir"))

    //demande le taux
    let taux = parseFloat(prompt("a quel taux ? "))

    //convertit
    return prix * taux

    //retourne le resultat

}

let prixConvertit = convertisseur() 
alert(`le prix convertit est de ${prixConvertit} dollars`)

//role : calculer la moyenne a partir des notes donné par l'utilisateur
//parametre : rien car c'est l'utilisateur qui la donne
//return : elle retoune la moyenne quel a calculee
function calculateurMoy() {
    //(note perso // parsefloat sa me met le texte en nombre pour calculer
    //prompt sa me fait la pop up d'interaction)

    // demander note francais et convertir la reponse en type number
    let francais = parseFloat(prompt("note de francais?"))

    //demander note math et convertir la reponse en type number
    let math = parseFloat(prompt("note de math?"))

    //demander note histoire et convertir la reponse en type number
    let histoire = parseFloat(prompt("note de histoire?"))

    //demander note svt et convertir la reponse en type number

    let Svt = parseFloat(prompt("note de Svt?"))

    //calculer moyenne
    let moyenne = (francais + math + Svt + histoire) / 4

    //retourner moyenne
    return moyenne }
    let moyenneG = calculateurMoy();
    //alert(`la moyenne generale de l'élève est : ${moyenneG}`)

 


