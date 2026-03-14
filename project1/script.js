// Mobile Menu Toggle

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if(menuBtn){
menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
}


// Smooth Scrolling

const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {
link.addEventListener("click", function(e){

    const targetId = this.getAttribute("href");
    
    // Let plain "#" behave like normal top-of-page link.
    if(!targetId || targetId === "#"){
        return;
    }

    e.preventDefault();
    const targetSection = document.querySelector(targetId);

    if(targetSection){
        targetSection.scrollIntoView({
            behavior: "smooth"
        });
    }

});
});


// Order Button Click

const orderBtn = document.querySelector(".hero button");

if(orderBtn){
orderBtn.addEventListener("click", () => {
    alert("Thank you! Your order request has been received.");
});
}
