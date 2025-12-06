const express = require('express');
const app = express();
const PORT = 3000;

// Datos de productos de una tienda
const productsData = [
  { id: 1, name: 'Portátil HP', price: 799, category: 'electrónica', stock: 15 },
  { id: 2, name: 'iPhone 14', price: 999, category: 'electrónica', stock: 25 },
  { id: 3, name: 'Camiseta Nike', price: 29, category: 'ropa', stock: 50 },
  { id: 4, name: 'Zapatillas Adidas', price: 89, category: 'ropa', stock: 30 },
  { id: 5, name: 'Mesa IKEA', price: 149, category: 'hogar', stock: 10 },
  { id: 6, name: 'Silla oficina', price: 199, category: 'hogar', stock: 20 },
  { id: 7, name: 'Auriculares Sony', price: 159, category: 'electrónica', stock: 40 },
  { id: 8, name: 'Teclado mecánico', price: 129, category: 'electrónica', stock: 18 },
  { id: 9, name: 'Pantalón Levi\'s', price: 79, category: 'ropa', stock: 35 },
  { id: 10, name: 'Chaqueta North Face', price: 199, category: 'ropa', stock: 22 },
  { id: 11, name: 'Lámpara LED', price: 45, category: 'hogar', stock: 60 },
  { id: 12, name: 'Alfombra', price: 69, category: 'hogar', stock: 15 },
  { id: 13, name: 'Tablet Samsung', price: 399, category: 'electrónica', stock: 12 },
  { id: 14, name: 'Smart TV LG 55"', price: 699, category: 'electrónica', stock: 8 },
  { id: 15, name: 'Sudadera Puma', price: 49, category: 'ropa', stock: 45 },
  { id: 16, name: 'Estantería', price: 89, category: 'hogar', stock: 14 },
  { id: 17, name: 'Ratón inalámbrico', price: 25, category: 'electrónica', stock: 70 },
  { id: 18, name: 'Gafas de sol Ray-Ban', price: 159, category: 'ropa', stock: 28 },
  { id: 19, name: 'Sofá 3 plazas', price: 599, category: 'hogar', stock: 5 },
  { id: 20, name: 'Cafetera Nespresso', price: 179, category: 'hogar', stock: 25 },
];

// Función para filtrar productos por categoría
const getProductsByCategory = (category) => {
  return productsData.filter(product => product.category === category);
};

