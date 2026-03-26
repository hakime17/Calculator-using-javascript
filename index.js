const input = document.querySelector('.input')
const button = document.querySelectorAll(".button")
const equal = document.querySelector('.equal')
const del = document.querySelector(".del")
const clear = document.querySelector(".clear")

button.forEach((btn) => {
    btn.addEventListener("click",() => {
        input.value += btn.value
    })
})

equal.addEventListener("click",() => {
    try{
        input.value = eval(input.value)
    }
    catch(error){
        input.value = "error"
    }
})

del.addEventListener("click",() => {
    input.value = input.value.slice(0,-1)
})

clear.addEventListener("click",() => {
    input.value = " "
})