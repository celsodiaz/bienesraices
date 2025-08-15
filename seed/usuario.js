import bcrypt from 'bcrypt'

const usuarios = [
    {
        nombre: 'Celso',
        email: 'celso@gmail.com',
        confirmado: 1,
        password: bcrypt.hashSync('password',10)
    },
    {
        nombre: 'admin',
        email: 'admin@gmail.com',
        confirmado: 1,
        password: bcrypt.hashSync('admin',10)
    }
]

export default usuarios