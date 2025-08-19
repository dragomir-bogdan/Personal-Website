document.addEventListener("DOMContentLoaded", function() {
    let correct = document.querySelector("#correct");
    let wrong = document.querySelector("#false");


    correct.addEventListener("click", function() {
        correct.style.backgroundColor = "green";
        wrong.style.backgroundColor = "white";
    });

    wrong.addEventListener("click", function() {
        correct.style.backgroundColor = "white";
        wrong.style.backgroundColor = "red";
    })
    let form = document.querySelector("#form");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        let answer = document.querySelector("#answer").value;


        let oldMsg = document.querySelector("#msg-feedback");
        if (oldMsg) oldMsg.remove();

        let msg = document.createElement("span");
        msg.id = "msg-feedback";
        msg.style.marginLeft = "10px";

        if (answer == '5') {
            msg.innerText = " ✅ Correct!";
            msg.style.color = "green";
        } else {
            msg.innerText = " ❌ Wrong!";
            msg.style.color = "red";
        }

        this.insertAdjacentElement("afterend", msg);
    });


});


