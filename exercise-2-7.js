// 2.7A
let averageValue;

// Beskriv denna funktion...
function average(x, y) {
	return (x + y) / 2;
}


averageValue = average(5, 10);
console.log(averageValue)

averageValue = average(15, 27);  // 15 + 27 == 42
console.log(averageValue)

// 2.7B
let temp;

// Beskriv denna funktion...
function min(x, y) {
	if (x < y) {
		temp = x;
	} 
	else {
		temp = y;
	}
	return temp;
}


console.log( min(5, 10) )
console.log( min(500, -123) )
console.log( min(7, 7) )

