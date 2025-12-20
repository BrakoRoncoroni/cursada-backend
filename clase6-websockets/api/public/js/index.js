//##############  ¡¡CLIENTE!! #############

//Consologueo para verificar que este index.js se esta conectando correctamente. SOLO LO VOY A VER EN LA CONSOLA DEL NAVEGADOR. Esto es asi, porque este index.js se esta ejecutando en el cliente (navegador) y no en el servidor (node). Node trabaja para el backend, y este index.js trabaja para el frontend (cliente). Te amo copilot <3. 
console.log("Cliente Conectado");

//Capturar elementos del HTML, en este caso, usuarios y mensajes del chat
const userName = document.querySelector(".userName");
const chatMessage = document.querySelector(".ChatMessage");
var uuid = "";

//Conexion al servidor Socket.IO
const socket = io();

 //----------Vamos a conectarnos entre el Servidor y el Cliente---------//

 //EVENTOS DE EMISION
Swal.fire({
  title: "Ingrese su información",
  html: `
        <input type="text" id="swal-input-name" class="swal2-input" placeholder="Nombre">
        <input type="text" id="swal-input-id" class="swal2-input" placeholder="ID">
      `,
  focusConfirm: false,
  showCancelButton: true,
  confirmButtonText: "Ingresar",
  preConfirm: () => {
    const name = Swal.getPopup().querySelector("#swal-input-name").value;
    const id = Swal.getPopup().querySelector("#swal-input-id").value;
    if (!name || !id) {
      Swal.showValidationMessage(`Por favor ingrese ambos campos`);
    }
    return { name: name, id: id };
  },
}).then((result) => {
  console.log("---->", result);
  const { name, id } = result.value;
  uuid = id;
  if (result.isConfirmed) {
    userName.textContent = name;
    socket.emit(`userConnect`, { user: name, id }); //socket.emit para emitir un evento al servidor. Le paso el nombre del evento y el objeto con la informacion que quiero enviarle al servidor.
  }
});




 //EVENTOS DE ESCUCHA
