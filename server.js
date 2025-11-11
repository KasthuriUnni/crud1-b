const jsonServer = require("json-server")

const server = jsonServer.create()

const middlwatre = jsonServer.defaults()

const route = jsonServer.router("data.json")

server.use(middlwatre)

server.use(route)

const PORT = 3000;

server.listen(PORT,()=>{
    console.log(PORT)
})