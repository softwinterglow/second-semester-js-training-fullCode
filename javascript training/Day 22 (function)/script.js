

// --------------- WAYS OF DEFINING FUNCTIONS ----------------------------

// NORMAL WAY WITH NAME

function PrintName(name) {
  console.log(name);
}

// PrintName('Diwash Gyani');

let PrintName1 = function (name) {
  // function expression
  console.log(name);
};

// -- ARROW FUNCTION, LAMBDA FUNCTION, ANONMYOUS FUNCTION -> lambda -> short / easy

let PrintName2 = (name) => {
  console.log(name);
};

PrintName2('Diwash');

let addFN = (a, b) => {
  console.log(a + b);
};

addFN(10, 20);

// IN NORMAL FN YOU WOULD NEED TO EXPLICITLY USE RETURN KEYWORD, IN ARROW FUNCTION YOU DONT HAVE TO DO ALL THOSE HEAVY LIFTING

let subFN = (a, b) => a - b;

let subResult = subFN(10, 5);
console.log(subResult);

//  ---------------- CALLBACK FN AGAIN

function Pizza(fn) {
  fn();
  console.log('argument fn called');
}

Pizza(() => console.log('Hello world'));

