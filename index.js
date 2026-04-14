import express from "express";
import routerEquipos from "./routes/routerEquipos.js";
import cors from "cors";

const app = express();
app.use(cors());

//middleware para rutas

app.use("/api/equipos", routerEquipos);

app.get("/", (req, res) => {
  console.log("peticion recibida");
  res.send("Hola mundo");
});

//Levantar servidor

app.listen(3000, () => {
  console.log("Servidor corriendo en el puerto 3000");
});
