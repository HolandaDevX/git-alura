const inputNumber = document.getElementById('number')
const resultado = document.querySelector('#resultado')

const parImpar = () =>{

    const numberValue = parseInt(inputNumber.value)

    if(numberValue % 2 == 0){
        resultado.textContent = 'Par'
    }else{
        resultado.textContent = 'Ímpar'
    }

}