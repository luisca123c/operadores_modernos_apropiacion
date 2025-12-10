export let registrarActividad = (actividad) => {
    try {
        const {nombre, fecha} = actividad;
        if(!nombre || !fecha)
        {
            throw new error ("Error datos faltantes")
        }
        else{
            return("Registro confirmado")
        }
    } catch (error) {
        let mensaje = "Error datos faltantes"
        return(mensaje)
    }
 }