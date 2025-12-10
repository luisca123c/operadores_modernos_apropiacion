import PromptSync from "prompt-sync";
import {configurarUsuario} from "./Modulos/configurar_Usuario.js";
const prompt = PromptSync();
const defaults = { tema: "claro", idioma: "es" };
let tema_personalizado = prompt("Ingrese el tema que desea");
let idioma_personalizado = prompt("Ingrese el idioma que desea");
const nuevo_configuracion = configurarUsuario(defaults, tema_personalizado, idioma_personalizado)
const {tema, idioma} = nuevo_configuracion;
console.log(`Nuevo idioma: ${idioma}`);
