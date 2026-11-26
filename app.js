
const casos = [
    {
        tema: "Recepción y trazabilidad",
        pregunta: "Un camión de biomasa llega con un albarán cuyo origen no coincide con el registro de recepción. La central necesita combustible para mantener la generación. ¿Cómo actuar?",
        opciones: [
            "Aceptar la descarga y solicitar al proveedor una declaración al cierre del mes.",
            "Registrar el origen del albarán y contrastarlo con el consumo del turno.",
            "Segregar la entrega, registrar la discrepancia y verificar el origen antes de aceptarla.",
            "Aceptar la entrega bajo reserva y conciliar únicamente el peso facturado."
        ],
        correcta: 2,
        explicaciones: [
            "La declaración posterior no resuelve el riesgo de origen antes del consumo.",
            "El consumo no acredita la procedencia del combustible.",
            "Mantiene la trazabilidad y permite decidir la aceptación con evidencia verificable.",
            "Conciliar el peso no resuelve la discrepancia de procedencia."
        ]
    },
    {
        tema: "Compras y conflictos de interés",
        pregunta: "Un técnico participa en la valoración de ofertas de mantenimiento. Descubre que una empresa finalista pertenece a un familiar. Su oferta es competitiva. ¿Qué debe hacer?",
        opciones: [
            "Declarar el vínculo y apartarse de la valoración hasta que se gestione el conflicto.",
            "Continuar la valoración técnica y abstenerse únicamente de firmar la adjudicación.",
            "Solicitar una segunda oferta al proveedor y dejar constancia de la comparativa.",
            "Informar al proveedor del vínculo y mantener la valoración con criterios objetivos."
        ],
        correcta: 0,
        explicaciones: [
            "La declaración y gestión previa protegen la imparcialidad del proceso.",
            "La influencia puede producirse antes de la firma.",
            "La comparativa no elimina el conflicto personal.",
            "Informar al proveedor no sustituye la gestión interna del conflicto."
        ]
    },
    {
        tema: "Emisiones y registros",
        pregunta: "Durante un turno se detecta una lectura de emisiones anómala. El equipo vuelve a valores normales tras un ajuste. No está claro si hubo un fallo de medición. ¿Qué procede?",
        opciones: [
            "Registrar el valor normalizado y solicitar una revisión en el próximo mantenimiento.",
            "Clasificar la lectura como fallo instrumental si no se repite durante el turno.",
            "Mantener la lectura original y esperar al informe ambiental mensual para evaluarla.",
            "Conservar las lecturas, investigar la desviación y evaluar las obligaciones ambientales."
        ],
        correcta: 3,
        explicaciones: [
            "El ajuste no justifica excluir el dato original.",
            "La ausencia de recurrencia no demuestra un fallo instrumental.",
            "Esperar puede retrasar medidas o comunicaciones exigibles.",
            "Permite determinar la causa, el impacto y las actuaciones que correspondan."
        ]
    },
    {
        tema: "Seguridad industrial y consignación",
        pregunta: "Una contrata debe intervenir en una válvula del circuito de vapor. El permiso está preparado, pero falta verificar la ausencia de presión residual. ¿Qué decisión corresponde?",
        opciones: [
            "Autorizar el desmontaje si el operador confirma que la válvula está cerrada.",
            "Posponer la intervención hasta verificar la consignación y autorizar el permiso.",
            "Permitir el inicio con supervisión directa y completar la verificación durante el trabajo.",
            "Aceptar la evaluación del contratista y limitar la intervención al tiempo previsto."
        ],
        correcta: 1,
        explicaciones: [
            "Una válvula cerrada no demuestra ausencia de energía residual.",
            "La verificación previa es necesaria para controlar el riesgo de vapor y presión.",
            "La supervisión no sustituye las comprobaciones previas.",
            "La evaluación externa no acredita por sí sola la consignación efectiva."
        ]
    },
    {
        tema: "Ciberseguridad industrial",
        pregunta: "Un mantenedor solicita acceso remoto al SCADA fuera de la ventana autorizada para diagnosticar una alarma. La central sigue operativa. ¿Cómo responder?",
        opciones: [
            "Habilitar su cuenta habitual y revisar los registros cuando termine el diagnóstico.",
            "Compartir temporalmente la sesión del operador y supervisar las acciones realizadas.",
            "Tramitar un acceso excepcional autorizado, limitado y registrado según el procedimiento.",
            "Ampliar la ventana de acceso existente y comunicar el cambio al siguiente turno."
        ],
        correcta: 2,
        explicaciones: [
            "Revisar después no sustituye la autorización previa.",
            "Compartir sesiones dificulta la atribución de las acciones.",
            "Controla la excepción, los privilegios y la trazabilidad del acceso.",
            "Ampliar unilateralmente la ventana evita el control de autorización."
        ]
    },
    {
        tema: "Canal interno de información",
        pregunta: "Observas que varias lecturas de generación se han modificado sin justificación visible. Un compañero afirma que son ajustes habituales. ¿Qué actuación es más adecuada?",
        opciones: [
            "Pedir al compañero que reconstruya los cambios antes de comunicar la incidencia.",
            "Conservar los registros disponibles y comunicar los hechos por el canal habilitado.",
            "Contrastar las lecturas con otros turnos y decidir si existe intención de fraude.",
            "Restaurar los valores anteriores y comunicar la diferencia al responsable de turno."
        ],
        correcta: 1,
        explicaciones: [
            "La aclaración informal puede comprometer la conservación de evidencias.",
            "Permite una revisión confidencial sin prejuzgar ni manipular los registros.",
            "No corresponde al informante investigar por su cuenta la intención.",
            "Restaurar datos sin autorización puede alterar evidencias relevantes."
        ]
    },
    {
        tema: "Medición y liquidaciones",
        pregunta: "La energía medida por el contador no coincide con los datos usados para la liquidación mensual. Comercialización debe cerrar el periodo. ¿Qué control aplicar?",
        opciones: [
            "Conciliar ambas fuentes, documentar la diferencia y validar el dato antes del cierre.",
            "Utilizar el contador como fuente definitiva y archivar la diferencia para revisión posterior.",
            "Mantener el dato de liquidación y compensar la diferencia en el siguiente periodo.",
            "Aplicar el promedio de las dos fuentes y solicitar una revisión del equipo de medida."
        ],
        correcta: 0,
        explicaciones: [
            "La conciliación y validación permiten justificar el dato y cualquier corrección.",
            "La prioridad de una fuente no elimina la necesidad de explicar la discrepancia.",
            "La compensación sin validación puede trasladar un error a otro periodo.",
            "El promedio no acredita la energía realmente liquidable."
        ]
    },
    {
        tema: "Integridad y mejora continua",
        pregunta: "Se repiten pequeñas desviaciones en el consumo de combustible respecto a la generación. Cada turno las corrige, pero no existe análisis conjunto. ¿Qué medida es más eficaz?",
        opciones: [
            "Reforzar la revisión diaria y mantener las correcciones individuales de cada turno.",
            "Actualizar el margen interno de desviación con los datos de los últimos meses.",
            "Solicitar al proveedor una revisión de calidad y cerrar las incidencias anteriores.",
            "Analizar la recurrencia, identificar causas y verificar la eficacia de las acciones."
        ],
        correcta: 3,
        explicaciones: [
            "La revisión diaria no garantiza eliminar la causa de la recurrencia.",
            "Modificar el margen sin análisis puede normalizar una desviación real.",
            "La calidad del combustible es solo una posible causa; cerrar antes es prematuro.",
            "Integra análisis de causa, mejora continua y comprobación de eficacia."
        ]
    }
];

