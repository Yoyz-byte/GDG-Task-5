const Form = document.getElementById('form');
const nameInput = document.getElementById('names');
const Output  = document.getElementById('output');
let Names = [];

Form.addEventListener('submit', function(event) {
    event.preventDefault();
    let Name = nameInput.value;
    if(Name !== "") {
        Output.innerHTML = "";
        Names.push(Name);
        for(let i=0; i<Names.length; i++) {
            Output.innerHTML += Names[i] + "<br>";
        }
    }
    nameInput.value = "";
})