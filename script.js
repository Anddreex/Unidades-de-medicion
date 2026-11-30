let volumen, a_metros_cuadrados, a_metros_lineales, a_toneladas, a_kilos;

function calcular() {
  const largo = parseFloat(document.getElementById('largo').value);
  const ancho = parseFloat(document.getElementById('ancho').value);
  const alto = parseFloat(document.getElementById('alto').value);
  const unidad = document.getElementById('unidad').value;
  const ml_input = parseFloat(document.getElementById('ml').value);

  let resultado = '';

  if (!isNaN(largo) && !isNaN(ancho) && !isNaN(alto)) {
    // Calcular desde largo/ancho/alto
    const volumen = largo * ancho * alto;
    const a_metros_cuadrados = volumen * 2.49;
    const a_metros_lineales = volumen * 14.4362;
    const a_toneladas = volumen * 0.48484;
    const a_kilos = a_toneladas * 1000;

    resultado += `
      <h3>Unidad de conservación: ${unidad}</h3>
      <table class="tabla-resultados">
        <tr><td>Volumen</td><td>${volumen.toFixed(4)} m³</td></tr>
        <tr><td>Metros lineales</td><td>${a_metros_lineales.toFixed(4)} m</td></tr>
        <tr><td>Metros cuadrados</td><td>${a_metros_cuadrados.toFixed(4)} m²</td></tr>
        <tr><td>Toneladas</td><td>${a_toneladas.toFixed(4)} t</td></tr>
        <tr><td>Kilos</td><td>${a_kilos.toFixed(2)} kg</td></tr>
      </table>
    `;

    // Calcular folios según unidad
    let folios_ml = 0, folios_m3 = 0, titulo = '';

    if (unidad === "legajo") {
      folios_ml = a_metros_lineales * 9450;
      folios_m3 = volumen * 132300;
      titulo = "Legajo";
    } else if (unidad === "carpeta") {
      folios_ml = a_metros_lineales * 9000;
      folios_m3 = volumen * 126000;
      titulo = "Carpeta";
    } else if (unidad === "Caja") {
      folios_ml = a_metros_lineales * 6300;
      folios_m3 = volumen * 88200;
      titulo = "Caja";
    } else if (unidad === "otros") {
      folios_ml = a_metros_lineales * 8700;
      folios_m3 = volumen * 96000;
      titulo = "Otros";
    }

    resultado += `
      <h4>Promedio de folios (${titulo})</h4>
      <table class="tabla-resultados">
        <tr><td>Por metro lineal</td><td>${folios_ml.toFixed(0)} folios</td></tr>
        <tr><td>Por metro cúbico</td><td>${folios_m3.toFixed(0)} folios</td></tr>
      </table>
    `;

  } else if (!isNaN(ml_input)) {
    // Calcular desde metros lineales
    const ml = ml_input;
    const m2 = ml * 0.172413;
    const m3 = ml * 0.06927;
    const toneladas = ml * 0.0336;
    const kilos = toneladas * 1000;

    resultado += `
      <h3>Unidad de conservación: ${unidad}</h3>
      <table class="tabla-resultados">
        <tr><td>Metros lineales ingresados</td><td>${ml.toFixed(4)} m</td></tr>
        <tr><td>Metros cuadrados (ml × 0.172413)</td><td>${m2.toFixed(4)} m²</td></tr>
        <tr><td>Metros cúbicos (ml × 0.06927)</td><td>${m3.toFixed(4)} m³</td></tr>
        <tr><td>Toneladas (ml × 0.0336)</td><td>${toneladas.toFixed(4)} t</td></tr>
        <tr><td>Kilos (toneladas × 1000)</td><td>${kilos.toFixed(2)} kg</td></tr>
      </table>
    `;

    let folios_ml = 0, folios_m3 = 0, titulo = '';

    if (unidad === "legajo") {
      folios_ml = ml * 9450;
      folios_m3 = m3 * 132300;
      titulo = "Legajo";
    } else if (unidad === "carpeta") {
      folios_ml = ml * 9000;
      folios_m3 = m3 * 126000;
      titulo = "Carpeta";
    } else if (unidad === "Caja") {
      folios_ml = ml * 6300;
      folios_m3 = m3 * 88200;
      titulo = "Caja";
    } else if (unidad === "otros") {
      folios_ml = ml * 8700;
      folios_m3 = m3 * 96000;
      titulo = "Otros";
    }

    resultado += `
      <h4>Promedio de folios (${titulo})</h4>
      <table class="tabla-resultados">
        <tr><td>Por metro lineal</td><td>${folios_ml.toFixed(0)} folios</td></tr>
        <tr><td>Por metro cúbico</td><td>${folios_m3.toFixed(0)} folios</td></tr>
      </table>
    `;
  } else {
    resultado = "Por favor completa los campos con números válidos.";
  }

  document.getElementById('resultado').innerHTML = resultado;
}

