var firstName= prompt ("What's your name?");
var secondName= prompt ("What's your lover's name? ")

var randomNumber= Math.random ();
randomNumber= randomNumber * 100 ;
randomNumber= Math.floor (randomNumber) + 1;

alert ("You are " + randomNumber + "% compatible.")

// ##########################################################################

var weight= prompt("What is your weight in kg? ");
var height= prompt("What is your height in metres? ");

function bmiCalculator (weight, height){
    var bmi = weight/(height**2);
    bmi=bmi.toFixed(2);

    if (bmi < 18.5){
    console.log ("Your BMI is " + bmi + ", so you are underweight.")
}
    if (bmi > 18.5 && bmi <= 24.9){
        console.log ("Your BMI is " + bmi + ", so you have a normal weight. ")
    } 
    if (bmi > 24.9){
        console.log("Your BMI is " + bmi + ", so you are overweight.")
    }


    
}
bmiCalculator (weight,height);

// ##########################################################################

var checkName= prompt("What's your name? ");
var guestList= ["Angela", "Jack", "Elom", "Virginia", "Houstin", "Maribel"];

if (guestList.includes(checkName)){
    alert("Welcome!");
}else{
    alert("Sorry, maybe next time.");
}

// ##########################################################################

var output=[];
var count=1;


function FizzBuzz(){
    if (count%3===0 && (count%5===0)){
         output.push("FizzBuzz");
    }
    else if (count%3===0){
        output.push("Fizz");  
    }
    else if (count%5===0){
         output.push("Buzz");
        
    }else{
        output.push(count);
    }
    count++;
    console.log(output);
        
}

// ##########################################################################

function isLeap(year) {
    if (year%4=== 0){
        if (year%100=== 0){
            if (year % 400=== 0){
                console.log("Leap year.");
            } else{
                console.log("Not leap year.");
            }
        }else{
            console.log ("Leap year.");
        }
    } else{
        console.log("Not leap year.");
    }
}

isLeap(2024);

// ##########################################################################
function whosPaying(names) {

    var names= ["Angela", "Ben", "Jenny", "Michael", "Chloe"];
    var decimalNum= Math.random(names)*names.lenght;
    var numbers= Math.floor(decimalNum);
    var personPay= names[numbers]
    console.log(personPay + " is buying lunch today!");
}
whosPaying();

// ##########################################################################

var output=[];
var count=1;


function FizzBuzz(){
    while (count<=100){
    if (count%3==0 && count%5==0){
        output.push("FizzBuzz");
    } else if (count%3==0){
        output.push("Fizz");
    }else if (count%5==0){
        output.push("Buzz");
    }else{
        output.push(count);
    }
    // count++;
    }
    console.log(output)
}
