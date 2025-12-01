import { agregarInventario } from "./Modulos/agregar_Inventario.js";
import PromptSync from "prompt-sync";
const prompt = PromptSync();
const inventario = ["camara", "tripode", "microfono"]
const inventario_nuevo = agregarInventario(inventario, "Tarjeta grafica", "mouse", "teclado")
console.log(`Ahora el inventario tiene ${inventario_nuevo.length} objetos`);
