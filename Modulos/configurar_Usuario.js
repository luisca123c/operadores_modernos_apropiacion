/*parametros rest*/
export let configurarUsuario = (defaults, ...personalizadas) =>
{
    const [tema, idioma] = personalizadas;
    /*Spread*/ 
    const nueva_configuracion = {...defaults};
    nueva_configuracion.tema = tema;
    nueva_configuracion.idioma = idioma;
    /*destructuracion*/ 
    const {tema : nuevo_tema, idioma : nuevo_idioma} = nueva_configuracion;
    return nuevo_idioma
}