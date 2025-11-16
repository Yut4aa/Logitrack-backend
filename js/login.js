const API_URL = 'http://127.0.0.1:8000/api';

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const loginButton = document.getElementById('loginButton');

    async function handleLogin(event) {
        event.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        if (!username || !password) {
            alert('Por favor, complete todos los campos');
            return;
        }
        
        loginButton.textContent = "Verificando...";
        loginButton.disabled = true;
        
        try {
            console.log('Intentando login para:', username);
            
            const response = await fetch(`${API_URL}/login/`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });

            console.log('Respuesta del login:', response.status);

            if (response.ok) {
                const data = await response.json();
                console.log('Login exitoso:', data);
                
                // Guardar sesión
                localStorage.setItem('logitrack_session', JSON.stringify({
                    token: data.token,
                    username: data.username,
                    fullname: data.fullname,
                    user_type: data.user_type,
                    vehiculo_asignado: data.vehiculo_asignado
                }));
                
                loginButton.textContent = "✓ Acceso confirmado";
                loginButton.style.backgroundColor = "#2e7d32";
                
                // Redirección inmediata sin esperar
                setTimeout(() => {
                    console.log('Redirigiendo a index.html');
                    window.location.href = "index.html";
                }, 500);
                
            } else {
                const errorData = await response.json();
                console.error('Error de login:', errorData);
                
                let errorMessage = 'Usuario o contraseña incorrectos.';
                if (errorData.detail) {
                    errorMessage = errorData.detail;
                } else if (errorData.non_field_errors) {
                    errorMessage = errorData.non_field_errors[0];
                }
                
                alert(errorMessage);
                loginButton.textContent = "Iniciar Sesión";
                loginButton.disabled = false;
            }
        
        } catch (error) {
            console.error('Error de red:', error);
            alert('No se pudo conectar con el servidor. Verifica que el servidor esté ejecutándose.');
            loginButton.textContent = "Iniciar Sesión";
            loginButton.disabled = false;
        }
    }

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
});