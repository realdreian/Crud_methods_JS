// URL da API Fake
const API_URL = 'http://localhost:3000';

// GET - Obter todos os produtos
async function obterProdutos() {
  try {
    const resposta = await fetch(`${API_URL}/produtos`);
    
    if (!resposta.ok) {
      throw new Error(`Erro HTTP! Status: ${resposta.status}`);
    }
    
    const dados = await resposta.json();
    exibirResultado('✅ GET - Todos os Produtos', dados, 'sucesso');
    return dados;
  } catch (erro) {
    exibirErro('❌ Erro ao obter produtos', erro);
  }
}

// GET - Obter um produto específico pelo ID do formulário
async function obterProdutoEspecifico() {
  const id = document.getElementById('idGet').value;
  
  if (!id) {
    exibirResultado('⚠️ Aviso', { mensagem: 'Digite um ID para buscar' }, 'aviso');
    return;
  }
  
  try {
    const resposta = await fetch(`${API_URL}/produtos/${id}`);
    
    if (!resposta.ok) {
      throw new Error(`Produto não encontrado! Status: ${resposta.status}`);
    }
    
    const dados = await resposta.json();
    exibirResultado(`✅ GET - Produto ID ${id}`, dados, 'sucesso');
    return dados;
  } catch (erro) {
    exibirErro('❌ Erro ao obter produto', erro);
  }
}

// POST - Criar novo produto
async function criarProduto() {
  const nome = document.getElementById('nomeProduto').value;
  const preco = parseFloat(document.getElementById('precoProduto').value);
  
  if (!nome || !preco) {
    exibirResultado('⚠️ Aviso', { mensagem: 'Preencha nome e preço!' }, 'aviso');
    return;
  }
  
  try {
    const resposta = await fetch(`${API_URL}/produtos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        nome: nome,
        preco: preco
      })
    });
    
    if (!resposta.ok) {
      throw new Error(`Erro ao criar! Status: ${resposta.status}`);
    }
    
    const dados = await resposta.json();
    exibirResultado('✅ POST - Produto Criado', dados, 'sucesso');
    
    // Limpar campos
    document.getElementById('nomeProduto').value = '';
    document.getElementById('precoProduto').value = '';
    
    return dados;
  } catch (erro) {
    exibirErro('❌ Erro ao criar produto', erro);
  }
}

// PUT - Atualizar produto completo
async function atualizarCompleto() {
  const id = document.getElementById('idPut').value;
  const nome = document.getElementById('nomePut').value;
  const preco = parseFloat(document.getElementById('precoPut').value);
  
  if (!id || !nome || !preco) {
    exibirResultado('⚠️ Aviso', { mensagem: 'Preencha ID, nome e preço!' }, 'aviso');
    return;
  }
  
  try {
    const resposta = await fetch(`${API_URL}/produtos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        id: parseInt(id),
        nome: nome,
        preco: preco
      })
    });
    
    if (!resposta.ok) {
      throw new Error(`Erro ao atualizar! Status: ${resposta.status}`);
    }
    
    const dados = await resposta.json();
    exibirResultado(`✅ PUT - Produto ${id} Atualizado`, dados, 'sucesso');
    
    // Limpar campos
    document.getElementById('idPut').value = '';
    document.getElementById('nomePut').value = '';
    document.getElementById('precoPut').value = '';
    
    return dados;
  } catch (erro) {
    exibirErro('❌ Erro ao atualizar produto', erro);
  }
}

// PATCH - Atualizar parcialmente um produto
async function atualizarParcial() {
  const id = document.getElementById('idPatch').value;
  const campo = document.getElementById('campoPatch').value;
  const valor = document.getElementById('valorPatch').value;
  
  if (!id || !campo || !valor) {
    exibirResultado('⚠️ Aviso', { mensagem: 'Preencha ID, campo e valor!' }, 'aviso');
    return;
  }
  
  try {
    const campos = {};
    
    // Tentar converter para número se for preço
    if (campo === 'preco') {
      campos[campo] = parseFloat(valor);
    } else {
      campos[campo] = valor;
    }
    
    const resposta = await fetch(`${API_URL}/produtos/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(campos)
    });
    
    if (!resposta.ok) {
      throw new Error(`Erro ao atualizar! Status: ${resposta.status}`);
    }
    
    const dados = await resposta.json();
    exibirResultado(`✅ PATCH - Produto ${id} Atualizado (${campo})`, dados, 'sucesso');
    
    // Limpar campos
    document.getElementById('idPatch').value = '';
    document.getElementById('campoPatch').value = '';
    document.getElementById('valorPatch').value = '';
    
    return dados;
  } catch (erro) {
    exibirErro('❌ Erro ao atualizar produto', erro);
  }
}

// DELETE - Deletar um produto
async function deletarProduto() {
  const id = document.getElementById('idDelete').value;
  
  if (!id) {
    exibirResultado('⚠️ Aviso', { mensagem: 'Digite um ID para deletar!' }, 'aviso');
    return;
  }
  
  try {
    const resposta = await fetch(`${API_URL}/produtos/${id}`, {
      method: 'DELETE'
    });
    
    if (!resposta.ok) {
      throw new Error(`Erro ao deletar! Status: ${resposta.status}`);
    }
    
    exibirResultado(`✅ DELETE - Produto ${id} Removido`, { 
      mensagem: `Produto ${id} foi removido com sucesso!` 
    }, 'sucesso');
    
    // Limpar campo
    document.getElementById('idDelete').value = '';
    
    return true;
  } catch (erro) {
    exibirErro('❌ Erro ao deletar produto', erro);
  }
}

// Função para exibir resultados na interface
function exibirResultado(titulo, dados, tipo = 'sucesso') {
  const resultadoDiv = document.getElementById('resultado');
  
  // Limpar mensagem vazia inicial
  if (resultadoDiv.innerHTML.includes('resultados')) {
    resultadoDiv.innerHTML = '';
  }
  
  const json = typeof dados === 'object' ? JSON.stringify(dados, null, 2) : dados;
  
  const html = `
    <div class="resultado-item ${tipo}">
      <div class="resultado-title">${titulo}</div>
      <pre>${json}</pre>
    </div>
  `;
  
  resultadoDiv.innerHTML += html;
  resultadoDiv.scrollTop = resultadoDiv.scrollHeight;
  
  console.log(titulo, dados);
}

// Função para exibir erros
function exibirErro(titulo, erro) {
  const resultadoDiv = document.getElementById('resultado');
  
  // Limpar mensagem vazia inicial
  if (resultadoDiv.innerHTML.includes('resultados')) {
    resultadoDiv.innerHTML = '';
  }
  
  const mensagem = erro.message || String(erro);
  
  const html = `
    <div class="resultado-item erro">
      <div class="resultado-title">${titulo}</div>
      <pre>${mensagem}</pre>
    </div>
  `;
  
  resultadoDiv.innerHTML += html;
  resultadoDiv.scrollTop = resultadoDiv.scrollHeight;
  
  console.error(titulo, erro);
}

// Função para limpar resultados
function limparResultados() {
  document.getElementById('resultado').innerHTML = `
    <div class="empty-state">
      <p>Os resultados das requisições aparecerão aqui...</p>
    </div>
  `;
}