/* =========================
   MOBILE NAVIGATION
========================= */


const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");


if(menuBtn){

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("show");

        const icon = menuBtn.querySelector("i");


        if(navLinks.classList.contains("show")){

            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");

        }

        else{

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        }

    });

}



/* Close menu after clicking a link */


document.querySelectorAll(".nav-links a").forEach(link => {


    link.addEventListener("click", () => {


        navLinks.classList.remove("show");


        const icon = menuBtn.querySelector("i");


        if(icon){

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        }


    });


});




/* =========================
   STICKY NAVBAR
========================= */


const navbar = document.querySelector(".navbar");


window.addEventListener("scroll", () => {


    if(window.scrollY > 80){


        navbar.classList.add("scrolled");


    }

    else{


        navbar.classList.remove("scrolled");


    }


});





/* =========================
   COUNTER ANIMATION
========================= */


const counters = document.querySelectorAll(".counter");


const speed = 150;



const startCounter = () => {


    counters.forEach(counter => {


        const updateCounter = () => {


            const target =
            +counter.getAttribute("data-target");


            const current =
            +counter.innerText;



            const increment =
            target / speed;



            if(current < target){


                counter.innerText =
                Math.ceil(current + increment);


                setTimeout(updateCounter,20);


            }


            else{


                counter.innerText = target;


            }


        };


        updateCounter();


    });


};




/* Run counter when visible */


let counterStarted = false;



const counterObserver =
new IntersectionObserver(entries => {


    entries.forEach(entry => {


        if(entry.isIntersecting && !counterStarted){


            startCounter();

            counterStarted = true;


        }


    });


});



const statsSection =
document.querySelector(".stats");


if(statsSection){

    counterObserver.observe(statsSection);

}




/* =========================
   SCROLL TO TOP BUTTON
========================= */


const topBtn =
document.getElementById("topBtn");



window.addEventListener("scroll", () => {


    if(window.scrollY > 500){


        topBtn.style.display="block";


    }

    else{


        topBtn.style.display="none";


    }


});



if(topBtn){


    topBtn.addEventListener("click",()=>{


        window.scrollTo({

            top:0,

            behavior:"smooth"

        });


    });


}





/* =========================
   SCROLL REVEAL ANIMATION
========================= */


const revealElements =
document.querySelectorAll(
".card, .programme-card, .why-grid div, .stat-card"
);



const revealObserver =
new IntersectionObserver(entries => {


    entries.forEach(entry=>{


        if(entry.isIntersecting){


            entry.target.classList.add("reveal");


            revealObserver.unobserve(entry.target);


        }


    });


},
{

    threshold:0.15

});



revealElements.forEach(element=>{


    revealObserver.observe(element);


});





/* =========================
   ACTIVE PAGE HIGHLIGHT
========================= */


const currentPage =
window.location.pathname.split("/").pop();



document.querySelectorAll(".nav-links a")
.forEach(link=>{


    const linkPage =
    link.getAttribute("href");


    if(linkPage === currentPage){


        link.classList.add("active");


    }


});





/* =========================
   SMOOTH INTERNAL LINKS
========================= */


document.querySelectorAll('a[href^="#"]')
.forEach(anchor=>{


    anchor.addEventListener("click",function(e){


        e.preventDefault();



        const target =
        document.querySelector(
        this.getAttribute("href")
        );



        if(target){


            target.scrollIntoView({

                behavior:"smooth"

            });


        }


    });


});

/* =========================
   PAGE LOADER
========================= */


window.addEventListener("load",()=>{


    const loader =
    document.querySelector(".page-loader");


    if(loader){

        loader.classList.add("hide");

    }


});

/* =========================
   PAGE EXIT TRANSITION
========================= */


document
.querySelectorAll("a")
.forEach(link=>{


    if(
        link.hostname === window.location.hostname &&
        !link.href.includes("#")
    ){


        link.addEventListener("click",
        function(e){


            e.preventDefault();


            document.body.style.opacity="0";


            setTimeout(()=>{


                window.location=this.href;


            },400);



        });


    }


});