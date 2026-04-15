//Function to handle smooth scroll for navigation links
document.querySelectorAll('nav a').forEach(anchor =>{
    anchor.addEventListener('click', function(e){
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection){
            window.scrollTo({
                top:targetSection.offsetTop - 60, //Adjust for navbar height
                behavior:'smooth'
            });
        }
    });
});