// que1 :- Check the eligiblity of lisence using if else statement

function license() {
    let age = prompt("Enter your age")

    if (age <= 18 && age > 0) {
        console.log("you are not eligible for the license")
    }
    else if (age <= 0) {
        console.log("invalid age")
    }

    else {
        console.log(" you are eligible for the licencseyou can drive!")
    }
}

// license()

// que2 - print even or odd number using if else

function numbers() {
    let num = prompt("Enter a number")
    if (num % 2 == 0) {
        console.log("Enetred number is EVEN")
    }
    else {
        console.log("Enetred number is ODD")
    }

}
// numbers()

// que3:- Write a table of 5 usign for loop

function table() {
    let num = 5;
    for (let i = 1; i <= 10; i++)
        console.log(num + "x" + i + "=" + (num * i));

}
// que4:- Find the gretest of two number usign ternary

function greatest() {
    let a = prompt("Enter the value of a");
    let b = prompt("Enter the value of b");

    let ans = (a > b) ? "a is greatest" : "b is greatest"
    console.log(ans);


}
// greatest()

// que5:-  print numb from 1 to 30 , if divisible by 5 print buzz, if divisible by 3 print fizz, if divisible by both 5 and 3 print combo else print number
function challange() {
    // let num= prompt("Enter a number")
    for (let i = 1; i <= 30; i++) {
        if (i%3===0 && i%5===0) {
            console.log("Combo");
        }
        else if (i%3=== 0) {
            console.log("FIZZ");
        }
        else if (i%5===0) {
            console.log("BUZZ");
        }
        else {
            console.log(i)
        }

    }
}

challange()