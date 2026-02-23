let firstName = prompt('Please Enter Your first Name:')
let LastName = prompt('Please Enter Your Last Name:')
let fullName = firstName + ' '  + LastName ;
alert ('Hello ' + fullName)

function displaylenght(){
    let phoneModel = document.getElementById('phoneModel').value;
    let length = phoneModel.length;
    document.getElementById('result').innerHTML = ' My favourite phone is:' +  phoneModel + '<br> Lenght of string: ' + length; 
}


  var number = parseFloat(prompt("Enter a positive number:"));

    document.write("Number: " + number + "<br>");
    document.write("Round off value: " + Math.round(number) + "<br>");
    document.write("Floor value: " + Math.floor(number) + "<br>");
    document.write("Ceil value: " + Math.ceil(number));
    function displayResults() {
            const number = parseFloat(document.getElementById('numberInput').value);
            
            if (number >= 0) {
                document.getElementById('results').innerHTML = "<p>Please enter a negative number.</p>";
                return;
            }
            
            const rounded = Math.round(number);
            const floored = Math.floor(number);
            const ceiled = Math.ceil(number);
            
            document.getElementById('results').innerHTML = `
                <p><strong>Number:</strong> ${number}</p>
                <p><strong>Rounded Value:</strong> ${rounded}</p>
                <p><strong>Floor Value:</strong> ${floored}</p>
                <p><strong>Ceil Value:</strong> ${ceiled}</p>
            `;
        }

        let diceValue =  Math.floor(Math.random() * 6) + 1 ;
        console.log(diceValue)
         var randomNumber = Math.random() * 2;
    var toss = Math.floor(randomNumber);

    if (toss === 0) {
        document.write("Heads");
    } else {
        document.write("Tails");
    }

     var userInput = prompt("Enter your weight:");
    var weight = parseFloat(userInput);

    document.write("Your weight is: " + weight + " kilograms");