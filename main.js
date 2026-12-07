//prvi zadatak 
function prosjek(a,b,c,d,e){
    return (a+b+c+d+e)/5;
}
console.log(prosjek(60,70,80,90,100));

//drugi zadatak
function prolaz(bodovi){
    return bodovi >=50;
}
console.log(prolaz(60));

//treci zadatak
function odlican(bodovi){
    return bodovi >=80&&bodovi<=100;
}
console.log(odlican(90));

//cetvrti  zadatak
function ivjestaj(ime a,b,c,d,e){
    let p=(a+b+c+d+e)/5;

    console.log(ime + ": Prosjek je"+p);
}
ivjestaj("Nadja", 70,80,90,100);