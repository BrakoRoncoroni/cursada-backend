const express = require('express')
const app = express()
const { v4: uuidv4 } = require('uuid');


//Middlewares de buenas practicas
app.use(express.json());
app.use(express.urlencoded({extended: true}));


const users = [
    {id: "1",
    nombre: "Sol",
    edad: 25,
    deleted: "false"
    },
        {id: "2",
    nombre: "Brako",
    edad: 26,
    deleted: "false"
    },
        {id: "3",
    nombre: "Luis",
    edad: 27,
    deleted: "false"
    },
        {id: "4",
    nombre: "Maby",
    edad: 28,
    deleted: "false"
    }
]

// ----------------------------METODO GET ---------------------------//

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get("/api/users", (req, res)=>{
    try {
        res.status(200).json(users)
        console.log("Usuarios encontrados")
    } catch (error) {
        res.status(500).json({error: "Error al encontrar usuarios"});        
    }
})

app.get("/api/users/:id", (req,res)=>{
    try {
        const {id} = req.params;
        const user = users.find((u) => u.id === parseInt(id));
        if (user){
            res.status(200).json(user);
            console.log(`Usuario ${id}, encontrado`, user)
        }else{
            res.status(400).json({error: `Usuario ${id}, encontrado`})
        }
    } catch (error) {
        console.error(`Usuario ${id}, encontrado: `, error)
    }
})

// ----------------------------METODO POST ---------------------------//
app.post("/api/users", (req, res)=>{
    try {
        const {nombre, edad} = req.body;
        if (!nombre || !edad){
            return res.status(400).json({error: "Faltan datos obligatorios"})  
        }
        const newUser = {
            id: uuidv4(),
            nombre,
            edad,
        }
        users.push(newUser);
        res.status(201).json({success: true, user: newUser});
    } catch (error) {
        res.status(404).json({error: "Error al ingresar usuario"})
    }
})

// ----------------------------METODO PUT ---------------------------//

app.put("/api/users/:userId", (req, res)=>{
//Qué id voy a actualizar? Lo recibe por params (linea 85)
//Qué voy a actualizar de ese id? Lo recibo por body (linea 86)
const {userId} = req.params;
    const {nombre, edad} = req.body;
//En este caso como trabajo con un array y no con una base de datos o archivo, le voy a decir "fijate en que posicion se encuentra, buscalo por id, y guarda la posicion del array" para poder de ahi empezar a manejarlo y luego actualizar el dato que quiera actualizar. Si mis id fuesen tipo number, tengo que poner Number(userID), como aca uso string para el ID porque estoy usando uuid, no uso Number, sino que directamente pongo (userID)": 
const userIndex = users.findIndex((u) => u.id === (userId));
if (userIndex !== -1){
    users[userIndex] = {
        id: userId,
        nombre,
        edad,
    };
    res.status(200).json({succes: true, user: users[userIndex]});
}else{
    res.status(404).send("Usuario no encontrado");
}

})

// ----------------------------METODO DELETE ---------------------------//
//Vamos a utilizar unicamente el soft delete, que lo que hace es banear al elemento
app.delete("/api/deleted/:userId", (req, res)=>{
    try {
        const {userId} = req.params;
        const userIndex = users.findIndex((u) => u.id === (userId))
        if(userIndex !== -1){
            user[userIndex].deleted = true;
            res.status(200).json({sucess: true, user: user[userIndex]});
        }else{
            res.status(400).send("Usuario no encontrado")
        }
    } catch (error) {
        console.error("Error al eliminar usuario: ", error)
    }
})

// clase 03 - 02:28:00
module.exports = app;

