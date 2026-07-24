/*
==================================================
THE FAMILY TOURS
RESERVATION MODAL (ACTUALIZADO)
==================================================
*/

document.addEventListener("DOMContentLoaded",()=>{

const modal = document.querySelector("#reservation-modal");
const openButtons = document.querySelectorAll(".open-modal");
const closeButton = document.querySelector(".modal-close");
const form = document.querySelector("#reservation-form");
const peopleInput = document.querySelector("#people");
const totalElement = document.querySelector("#reservation-total");
const dateSelect = document.querySelector("#reservation-date");

// Nuevos elementos para campo condicional
const customDetailsGroup = document.querySelector("#custom-details-group");
const customDetailsInput = document.querySelector("#custom-details");

let selectedDestination = null;
const BASE_PRICE = 0;

/*
==================================================
ABRIR MODAL
==================================================
*/
function openModal(destination=null){
    selectedDestination = destination;
    
    if(modal){
        // 1. Limpiar el formulario para empezar de cero
        if(form) form.reset();
        
        // 2. Ocultar el cuadro de texto personalizado por defecto
        if(customDetailsGroup) customDetailsGroup.style.display = "none";
        if(customDetailsInput) customDetailsInput.required = false;

        // 3. Forzar el cálculo para actualizar el $0 al monto del destino
        calculateTotal(); 

        modal.classList.add("active");
        document.body.style.overflow="hidden";
    }
}

/*
==================================================
CERRAR MODAL
==================================================
*/
function closeModal(){
    if(modal){
        modal.classList.remove("active");
        document.body.style.overflow="";
    }
}

/*
==================================================
BOTONES ABIERTOS
==================================================
*/
openButtons.forEach(button=>{
    button.addEventListener("click",()=>{
        let dest = null;
        
        // Buscar el destino correspondiente según el ID asignado al botón
        if(button.dataset.id) {
            const destId = parseInt(button.dataset.id);
            dest = SITE_CONFIG.destinations.find(d => d.id === destId);
        }
        
        openModal(dest);
    });
});

/*
==================================================
CERRAR
==================================================
*/
if(closeButton){
    closeButton.addEventListener("click", closeModal);
}

if(modal){
    modal.addEventListener("click",(e)=>{
        if(e.target===modal){ closeModal(); }
    });
}

/*
==================================================
MOSTRAR CUADRO PERSONALIZADO
==================================================
*/
if(dateSelect && customDetailsGroup){
    dateSelect.addEventListener("change", (e) => {
        if(e.target.value === "Servicio para grupo privado"){
            customDetailsGroup.style.display = "flex";
            customDetailsInput.required = true;
        } else {
            customDetailsGroup.style.display = "none";
            customDetailsInput.required = false;
        }
    });
}

/*
==================================================
PRECIO AUTOMÁTICO
==================================================
*/
function calculateTotal(){
    let price = selectedDestination?.price || BASE_PRICE;
    let people = Number(peopleInput?.value) || 1;
    let total = price * people;

    if(totalElement){
        totalElement.textContent = "$"+total;
    }
    return total;
}

if(peopleInput){
    peopleInput.addEventListener("input", calculateTotal);
}

/*
==================================================
ENVIAR WHATSAPP
==================================================
*/
if(form){
    form.addEventListener("submit",(e)=>{
        e.preventDefault();

        const name = document.querySelector("#name")?.value || "";
        const date = dateSelect?.value || "";
        const people = peopleInput?.value || 1;
        const customText = customDetailsInput?.value || "";
        const total = calculateTotal();
        const destinationName = selectedDestination?.name || "Experiencia general / Personalizada";

        // Agregar detalles adicionales solo si se seleccionó grupo privado
        let extraDetails = "";
        if(date === "Servicio para grupo privado" && customText.trim() !== "") {
            extraDetails = `\n *Detalles solicitados:* ${customText}`;
        }

        const message = 
`Hola *The Family Tours* 🌴

Deseo reservar una experiencia con ustedes. Aquí están mis datos:

 *Destino:* ${destinationName}
 *Nombre:* ${name}
 *Fecha / Tipo:* ${date}
 *Cantidad de personas:* ${people} ${extraDetails}

 *Total estimado:* $${total}

Quedo a la espera de su confirmación. ¡Gracias!`;

        const phone = SITE_CONFIG.company.whatsapp;
        const url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);

        window.open(url, "_blank");
        closeModal();
    });
}

});