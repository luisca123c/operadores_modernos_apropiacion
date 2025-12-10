export let configurarUsuario = (defaults, ...personalizadas) =>
{
    const {tema, idioma } = personalizadas;
    const nuevo_tema = {...defaults};
    nuevo_tema.tema = tema;
    nuevo_tema.idioma = idioma;
    return nuevo_tema
}