let input = document.getElementById("input");
let screen = document.querySelector("#screen");
let btn = document.querySelectorAll(".btn");

for (const item of btn) {
    item.addEventListener("click",function(event){
        let btn_text = event.target.innerText;

        if(btn_text === "AC"){
            btn_text = "";
            screen.value = "";
            input.value = "";
        }
        if(btn_text==="÷"){
            btn_text="/";
        }
        if(btn_text==="×"){
            btn_text="*";
        }
        screen.value = screen.value + btn_text;
    })
}

const returnEval = (args)=>{
     return eval(args);
}
const getresult = () =>{
    input.value = screen.value;
    screen.value = returnEval(screen.value);
}
const backspace = () => {
    screen.value =screen.value.substring(0, screen.value.length-1)
}

          