function showMessage(){
    alert("Штучний інтелект активно розвивається!");
}

function showFact(){
    document.getElementById("fact").innerHTML =
    "Перша нейромережа була створена ще у 1958 році!";
}

function toggleText(){
    let text = document.getElementById("opinion");

    if(text.innerHTML.includes("інструмент")){
        text.innerHTML = "AI може як допомагати, так і замінювати людину";
    } else {
        text.innerHTML = "AI — це інструмент майбутнього";
    }
}