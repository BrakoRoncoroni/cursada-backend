const express = require('express')
const app = express();
const routes = require("./routes/index.js");
const handlebars = require("express-handlebars");
const { paths } = require("./config/config");

const multer = require("multer");
//configuracion Multer


app.use(express.json());
app.use(express.urlencoded({ extended: true }));  
app.use("/api", routes);
///"/public" va a crear el endpoint que le dice donde se va a servir en el servidor. "express.static(paths.public)" le dice de donde va a sacar el contenido. El parametro paths.public se lo declare en "/config/config.js" como funcion pre asignada para que siempre se dirija a la carpeta "public"
app.use("/public", express.static(paths.public));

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


// //login sin motor de plantillas (handlebars)
// app.get('/login', (req, res)=>{

//   try {
//     const html = `
//       <form action="/api/login" method="post">
//         <label for="username">Usuario:</label>
//         <input type="text" id="username" name="username" required>  
//         <label for="password">Contraseña:</label>
//         <input type="password" id="password" name="password" required>
//         <button type="submit">Iniciar Sesión</button>
//       </form>
//     `;
//     const styles = `
//       <style>
//         form {
//           display: flex;
//           flex-direction: column;
//           width: 300px;
//           margin: 0 auto;
//         } 
//         label, input, button {
//           margin-bottom: 10px;
//         }
//       </style>
//     `;
//     res.send(styles + html);

//   } catch (error) {
//       res.status(500).json({ message: "Error al cargar el formulario de login" })
//   }
// })             


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "api/uploads/"); //carpeta donde se van a guardar las imagenes subidas
  },
  //configuracion para que el nombre de las imagenes sea simple: 
    filename: (req, file, cb) => {
      const originalName = `img-${req.params.id}-${file.originalname}`;
      req.query.filename = originalName;
      cb(null, originalName);
  } 
});

const upload = multer({ storage: storage }); //esta es la constante mas importante porque es la palabra que voy a usar para subir archivos

//upload.single es para una imagen; upload.array es para varias imagenes. 

//Ruta para upload
app.post("/upload/single/:id", upload.single("image"), async (req, res) => {
  try {
    console.log(req.file)
    res.status(200).send("Archivo subido con exito");
  } catch (error) {
    console.error("Error: ", error);
    res.status(500).send("Error al subir el archivo");
  }
}); 


module.exports = app;