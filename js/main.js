// Boas vindas de acordo com horário
const msgBoasVindas = document.getElementById('welcome-message');
if (msgBoasVindas) {
    const hora = new Date().getHours();
    if (hora < 12) {
        msgBoasVindas.innerText = "Bom dia! Bem-vindo ao seu espaço de cuidado.";
    } else if (hora < 18) {
        msgBoasVindas.innerText = "Boa tarde! Bem-vindo ao seu espaço de cuidado.";
    } else {
        msgBoasVindas.innerText = "Boa noite! Bem-vindo ao seu espaço de cuidado.";
    }
}

const dicasDeSaude = [
    {
        titulo: "Hidratação Constante",
        texto: "Beber água regularmente melhora o foco e a energia. Tente manter uma garrafa sempre por perto para criar o hábito."
    },
    {
        titulo: "Pausas Ativas",
        texto: "A cada 1 hora de trabalho, levante-se e alongue-se por 5 minutos. Isso ajuda a prevenir dores musculares e melhora a circulação."
    },
    {
        titulo: "Vínculo Social",
        texto: "Conversar com amigos ou familiares reduz o estresse. O cuidado com a saúde mental é parte fundamental do bem-estar integral."
    },
    {
        titulo: "Alimentação Consciente",
        texto: "Evite usar o celular enquanto come. Sinta o sabor dos alimentos e respeite os sinais de saciedade do seu corpo."
    },
    {
        titulo: "Sono de Qualidade",
        texto: "Tente manter um horário fixo para dormir. Um sono reparador fortalece o sistema imunológico e a saúde do coração."
    }
];


let indiceAtual = 0;

// Movimentação do carrossel
document.addEventListener('DOMContentLoaded', () => {
    
    // Captura dos elementos do DOM
    const containerDica = document.getElementById('tip-container');
    const botaoAnterior = document.getElementById('prev-btn');
    const botaoProximo = document.getElementById('next-btn');

    // Verificação de segurança: Só executa se os elementos existirem na página atual
    if (containerDica && botaoAnterior && botaoProximo) {
        
        // Função para atualizar o conteúdo do card na tela
        const atualizarCard = (index) => {
            const dica = dicasDeSaude[index];
            
            // Injeta o HTML dinamicamente usando Template Literals
            containerDica.innerHTML = `
                <div class="tip-card">
                    <h3>${dica.titulo}</h3>
                    <p>${dica.texto}</p>
                </div>
            `;
        };

        // Evento: Clique no botão PRÓXIMO
        botaoProximo.addEventListener('click', () => {
            indiceAtual = (indiceAtual + 1) % dicasDeSaude.length; // Lógica circular: Se chegar no fim, volta para o primeiro (0)
            atualizarCard(indiceAtual);
        });

        // Evento: Clique no botão ANTERIOR
        botaoAnterior.addEventListener('click', () => {
            indiceAtual = (indiceAtual - 1 + dicasDeSaude.length) % dicasDeSaude.length; // Lógica circular: Se estiver no primeiro, vai para o último
            atualizarCard(indiceAtual);
        });

        // Renderiza a primeira dica assim que a página carrega
        atualizarCard(indiceAtual);
        
        console.log("Portal Saúde & Vínculo: Carrossel inicializado com sucesso!");
    }
});


