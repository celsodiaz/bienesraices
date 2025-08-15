import express from 'express'
import csrf from 'csurf'
import cookieParser from 'cookie-parser'
import appRoutes from './routes/appRoutes.js'
import apiRoutes from './routes/apiRoutes.js'
import usuarioRoutes from './routes/usuarioRoutes.js'
import propiedadesRoutes from './routes/propiedadesRoutes.js'

import db from './config/db.js'
//Crear la app
const app = express()

//Configurando permisos
app.use( express.urlencoded({ extended :true }))

//Habilitar cookie parser
app.use(cookieParser())

//habilitar CSRF
app.use(csrf({cookie:true}))

//Conexion a la base de datos
try{
    await db.authenticate();
    db.sync();
    console.log('Conexion Correcta a la Base de datos');
} catch(error){
    console.log(error)
}

// HABILITAR PUG Agregar configuracion
app.set('view engine','pug')
app.set('views','./views')

//Carpeta publica
app.use(express.static('public')); // <-- Para servir el CSS

//Routing
app.use('/', appRoutes)
app.use('/auth', usuarioRoutes)
app.use('/', propiedadesRoutes)
app.use('/api', apiRoutes)

//Definir un puerto y arrancar el proyecto

const port = process.env.PORT || 3000;
app.listen(port, ()=>{
    console.log(`El Servidor esta funcionando en el puerto ${port}`);
})
