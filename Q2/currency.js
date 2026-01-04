const countryList = document.querySelector("#Country")
const countryList2 = document.querySelector("#country")
const numberInput=document.querySelector("#number")
const btn = document.querySelector("#button")
const ans = document.querySelector('#ans')

let countrydata = {}
async function fetchCountry() {
    let response = await fetch("")
    countrydata = await response.json()
    console.log(countrydata)

    for(let country in countrydata.conversion_rates)
    {
        let countryName = country;
        let option1 = document.createElement("option")
        let option2 = document.createElement("option")
        option1.textContent=country
        option2.textContent=country
        countryList.appendChild(option1)
        countryList2.appendChild(option2)
    }
}
fetchCountry();

function convertCurrency() {
    console.log("Button clicked")
    let num = numberInput.value;
    let country1 = countryList.value;
    let country2 = countryList2.value;
    if(country1 === country2)
    {
        ans.textContent='Please enter 2 different countries'
    }
    console.table([countrydata.conversion_rates[country2],countrydata.conversion_rates[country1]])
    let finalans = num * (countrydata.conversion_rates[country2]/countrydata.conversion_rates[country1])
    console.log(finalans)
    ans.textContent=`Conversion rate is ${finalans}`

}

btn.addEventListener('click', convertCurrency)

console.log(countrydata.conversion_rates)