const esVendedor = (usuarioId, propiedadUsuarioId)=> {
    return usuarioId === propiedadUsuarioId
}

const formatearFecha = fecha => {
   const opciones = {
       weekday: 'long',
       year: 'numeric',
       month: 'long',
       day: 'numeric',
       timeZone: 'America/Lima'
   }

   return new Date(fecha).toLocaleDateString('es-ES', opciones)
}


export {
    esVendedor,
    formatearFecha
}