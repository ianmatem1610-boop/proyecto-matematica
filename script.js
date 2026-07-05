document.getElementById('form-credito').addEventListener('submit', function (event) {
    // Evitar que la pagina se recargue al presionar el boton
    event.preventDefault();

    //  Obtener y convertir los valores ingresados por el usuario
    const capital = parseFloat(document.getElementById('capital').value);
    const tasaAnual = parseFloat(document.getElementById('tasa').value);
    const tiempoAnios = parseFloat(document.getElementById('tiempo').value);

    // Aplicar las fórmulas de Matemática Financiera

    // Convertir porcentaje a decimal ""(ejemplo. 12% -> 0.12)""
    const i = tasaAnual / 100;

    // Calcular el Interés Simple generado  ""(I = C * i * t)""
    const interesGenerado = capital * i * tiempoAnios;

    // Calcular el Monto Total final  ""(M = C + I)"""
    const montoTotal = capital + interesGenerado;

    //  Mostrar los resultados 
    const contenedorResultado = document.getElementById('resultado');

    contenedorResultado.innerHTML = `
        <div style="background-color: #e8f8f5; border-left: 5px solid #27ae60; padding: 15px; border-radius: 4px;">
            <p style="color: #27ae60; margin: 0 0 10px 0; font-size: 18px;">¡Cálculo Exitoso!</p>
            <ul style="list-style: none; padding: 0; margin: 0;">
                <li><strong>Interés Generado:</strong> $${interesGenerado.toFixed(2)}</li>
                <li><strong>Monto Total a Pagar:</strong> $${montoTotal.toFixed(2)}</li>
            </ul>
        </div>
    `;
});

// ==========================================
// LÓGICA DEL TEST DE EVALUACIÓN
// ==========================================
document.getElementById('form-test').addEventListener('submit', function(event) {
    event.preventDefault();

    // 1. Crear un arreglo con las respuestas seleccionadas por el usuario
    // Buscamos el input de tipo radio que esté marcado (:checked) para cada pregunta
    const r1 = document.querySelector('input[name="p1"]:checked');
    const r2 = document.querySelector('input[name="p2"]:checked');
    const r3 = document.querySelector('input[name="p3"]:checked');
    const r4 = document.querySelector('input[name="p4"]:checked');
    const r5 = document.querySelector('input[name="p5"]:checked');

    // Validación: Verificar que el alumno respondió todas las preguntas
    if (!r1 || !r2 || !r3 || !r4 || !r5) {
        alert("Por favor, responde las 5 preguntas antes de calificar.");
        return;
    }

    // 2. Contar respuestas correctas
    let aciertos = 0;
    const respuestas = [r1, r2, r3, r4, r5];

    respuestas.forEach(respuesta => {
        if (respuesta.value === "correcto") {
            aciertos++;
        }
    });

    // 3. Mostrar el puntaje obtenido de forma dinámica
    const contenedorTest = document.getElementById('resultado-test');
    
    // Cambiar color de fondo dependiendo de la nota
    const colorFondo = aciertos >= 3 ? '#e8f8f5' : '#feadad';
    const colorTexto = aciertos >= 3 ? '#27ae60' : '#c0392b';

    contenedorTest.innerHTML = `
        <div style="background-color: ${colorFondo}; border-left: 5px solid ${colorTexto}; padding: 15px; border-radius: 4px;">
            <p style="color: ${colorTexto}; margin: 0; font-size: 18px;">
                <strong>Tu calificación:</strong> ${aciertos} / 5 respuestas correctas.
            </p>
        </div>
    `;
});