for (let i=i; i<5; i++){
    console.log(i)
}
for (let i = 100; i > 0; i = i - 2) {
    console.log("i")
}


//ecrire une fonction qui affiche la table de multiplication d'un nombre passé en paramètre

 // for(let i= 100; i>10;i)

    //role : afficher la table de multiplication d'un nombre 
    // parametre : le nombre 
    //return : rien 

    function table(nombre){
        for(let i=1;i<=50;i++){
            console.log (`${i} x ${nombre} = ${i*nombre}`)
        }
    }