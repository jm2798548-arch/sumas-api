const express = require('express');
const app  = express();
const morgan = require('morgan'); // Muestra las solicitudes
const cors = require('cors'); // Permite conexiones externas al servidor

// Configuración del sevidor en el puerto 3000
app.set('port', process.env.PORT || 3000);
app.set('json spaces', 2); // Habilitamos JSON

app.use(morgan('dev')); // Cargar morgan maneja errores
app.use(express.urlencoded({extended:false}));
app.use(express.json()); // Manejar el formato JSON
app.use(cors()); // Permitir conexiones externas

app.get('/', (req, res) => {
    res.json(
        {
            "Title": "Hola Mundo esta es mi primera API"
        }
    )
});

// Para poder sumar
app.post('/sumar', (req, res) => { // https://localhost:3000/sumar
    const {num1, num2} = req.body; // Se declaran los datos de entrada

    // Validar que se hayan enviado los números que no esten vacios
    if (!num1 || !num2) {
        return res.status(400).send({ error: 'Faltan números para sumar'})
    }

    // Sumar los números
    const resultado = num1 + num2;

    // Enviar el resultado al front

    res.send({ resultado });
});
app.listen(app.get('port'), () => {
    console.log("Servidor en puerto 3000")
});