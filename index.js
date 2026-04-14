import express from "express";
import routerEquipos from "./routes/routerEquipos.js";
import cors from "cors";
import "dotenv/config";

const app = express();
app.use(cors());

//middleware para rutas

app.use("/api/equipos", routerEquipos);

app.get("/", (req, res) => {
  res.send("Api de la remontada. Variable ejemplo: " + process.env.EJEMPLO);
  console.log("peticion recibida");
});

//Levantar servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Servidor corriendo en el puerto 3000");
});
