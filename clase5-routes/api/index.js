const app = require('./src/app')
const PORT = 3000

//Solo para levantar el servidor

app.listen(PORT, () => {
  console.log(`Example app listening on port ---> http://localhost:${PORT} <---`)
})
