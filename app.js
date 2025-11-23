// Question-1 
alert("Welcome To My Page")


// Question- 2
var myName = ("My Name Is HAMZA HUSSAIN")
console.log(myName)


// Question- 3
var number1 = (45)
var number2 = (85)
var result = (number1 + " + " + number2 + " = " + (number1 + number2))
console.log(result)


// Question- 4
// Legal 
var myName = ("Hamza")
var my_father = ("Ahmed")
var $claasName = ("MWD")
var number1 = (123)
var NUMBAR = ("frist one")
console.log(myName + "\n" + my_father + "\n" + $claasName + "\n" + number1 + "\n" + NUMBAR)

// Illegal

// var 1MyName=("Hamza")
// var my-father=("Ahmed")
// var @claasName=("MWD")
// var 2number1=123
// var _number 2("frist one")
//


// Question- 5
var number_1 = (25)
var number_2 = (54)
console.log("nuber 25 54")

var addition = (number_1 + number_2)
console.log("addition " + addition)

var subtraction = (number_1 - number_2)
console.log("subtraction " + subtraction)

var multiplication=(number_1 * number_2)
console.log("Multiplication " + multiplication)

var division =(number_1 / number_2)
console.log("division " + division)


// Question- 6
//Q6.1
var number=prompt("Enter your number")
if(number%2==0){
    alert("your number is even")
}
else{
    alert("your number is odd")
}

//Q6.b 
// ++n / n++
for(i=0;i<=10;++i)
    console.log(i)
var ynumber=prompt("Enter Your Number")
for(y=1;y<=ynumber;y++)
    console.log(y)

// --n / n--
for(i=10;i>=0;--i)
    console.log(i)
var ynumber=prompt("Enter Your Number")
for(y=ynumber;y>=0;y--){
    console.log(y)
}


// Q7.
var friName=("HAMZA")
var lastName=("HUSSAIN")
console.log(friName + lastName)


//Q8 .
var colar=prompt("Enter Your favorite color")
console.log("Wow " + colar + " is a great color")


//Q9.
var newNumber=prompt("Enter your Number")
if(newNumber > 10){
    alert("your number is greater than")
}
else{
    console.log("your number is not greater than")
}


// Q10.
var a=(5)
var b=("5")
if(a==b){
console.log("true")
}
if(a===b){
console.log("fals")
}


//Q11.
var grade=prompt("Enter Your % ")
if(grade>=80){
    alert("your A Grads")
   }
else{
     if(grade>=60){
         alert("your B Grads")
    }
    else{
        if(grade>=40){
         alert("your C Grads")
    }
    else{
         alert("Your fail")
    }
    }

}



// bonas task
var fristnumber = +prompt("Enter Your Number")
var operatornumber = prompt("Enter Your  operator " + "\n" + "+" + "\n" + "-" + "\n" + "*" + "\n" + "/")
var scendnumber = +prompt("Enter Your scend Number")
if (operatornumber == "+") {
    console.log(fristnumber + scendnumber)
}
else {
    if (operatornumber == "-") {
        console.log(fristnumber - scendnumber)
    }
    else {
        if (operatornumber == "*") {
            console.log(fristnumber * scendnumber)
        }
        else {
            if (operatornumber == "/"){
                console.log(fristnumber / scendnumber)
            }
        }

    }

}
