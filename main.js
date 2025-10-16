//exercice1

let age = 25;
let name = "Alice";
let isStudent = true;

console.log("Âge :", age);
console.log("Nom :", name);
console.log("Est étudiante :", isStudent);

//exercice2
let x = 5;
let y = 10;

console.log("Addition :", x+y);
console.log("Soustraction :", x-y);
console.log("Multiplication :", x*y);
console.log("Division :", x/y);

console.log("x==y ?", x==y);
console.log("x===y ?", x===y);

console.log("x > y ?", x>y);
console.log("x < y ?", x<y);
console.log("x >= y ?", x>=y);

//exercice3
let ageUser = 17;
if (ageUser >= 18) {
  console.log("Majeur");
} else {
  console.log("Mineur");
}

for (let i = 1;i<=10;i++) {
  console.log(i);
}

let fruits = ["pomme","banane","orange"];
let i = 0;
while (i < fruits.length) {
  console.log(fruits[i]);
  i++;
}

//exercice4 
function addition(a,b) {
  return a + b;
}
console.log("Résultat de addition :", addition(4,6));

let multiply = (a,b) => a * b;
console.log("Résultat de multiply :", multiply(3,5));


//exercice 1

let div = document.querySelector("#maDiv");
let bouton = document.querySelector("#monBouton");
div.innerText = "Nouveau texte après chargement du script";

let p = document.createElement("p");
p.textContent = "element P";
div.appendChild(p);

let nouveauBouton = document.createElement("button");
nouveauBouton.innerText = "Click here";
document.body.appendChild(nouveauBouton);

nouveauBouton.addEventListener("click", () => {
  console.log("hello world");
});

bouton.addEventListener("click", () => {
  div.style.backgroundColor = "babypink";
  div.style.fontSize = "20px";
  div.firstChild.textContent = "Le texte a changé.";
});
