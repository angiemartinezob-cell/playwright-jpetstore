import { test, expect } from '@playwright/test';

// Módulo B - Gestión de cuenta (editar perfil)
test('Editar cuenta del usuario en JPetStore', async ({ page }) => {

  // 1️⃣ Ir al sitio
  await page.goto('https://jpetstore.aspectran.com/');

  // 2️⃣ Iniciar sesión 
  await page.click('text=Sign In');
  
  // Esperar a que los campos de login estén visibles para estabilidad
  await page.waitForSelector('#username', { state: 'visible' }); 
  
  await page.fill('#username', 'angiesofia'); // Asegúrate de que este usuario exista
  await page.fill('#password', '1234567');    // Asegúrate de que esta contraseña sea correcta
  await page.click('button[type="submit"]');

  // 3️⃣ Validar que haya iniciado sesión correctamente
  await expect(page.locator('body')).toContainText('Welcome'); 

  // 3.5️⃣ Navegar a la página de la cuenta a través del menú desplegable
  // 3.5.1 Clic en el botón del menú desplegable (lo identificamos por su título)
  await page.getByTitle('My Account').click(); 

  // 3.5.2 Clic en el elemento 'My Account' que aparece en el menú
  await page.getByRole('link', { name: 'My Account' }).click(); 

  // 4️⃣ CORRECCIÓN: Estamos directamente en la página de edición (Edit Account)
  // Se elimina el paso 'await page.click('text=Edit Account');' que causó el timeout.

  // 5️⃣ Cambiar datos
  // FIX: El selector correcto para los campos de edición es 'firstName' y 'lastName' (sin el prefijo 'account.').
  await page.fill('input[name="firstName"]', 'Angie');
  await page.fill('input[name="lastName"]', 'Martínez');
  
  // 6️⃣ Guardar los cambios (El botón es 'Save Account Information')
  await page.getByRole('button', { name: 'Save Account Information' }).click();

  // 7️⃣ Validar mensaje de éxito
  // FIX: Se actualiza el mensaje de éxito esperado a 'Your account has been updated.', 
  // que es el texto real que devuelve la aplicación.
  await expect(page.locator('.flash-message, .alert-info')).toContainText(
    'Your account has been updated.'
  );
});
