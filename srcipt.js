let chart_input = document.getElementById('chart');
let voices = document.querySelector('.voice');
let sends = document.querySelector('.send');


// Listen for typing events
chart_input.addEventListener('input', () => {
    // Check if the input has any text
    if (chart_input.value.trim().length > 0) {
        voices.style.display = 'none';
        sends.style.display = 'block';
    } else {
        // Switch back if the input is cleared
        voices.style.display = 'block'; // Or 'flex' depending on your CSS
        sends.style.display = 'none';
    }
});

function send(){

    let newchart = document.createElement("div");
    newchart.classList.add('chart');
    newchart.textContent=chart_input.value;
    document.body.appendChild(newchart);


    chart_input.value="";
}