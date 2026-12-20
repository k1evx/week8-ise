const btnPrint = document.querySelector('button');
const resultList = document.querySelector('#resultPrints');

const text = 'I am awesome!';
const count = 10;

btnPrint.addEventListener('click', () => {
    resultList.innerHTML = '';

    for (let i = 0; i < count; i++) {
        const newLi = document.createElement('li');
        newLi.innerText = text;
        resultList.appendChild(newLi);
    }
});