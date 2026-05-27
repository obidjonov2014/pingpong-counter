const player1 = document.querySelector(".Player1")
const player2 = document.querySelector(".Player2")
const counter1 = document.querySelector('.counter1')
const counter2 = document.querySelector('.counter2')
const refresh = document.querySelector('.refresh')

let i = 1
let gameover = false

player1.addEventListener('click', () => {
    if (gameover) return
    counter1.textContent = i
    i++
    if (i === 7) {
        counter1.style.color = 'green'
        counter2.style.color = 'red'
        gameover = true
    }
})

let a = 1

player2.addEventListener('click', () => {
    if (gameover) return

    counter2.textContent = a
    a++

    if (a === 7) {
        counter2.style.color = 'green'
        counter1.style.color = 'red'
        gameover = true
    }
})

refresh.addEventListener('click', () => {
    i = 1
    a = 1
    gameover = false
    counter1.textContent = 0
    counter2.textContent = 0

    counter1.style.color = 'black'
    counter2.style.color = 'black'
})