// OBJECT 1
let empty = { name: 'JON' };
if (Object.keys(empty).length === 0) {
    console.log("Empty object");
}
else {
    console.log("Not empty");
}
console.log("--------------------   1");


// OBJECT 2
let obj2 = { age: 12, name: "hi" };
if ("age" in obj2) {
    console.log("Age exist");
}
else {
    console.log("No age");
}
console.log("--------------------   2");


// OBJECT 3
let pris = { name: "phone", price: -200 };
if (pris.price > 0) {
    console.log(" Positive price");
}
else {
    console.log("Not positive");
}
console.log("--------------------   3");


// OBJECT 4
let dis = { price: 100, discount: 20 };
if (dis.discount > 0) {
    console.log("Discount available");
}
else {
    console.log("No Discount");
}
console.log("--------------------   4");



// Object 5
let user = { age: 10 };
if (user.age >= 18) {
    console.log("Adult");
}
else {
    console.log("No adult");
}
console.log("--------------------   5");


// Object 6
let mail = { age: 19, email: "phone@gmail.com" };
if ("email" in mail) {
    console.log("Email exist");
}
else {
    console.log("No  email");
}
console.log("--------------------   6");


// Object 7
let key = "Passed"
let scor = { scores: [90, 63, 72] };
let all = true;
for (let i = 0; i < scor.scores.length; i++) {
    if (scor.scores[i] < 70) {
        all = false;
        key = "Falled";
    }
}
console.log(key);

console.log("--------------------   7");


// Object 8
let telephone = { name: "ali", phone: "+998901234567" };
if ("phone" in telephone) {
    console.log("Phone exist");
}
else {
    console.log("No phone");
}
console.log("--------------------   8");


// Object 9
let student = { scoress: [70, 79, 60, 78] };
let passed = true
for (let i = 0; i < student.scoress.length; i++) {
    if (student.scoress[i] < 60) {
        passed = false;
    }
}
if (passed) {
    console.log("All passed");
}
else {
    console.log("Not all passed");
}
console.log("--------------------   9");


// Object 10
let product = { name: "Phone", price: 200 };
if (product.price > 100) {
    console.log("Expensive");
}
else {
    console.log("Cheap");
}
console.log("--------------------   10");



// Object function 11
let obj = { name: "ali" };
function emptyfunc(obj) {
    if (Object.keys(obj).length === 0) {
        return "Empty object";
    } else {
        return "Not empty"
    }
}
console.log(emptyfunc(obj));
console.log("--------------------   11");


// Object function 12
let obj12 = { name: "ali", age: 18 };
function propkey(obj12) {
    if ("age" in obj12) {
        return "Exist";
    } else {
        return "Not exist";
    }
}
console.log(propkey(obj12));
console.log("--------------------   12");


// Object function 13
let obj13 = { price: -200 }
function productobj(obj13) {
    if (obj13.price > 0) {
        return "Positive price";
    } else {
        return "Not positive";
    }
}
console.log(productobj(obj13));
console.log("--------------------   13");


// Object function 14
let obj14 = { objscore: [90, 80, 95] };
function scorearray(obj14) {
    let red = true;
    for (let i = 0; i < obj14.objscore.length; i++) {
        if (obj14.objscore[i] <= 70) {
            red = false;
        }
    }
    if (red) {
        return "Passed";
    } else {
        return "Failed";
    }
}
console.log(scorearray(obj14));
console.log("--------------------   14");


// Object function 15
let obj15 = { name: "ali", email: "a@gmail.com" };
function emailexist(obj15) {
    if ("email" in obj15) {
        return "Email exist";
    } else {
        return "No email";
    }
}
console.log(emailexist(obj15));
console.log("--------------------   15");



// Object function 16
let obj16 = { active: true };
function userfunction(obj16) {
    if (obj16.active === true) {
        return "Active";
    } else {
        return "Inactive";
    }
}
console.log(userfunction(obj16));
console.log("--------------------   16");



// Object function 17
let obj17 = [2, 4, 7];
function arrayfunct(obj17) {
    let array = true
    for (let i = 0; i < obj17.length; i++) {
        if (obj17[i] < 0) {
            array = false;
            break;
        }
    }
    if (array) {
        return "All positive";
    } else {
        return "Not all positive";
    }
}
console.log(arrayfunct(obj17));
console.log("--------------------   17");


// Object function 18
let obj18 = {price: [20, 73,81,90]};
function maxfunction(obj18){
    let max = obj18.price[0];
    for(let i = 1; i < obj18.price.length; i++){
        if(obj18.price[i] > max){
            max = obj18.price[i]; }
    }
     return max;
}
console.log(maxfunction(obj18));
console.log("--------------------   18");


// Object function 19
let obj19 = ["Ali", "Berta", "Camilla" ];
function stringfunction(obj19){
    let max = obj19[0];
    for (let i = 1; i < obj19.length; i++){
        if(obj19[i].length > max.length){
            max = obj19[i];
        }
    }
    return max;
}
    console.log(stringfunction(obj19));
console.log("--------------------   19");


// Object function 20
let obj20 = {homeworks: [ "Tom", "Physics", "History"]};
function homeworkfunc(obj20){
        return obj20.homeworks.length;
    }
    if (obj20.homeworks.length == 0){
        return 0;
    }
console.log(homeworkfunc(obj20));
console.log("--------------------   20");


// Object function 21
let obj21 = {studentscore: [70, 85,90,32]};
function studentmin(obj21){
    let min = obj21.studentscore[0];
    for(let i = 1; i < obj21.studentscore.length; i++){
        if(obj21.studentscore[i] < min){
            min = obj21.studentscore[i]
        }
    }
    return min;
}
console.log(studentmin(obj21));
console.log("--------------------   21");


// Object function 22
let obj22 = {id: 132, name:"Ali"};
function userobject(obj22){
    if("id" in obj22){
        return "Valid ID";
    }else{
        return "Invalid ID"
    }
}
console.log(userobject(obj22));
console.log("--------------------   22");



// Object function 23
let obj23 = {prices:[10, 20, 30], price: 120};
function pricefunc(obj23){
    for (let i = 0; i < obj23.prices.length; i++){
        if (obj23.prices[i] == obj23.price){
            return "True";
        }
    }
    return "False";
}
    console.log(pricefunc(obj23));
console.log("--------------------   23");
    

// Object function 24
let obj24 = [{ active: true}, {active: false}, {active: true}];
function truefunction(obj24){
    let all = 0;
    let fall = 0;
    for (let i = 0; i < obj24.length; i++){
        if (obj24[i].active === true ){
            all++
        }else if(obj24[i].active === false ){
            fall++;
        }
    }
    return`True = ${all}  False = ${fall} `;
}
console.log(truefunction(obj24));
console.log("--------------------   24");


// Object function 25
let obj25 = {output:[100, 75,80]};
function scorefunction(obj25){
    let sum = 0;
    for (let i = 0; i < obj25.output.length; i++){
        sum += obj25.output[i];
    }
    return sum / obj25.output.length;
}
console.log(scorefunction(obj25));
console.log("--------------------   25");
