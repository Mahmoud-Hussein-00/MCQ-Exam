let next_btn = document.querySelector(".next");
let prev_btn = document.querySelector(".prev");
let number = document.querySelector(".number");
let num = document.querySelector(".start .num");
let questions = document.querySelector(".questions");
let answers = document.querySelector(".answers");
let submit = document.querySelector(".submit");
let s=document.querySelector(".sub");
let controls = document.querySelector(".controls");
let x = 1;
let correct = 0;
let tiime=document.querySelector(".time");
let hour=document.querySelector(".hour");
let min=document.querySelector(".min");

function getQustions() {
    let myRequest = new XMLHttpRequest();
    myRequest.onreadystatechange = function () {
        if (this.readyState === 4 && this.status === 200) {
            let object = JSON.parse(this.responseText);

            create_number(object.length);
            let all = document.getElementById("all");
            let info = Array.from(document.querySelectorAll("#all li"));
            let name = document.getElementsByName("qusetion");

            answers.onclick=function(){
                all.children[x - 1].classList.add("active");
            }

            next_btn.onclick = function () {
                if (x === object.length) {
                    return false;
                } else {
                    right(object[x-1], object.length);
                    x++;
                    remove();
                    checker(object[x - 1], object.length);
                }
            }

            prev_btn.onclick = function () {
                if (x === 1) {
                    return false;
                } else {
                    right(object[x - 1], object.length);
                    x--;
                    remove(object[x]);
                    checker(object[x - 1], object.length);
                }
            }

            for (let i = 0; i < info.length; i++) {
                info[i].onclick = function () {
                    right(object[x - 1], object.length);
                    x = Number(this.getAttribute("data-set"));
                    remove();
                    checker(object[x - 1], object.length);
                }
            }

            checker(object[x - 1], object.length);

            s.onclick=function(){

                right(object[x-1], object.length);
                sub(object.length);

                
            }
            time(object.length);
        }
    }
    myRequest.open("GET", "test.json", true);
    myRequest.send();
}
getQustions();



//create ul and li
function create_number(n) {
    let ul = document.createElement("ul");
    ul.setAttribute("id", "all");
    for (let i = 1; i <= n; i++) {
        let li = document.createElement("li");
        li.setAttribute("data-set", i);
        let li_text = document.createTextNode(i);
        li.appendChild(li_text);
        ul.appendChild(li);
    }
    number.appendChild(ul);
}


//create checker function
function checker(obj, n) {
    num.innerHTML = `${x} / ${n}`;
    all.children[x - 1].classList.add("on");

    questions.classList.remove("hidden");
    answers.classList.remove("hidden");

    let h2 = document.createElement("h2");
    let h2_text = document.createTextNode(obj['title']);
    h2.appendChild(h2_text);
    questions.appendChild(h2);

    for (let i = 1; i <= 4; i++) {
        let div = document.createElement("div");
        div.classList.add("answer");
        let input = document.createElement("input");
        input.type = 'radio';
        input.name = 'qusetion';
        input.id = `answer_${i}`;
        input.dataset.answer = obj[`answer_${i}`];
        let label = document.createElement("label");
        label.htmlFor = `answer_${i}`;
        let label_text = document.createTextNode(obj[`answer_${i}`]);
        label.appendChild(label_text);
        div.appendChild(input);
        div.appendChild(label);
        answers.appendChild(div);
        
        let save_Answer = sessionStorage.getItem(`answer_${x}`);
        if(save_Answer === obj[`answer_${i}`]){
            input.checked=true;
        }
}
    if (x === 1) {
        prev_btn.classList.add("display");
    } else {
        prev_btn.classList.remove("display");
    }

    if (x === n) {
        next_btn.classList.add("display");
    } else {
        next_btn.classList.remove("display");
    }
}


function remove() {
    let info = Array.from(document.querySelectorAll("#all li"));
    info.forEach(function (e) {
        e.classList.remove("on");
    });

    while (questions.firstChild) {
        questions.removeChild(questions.firstChild);
    }

    while (answers.firstChild) {
        answers.removeChild(answers.firstChild);
    }

    questions.classList.add("hidden");
    answers.classList.add("hidden");
}



function right(obj, n) {
    let name = document.getElementsByName("qusetion");
    let choose;

    for (let i = 0; i < name.length; i++) {
        if ((name[i].checked)) {
            // all.children[x - 1].classList.add("active");
            choose = name[i].dataset.answer;
            
            let save_Answer = sessionStorage.getItem(`answer_${x}`);

            if(!save_Answer && choose === obj[`right_answer`]){
                correct++;
            }
            if(save_Answer){
                if(save_Answer===obj[`right_answer`] && choose!==obj[`right_answer`]){
                    correct--;
                }
                else if(save_Answer!==obj[`right_answer`] && choose===obj[`right_answer`]){
                    correct++;
                }
                else if(save_Answer===obj[`right_answer`] && choose===obj[`right_answer`]){
                    return false;
                }
                else if(save_Answer!==obj[`right_answer`] && choose!==obj[`right_answer`]){
                    return false;
                }
            }
            sessionStorage.setItem(`answer_${x}` , choose);
        
        }
    }
}

function sub(n){
        
        // submit.disabled = true;
        questions.innerHTML="";
        num.classList.add("hidden");
        all.classList.add("hidden");
        answers.classList.add("hidden");
        next_btn.classList.add("hidden");
        prev_btn.classList.add("hidden");
        submit.classList.add("hidden");

        let span_1 = document.createElement("span");
        span_1.classList.add("fav_word");
        
        if(correct < n/2){
        let span_text_1 = document.createTextNode("Very Bad");
        span_1.appendChild(span_text_1);
    }
    else if(correct === n/2){
        let span_text_1 = document.createTextNode("Bad");
        span_1.appendChild(span_text_1);
    }
    else if(correct <= n*0.7){
        let span_text_1 = document.createTextNode("Good");
        span_1.appendChild(span_text_1);
    }
    else if(correct <= n*0.8){
        let span_text_1 = document.createTextNode("Very Good");
        span_1.appendChild(span_text_1);
    }
    else if(correct === n){
        let span_text_1 = document.createTextNode("Excellent");
        span_1.appendChild(span_text_1);
    }


        let span_2 = document.createElement("span");
        let span_text_2 = document.createTextNode(` .. Correct answers ${correct} of ${n}`);
        span_2.appendChild(span_text_2);


        let text_controls=document.createTextNode("مع تمنياتي بالنجاح و التفوق...");
        controls.appendChild(text_controls);
        controls.classList.add("t");

        
        questions.appendChild(span_1);
        questions.appendChild(span_2);
        questions.classList.add("q");
        sessionStorage.clear();
}

function time(t){
    let tex=document.createTextNode(t-1);
    hour.appendChild(tex);
    tiime.classList.add("display");

    let y1=setInterval(function a(){
        hour.innerHTML -=1;
        if(hour.innerHTML==="0"){
            clearInterval(y1);
            s.click();
        }
    },60000);

    let y2=setInterval(function a(){
        min.innerHTML -=1;
        if(min.innerHTML==="0"){
            min.innerHTML="60";
        }
    },1000);

}

