const fs = require('fs/promises');

async function descargarPosts() {
  const inicio = 10;
  const fin = 98;
  const resultados = [];

  console.log(`🚀 Iniciando descarga de posts del ${inicio} al ${fin}...`);

  for (let id = inicio; id <= fin; id++) {
    try {
      // 1. Pedimos el post a la API
      const respuesta = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
      
      if (respuesta.ok) {
        const post = await respuesta.json();
        resultados.push(post);
        console.log(`✅ Descargado ID: ${id}`);
      } else {
        console.log(`⚠️  No se encontró el ID: ${id}`);
      }
    } catch (error) {
      console.log(`❌ Error de conexión en ID ${id}: ${error.message}`);
    }
  }

  // 2. Guardamos todo en un archivo llamado 'mis_posts.json'
  try {
    const contenido = JSON.stringify(resultados, null, 2);
    await fs.writeFile('mis_posts.json', contenido);
    
    console.log('\n--- ✨ Proceso Finalizado ---');
    console.log(`📂 Se ha creado el archivo 'mis_posts.json' con ${resultados.length} posts.`);
  } catch (error) {
    console.error('🔥 Error al guardar el archivo:', error.message);
  }
}

// Ejecutar el programa
descargarPosts();