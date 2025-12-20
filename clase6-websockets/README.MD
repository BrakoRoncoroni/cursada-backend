Public va a ser la carpeta estatica que oficie de cliente. Se va a conectar con el DOM y va a mandar eventos a nuestro servidor. Nuestro servidor va a escuchar esos eventos, y asi los vamos a servir. 
Por ejemplo, vamos a usar SweetAlert desde public.

Paso a paso para instalar Socket.io

1. "npm i socket.io"
2. Lo inyectamos en el cliente con el script
    <script src="/socket.io/socket.io.js"></script> 
3. Configuramos el server 
``` javascript
    const io = require('socket.io')(httpServer);
    io.on('connection', (socket) => {
        console.log('Nuevo cliente conectado');
    });
```

4. Configuramos la conexión entre el servidor y el cliente:
    Por un lado tengo "index.js" (public/js/index.js) y por otro el servidor (src/app.js).

5. Es IMPORTANTE entender que a esta altura "app" de express, es una instancia del servidor, no es el servidor en si. Pero para usar socket.io, necesitamos la instancia del servidor http.
    Por eso hacemos:
    ``` javascript      
    const express = require("express");
    const http = require('http');   
    const app = express();
    const httpServer = http.createServer(app);
    const io = require('socket.io')(httpServer);
    ```
    Y al final del archivo, module.exports =app va a pasar a ser module.exports = Server
    Y en el archivo index.js donde levanto el servidor, voy a importar "Server" en vez de "app".
    