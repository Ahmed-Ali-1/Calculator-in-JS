let displayInp = document.getElementById("userInp");
let buttons = document.querySelectorAll("button")

let result = ""

let convertToArr = Array.from(buttons);

convertToArr.forEach(btn => {

    btn.addEventListener('click', (e) => {
        if (e.target.innerHTML == "AC") {
            result = ""
            displayInp.value = result

        } else if (e.target.innerHTML == "DEL") {
            result = result.toString().slice(0, -1)
            displayInp.value = result

        } else if (e.target.innerHTML == "=") {
            result = eval(result)
            displayInp.value = result

        } else {
            result += e.target.innerHTML
            displayInp.value = result
        }

    })

})

