const botao = document.getElementById('botao')
const bola = document.querySelector('.bola')
const pontos = document.getElementById('pontos')
const ultima = document.getElementById('ultima')
const dificuldade = document.getElementById('dificuldade')
const recorde = document.getElementById('recorde')
const start = new Audio('/sons/freesound_community-game-start-6104.mp3')
const stop = new Audio('sons/alexis_gaming_cam-timer-terminer-342934.mp3')
let maior = JSON.parse(localStorage.getItem('maior')) || 0
let aleatoriotop = null
let aleatorioleft = null
let intervaloId = null
let contagemAcertos = 0
let temporizador = null
let tempo = 60
let acertosTotais = 0
let cliques = 0
const time = document.getElementById('tempo')

function começar(d) {
    cliques++
    bola.addEventListener('click', contarAcertos)
    pontos.innerHTML = `Pontos: ${contagemAcertos}`
    if (intervaloId) {
        parar()
    } else {
        intervaloId = setInterval(function () {
            aleatoriotop = Math.floor(Math.random() * (300))
            bola.style.top = `${aleatoriotop}px`
            aleatorioleft = Math.floor(Math.random() * (1100))
            bola.style.left = `${aleatorioleft}px`
        }, d);
    }

    if (temporizador) {
        pararTempo()
        bola.removeEventListener('click', contarAcertos)
        ultima.innerHTML = `Ultima pontuação: ${cliques === 1 ? 'É sua primeira partida' : acertosTotais}`
    } else {
        temporizador = setInterval(function () {
            tempo--
            time.innerHTML = `${tempo}`
            if (tempo <= 0) {
                parar()
                pararTempo()
                acertosTotais = contagemAcertos
                contagemAcertos = 0
                if(acertosTotais>maior){
                    maior=acertosTotais
                    localStorage.setItem('maior',JSON.stringify(maior))
                }
                bola.removeEventListener('click', contarAcertos)
                tempo = 60
            }
        }, 1000);

        ultima.innerHTML = `Ultima pontuação: ${cliques === 1 ? 'É sua primeira partida' || 0 : acertosTotais}`
    }
}

botao.addEventListener('click', function () {

    if (dificuldade.value === 'selecione') {
        alert('Escolha uma dificuldade!')
        return
    } else {
        começar(dificuldade.value)

        if ((tempo === 60 || tempo === 0) && dificuldade.value != 'selecione') {
            start.play()
            if (cliques <= 1) {
                bola.classList.toggle('hidden')
            }
        }
        let recordeTotal = JSON.parse(localStorage.getItem('maior'))
        recorde.innerHTML=`Recorde: ${recordeTotal||0}`
    }
})

function parar() {
    clearInterval(intervaloId)
    intervaloId = null
}

function pararTempo() {
    stop.play()
    clearInterval(temporizador)
    temporizador = null
}

function contarAcertos() {
    contagemAcertos++
    console.log(contagemAcertos)
    pontos.innerHTML = `Pontos: ${contagemAcertos}`
    ultima.innerHTML = `Ultima pontuação: ${cliques === 1 ? 'É sua primeira partida' : acertosTotais}`

}
const tempoDate = new Date(tempo * 1000)
const tempoFormatado = tempoDate.toLocaleTimeString('pt-Br', { minute: '2-digit', second: '2-digit' })
time.innerHTML = `${tempoFormatado}`




