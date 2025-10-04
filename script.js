let input = document.getElementById('input');
let buttons = document.querySelectorAll('button');

let string = "";
let arr = Array.from(buttons); 

arr.forEach(button => {
    button.addEventListener('click', (e) => {
        let buttonValue = e.target.innerHTML; 
        
        if(buttonValue == '='){
            try {
                if (string) {
                    string = eval(string);
                    input.value = string;
                }
            } catch (error) {
                input.value = "Error";
                string = "";
            }
        }
        else if(buttonValue == 'AC'){
            string = "";
            input.value = string;
        }
        else if(buttonValue == 'DEL'){
            string = string.slice(0, -1);
            input.value = string;
        }
        else{
            string += buttonValue;
            input.value = string
        }
    })
})