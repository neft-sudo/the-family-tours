/*
==================================================
THE FAMILY TOURS
MAIN JAVASCRIPT
==================================================
*/

document.addEventListener("DOMContentLoaded",()=>{

/*
==================================================
VARIABLES GLOBALES
==================================================
*/

let currentDestination = 0;
const destinations = SITE_CONFIG.destinations;

/*
==================================================
CARGAR SERVICIOS (CON ZOOM INDIVIDUAL)
==================================================
*/

function loadServices(){
    const container = document.querySelector(".services-grid");
    if(!container) return;

    container.innerHTML="";

    SITE_CONFIG.services.forEach(service=>{
        const card=document.createElement("article");
        card.className="service-card";

        // Obtiene el Zoom individual configurado (Por defecto 1)
        const scale = service.iconScale || 1;

        card.innerHTML=`
            <div class="service-icon">
                <img 
                src="assets/icons/${service.icon}" 
                alt="${service.title}"
                style="transform: scale(${scale});"
                >
            </div>

            <h3>${service.title}</h3>

            <p>
                ${service.description}
            </p>
        `;

        container.appendChild(card);
    });
}

/*
==================================================
CARGAR BENEFICIOS (CON ZOOM INDIVIDUAL)
==================================================
*/

function loadBenefits(){
    const container=document.querySelector(".benefits-grid");
    if(!container) return;

    container.innerHTML="";

    SITE_CONFIG.benefits.forEach(item=>{
        const card=document.createElement("article");
        card.className="benefit-card";

        // Obtiene el Zoom individual configurado (Por defecto 1)
        const scale = item.iconScale || 1;

        card.innerHTML=`
            <div class="benefit-icon">
                <img 
                src="assets/icons/${item.icon}" 
                alt="${item.title}"
                style="transform: scale(${scale});"
                >
            </div>

            <h3>${item.title}</h3>

            <p>
                ${item.description}
            </p>
        `;

        container.appendChild(card);
    });
}

/*
==================================================
CARGAR CARRUSEL
==================================================
*/

function loadCarousel(){
    const carousel=document.querySelector(".carousel");
    if(!carousel) return;

    carousel.innerHTML="";

    destinations.forEach((destination,index)=>{
        const card=document.createElement("article");
        card.className="carousel-card";
        card.dataset.index=index;

        card.innerHTML=`
            <img 
            src="assets/img/${destination.image}"
            alt="${destination.name}"
            >

            <div class="card-content">
                <h3>
                ${destination.name}
                </h3>

                <p>
                Desde $${destination.price}
                </p>
            </div>
        `;

        carousel.appendChild(card);
    });

    updateCarousel();
}

/*
==================================================
ACTUALIZAR POSICIONES DEL CARRUSEL
==================================================
*/

function updateCarousel(){
    const cards=document.querySelectorAll(".carousel-card");

    cards.forEach((card,index)=>{
        card.className="carousel-card";

        let position=index-currentDestination;

        if(position<0){
            position+=destinations.length;
        }

        if(position===0){
            card.classList.add("card-center");
        }
        else if(position===1){
            card.classList.add("card-right");
        }
        else if(position===2){
            card.classList.add("card-right-out");
        }
        else if(position===destinations.length-1){
            card.classList.add("card-left");
        }
        else if(position===destinations.length-2){
            card.classList.add("card-left-out");
        }
        else{
            card.classList.add("card-hidden");
        }
    });

    updateDestinationInfo();
    updateDots();
}

/*
==================================================
CAMBIO DESTINO
==================================================
*/

function nextDestination(){
    currentDestination++;
    if(currentDestination>=destinations.length){
        currentDestination=0;
    }
    updateCarousel();
}

function prevDestination(){
    currentDestination--;
    if(currentDestination<0){
        currentDestination=destinations.length-1;
    }
    updateCarousel();
}

/*
==================================================
INFORMACIÓN DESTINO
==================================================
*/

function updateDestinationInfo(){
    const destination=destinations[currentDestination];

    const name=document.querySelector("#destination-name");
    const description=document.querySelector("#destination-description");
    const difficulty=document.querySelector("#destination-difficulty");
    const bring=document.querySelector("#destination-bring");
    const price=document.querySelector("#destination-price");
    
    const reserveBtn=document.querySelector(".destination-info .open-modal");

    if(name) name.textContent=destination.name;
    if(description) description.textContent=destination.description;
    if(difficulty) difficulty.textContent="Dificultad: "+destination.difficulty;
    if(bring) bring.textContent="Llevar: "+destination.bring;
    if(price) price.textContent="$"+destination.price;

    if(reserveBtn) {
        reserveBtn.dataset.id = destination.id;
    }
}

/*
==================================================
PUNTOS DE PAGINACIÓN
==================================================
*/

function updateDots(){
    const dots=document.querySelectorAll(".carousel-dot");

    dots.forEach((dot,index)=>{
        dot.classList.remove("active");
        if(index===currentDestination){
            dot.classList.add("active");
        }
    });
}

function createDots(){
    const container=document.querySelector(".carousel-dots");
    if(!container)return;

    container.innerHTML="";

    destinations.forEach((_,index)=>{
        const dot=document.createElement("button");
        dot.className="carousel-dot";

        dot.addEventListener("click",()=>{
            currentDestination=index;
            updateCarousel();
        });

        container.appendChild(dot);
    });
}

/*
==================================================
CONTROLES CARRUSEL
==================================================
*/

function carouselControls(){
    const next=document.querySelector(".carousel-arrow.next");
    const prev=document.querySelector(".carousel-arrow.prev");

    if(next) next.addEventListener("click", nextDestination);
    if(prev) prev.addEventListener("click", prevDestination);
}

/*
==================================================
HEADER SCROLL
==================================================
*/

function headerScroll(){
    const header=document.querySelector(".header");
    if(!header)return;

    window.addEventListener("scroll",()=>{
        if(window.scrollY>80){
            header.classList.add("scrolled");
        }
        else{
            header.classList.remove("scrolled");
        }
    });
}

/*
==================================================
MENU MOBILE
==================================================
*/

function mobileMenu(){
    const button=document.querySelector(".menu-button");
    const navbar=document.querySelector(".navbar");
    if(!button)return;

    button.addEventListener("click",()=>{
        navbar.classList.toggle("active");
    });
}

/*
==================================================
CONFIGURACIÓN DINÁMICA DE LOGO
==================================================
*/

function applyDynamicLogo(){
    if(typeof SITE_CONFIG !== "undefined" && SITE_CONFIG.company){
        const logoImgs = document.querySelectorAll(".logo img, .footer-logo");
        logoImgs.forEach(img => {
            if(SITE_CONFIG.company.logo) img.src = SITE_CONFIG.company.logo;
        });

        const headerLogoImg = document.querySelector(".logo img");
        if(headerLogoImg && SITE_CONFIG.company.logoWidth){
            headerLogoImg.style.width = SITE_CONFIG.company.logoWidth;
        }
    }
}

/*
==================================================
INICIALIZACIÓN GENERAL
==================================================
*/

loadServices();
loadBenefits();
loadCarousel();
createDots();
carouselControls();
headerScroll();
mobileMenu();
applyDynamicLogo();

});