// Página principal
app.get('/', (req, res) => {
  const pageContent = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Tienda Online</title>
      <style>
        body { 
          font-family: Arial, sans-serif; 
          margin: 40px;
          background-color: #f5f5f5;
        }
        h1 { color: #333; }
        .categories {
          display: flex;
          gap: 20px;
          margin-top: 30px;
          flex-wrap: wrap;
        }
        .category-link {
          background-color: #007bff;
          color: white;
          padding: 15px 30px;
          text-decoration: none;
          border-radius: 5px;
        }
        .category-link:hover {
          background-color: #0056b3;
        }
        a {
          color: #007bff;
          text-decoration: none;
        }
        a:hover {
          text-decoration: underline;
        }
      </style>
    </head>
    <body>
      <h1>🛍️ Bienvenido a nuestra Tienda Online</h1>
      <p>Encuentra los mejores productos en nuestras categorías</p>
      
      <h2>Categorías:</h2>
      <div class="categories">
        <a href="/electronica" class="category-link">📱 Electrónica</a>
        <a href="/ropa" class="category-link">👕 Ropa</a>
        <a href="/hogar" class="category-link">🏠 Hogar</a>
      </div>
      
      <p style="margin-top: 30px;">
        <a href="/productos">Ver todos los productos</a> |
        <a href="/productos/baratos">Productos baratos</a> |
        <a href="/productos/caros">Productos premium</a>
      </p>
    </body>
    </html>
  `;
  
  res.send(pageContent);
});

// Categoría Electrónica
app.get('/electronica', (req, res) => {
  const category = 'electrónica';
  const products = getProductsByCategory(category);

  const pageContent = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Electrónica</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .product { 
          padding: 10px; 
          border-bottom: 1px solid #ddd;
          display: flex;
          justify-content: space-between;
        }
        .price { color: green; font-weight: bold; }
        .stock { color: #666; }
        a { color: #007bff; text-decoration: none; }
        a:hover { text-decoration: underline; }
      </style>
    </head>
    <body>
      <h1>📱 Productos de Electrónica</h1>
      <p>Número de productos: <strong>${products.length}</strong></p>
      
      <div>
        ${products.map(product => `
          <div class="product">
            <span>${product.name}</span>
            <span>
              <span class="price">${product.price}€</span> - 
              <span class="stock">Stock: ${product.stock}</span>
            </span>
          </div>
        `).join('')}
      </div>
      
      <p style="margin-top: 20px;">
        <a href="/">← Volver al inicio</a>
      </p>
    </body>
    </html>
  `;

  res.send(pageContent);
});

// Categoría Ropa
app.get('/ropa', (req, res) => {
  const category = 'ropa';
  const products = getProductsByCategory(category);

  const pageContent = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Ropa</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .product { 
          padding: 10px; 
          border-bottom: 1px solid #ddd;
          display: flex;
          justify-content: space-between;
        }
        .price { color: green; font-weight: bold; }
        .stock { color: #666; }
        a { color: #007bff; text-decoration: none; }
        a:hover { text-decoration: underline; }
      </style>
    </head>
    <body>
      <h1>👕 Productos de Ropa</h1>
      <p>Número de productos: <strong>${products.length}</strong></p>
      
      <div>
        ${products.map(product => `
          <div class="product">
            <span>${product.name}</span>
            <span>
              <span class="price">${product.price}€</span> - 
              <span class="stock">Stock: ${product.stock}</span>
            </span>
          </div>
        `).join('')}
      </div>
      
      <p style="margin-top: 20px;">
        <a href="/">← Volver al inicio</a>
      </p>
    </body>
    </html>
  `;

  res.send(pageContent);
});

// Categoría Hogar
app.get('/hogar', (req, res) => {
  const category = 'hogar';
  const products = getProductsByCategory(category);

  const pageContent = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Hogar</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .product { 
          padding: 10px; 
          border-bottom: 1px solid #ddd;
          display: flex;
          justify-content: space-between;
        }
        .price { color: green; font-weight: bold; }
        .stock { color: #666; }
        a { color: #007bff; text-decoration: none; }
        a:hover { text-decoration: underline; }
      </style>
    </head>
    <body>
      <h1>🏠 Productos del Hogar</h1>
      <p>Número de productos: <strong>${products.length}</strong></p>
      
      <div>
        ${products.map(product => `
          <div class="product">
            <span>${product.name}</span>
            <span>
              <span class="price">${product.price}€</span> - 
              <span class="stock">Stock: ${product.stock}</span>
            </span>
          </div>
        `).join('')}
      </div>
      
      <p style="margin-top: 20px;">
        <a href="/">← Volver al inicio</a>
      </p>
    </body>
    </html>
  `;

  res.send(pageContent);
});

// Todos los productos
app.get('/productos', (req, res) => {
  // Agrupar productos por categoría
  const categorias = ['electrónica', 'ropa', 'hogar'];
  
  const pageContent = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Todos los Productos</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .category-section { margin-bottom: 40px; }
        .product { 
          padding: 10px; 
          border-bottom: 1px solid #ddd;
          display: flex;
          justify-content: space-between;
        }
        .price { color: green; font-weight: bold; }
        h2 { color: #007bff; }
        a { color: #007bff; text-decoration: none; }
        a:hover { text-decoration: underline; }
      </style>
    </head>
    <body>
      <h1>📦 Todos los Productos</h1>
      <p>Total de productos: <strong>${productsData.length}</strong></p>
      
      ${categorias.map(cat => {
        const products = getProductsByCategory(cat);
        return `
          <div class="category-section">
            <h2>${cat.charAt(0).toUpperCase() + cat.slice(1)} (${products.length})</h2>
            ${products.map(product => `
              <div class="product">
                <span>${product.name}</span>
                <span>
                  <span class="price">${product.price}€</span> - 
                  Stock: ${product.stock}
                </span>
              </div>
            `).join('')}
          </div>
        `;
      }).join('')}
      
      <p style="margin-top: 20px;">
        <a href="/">← Volver al inicio</a>
      </p>
    </body>
    </html>
  `;

  res.send(pageContent);
});

// Productos baratos
app.get('/productos/baratos', (req, res) => {
  const cheapProducts = productsData.filter(product => product.price < 100);

  const pageContent = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Productos Baratos</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .product { 
          padding: 10px; 
          border-bottom: 1px solid #ddd;
          display: flex;
          justify-content: space-between;
        }
        .price { color: green; font-weight: bold; }
        .badge { 
          background-color: #28a745; 
          color: white; 
          padding: 2px 8px; 
          border-radius: 3px;
          font-size: 12px;
        }
        a { color: #007bff; text-decoration: none; }
        a:hover { text-decoration: underline; }
      </style>
    </head>
    <body>
      <h1>💰 Productos Baratos (menos de 100€)</h1>
      <p>Productos encontrados: <strong>${cheapProducts.length}</strong></p>
      
      <div>
        ${cheapProducts.map(product => `
          <div class="product">
            <span>${product.name} <span class="badge">OFERTA</span></span>
            <span>
              <span class="price">${product.price}€</span> - 
              Stock: ${product.stock}
            </span>
          </div>
        `).join('')}
      </div>
      
      <p style="margin-top: 20px;">
        <a href="/">← Volver al inicio</a>
      </p>
    </body>
    </html>
  `;

  res.send(pageContent);
});

// Productos caros
app.get('/productos/caros', (req, res) => {
  const expensiveProducts = productsData.filter(product => product.price >= 100);

  const pageContent = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Productos Premium</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .product { 
          padding: 10px; 
          border-bottom: 1px solid #ddd;
          display: flex;
          justify-content: space-between;
        }
        .price { color: #dc3545; font-weight: bold; }
        .badge { 
          background-color: #ffc107; 
          color: #000; 
          padding: 2px 8px; 
          border-radius: 3px;
          font-size: 12px;
        }
        a { color: #007bff; text-decoration: none; }
        a:hover { text-decoration: underline; }
      </style>
    </head>
    <body>
      <h1>⭐ Productos Premium (100€ o más)</h1>
      <p>Productos encontrados: <strong>${expensiveProducts.length}</strong></p>
      
      <div>
        ${expensiveProducts.map(product => `
          <div class="product">
            <span>${product.name} <span class="badge">PREMIUM</span></span>
            <span>
              <span class="price">${product.price}€</span> - 
              Stock: ${product.stock}
            </span>
          </div>
        `).join('')}
      </div>
      
      <p style="margin-top: 20px;">
        <a href="/">← Volver al inicio</a>
      </p>
    </body>
    </html>
  `;

  res.send(pageContent);
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>404 - No encontrado</title>
      <style>
        body { 
          font-family: Arial, sans-serif; 
          margin: 40px;
          text-align: center;
        }
        h1 { color: #dc3545; }
        a { color: #007bff; text-decoration: none; }
        a:hover { text-decoration: underline; }
      </style>
    </head>
    <body>
      <h1>404 - Página no encontrada</h1>
      <p>Lo sentimos, la página que buscas no existe.</p>
      <a href="/">Volver al inicio</a>
    </body>
    </html>
  `);
});

// Inicia el servidor
app.listen(PORT, () => {
  console.log(`🛍️  Servidor de la tienda escuchando en http://localhost:${PORT}`);
});
