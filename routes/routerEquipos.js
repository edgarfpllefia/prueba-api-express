import express from "express";
import { getAllEquipos } from "../controller/ControllerEquipos.js";

const router = express.Router();

router.get("/", getAllEquipos);

export default router;
