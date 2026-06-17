const url = "http://www.raydelto.org/agenda.php";

const listaContactos = document.getElementById("listaContactos");
const formContacto = document.getElementById("formContacto");

// Obtener contactos
async function cargarContactos() {

    try {

        const respuesta = await fetch(url);
        const contactos = await respuesta.json();

        listaContactos.innerHTML = "";

        contactos.forEach(contacto => {

            listaContactos.innerHTML += `
                <tr>
                    <td>${contacto.nombre}</td>
                    <td>${contacto.apellido}</td>
                    <td>${contacto.telefono}</td>
                </tr>
            `;
        });

    } catch (error) {

        console.error("Error al cargar contactos:", error);

    }
}

// Guardar contacto
formContacto.addEventListener("submit", async function(e){

    e.preventDefault();

    const contacto = {
        nombre: document.getElementById("nombre").value,
        apellido: document.getElementById("apellido").value,
        telefono: document.getElementById("telefono").value
    };

    try {

        const respuesta = await fetch(url, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(contacto)

        });

        if(respuesta.ok){

            alert("Contacto agregado correctamente");

            formContacto.reset();

            cargarContactos();
        }

    } catch (error) {

        console.error("Error al guardar:", error);

    }

});

// Cargar contactos al iniciar
cargarContactos();