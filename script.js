
// ========================================
// GRAPHIC GALAXY - JAVASCRIPT
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    // ===============================
    // Mobile Navigation Toggle
    // ===============================

    const nav = document.querySelector("nav");
    const menuBtn = document.createElement("button");

    menuBtn.innerHTML = "☰";
    menuBtn.id = "menuBtn";

    document.querySelector("header").prepend(menuBtn);

    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("show");
    });

    // ===============================
    // Smooth Navigation
    // ===============================

    document.querySelectorAll('nav a').forEach(link => {

        link.addEventListener("click", function(e){

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            target.scrollIntoView({
                behavior:"smooth"
            });

            nav.classList.remove("show");

        });

    });

    // ===============================
    // Hero Buttons
    // ===============================

    document.querySelectorAll("button").forEach(btn=>{

        btn.addEventListener("click",()=>{

            if(btn.textContent==="View Portfolio"){

                document.querySelector("#portfolio").scrollIntoView({
                    behavior:"smooth"
                });

            }

            if(btn.textContent==="Hire Me"){

                document.querySelector("#contact").scrollIntoView({
                    behavior:"smooth"
                });

            }

        });

    });

    // ===============================
    // Active Navigation
    // ===============================

    const sections=document.querySelectorAll("section");
    const navLinks=document.querySelectorAll("nav a");

    window.addEventListener("scroll",()=>{

        let current="";

        sections.forEach(section=>{

            const top=section.offsetTop-120;

            if(pageYOffset>=top){

                current=section.getAttribute("id");

            }

        });

        navLinks.forEach(link=>{

            link.classList.remove("active");

            if(link.getAttribute("href")==="#"+current){

                link.classList.add("active");

            }

        });

    });

    // ===============================
    // Sticky Header Shadow
    // ===============================

    const header=document.querySelector("header");

    window.addEventListener("scroll",()=>{

        if(window.scrollY>30){

            header.style.boxShadow="0 5px 20px rgba(0,0,0,.2)";

        }else{

            header.style.boxShadow="none";

        }

    });

    // ===============================
    // Contact Form Validation
    // ===============================

    const form=document.querySelector("form");

    form.addEventListener("submit",(e)=>{

        e.preventDefault();

        const name=form.querySelector('input[type="text"]').value.trim();
        const email=form.querySelector('input[type="email"]').value.trim();
        const phone=form.querySelector('input[type="tel"]').value.trim();
        const message=form.querySelector("textarea").value.trim();

        if(name==="" || email==="" || phone==="" || message===""){

            alert("Please fill in all required fields.");

            return;

        }

        alert("Thank you for contacting Graphic Galaxy!");

        form.reset();

    });

    // ===============================
    // Fade In Sections
    // ===============================

    const observer=new IntersectionObserver(entries=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.classList.add("showSection");

            }

        });

    },{

        threshold:.2

    });

    sections.forEach(section=>{

        section.classList.add("hiddenSection");

        observer.observe(section);

    });

    // ===============================
    // Scroll To Top
    // ===============================

    const topBtn=document.createElement("button");

    topBtn.innerHTML="⬆";

    topBtn.id="topBtn";

    document.body.appendChild(topBtn);

    window.addEventListener("scroll",()=>{

        if(window.scrollY>400){

            topBtn.style.display="block";

        }else{

            topBtn.style.display="none";

        }

    });

    topBtn.addEventListener("click",()=>{

        window.scrollTo({

            top:0,
            behavior:"smooth"

        });

    });

    // ===============================
    // Portfolio Animation
    // ===============================

    document.querySelectorAll("#portfolio figure").forEach(card=>{

        card.addEventListener("mouseenter",()=>{

            card.style.transform="translateY(-10px)";

        });

        card.addEventListener("mouseleave",()=>{

            card.style.transform="translateY(0)";

        });

    });

    // ===============================
    // Footer Year
    // ===============================

    const footer=document.querySelector("footer");

    footer.innerHTML += "<p>&copy; "+new Date().getFullYear()+" Graphic Galaxy. All Rights Reserved.</p>";

});