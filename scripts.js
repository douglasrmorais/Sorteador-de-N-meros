const sortearButton = document.querySelector("button")

const input = document.querySelector(".input-footer")

function sortearNumero() {

    const min = Math.ceil(document.querySelector(".input-min").value)

    const max = Math.floor(document.querySelector(".input-max").value)

    const resultado = Math.floor(Math.random() * (max - min + 1) + min)

    input.value = resultado
    

}

sortearButton.addEventListener("click", sortearNumero)