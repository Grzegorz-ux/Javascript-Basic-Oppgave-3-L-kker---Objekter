/******************************************************************************
1.
******************************************************************************/

const cities = ["New York", "London", "Paris", "Berlin", "Copenhagen", "Rome"];

const people = [
	{ name: "Thomas", male: true, age: 23, hobbies: ["cycling", "football", "pool"] },
	{ name: "Susan", male: false, age: 26, hobbies: ["jogging", "travelling", "dancing"] },
	{ name: "Monica", male: false, age: 21, hobbies: ["skateboarding", "guitar", "concerts"] },
	{ name: "Avery", male: true, age: 28, hobbies: ["writing", "games", "memes"] },
	{ name: "Phillip", male: true, age: 24, hobbies: ["boxing", "wrestling", "mma"] },
	{ name: "Otto", male: true, age: 36, hobbies: ["movies", "cinema", "music"] },
	{ name: "Annabelle", male: false, age: 30, hobbies: ["makeup", "fashion", "shopping"] },
	{ name: "Cathy", male: false, age: 18, hobbies: ["design", "drawing", "css"] }
];

let combinedAge = 0;

// Løkke gjennom alle personer
for (let i = 0; i < people.length; i++) {
	let person = people[i];

	// Hopp over Otto
	if (person.name === "Otto") {
		continue;
	}

	// Legg til tilfeldig by
	let randomCity = cities[Math.floor(Math.random() * cities.length)];
	person.city = randomCity;

	// Legg til tittel
	person.title = person.male ? "Mr." : "Ms.";

	// Øk alder med 2
	person.age += 2;

	// Legg til "coding" først i hobby-listen
	person.hobbies.unshift("coding");

	// Legg til i samlet alder
	combinedAge += person.age;
}

console.log(people);

// Regn ut gjennomsnittsalder (Otto er hoppet over)
let averageAge = combinedAge / (people.length - 1);

console.log("Samlet alder:", combinedAge);
console.log("Gjennomsnittsalder:", averageAge);

/******************************************************************************
2.
******************************************************************************/

// Funksjon som simulerer terningkast
function diceRoller(antallKast, sider = 6) {
	let resultater = [];

	for (let i = 0; i < antallKast; i++) {
		let kast = Math.floor(Math.random() * sider) + 1;
		resultater.push(kast);
	}

	return resultater;
}

// Tester
console.log(diceRoller(4));
console.log(diceRoller(5, 20));

/******************************************************************************
3.
******************************************************************************/

// Funksjon som rydder opp i tekst
function cleanStringArray(arr) {
	let renset = [];

	for (let ord of arr) {
		let nyttOrd = ord.trim().toLowerCase();
		renset.push(nyttOrd);
	}

	return renset.join(" ");
}

// Test
console.log(cleanStringArray([" thIS", "teXt  ", " nEeds ", "to", "BE", "cleANED   ", " Up"]));

/******************************************************************************
4.
******************************************************************************/

// Funksjon som bytter to tegn med hverandre
function doubleSwap(string, charA, charB) {
	let resultat = "";

	for (let tegn of string) {
		if (tegn === charA) {
			resultat += charB;
		} else if (tegn === charB) {
			resultat += charA;
		} else {
			resultat += tegn;
		}
	}

	return resultat;
}

// Tester
console.log(doubleSwap("this is a string", "i", "s"));
console.log(doubleSwap("m#ybe #nother #ppro#ch is necess#ry", "#", "a"));
console.log(doubleSwap("what is the point of this?", "o", "t"));

/******************************************************************************
5. (EKSTRA)
******************************************************************************/

// Funksjon som sjekker om "hei" finnes på ulike språk
function helloChecker(str) {
	const helloMap = {
		hello: "engelsk",
		ciao: "italiensk",
		salut: "fransk",
		hallo: "tysk",
		hola: "spansk",
		czesc: "polsk"
	};

	let ordListe = str.toLowerCase().split(/\W+/);

	for (let ord of ordListe) {
		if (helloMap[ord]) {
			return `HELLO oppdaget på ${helloMap[ord]}.`;
		}
	}

	return "Ingen HELLO oppdaget.";
}

// Tester
const greetings = [
  "Hello, how are you today?",
  "Diciamo ciao prima di andare!",
  "Salut, ça va bien?",
  "Kannst du mich hören? Hallo!",
  "Hva er regex?",
  "Nos saludamos con un alegre hola.",
  "Ona pomachała i powiedziała cześć z uśmiechem.",
  "Good afternoon gentlemen!"
];

for (let tekst of greetings) {
	console.log(helloChecker(tekst));
}