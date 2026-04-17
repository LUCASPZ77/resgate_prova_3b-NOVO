

const btnBuscar = document.getElementById('btn-buscar');
const containerFixo = document.getElementById('lista-posts');


const meusDados = [
    { titulo: "Desenvolvimento Mobile", corpo: "Explorando as fronteiras das aplicações nativas e híbridas no 3º ano." },
    { titulo: "Arquitetura de Software", corpo: "A importância de separar HTML, CSS e JS para um código limpo." },
    { titulo: "Interface do Usuário", corpo: "Criando experiências fluidas com design moderno e responsivo." },
    { titulo: "Lógica de Programação", corpo: "Transformando requisitos complexos em funções JavaScript eficientes." },
    { titulo: "Consumo de APIs", corpo: "Como integrar sistemas e buscar dados de fontes externas com Fetch." },
    { titulo: "Versionamento com Git", corpo: "Garantindo a segurança do código e colaboração entre desenvolvedores." },
    { titulo: "Estilização com CSS3", corpo: "Uso de Grid e Flexbox para layouts complexos e elegantes." },
    { titulo: "Manipulação do DOM", corpo: "Alterando elementos da página em tempo real com eventos de clique." },
    { titulo: "Tratamento de Dados", corpo: "Processando listas de objetos e renderizando componentes dinâmicos." },
    { titulo: "Conclusão de Projeto", corpo: "Entrega de uma aplicação funcional, corrigida e documentada." }
];

function renderizarDados() {
    
    containerFixo.innerHTML = '';

    
    meusDados.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('post-card');

        card.innerHTML = `
            <h3>${item.titulo}</h3>
            <p>${item.corpo}</p>
        `;

        containerFixo.appendChild(card);
    });

    
    btnBuscar.innerText = "Dados Carregados ✔";
    btnBuscar.style.backgroundColor = "#28a745";
}


btnBuscar.addEventListener('click', renderizarDados);