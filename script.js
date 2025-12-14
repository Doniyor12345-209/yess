let btn = document.querySelector('.btn')
let btn2 = document.querySelector('.btn2')
let son = document.querySelector('.son')
btn.addEventListener('click', ()=>{
let num = Number(son.textContent)
num--
son.textContent = num
})
btn2.addEventListener('click', ()=>{
let num = Number(son.textContent)
num++
son.textContent = num
})
//==========================================================
let btn3 = document.querySelector(".btn3")
let btn4 = document.querySelector(".btn4")
let box = document.querySelector(".box")
let text = document.querySelector('.text')
let buttons = document.querySelector('.buttons')
box.style.width ="200px"
box.style.height ="200px"
box.style.backgroundColor ="black"
text.style.color ="white"
btn4.addEventListener("click" ,()=> {
if (box.style.display ="flex") {
box.style.display ="none"
text.style.display ="none"
}
})
btn3.addEventListener("click" ,()=> {
if (box.style.display ="none") {
box.style.display ="flex"
text.style.display ="block"
}
})
//===========================================================
let input = document.querySelector(".input")
let form = document.querySelector('.form')
let text1 = document.querySelector(".text1")
let div1 = document.querySelector('.div1')
input.addEventListener('input', ()=>{
    text1.textContent = input.value
})

input.addEventListener('input', ()=>{
    text.textContent = input.value
})
form.addEventListener('submit',(e) => {
e.preventDefault()
div1.textContent = "Вы написали:  "   + input.value
div1.style.display ="block"
input.value =""

})
//STYLE===========================================================
buttons.style.display ="flex"
buttons.style.justifyContent ="center"
buttons.style.alignItems ="center"
buttons.style.gap ="10px"
btn.style.width ="50px"
btn.style.height ="30px"
btn.style.borderRadius ="15px"
btn.style.borderColor ="blue"
btn.style.color ="#ffffff"
btn.style.backgroundColor ="black"
btn2.style.width ="50px"
btn2.style.height ="30px"
btn2.style.borderRadius ="15px"
btn2.style.borderColor ="red"
btn2.style.color ="#ffffff"
btn2.style.backgroundColor ="black"
box.style.textAlign ="center"
box.style.display ="flex"
box.style.justifyContent ="center"
box.style.borderRadius ="15px"
box.style.marginLeft ="656px"
box.style.border = "2px solid blue"
let buttons2 = document.querySelector('.buttons2')
buttons2.style.display ="flex"
buttons2.style.justifyContent ="center"
buttons2.style.gap ="20px"
buttons2.style.marginTop ="20px"
btn3.style.borderRadius ="15px"
btn3.style.borderColor ="blue"
btn3.style.color ="#ffffff"
btn3.style.backgroundColor ="black"
btn4.style.borderRadius ="15px"
btn4.style.borderColor ="red"
btn4.style.color ="#ffffff"
btn4.style.backgroundColor ="black"
let submit = document.querySelector('.submit')
input.style.width ="140px"
input.style.height ="40px"
input.style.borderRadius ="20px"
input.style.borderColor ="red"
input.style.backgroundColor ="black"
input.style.color ="white"
input.style.fontWeight ="700"
submit.style.width ="70px"
submit.style.height ="40px"
submit.style.borderRadius ="10px"
submit.style.borderColor ="blue"
submit.style.color ="white"
submit.style.backgroundColor ="black"
form.style.display ="flex"
form.style.justifyContent ="center"
form.style.gap ="20px"
form.style.marginTop ="20px"
div1.style.width ="200px"
div1.style.height ="100px"
div1.style.border ="2px solid"
div1.style.borderImage = "linear-gradient(to right, red 50%, blue 50%) 1"
div1.style.backgroundColor ="black"
div1.style.color ="white"
div1.style.textAlign ="center"
div1.style.marginLeft ="656px"
div1.style.display ="none"