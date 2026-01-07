function showPage(pageId) {
  document.querySelectorAll('section').forEach(section => {
    section.classList.remove('active');
  });

  document.getElementById(pageId).classList.add('active');
}
function validarFormulario() {
  const telefono = document.getElementById("telefono").value;
  const metodo = document.getElementById("metodoPago").value;

  if (!/^[0-9]{10}$/.test(telefono)) {
    alert("El teléfono debe contener exactamente 10 dígitos");
    return false;
  }

  if (metodo === "debito" || metodo === "credito") {
    const numero = document.getElementById("numeroTarjeta").value;
    const cvv = document.getElementById("cvv").value;

    if (!/^[0-9]{16}$/.test(numero)) {
      alert("Número de tarjeta inválido");
      return false;
    }

    if (!/^[0-9]{3}$/.test(cvv)) {
      alert("CVV inválido");
      return false;
    }
  }

  alert("Solicitud enviada correctamente");
  return true;
}

function mostrarCamposTarjeta() {
  const metodo = document.getElementById("metodoPago").value;
  const tarjeta = document.getElementById("datosTarjeta");

  if (metodo === "debito" || metodo === "credito") {
    tarjeta.style.display = "block";
  } else {
    tarjeta.style.display = "none";
  }
}


