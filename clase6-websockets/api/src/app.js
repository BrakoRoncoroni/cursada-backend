const express = require('express');
const app = express();
const routes = require("./routes/index.js");
const handlebars = require("express-handlebars");
const { paths } = require("./config/config");
const multer = require("multer");
const upload = require("./config/multer");

//Importar Socket.io
const {Server} = require("socket.io");
const http = require("http");
const server = http.createServer(app);


const io = new Server(server); //Aqui dentro van a estar todos nuestros eventos de conexion que van a estar escuchando al cliente y emitiendo señales (que van a ser como rutas bidireccionales). Asi que dentro de este "io" vamos a ir creando las rutas (escuchas, eventos). Comenzamos con los eventos en la linea 53 de esta pestaña. Para entender como funciona, leer absolutamente todo lo que esta detallado.

const messages =[];

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api", routes);
///"/public" va a crear el endpoint que le dice donde se va a servir en el servidor. "express.static(paths.public)" le dice de donde va a sacar el contenido. El parametro paths.public se lo declare en "/config/config.js" como funcion pre asignada para que siempre se dirija a la carpeta "public"
app.use("/public", express.static(paths.public));
console.log("---->", paths.public);


// Como setear o configurar handblebars: Usamos app con el metodo ".engine". primero le digo como va a ser la extension de mis archivos, asi que seteo que la extension va a ser ".hbs". Despues le pasamos handlebars.engine con la siguente informacion: primero, la extension (nuevamente), y luego cual va a ser la carpeta raiz, o el index. 
app.engine("hbs",
  handlebars.engine({
    extname: ".hbs",
    defaultLayout: "main",
  })
);
app.set("view engine", "hbs");
app.set("views", paths.views);

//Bienvenida
app.get('/', (req, res) => {
  // para renderizar una vista usamos "res.render" e indicamos la ruta donde va a renderizar como primer parametro, como segundo, un objeto con los datos
  return res.render("pages/home", {})
})


app.post("/upload/single/:id", upload.single("image"), async (req, res) => {
  try {
    console.log("--->", req.file);
    res.send({ message: "Imagen subida con exito" });
  } catch (error) {
    res.send("Error en imagen: ", error)
  }
})



//Primer evento a crear, es como el "evento padre" que contiene la conexion y contiene los eventos de escucha y envia. "io.on" es la forma en la que comienzo a pasarle eventos. Se le pasan dos parametros, en este caso, en primer lugar "connection" que es una palabra reservada para cuando se conecta; y luego se le pasa la funcion a ejecutar cuando se conecta.




//Evento de conexion (Dentro de este evento van a ir todos los demas eventos que quiero crear, tanto de emision como de escucha)
io.on("connection", (socket=>{ 
  console.log(`Usuario ID: ${socket.id} conectado!`)

  //Evento de escucha de mensaje
  socket.on("userConnect", (data) => {
    console.log("---->", data);
    let message = {
      id: socket.id,
      info: "connection",
      name: data.user,
      message: `Usuario: ${data.user} - id ${data.id} se ha conectado.`
    }
    messages.push(message);
    io.emit("serverUserMessage", messages); //io.emit para emitir un evento a TODOS los clientes conectados. Le paso el nombre del evento y la informacion que quiero enviarle a todos los clientes conectados.
  });


          //Evento de descoenxion
  //para un evento de desconexion, voy a crear el evento DENTRO del mismo connection porque voy a usar el socket. No es lo mismo "io" que "socket". "io" es el servidor, y "socket" es el cliente. Asi que para escuchar la desconexion de un cliente, necesito usar el socket que es el que representa al cliente.
  socket.on("disconnect", (data)=>{
    console.log("--->", data);
    console.log(`Usuario ID: ${socket.id} desconectado!`)
  });



}));


module.exports = server;