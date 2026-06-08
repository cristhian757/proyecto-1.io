
        function mostrarSeccion(idSeccion) {

            let secciones = document.querySelectorAll('.seccion');
            secciones.forEach(seccion => seccion.style.display = 'none');
            document.getElementById(idSeccion).style.display = 'block';
        }
        function verificarFormulario() {
            let nombre = document.getElementById('nombre').value.trim();
            let correo = document.getElementById('correo').value.trim();
            let telefono = document.getElementById('telefono').value.trim();
            let mensaje = document.getElementById('mensaje').value.trim();
            let cajaMensaje = document.getElementById('mensajeFormulario');

            if (nombre === '' || correo === '' || telefono === '' || mensaje === '') {
                cajaMensaje.className = 'mensaje error';
                cajaMensaje.textContent = ' Por favor, completa TODOS los campos.';
            } else {
                cajaMensaje.className = 'mensaje exito';
                cajaMensaje.textContent = 'Todos los campos están completos. Formulario enviado.';
            }
            cajaMensaje.style.display = 'block';
        }
        function convertirBase() {
            let baseOrigen = parseInt(document.getElementById('baseOrigen').value);
            let numero = document.getElementById('numero').value.trim();
            let baseDestino = parseInt(document.getElementById('baseDestino').value);
            let cajaResultado = document.getElementById('resultadoConversion');
            if (isNaN(baseOrigen) || isNaN(baseDestino) || numero === '') {
                cajaResultado.className = 'mensaje error';
                cajaResultado.textContent = ' Completa todos los campos correctamente.';
                cajaResultado.style.display = 'block';
                return;
            }

            if (baseOrigen < 2 || baseOrigen > 36 || baseDestino < 2 || baseDestino > 36) {
                cajaResultado.className = 'mensaje error';
                cajaResultado.textContent = ' Las bases deben estar entre 2 y 36.';
                cajaResultado.style.display = 'block';
                return;
            }

            try {
                let numeroDecimal = parseInt(numero, baseOrigen);
                
                if (isNaN(numeroDecimal)) {
                    throw new Error("Número no válido para la base de origen");
                }
                let resultado = numeroDecimal.toString(baseDestino).toUpperCase();

                cajaResultado.className = 'mensaje exito';
                cajaResultado.textContent =Resultado&{resultado};
            } catch (error) {
                cajaResultado.className = 'mensaje error';
                cajaResultado.textContent = ' Número inválido para la base seleccionada.';
            }

            cajaResultado.style.display = 'block';
        }