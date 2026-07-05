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