import { test, expect } from '@playwright/test';

// Módulo A - Flujo completo de compra con inicio de sesión
test('Compra completa en JPetStore (con login)', async ({ page }) => {

  // 1️⃣ Ir al sitio principal
  await page.goto('https://jpetstore.aspectran.com/');

  // 2️⃣ Ir a "Sign In"
  await page.click('text=Sign In');

  // 3️⃣ Ingresar credenciales
  await page.fill('#username', 'angiesofia'); 
  await page.fill('#password', '1234567');    
  await page.click('button[type="submit"]');

  // 4️⃣ Verificar que haya iniciado sesión correctamente
  await expect(page.locator('body')).toContainText('Welcome');
  
  // 5️⃣ Seleccionar una categoría (Fish)
  await page.click('a:has-text("Fish")'); 

  // 6️⃣ Seleccionar un producto (FI-SW-01 Angelfish)
  await page.click('text=FI-SW-01');

  // 7️⃣ Agregar el Item al carrito
  await page.click('a:has-text("Add to Cart")'); 

  // 8️⃣ Proceder al checkout (Página del carrito)
  await page.click('text=Proceed to Checkout');

  // 8.5️⃣ Clic en "Continue" (Página de Pago/Dirección)
  await page.getByRole('button', { name: 'Continue' }).click(); 

  // 9️⃣ Confirmar el pedido (Página de Confirmación)
  await page.getByRole('button', { name: 'Confirm' }).click(); 

  // 🔟 Validar el mensaje final de confirmación
  await expect(page.locator('.alert-info')).toContainText(
    'Thank you, your order has been submitted.'
  );

  // 1️⃣1️⃣ (Opcional) Comprobar que el carrito quedó vacío
  await page.click('text=Return to Main Menu');

  // CORREGIDO: Usar el selector CSS que apunta al enlace del carrito por su URL.
  await page.click('a[href="/cart/viewCart"]'); 
  
  await expect(page.locator('body')).toContainText('Your cart is empty');
});
