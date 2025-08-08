/* const tokenEsperado = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...";

// Función para decodificar un JWT
function decodificarJWT(token) {
  try {
    const payload = token.split('.')[1];
    const decoded = atob(payload);
    return JSON.parse(decoded);
  } catch (error) {
    console.error("Error al decodificar el token:", error.message);
    return null;
  }
}

// Solicitud de login
fetch("https://funval-backend.onrender.com/login", {
  method: "POST",
  headers: {
    "Content-type": "application/json",
  },
  body: JSON.stringify({
    nombre_usuario: "string",
    contraseña: "string",
  }),
})
  .then((respuesta) => respuesta.json())
  .then((data) => {
    if (data.access_token) {
      const token = data.access_token;
      console.log("🔐 Token recibido:", token);

      // Comparación con el token esperado
      if (token === tokenEsperado) {
        console.log("✅ Token válido");
      } else {
        console.warn("⚠️ Token inesperado");
      }

      // Decodificación del token
      const contenido = decodificarJWT(token);
      console.log("📦 Contenido del token:", contenido);
    } else {
      console.warn("❌ No se recibió token. Respuesta:", data);
    }
  })
  .catch((error) => {
    console.error("🚨 Error en la solicitud:", error.message);
  });
 */



async function getdatos() {
  
}






// Paso 1: Autenticarse
fetch('https://funval-backend.onrender.com/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    nombre_usuario: 'kevindandrew',
    contrasenia: '123456789'
  })
})
.then(response => response.json())
.then(data => {
  const token = data.access_token;
  console.log('✅ Token obtenido:', token);

  // Paso 2: Obtener productos usando el token
  return fetch('https://funval-backend.onrender.com/productos', {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
})
.then(response => response.json())
.then(productos => {
  console.log('📦 Productos:', productos);

  // Aquí puedes mostrar los productos en el HTML
  const container = document.getElementById('productos');
  productos.forEach(producto => {
    const item = document.createElement('div');
    item.textContent = producto.nombre; // Ajusta según la estructura real
    container.appendChild(item);
  });
})
.catch(error => {
  console.error('❌ Error:', error);
});




//ejmpo  C
/* let token;
fetch("https://funval-backend.onrender.com/login", {
  method: "POST",
  headers: {
    "Content-type": "application/json",
  },
  body: JSON.stringify({
    nombre_usuario: "string",
    contrasena: "string",
  }),
})
.then(data => data.json())
.then(obj => {
    token = obj;
})
.catch(error => console.error(error)) */



loginBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    loginDropdown.classList.toggle("hidden");
  });

document.addEventListener("click", () => {
    loginDropdown.classList.add("hidden");
  });



  registerBtn.addEventListener("click", () => {
    registerModal.classList.remove("hidden");
    loginDropdown.classList.add("hidden");
  });

