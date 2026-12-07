const nombreInput = document.querySelector("#nombre");
const CanchaSelect = document.querySelector("#cancha");
const horaInicioSelect = document.querySelector("#horaInicio");
const horaFinSelect = document.querySelector("#horaFin");
const btnSubmit = document.getElementById("btnSubmit");
const form = document.getElementById("form-reserva");

const msjError = document.querySelector("#msj-error");
const msjExito = document.querySelector(".msj-exito");
const msjNoReservas = document.querySelector(".noReservas");
const listaReservas = document.querySelector(".lista-reservas");

const PRECIO_HORA = 12000;
let reservas = [];

class Reserva {
  constructor(nombre, cancha, horaInicio, horaFin, precio) {
    this.id = Date.now();
    this.nombre = nombre;
    this.cancha = cancha;
    this.horaInicio = horaInicio;
    this.horaFin = horaFin;
    this.precio = precio;
  }
  aplicarDescuento = () =>
    (this.precio = this.precio - (this.precio * 10) / 100);
}

const calcularPrecio = (horaInicio, horaFin) => {
  return (horaFin - horaInicio) * PRECIO_HORA;
};

const mostrarError = (mensaje) => {
  msjError.classList.remove("active");
  msjError.textContent = mensaje;
  msjError.classList.add("active");
};

const mostrarExito = (mensaje) => {
  msjExito.classList.remove("active");
  msjExito.textContent = mensaje;
  msjExito.classList.add("active");
};

const validarFormulario = (nombre, cancha, horaInicio, horaFin) => {
  if (nombre === "" || isNaN(cancha) || isNaN(horaInicio) || isNaN(horaFin)) {
    return "todos los campos son obligatorios jeje";
  }
  if (horaInicio >= horaFin) {
    return "la hora de inicio debe ser menor a la hora de finalización";
  }
  return "";
};

const validarReserva = (cancha, horaInicio, horaFin) => {
  return reservas.some(
    (reserva) =>
      reserva.cancha === cancha &&
      horaInicio < reserva.horaFin &&
      horaFin > reserva.horaInicio,
  );
};
const mostrarReservas = () => {
  listaReservas.innerHTML = "";

  msjNoReservas.classList.toggle("active", reservas.length === 0);

  reservas.forEach((reserva) => {
    const li = document.createElement("li");
    li.className = "reserva-card";
    li.innerHTML = `
    <div class="reserva-info">
      <p><strong>Nombre:</strong> ${reserva.nombre}</p>
      <p><strong>Cancha:</strong> ${reserva.cancha}</p>
      <p><strong>Horario:</strong> ${reserva.horaInicio}:00 a ${reserva.horaFin}:00</p>
      <p><strong>Precio:</strong> $${reserva.precio}</p>
    </div>
    <button type="button" class="btn-eliminar" data-id="${reserva.id}">Eliminar</button>
  `;
    listaReservas.appendChild(li);
  });
};

// evento
btnSubmit.addEventListener("click", (e) => {
  e.preventDefault();
  const nombre = nombreInput.value.trim();
  const cancha = parseInt(CanchaSelect.value);
  const horaInicio = parseInt(horaInicioSelect.value);
  const horaFin = parseInt(horaFinSelect.value);
  const error = validarFormulario(nombre, cancha, horaInicio, horaFin);
  if (error) {
    mostrarError(error);
    return;
  }
  if (validarReserva(cancha, horaInicio, horaFin)) {
    mostrarError("La cancha ya está reservada en ese horario");
    return;
  }

  const precio = calcularPrecio(horaInicio, horaFin);
  const nuevaReserva = new Reserva(nombre, cancha, horaInicio, horaFin, precio);

  if (horaFin - horaInicio >= 3) {
    nuevaReserva.aplicarDescuento();
  }
  reservas.push(nuevaReserva);
  mostrarReservas();
  form.reset();
  mostrarExito("Reserva realizada con éxito");
});

listaReservas.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-eliminar");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  reservas = reservas.filter((reserva) => reserva.id !== id);
  mostrarReservas();
});

mostrarReservas();
