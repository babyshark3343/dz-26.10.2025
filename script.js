import MathArray from './MathArray.js'
import hideModal from './hidemodal.js'
import showModal from './showmodal.js'


const button1 = document.querySelector('.button1')
const button2 = document.querySelector('.button2')
const button3 = document.querySelector('.button3')
const button4 = document.querySelector('.button4')
const button5 = document.querySelector('.button5')

const text1 = document.querySelector('.text1')
const text2 = document.querySelector('.text2')
const text3 = document.querySelector('.text3')
const text4 = document.querySelector('.text4')
const text5 = document.querySelector('.text5')

const boxup = document.querySelector('.boxup')

const numbersinput = prompt('Введите массив из чисел')

boxup.innerHTML = numbersinput

const numbers = numbersinput.split(',').map(num => +(num.trim()))
const check = numbers.every(el => !isNaN(el) && typeof el === 'number')
const arr = new MathArray(...numbers)

check == false ? showModal() : hideModal()

console.log(arr)
if (check) {
button1.addEventListener('click', () => {
    text1.innerHTML = arr.sum()
})

button2.addEventListener('click', () => {
    text2.innerHTML = arr.average()
})

button3.addEventListener('click', () => {
    text3.innerHTML = arr.even()
})

button4.addEventListener('click', () => {
    text4.innerHTML = arr.bigger10()
})

button5.addEventListener('click', () => {
    text5.innerHTML = arr.custom()
})
}