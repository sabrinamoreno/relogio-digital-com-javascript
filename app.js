function atualizarRelogio() {
  const agora = new Date();

  // Horas, minutos e segundos
  let horas = agora.getHours().toString().padStart(2, "0");
  let minutos = agora.getMinutes().toString().padStart(2, "0");
  let segundos = agora.getSeconds().toString().padStart(2, "0");
 
  document.getElementById("clock").textContent = `${horas}:${minutos}:${segundos}`;

  const diasSemana = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", 
                      "Quinta-feira", "Sexta-feira", "Sábado"];
  let diaSemana = diasSemana[agora.getDay()];
  let dia = agora.getDate().toString().padStart(2, "0");
  let mes = (agora.getMonth() + 1).toString().padStart(2, "0"); 
  let ano = agora.getFullYear();


  document.getElementById("date").textContent = `${diaSemana}, ${dia}/${mes}/${ano}`;
}


setInterval(atualizarRelogio, 1000);

atualizarRelogio();
