import PromptSync from "prompt-sync";
import { procesarPedido } from "./Modulos/procesar_Pedido";
const prompt = PromptSync();
const pedido= {
    cliente : "",
    producto: "",
    cantidad : 0
}
let cliente = prompt("Ingrese el nombre del cliente: ");
pedido.cliente = cliente
let producto = prompt("Ingrese el nombre del producto: ");
pedido.producto = producto
let cantidad = parseInt(prompt("Ingrese la cantidad del producto: "));
pedido.cantidad = cantidad
let extra1 = prompt("Ingrese el extra numero 1: ")
let extra2 = prompt("Ingrese el extra numero 2: ")
let extra3 = prompt("Ingrese el extra numero 3: ")
procesarPedido(pedido, extra1, extra2, extra3)
let {extras} = procesarPedido(pedido,extra1,extra2,extra3)
console.log(extras)


