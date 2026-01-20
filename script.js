const convertButton = document.querySelector('.convert-button');
const currencySelect = document.querySelector('.currency-select');

function convertValues() {
    const inputValue = document.getElementById('value-cash').value;

    const realValue = document.querySelector('.currency-convert-first');
    const valuetotal = document.querySelector('.currency-value');

    const dolarToday = 5.25;
    const euroToday = 6.20;
    const yuanToday = 1.29;

    if (currencySelect.value == 'dolar') {
        valuetotal.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputValue / dolarToday);
    };

    if (currencySelect.value == 'euro') {
        valuetotal.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputValue / euroToday);
    };

     if (currencySelect.value == 'yuan') {
        valuetotal.innerHTML = new Intl.NumberFormat("zh-CN", {
            style: "currency",
            currency: "CNY"
        }).format(inputValue / yuanToday);
    };



    realValue.innerHTML = new Intl.NumberFormat("pt-br", {
        style: "currency",
        currency: "BRL"
    }).format(inputValue);

}

function changeCurrency() {
    const currencyNames = document.getElementById('names-values');
    const currencyImg = document.querySelector('.currency-img');

    if (currencySelect.value == 'dolar') {
        currencyNames.innerHTML = 'Dólar Americano';
        currencyImg.src = '/assets/USA-logo.webp';
    }

    if (currencySelect.value == 'euro') {
        currencyNames.innerHTML = 'Euro';
        currencyImg.src = '/assets/euro-logo.png';
    }

    if (currencySelect.value == 'yuan') {
        currencyNames.innerHTML = 'Yuan';
        currencyImg.src = '/assets/china.pgn.webp';
    }

    convertValues();
}

currencySelect.addEventListener('change', changeCurrency);
convertButton.addEventListener('click', convertValues)
