document
.getElementById("contactForm")
.addEventListener("submit", function(e){

e.preventDefault();

alert("Thank You! We will contact you soon.");
});

document
.getElementById("darkMode")
.addEventListener("click",()=>{

document.body.classList.toggle("dark");
});