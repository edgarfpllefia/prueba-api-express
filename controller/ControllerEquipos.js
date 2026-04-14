const equipos = [
  { id: 1, nombre: "equipos 1" },
  { id: 2, nombre: "equipos 2" },
  { id: 3, nombre: "equipos 3" },
];

export function getAllEquipos(req, res) {
  console.log("Todos los equipos");
  res.json({
    mensaje: "Lista de equipos vacia",
    equipos: equipos,
  });
}
