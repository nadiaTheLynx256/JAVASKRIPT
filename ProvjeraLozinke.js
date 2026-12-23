let lozinka=prompt("Unesi lozinku");

if (lozinka.length>=6&& [0-9].toLocaleString(lozinka))
{
    console.log("Ispravno");
}
else
{
    console.log("Pogresno");
}