function obtenerTablaFolios(unidad, ml, volumen) {
  let folios_ml = 0, folios_m3 = 0, titulo = '';

  if (unidad === "legajo") {
    folios_ml = ml * 9450;
    folios_m3 = volumen * 132300;
    titulo = "Legajo";
  } else if (unidad === "carpeta") {
    folios_ml = ml * 9000;
    folios_m3 = volumen * 126000;
    titulo = "Carpeta";
  } else if (unidad === "Caja") {
    folios_ml = ml * 6300;
    folios_m3 = volumen * 88200;
    titulo = "Caja";
  } else if (unidad === "otros") {
    folios_ml = ml * 8700;
    folios_m3 = volumen * 96000;
    titulo = "Otros";
  }

  return `
    <h4>Promedio de folios (${titulo})</h4>
    <table class="tabla-resultados">
      <tr><td>Por metro lineal</td><td>${folios_ml.toFixed(0)} folios</td></tr>
      <tr><td>Por metro cúbico</td><td>${folios_m3.toFixed(0)} folios</td></tr>
    </table>
  `;
}

function obtenerTablaFoliosSoloLineales(unidad, ml) {
  let folios_ml = 0, titulo = '';

  if (unidad === "legajo") {
    folios_ml = ml * 9450;
    titulo = "Legajo";
  } else if (unidad === "carpeta") {
    folios_ml = ml * 9000;
    titulo = "Carpeta";
  } else if (unidad === "Caja") {
    folios_ml = ml * 6300;
    titulo = "Caja";
  } else if (unidad === "otros") {
    folios_ml = ml * 8700;
    titulo = "Otros";
  }
else if (!isNaN(ml_input)) {
  // Calcular desde metros lineales
  const ml = ml_input;
  const m2 = ml * 0.172413;
  const m3 = ml * 0.06927;
  const toneladas = ml * 0.0336;
  const kilos = toneladas * 1000;

  resultado += `
    <h3>Unidad de conservación: ${unidad}</h3>
    <table class="tabla-resultados">
      <tr><td>Metros lineales ingresados</td><td>${ml.toFixed(4)} m</td></tr>
      <tr><td>Metros cuadrados (ml × 0.172413)</td><td>${m2.toFixed(4)} m²</td></tr>
      <tr><td>Metros cúbicos (ml × 0.06927)</td><td>${m3.toFixed(4)} m³</td></tr>
      <tr><td>Toneladas (ml × 0.0336)</td><td>${toneladas.toFixed(4)} t</td></tr>
      <tr><td>Kilos (toneladas × 1000)</td><td>${kilos.toFixed(2)} kg</td></tr>
    </table>
  `;

  // Calcular folios según unidad
  let folios_ml = 0, folios_m3 = 0, titulo = '';

  if (unidad === "legajo") {
    folios_ml = ml * 9450;
    folios_m3 = m3 * 132300;
    titulo = "Legajo";
  } else if (unidad === "carpeta") {
    folios_ml = ml * 9000;
    folios_m3 = m3 * 126000;
    titulo = "Carpeta";
  } else if (unidad === "Caja") {
    folios_ml = ml * 6300;
    folios_m3 = m3 * 88200;
    titulo = "Caja";
  } else if (unidad === "otros") {
    folios_ml = ml * 8700;
    folios_m3 = m3 * 96000;
    titulo = "Otros";
  }

  resultado += `
    <h4>Promedio de folios (${titulo})</h4>
    <table class="tabla-resultados">
      <tr><td>Por metro lineal</td><td>${folios_ml.toFixed(0)} folios</td></tr>
      <tr><td>Por metro cúbico</td><td>${folios_m3.toFixed(0)} folios</td></tr>
    </table>
  `;
}
    
}


