
let sign ;
let equation = [];

let numbers = document.querySelectorAll(".number")
let display = document.querySelector(".text")
let operatorButton = document.querySelectorAll(".operator")
let equals = document.querySelector(".equals")
let clear = document.querySelector(".clear")


/* Operation section */

function add(num1,num2){
   num1 = Number(num1)
   num2 = Number(num2)
return num1 + num2
};
function subtract(num1,num2){
return num1 - num2
}; 
function divide(num1,num2){
   if (num1 === 0){
      return 'invalid Number'
   }else{
      return num1/num2
   }
};
function multiply(num1,num2){
return num1*num2
};

function operate(arr){
   arr = arr.join("")
   let answer = [];

   if (arr.includes('*')){
    sign = arr.split('*')
    if (sign.length > 3){
      sign = sign.splice(0,3)
      display.textContent = sign;
    }
   answer = multiply(sign[0],sign[1]).toFixed(5)
   equation = []
    sign = []
    sign.push(answer)
   }
   else if (arr.includes('/')){
    sign = arr.split('/')
     if (sign.length > 3){
      sign = sign.splice(0,3)
    }
    let answer = divide(sign[0],sign[1]).toFixed(5)
     sign = []
    sign.push(answer)
   }
   else if (arr.includes('-')){
    sign = arr.split('-')
     if (sign.length > 3){
      sign = sign.splice(0,3)
    }
    let answer = subtract(sign[0],sign[1]).toFixed(5)
    sign = []
    sign.push(answer)
   }else {
      sign = arr.split('+')
       if (sign.length > 3){
      sign = sign.splice(0,3)
    }
    let answer = add(sign[0],sign[1]).toFixed(5)
    sign = []
    sign.push(answer)
   }
   equation = sign
   display.textContent = equation
   
};

/* Numbers section */

numbers.forEach(number => {
   number.addEventListener('click',()=>{
      let numberDisplay = number.textContent
      equation.push(Number(numberDisplay))
      display.textContent = equation.join("")
   })
})

/* operator button section */

operatorButton.forEach(btn => {
   btn.addEventListener('click',()=>{
      let operator = btn.textContent
     equation.push(operator)
   })
})

/* Clear button */

clear.addEventListener("click",()=>{
   display.textContent='';
   equation = []
})

/* Final calculations part */

equals.addEventListener('click', ()=>{
  operate(equation)
 
})

