let actual = 0;
let puntos = 0;
let aciertos = 0;
let respondida = false;

const letras = ["A", "B", "C", "D"];

function mostrarPantalla(id) {

    document.querySelectorAll(".pantalla").forEach(pantalla => {
        pantalla.classList.remove("activa");
    });

    document.getElementById(id).classList.add("activa");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function comenzar() {

    actual = 0;
    puntos = 0;
    aciertos = 0;
    respondida = false;

    mostrarPantalla("juego");
    cargarCaso();
}

function cargarCaso() {

    respondida = false;

    const caso = casos[actual];

    document.getElementById("contador").textContent =
        `Caso ${actual + 1} de ${casos.length}`;

    document.getElementById("puntos").textContent =
        `${puntos} puntos`;

    document.getElementById("progreso").style.width =
        `${((actual + 1) / casos.length) * 100}%`;

    document.getElementById("tema").textContent =
        caso.tema;

    document.getElementById("pregunta").textContent =
        caso.pregunta;

    document.getElementById("resolucion").hidden = true;

    const contenedor = document.getElementById("opciones");

    contenedor.innerHTML = "";

    caso.opciones.forEach((opcion, indice) => {

        const boton = document.createElement("button");

        boton.className = "opcion";

        boton.innerHTML = `
            <span class="letra">${letras[indice]}</span>
            <span>${opcion}</span>
        `;

        boton.addEventListener("click", () => {
            responder(indice);
        });

        contenedor.appendChild(boton);
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function responder(indice) {

    if (respondida) return;

    respondida = true;

    const caso = casos[actual];

    const botones = document.querySelectorAll(".opcion");

    botones.forEach((boton, i) => {

        boton.disabled = true;

        if (i === caso.correcta) {
            boton.classList.add("correcta");
        }

        if (i === indice && i !== caso.correcta) {
            boton.classList.add("incorrecta");
        }
    });

    const resultado = document.getElementById("resultado");

    if (indice === caso.correcta) {

        puntos += 100;
        aciertos++;

        resultado.textContent =
            "¡Respuesta correcta! +100 puntos";

        resultado.className = "texto-correcto";

    } else {

        resultado.textContent =
            `Respuesta incorrecta. La opción correcta es la ${letras[caso.correcta]}.`;

        resultado.className = "texto-incorrecto";
    }

    document.getElementById("puntos").textContent =
        `${puntos} puntos`;

    const explicaciones =
        document.getElementById("explicaciones");

    explicaciones.innerHTML = "";

    caso.explicaciones.forEach((explicacion, i) => {

        const correcta = i === caso.correcta;

        const bloque = document.createElement("div");

        bloque.className = "explicacion";

        bloque.innerHTML = `
            <span class="${correcta ? "texto-correcto" : "texto-incorrecto"}">
                ${letras[i]}. ${correcta ? "CORRECTA" : "INCORRECTA"}
            </span>
            <br>
            ${explicacion}
        `;

        explicaciones.appendChild(bloque);
    });

    document.getElementById("siguiente").textContent =
        actual === casos.length - 1
            ? "VER RESULTADOS FINALES"
            : "SIGUIENTE CASO";

    document.getElementById("resolucion").hidden = false;

    document.getElementById("resolucion").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function avanzar() {

    if (!respondida) return;

    actual++;

    if (actual < casos.length) {
        cargarCaso();
    } else {
        finalizar();
    }
}

function finalizar() {

    mostrarPantalla("final");

    document.getElementById("notaFinal").textContent =
        `${puntos} / ${casos.length * 100}`;

    document.getElementById("aciertosFinal").textContent =
        `Has acertado ${aciertos} de ${casos.length} casos prácticos.`;

    let mensaje = "";

    if (aciertos === 8) {

        mensaje = "¡Excelente! Dominas los principios de Compliance aplicados a Biomasa Eléctrica.";

    } else if (aciertos >= 6) {

        mensaje = "¡Muy buen trabajo! Demuestras un buen conocimiento de los riesgos y controles de una central de generación eléctrica con biomasa.";

    } else if (aciertos >= 4) {

        mensaje = "Buen esfuerzo. Repasa las resoluciones para reforzar tus conocimientos sobre seguridad industrial, trazabilidad y Compliance.";

    } else {

        mensaje = "Sigue aprendiendo. Te recomendamos revisar los contenidos y volver a realizar el reto.";
    }

    document.getElementById("mensajeFinal").textContent =
        mensaje;
}
