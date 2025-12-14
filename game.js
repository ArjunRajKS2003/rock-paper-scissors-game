//const { createElement } = require("react");

let circle = document.querySelectorAll(".box");

humanpoints = 0;
computerpoints = 0;

checkwinner = (cicle) => {

    const element = circle[Math.floor(Math.random() * circle.length)];
    let computerchoice = element.id;

    
    let humanchoice = cicle.id;

    
    if (
        (humanchoice === "rock" && computerchoice === "scirssors") ||
        (humanchoice === "paper" && computerchoice === "rock") ||
        (humanchoice === "scirssors" && computerchoice === "paper")
    ) {
        humanpoints++;
    }
    else if (humanchoice === computerchoice) {
      
    }
    else {
       
        computerpoints++;
    }
 let a = document.getElementById("choice");
a.innerHTML = `
    <span class="label">Computer</span>
    <span class="value">${computerchoice.toUpperCase()}</span>
    <span class="vs">VS</span>
    <span class="label">You</span>
    <span class="value">${humanchoice.toUpperCase()}</span>
`;


    let b = document.getElementById("human");
    b.innerText = `human ${humanpoints}`;

    let c = document.getElementById("computer");
    c.innerText = `computer ${computerpoints}`;
};

circle.forEach(circle => {
    circle.addEventListener("click", () => {
        checkwinner(circle);
    });
});