function generarTablaFolios(folios_ml, folios_m3, tipo) {
  return `
    <h4>Promedio de folios (${tipo})</h4>
    <table class="tabla-resultados">
      <tr><td>Por metro lineal</td><td>${folios_ml.toFixed(0)} folios</td></tr>
      <tr><td>Por metro cúbico</td><td>${folios_m3.toFixed(0)} folios</td></tr>
    </table>
  `;
}

function exportarExcel() {
  const unidad = document.getElementById('unidad').value;
  const largo = parseFloat(document.getElementById('largo').value);
  const ancho = parseFloat(document.getElementById('ancho').value);
  const alto = parseFloat(document.getElementById('alto').value);
  const ml_input = parseFloat(document.getElementById('ml').value);

  const datos = [
    ["Unidad de conservación", unidad]
  ];

  if (!isNaN(largo) && !isNaN(ancho) && !isNaN(alto)) {
    // Calcular desde largo/ancho/alto
    const volumen = largo * ancho * alto;
    const a_metros_cuadrados = volumen * 2.49;
    const a_metros_lineales = volumen * 14.4362;
    const a_toneladas = volumen * 0.48484;
    const a_kilos = a_toneladas * 1000;

    datos.push(["Volumen (m³)", volumen.toFixed(4)]);
    datos.push(["Metros cuadrados", a_metros_cuadrados.toFixed(4)]);
    datos.push(["Metros lineales", a_metros_lineales.toFixed(4)]);
    datos.push(["Toneladas", a_toneladas.toFixed(4)]);
    datos.push(["Kilos", a_kilos.toFixed(2)]);

    // Folios según unidad
    if (unidad === "legajo") {
      datos.push(["Promedio folios por metro lineal", (a_metros_lineales * 9450).toFixed(0)]);
      datos.push(["Promedio folios por metro cúbico", (volumen * 132300).toFixed(0)]);
    } else if (unidad === "carpeta") {
      datos.push(["Promedio folios por metro lineal", (a_metros_lineales * 9000).toFixed(0)]);
      datos.push(["Promedio folios por metro cúbico", (volumen * 126000).toFixed(0)]);
    } else if (unidad === "Caja") {
      datos.push(["Promedio folios por metro lineal", (a_metros_lineales * 6300).toFixed(0)]);
      datos.push(["Promedio folios por metro cúbico", (volumen * 88200).toFixed(0)]);
    } else if (unidad === "otros") {
      datos.push(["Promedio folios por metro lineal", (a_metros_lineales * 8700).toFixed(0)]);
      datos.push(["Promedio folios por metro cúbico", (volumen * 96000).toFixed(0)]);
    }

  } else if (!isNaN(ml_input)) {
    // Calcular desde metros lineales
    const m2 = ml_input * 0.172413;
    const m3 = ml_input * 0.06927;
    const toneladas = ml_input * 0.0336;
    const kilos = toneladas * 1000;

    datos.push(["Metros lineales ingresados", ml_input.toFixed(4)]);
    datos.push(["Metros cuadrados", m2.toFixed(4)]);
    datos.push(["Metros cúbicos", m3.toFixed(4)]);
    datos.push(["Toneladas", toneladas.toFixed(4)]);
    datos.push(["Kilos", kilos.toFixed(2)]);

    if (unidad === "legajo") {
      datos.push(["Promedio folios por metro lineal", (ml_input * 9450).toFixed(0)]);
      datos.push(["Promedio folios por metro cúbico", (m3 * 132300).toFixed(0)]);
    } else if (unidad === "carpeta") {
      datos.push(["Promedio folios por metro lineal", (ml_input * 9000).toFixed(0)]);
      datos.push(["Promedio folios por metro cúbico", (m3 * 126000).toFixed(0)]);
    } else if (unidad === "Caja") {
      datos.push(["Promedio folios por metro lineal", (ml_input * 6300).toFixed(0)]);
      datos.push(["Promedio folios por metro cúbico", (m3 * 88200).toFixed(0)]);
    } else if (unidad === "otros") {
      datos.push(["Promedio folios por metro lineal", (ml_input * 8700).toFixed(0)]);
      datos.push(["Promedio folios por metro cúbico", (m3 * 96000).toFixed(0)]);
    }
  } else {
    alert("Por favor completa los campos con números válidos antes de exportar.");
    return;
  }

  // Crear la hoja de Excel
  const ws = XLSX.utils.aoa_to_sheet(datos);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Calculo");

  // Guardar archivo
  XLSX.writeFile(wb, "calculo.xlsx");
}

// hasta aqui todo va bien 
