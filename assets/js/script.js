/*==================================================
                OIZA KITCHEN
                MAIN JAVASCRIPT
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*====================================
            SELECT ELEMENTS
    ====================================*/

    const header = document.querySelector(".header");
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-menu a");
    const scrollTop = document.getElementById("scroll-top");



    /*====================================
            MOBILE MENU
    ====================================*/

    if(menuToggle){

        menuToggle.addEventListener("click", () =>{

            navMenu.classList.toggle("active");

            menuToggle.innerHTML = navMenu.classList.contains("active")

                ? '<i class="fa-solid fa-xmark"></i>'

                : '<i class="fa-solid fa-bars"></i>';

        });

    }



    /*====================================
            CLOSE MENU AFTER CLICK
    ====================================*/

    navLinks.forEach(link =>{

        link.addEventListener("click", ()=>{

            navMenu.classList.remove("active");

            if(menuToggle){

                menuToggle.innerHTML =

                '<i class="fa-solid fa-bars"></i>';

            }

        });

    });



    /*====================================
            STICKY HEADER
    ====================================*/

    function stickyHeader(){

        if(window.scrollY > 60){

            header.classList.add("sticky");

        }

        else{

            header.classList.remove("sticky");

        }

    }

    window.addEventListener("scroll", stickyHeader);



    /*====================================
            SCROLL TO TOP
    ====================================*/

    function showScrollTop(){

        if(window.scrollY > 500){

            scrollTop.classList.add("show");

        }

        else{

            scrollTop.classList.remove("show");

        }

    }

    window.addEventListener("scroll", showScrollTop);



    /*====================================
            ACTIVE NAVIGATION
    ====================================*/

    const sections = document.querySelectorAll("section");

    function activeMenu(){

        let current = "";

        sections.forEach(section=>{

            const sectionTop = section.offsetTop - 150;

            const sectionHeight = section.clientHeight;

            if(window.scrollY >= sectionTop){

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link=>{

            link.classList.remove("active");

            if(link.getAttribute("href") === "#" + current){

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", activeMenu);



    /*====================================
            SMOOTH BUTTON EFFECT
    ====================================*/

    const buttons = document.querySelectorAll(".btn-primary,.btn-secondary,.order-btn");

    buttons.forEach(button=>{

        button.addEventListener("mouseenter",()=>{

            button.style.transform = "translateY(-4px)";

        });

        button.addEventListener("mouseleave",()=>{

            button.style.transform = "";

        });

    });



});