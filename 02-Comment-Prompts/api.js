// MODELO DE FUNÇÃO ASSÍNCRONA COM FETCH E TRY/CATCH
async function getUserId(userId) {
  const url = `https://jsonplaceholder.typicode.com/posts?userId=${userId}`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result);
  } catch (error) {
    console.error(error);
  }
  
}

// Busca um post pelo ID informado e retorna seus dados no formato JSON.
async function getUserById(userId) {
  const url = `https://jsonplaceholder.typicode.com/posts/1?userId=${userId}`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(error);
  }
}
