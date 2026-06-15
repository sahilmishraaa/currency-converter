import { currencyCodes }  from "./codes.js";

const fromCountry = document.getElementById('from-currency')
const toCountry = document.getElementById('to-currency')

const convertButton = document.getElementById('convert-btn')
const delButton = document.getElementById('delete-btn')

const amtDisplay = document.getElementById('amount-display')
const resDisplay = document.getElementById('result-display')


async function convertFunction(from, to) {
    try {
        const f = from.toLowerCase();
        const t = to.toLowerCase();

        const response = await fetch(
            `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${f}.json`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch exchange rate");
        }

        const data = await response.json();

        return (Number(data[f][t].toFixed(3)));
    }
    catch (err) {
        console.log(err);
    }
}


for(let i = 0; i < currencyCodes.length; i++)
{
    const elem1 = document.createElement('option');
    const elem2 = document.createElement('option');
    elem1.textContent = currencyCodes[i];
    elem2.textContent = currencyCodes[i];
    fromCountry.appendChild(elem1)
    toCountry.appendChild(elem2)
}

    
delButton.addEventListener('click', () => {
    amtDisplay.textContent = "0.00"
    resDisplay.textContent = "0.00"
})


convertButton.addEventListener('click', async () => {
    if(amtDisplay.textContent === 0)
        return;
    const oneValue = await convertFunction(fromCountry.value, toCountry.value)
    const result =
    resDisplay.textContent = (oneValue * Number(amtDisplay.textContent)).toFixed(3);
})

    
const buttonID = document.querySelectorAll('.button-number')
buttonID.forEach(element => {
    element.addEventListener('click', ()=>{
        if(amtDisplay.textContent == 0)
            amtDisplay.textContent = element.textContent
        else if(amtDisplay.textContent.length == 12)
            amtDisplay.textContent = amtDisplay.textContent
        else
            amtDisplay.textContent += element.textContent
    })
}); 
    