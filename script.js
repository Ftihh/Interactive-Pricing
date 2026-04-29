let view = document.getElementById('pageView');
let cost = document.getElementById('cost');
let cost2 = document.getElementById('cost2');
let slider = document.getElementById('price-slider');
let toggle = document.getElementById('billing');

let pageView = ["10K", "50K", "100K", "500K", "1M"];
let perMonth = [8, 12, 16, 24, 36];

let isYearly = false;

slider.addEventListener('input', function(){
    updateValue();

    view.textContent = pageView[slider.value];

    let value = (this.value / slider.max) * 100;

    this.style.background = `linear-gradient(to right, 
        hsl(174, 77%, 80%) 0%,
        hsl(174, 77%, 80%) ${value}%,
        hsl(224, 65%, 95%) 0%,
        hsl(224, 65%, 95%) 100%)`;
});

toggle.addEventListener('change', function(){
    isYearly = !isYearly;
    updateValue();
});


function updateValue(){
    if(isYearly){
        cost.textContent = perMonth[slider.value] * .75
        cost2.textContent = perMonth[slider.value] * .75
    } else {
        cost.textContent = perMonth[slider.value]
        cost2.textContent = perMonth[slider.value]
    }
}