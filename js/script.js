
$(document).ready(function(){
    AOS.init();

    $('#Select').select2({
        placeholder: "Seleccione el servicio..."
    })
    $('#hour').select2({
        placeholder: "Seleccione la hora..."
    })
});

const horariosOcupados = {
  "2026-04-15": ["10:00", "14:00"],
  "2026-04-16": ["09:00"]
}; 
let mañana = new Date();
mañana.setDate(mañana.getDate() + 1);

flatpickr("#date", {
    minDate: mañana,
    dateFormat: "d-m-y",
    onChange: function(dateStr){
        
        let select = document.getElementById("hour");
        select.innerHTML = "";

        let horas = ["09:00", "10:00", "11:00", "14:00", "15:00"];
        let ocupados = horariosOcupados[dateStr] || [];

        horas.forEach(hora => {
            let option = document.createElement("option");
            option.value = hora;
            option.textContent = hora;

            if (ocupados.includes(hora)){
                option.disabled = true;
                option.textContent += " (Ocupado)";
            }

            select.appendChild(option);
        })
    }
});

let citas = [];

function saveDate(event){
    event.preventDefault();
    let fecha = document.getElementById("date").value;
    let hora = document.getElementById("hour").value;
    let patient = document.getElementById("patient").value
    let email = document.getElementById("email").value
    let select = document.getElementById("Select");
    let servicioTexto = select.options[select.selectedIndex].text;

    if (fecha === "" || hora === "" || patient === "" || email === ""){
        Swal.fire({
            icon: 'error',
            title: 'Campos vacíos',
            text: 'Por favor completar todos los campos'
        })
        return;
    }

    let existe = citas.some(c => c.fecha === fecha && c.hora === hora);

    if (existe) {
        Swal.fire({
            icon: 'error',
            title: 'Horario ocupado',
            text: 'Esta cita ya está registrada'
        });
        return;
    }
    
    let cita = {
        id: Date.now(),
        fecha: fecha,
        hora: hora,
        paciente: patient,
        servicio: servicioTexto
    };

    document.getElementById("date").value = "";
    document.getElementById("hour").value = "";
    document.getElementById("patient").value = "";
    document.getElementById("email").value = "";

    citas.push(cita);
    mostrarCitas();
}

function mostrarCitas (){
    let lista = document.getElementById("listaCitas");
    lista.innerHTML = "";

    citas.forEach((cita) => {
        let item = document.createElement("li");

        item.innerHTML = `
            <div class="card mb-3 shadow-sm" data-aos="fade-up">
                <div class="card-body">
                <h5 class="card-title text-primary">${cita.paciente}</h5>
                
                <p class="card-text">
                    📅 <strong>Fecha:</strong> ${cita.fecha} <br>
                    ⏰ <strong>Hora:</strong> ${cita.hora} <br>
                    🏥 <strong>Servicio:</strong> ${cita.servicio}
                </p>

                <button onclick="eliminarCita(${cita.id})" 
                    class="btn btn-danger btn-sm">
                    Eliminar
                </button>
                </div>
            </div>
        `;
        lista.appendChild(item);
    })
}

function eliminarCita(id) {
    citas = citas.filter(cita => cita.id !== id);
    mostrarCitas();
}