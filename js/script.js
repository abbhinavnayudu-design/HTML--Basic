let name = "Vinsmoke";
const age = " 20";
document.getElementById("StudentName").textContent = "Name:" + name;
document.getElementById("Age").textContent="Age:"+ age;

document.getElementById("result").innterHTML = "Name:" + name+ " <br> Age:" + age;
document.write("Name:" +name+ "<br>");
document.write("Age:"+ age+"<br>");
function greet(){
    alert("Hello Students");
}
greet();

let s_name ="kattapa";
let c1=95;
let c2=90;
let c3=85;
// function declaration
function Total(a, b, c){
    return a + b + c;
}

function Average(a, b, c){
    return (a + b + c)/3;
}

//fuction calling

let sum = Total(c1, c2, c3);
document.write(" Total Marks:" + sum+ "<br>");

let avg = Average(c1, c2, c3);
document.write(" Average Marks:" + avg+ "<br>");
