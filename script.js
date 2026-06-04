const welcomeButton = document.getElementById("welcomeBtn");

welcomeButton.addEventListener("click", function () {
    alert("Welcome to my portfolio!");
});

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event){

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    if(name === ""){
        alert("Please enter your name");
        return;
    }

    if(email === ""){
        alert("Please enter your email");
        return;
    }

    if(!email.includes("@")){
        alert("Please enter a valid email");
        return;
    }

    if(message === ""){
        alert("Please enter a message");
        return;
    }

    alert("Form submitted successfully!");

    contactForm.reset();

});