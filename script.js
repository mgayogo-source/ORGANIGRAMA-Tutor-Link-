// ====== Datos: edita aquí los textos de cada etapa ======
const etapas = [
  {
    nombre: "Desarrollo y prueba",
    titulo: "1. Desarrollo y prueba de la plataforma",
    que: "Se programan la web y la app: búsqueda, perfiles, calendario, reservas, chat con filtro anti-fuga, aula virtual y pagos. Se hace antes de abrir y después se va mejorando.",
    recursos: "Equipo técnico (Héctor Crespo, Alejandro Gil y Daniel), ordenadores, herramientas de programación y un servidor en la nube.",
    tiempo: "Antes del lanzamiento. Después, mejoras continuas."
  },
  {
    nombre: "Verificar profesores",
    titulo: "2. Alta y verificación de profesores",
    que: "El profesor se registra y sube su identidad y su titulación. Manuel Gayo las revisa a mano. Si hace falta, el profesor da una clase de prueba. Después acepta las normas y se publica su perfil.",
    recursos: "Responsable de Confianza y Usuarios (Manuel Gayo) y herramienta de administración de la plataforma.",
    tiempo: "1 a 2 días por profesor (estimación)."
  },
  {
    nombre: "Buscar y reservar",
    titulo: "3. Búsqueda y reserva",
    que: "El alumno filtra por asignatura, nivel, precio y disponibilidad. Escribe al profesor por el chat, que bloquea teléfonos y correos, y reserva en el calendario.",
    recursos: "Web y app, base de datos y filtro del chat.",
    tiempo: "Pocos minutos. Es automático."
  },
  {
    nombre: "Pagar",
    titulo: "4. Pago",
    que: "El alumno paga dentro de la plataforma. La pasarela de pagos retiene el dinero hasta que se da la clase.",
    recursos: "Pasarela de pagos (Stripe Connect).",
    tiempo: "Unos segundos."
  },
  {
    nombre: "Dar la clase",
    titulo: "5. Clase",
    que: "La clase es presencial, en un punto acordado en Salamanca, o en línea, en el aula virtual con videollamada a 720p.",
    recursos: "Servicio de videollamada (Daily), conexión a internet de alumno y profesor, o lugar acordado si es presencial.",
    tiempo: "1 hora de media. El precio de referencia es por hora."
  },
  {
    nombre: "Liquidar y valorar",
    titulo: "6. Cierre y liquidación",
    que: "Al terminar se confirma la clase, se descuenta la comisión (12 %) y se envía el resto al profesor. El alumno valora la clase. Las incidencias se resuelven en menos de 24 horas.",
    recursos: "Pasarela de pagos, Finanzas (Carlos Fraile) y atención a usuarios.",
    tiempo: "Automático al acabar. El ingreso en el banco depende de la pasarela (por confirmar)."
  }
];

// ====== Código: no hace falta tocarlo ======
const diagrama = document.getElementById("diagrama");
const ficha = document.getElementById("ficha");

function mostrar(i) {
  const e = etapas[i];
  ficha.innerHTML =
    "<h2></h2><dl>" +
    "<div><dt>Qué ocurre</dt><dd></dd></div>" +
    "<div><dt>Recursos necesarios</dt><dd></dd></div>" +
    "<div><dt>Tiempo aproximado</dt><dd></dd></div></dl>";
  ficha.querySelector("h2").textContent = e.titulo;
  const dd = ficha.querySelectorAll("dd");
  dd[0].textContent = e.que;
  dd[1].textContent = e.recursos;
  dd[2].textContent = e.tiempo;
  diagrama.querySelectorAll(".paso").forEach((b, n) => b.setAttribute("aria-pressed", n === i));
}

etapas.forEach((e, i) => {
  const li = document.createElement("li");
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "paso";
  boton.innerHTML = '<span class="num">Etapa ' + (i + 1) + "</span>";
  boton.append(e.nombre);
  boton.addEventListener("click", () => mostrar(i));
  li.appendChild(boton);
  const flecha = document.createElement("span");
  flecha.className = "flecha";
  flecha.setAttribute("aria-hidden", "true");
  flecha.textContent = "→";
  li.appendChild(flecha);
  diagrama.appendChild(li);
});

mostrar(0);
