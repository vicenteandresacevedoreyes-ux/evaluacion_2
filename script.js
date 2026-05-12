document.addEventListener("DOMContentLoaded", () => {
    
    // Capturamos el botón y asignamos el evento click
    const btnCalcular = document.getElementById("btnCalcular");
    
    btnCalcular.addEventListener("click", (e) => {
        e.preventDefault(); // Evita que el formulario recargue la página si está dentro de una etiqueta <form>

        // 1. Preparar áreas de mensajes
        const areaErrores = document.getElementById("areaErrores");
        const areaResultado = document.getElementById("areaResultado");
        
        // Limpiamos mensajes anteriores
        areaErrores.innerHTML = "";
        areaResultado.innerHTML = "";
        areaErrores.style.display = "none";
        areaResultado.style.display = "none";

        let errores = [];
        let sumaPesos = 0;
        let puntajeTotal = 0;

        // 2. Validar campos de texto principales
        const cliente = document.getElementById("cliente").value.trim();
        const sucursal = document.getElementById("sucursal").value.trim();

        if (cliente === "") {
            errores.push("El nombre del cliente es obligatorio."); // [cite: 27]
        }
        if (sucursal === "") {
            errores.push("La sucursal visitada es obligatoria."); // [cite: 27]
        }

        // 3. Iterar sobre las 5 filas de aspectos para validar y calcular
        for (let i = 1; i <= 5; i++) {
            const aspecto = document.getElementById(`aspecto${i}`).value.trim();
            const calif = Number(document.getElementById(`calif${i}`).value); // 
            const peso = Number(document.getElementById(`peso${i}`).value);

            // Validar que el nombre del aspecto no esté vacío
            if (aspecto === "") {
                errores.push(`El nombre del aspecto ${i} no puede estar vacío.`); // [cite: 28]
            }

            // Validar calificación (debe estar entre 1 y 5)
            if (isNaN(calif) || calif < 1 || calif > 5) {
                errores.push(`La calificación del aspecto ${i} debe estar entre 1 y 5.`); // [cite: 29]
            }

            // Validar peso (debe estar entre 0 y 100)
            if (isNaN(peso) || peso < 0 || peso > 100) {
                errores.push(`El peso del aspecto ${i} debe estar entre 0 y 100.`); // [cite: 30]
            } else {
                sumaPesos += peso;
            }

            // Si los números son válidos, sumamos a la fórmula de satisfacción
            if (calif >= 1 && calif <= 5 && peso >= 0 && peso <= 100) {
                puntajeTotal += (calif * peso) / 100; // [cite: 35]
            }
        }

        // 4. Validar suma total de pesos
        if (sumaPesos !== 100) {
            errores.push(`Los pesos deben sumar 100% (actual: ${sumaPesos}%).`); // [cite: 31]
        }

        // 5. Mostrar resultados o errores
        if (errores.length > 0) {
            mostrarErrores(errores, areaErrores); // [cite: 32]
        } else {
            mostrarResultado(puntajeTotal, areaResultado);
        }
    });

    // Función propia para renderizar errores en el DOM [cite: 48]
    function mostrarErrores(listaErrores, contenedor) {
        contenedor.style.display = "block";
        contenedor.className = "error-box"; // Clase CSS para darle estilo rojizo
        
        let html = "<strong>Corrige los siguientes errores:</strong><ul>";
        listaErrores.forEach(error => {
            html += `<li>${error}</li>`;
        });
        html += "</ul>";
        
        contenedor.innerHTML = html;
    }

    // Función propia para calcular categoría y mostrar el resultado final [cite: 48]
    function mostrarResultado(puntaje, contenedor) {
        contenedor.style.display = "block";
        const puntajeFormateado = puntaje.toFixed(2); // Formatear a 2 decimales [cite: 36]
        
        let categoria = "";
        let colorFondo = "";

        // Categorización [cite: 37]
        if (puntaje >= 4.5 && puntaje <= 5.0) {
            categoria = "Cliente Promotor";
            colorFondo = "#28a745"; // Verde [cite: 41]
        } else if (puntaje >= 3.5 && puntaje < 4.5) { 
            categoria = "Cliente Satisfecho";
            colorFondo = "#007bff"; // Azul [cite: 41]
        } else if (puntaje >= 2.5 && puntaje < 3.5) {
            categoria = "Cliente Neutral";
            colorFondo = "#fd7e14"; // Naranjo [cite: 41]
        } else {
            categoria = "Cliente Detractor";
            colorFondo = "#dc3545"; // Rojo [cite: 41]
        }

        contenedor.innerHTML = `<strong>Puntaje Final: ${puntajeFormateado}</strong><br>Categoría: ${categoria}`;
        
        // Aplicar estilos visuales requeridos al contenedor de resultado
        contenedor.style.backgroundColor = colorFondo;
        contenedor.style.color = "white";
        contenedor.style.padding = "15px";
        contenedor.style.borderRadius = "8px";
        contenedor.style.textAlign = "center";
        contenedor.style.marginTop = "20px";
    }
});
