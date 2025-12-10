import {registrarActividad} from "./Modulos/registrar_Actividad.js";
import PromptSync from "prompt-sync";
const prompt = PromptSync();
let actividad = {
    nombre : "novena",
    fecha : "6/12/25"
}
let mensaje = registrarActividad(actividad)
console.log(mensaje)
