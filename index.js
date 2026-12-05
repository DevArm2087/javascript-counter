console.log("Hello, World!");
console.log("This is a test of the JavaScript file.");
//window.alert("Welcome to the webpage!");

//this is a test of the JavaScript file.



//document.getElementById("myH1").textContent = "Hello, World! This is a test of the JavaScript file.";



//let x = 5;
//let y = 10;

//console.log(`${x} + ${y} = ${x + y}`); // Output: 5 + 10 = 15 


////////////////////




/*let UserName;

UserName = window.prompt("What is your name?");

console.log(UserName)
*/


/*let UserName;


document.getElementById("mybtn").onclick = function () {
    UserName = document.getElementById("mytextbox").value;
    console.log(UserName)
    document.getElementById("myH1").textContent = (`Hello ${UserName}`)
}
*/

Number = document.getElementById("MyNumber").textContent = 0

document.getElementById("dbtn").onclick = function () {
Number = document.getElementById("MyNumber").textContent = Number - 1
};


document.getElementById("rbtn").onclick = function () {
Number = document.getElementById("MyNumber").textContent = 0
};

document.getElementById("ibtn").onclick = function () {
Number = document.getElementById("MyNumber").textContent = Number + 1
};



