function calcular() {
  let a = parseFloat(document.getElementById("a").value);
  let b = parseFloat(document.getElementById("b").value);
  let c = parseFloat(document.getElementById("c").value);

  let discriminante = (b*b) - (4*a*c);
  let resultado = "";

  if (discriminante < 0) {
    resultado = "No hay soluciones reales";
  } else {
    let x1 = (-b + Math.sqrt(discriminante)) / (2*a);
    let x2 = (-b - Math.sqrt(discriminante)) / (2*a);
    resultado = "Soluciones: x1 = " + x1.toFixed(2) + " , x2 = " + x2.toFixed(2);
  }

  document.getElementById("resultado").innerText = resultado;
}
