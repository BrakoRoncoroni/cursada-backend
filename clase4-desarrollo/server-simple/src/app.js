const express = require('express')
const app = express()
const PORT = 3000

//Simulemos la base de datos

const bicis = [
    {id:1, marca: "Bici azul", precio: "1500"},
    {id:2, marca: "Bici roja", precio: "2500"},
    {id:3, marca: "Bici negra", precio: "1700"}
]

app.get('/', (req, res) => {
try {
    //html con estilos basicos de bienvenida y un boton que redirija a /api/bicicletas
    const style = ` <style>
    body {
        font-family: Arial, sans-serif;
        background-color: #f4f4f4;
        color: #333;
        text-align: center; 
        padding: 50px;
        }   
        h1 {    
        color: #007BFF;
        }
        a {         
        display: inline-block;
        margin-top: 20px;   
            padding: 10px 20px;
            background-color: #007BFF;
            color: #fff;
            text-decoration: none;
            border-radius: 5px;
            }
            a:hover {
            background-color: #0056b3;
            }
            </style>`
    const html = `  
    <!DOCTYPE html> 
    <html lang="en">
    <head>
        <meta charset="UTF-8">  
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Bienvenido a la API de Bicicletas</title>
        ${style}
    </head> 
    <body>
        <h1>Bienvenido a la API de Bicicletas</h1>
        <a href="/api/bicicletas">Ver Bicicletas Disponibles</a>
    </body>
    </html>`
    res.send(html)   
} catch (error) {
    res.status(400).send("Error al cargar la pagina de inicio" + error)
}
})



//Rutas
//Todas la bicis
app.get('/api/bicicletas', (req,res )=>{
    try {
        res.status(200).json(bicis)
        console.log("Se encontraron los siguientes productos: ", bicis)
    } catch (error) {
        console.error("No se pudo encontrar su busqueda: ", error)
    }
})

//Bicis por ID por params
app.get("/api/bicicletas/:id", (req, res)=>{
    try {
        const {id} = req.params;
        const bici = bicis.find((b) => b.id === parseInt(id));
        if (bici){
            res.status(200).json(bici);
        }else{
            res.status(400).json({error: "bicicleta no encontrada"});
        }
    } catch (error) {
        console.error("Error: ", error);
    }
})


///Bici por ID por query






app.listen(PORT, () => {
  console.log(`Example app listening on port http//localhost:${PORT}`)
})

