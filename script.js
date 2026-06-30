const form = document.getElementById('formCadastro');
const lista = document.getElementById('listaPessoas');
const mensagemErro = document.getElementById('mensagemErro');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const estado = document.getElementById('estado').value.trim();
  const email = document.getElementById('email').value.trim();
  const cidade = document.getElementById('cidade').value.trim();

  if (nome === '' || cidade === '') {
    mensagemErro.textContent = 'Por favor, preencha todos os campos obrigatórios.';
    mensagemErro.className = 'erro-visivel';
    return; // Para a execução do código aqui e não cadastra
  }
   if (nome.length < 3) {
    mensagemErro.textContent = 'O nome precisa ter pelo menos 3 caracteres.';
    mensagemErro.className = 'erro-visivel';
    return; // Para a execução
  }
    const div = document.createElement('div');
  div.classList.add('pessoa');
    div.textContent = `${nome} - ${cidade}`; 
  lista.appendChild(div);

  // Limpa o formulário após o sucesso
  form.reset();

const divpessoa = document.createElement('div');
  divpessoa.classList.add('pessoa');
  divpessoa.textContent = `${nome} - ${cidade} ${email ? ` - ${estado}` : ''}`;
  lista.appendChild(divpessoa);

  formCadastro.reset();
});

let marcacaoAtual = null;

document.getElementById("searchBtn") .addEventListener("click", async() => { const query=document.getElementById("searchInput").value.trim();
   if (!query) return;
  
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`;
 
  try{
    const response = await fetch(url);
    const results = await response.json();

    if (results.length > 0) {
      const { lat , lon , display_name} = results[0];

      if (marcacaoAtual){ 
        map.removeLayer(marcacaoAtual );
}

   marcacaoAtual= L.marker([lat , lon]).addTo(map)
   .bindPopup(display_name)
   .openPopup()
    
   map.setView([lat,lon],20);
    }
    else {
      alert('Nenhum resultado encontrado para esta busca.');
    }
  } catch (error) {
    console.error('Erro na busca:', error);
    alert('Ocorreu um erro ao buscar o local.');
  }
});


    const btnMudarCor = document.getElementById('btn-mudar-cor');

    // Função para gerar uma cor hexadecimal aleatória
    const corAleatoria = () => {
      // Gera um número entre 0 e 0xFFFFFF e converte para hexadecimal com 6 dígitos
      const hex = Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
      return `#${hex}`;
    };

    btnMudarCor.addEventListener('click', () => {
      const novaCor = corAleatoria();
      document.body.style.backgroundColor = novaCor;
      console.log('Cor alterada para:', novaCor);
    });



