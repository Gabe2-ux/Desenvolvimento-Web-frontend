document.getElementById('triagem-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede a página de recarregar

    // Pegar valores que usuário selecionou
    const nome = document.getElementById('user-name').value;
    const motivo = document.getElementById('main-reason').value;
    const urgencia = document.querySelector('input[name="urgency"]:checked').value;

    // Elementos onde vamos exibir a resposta
    const resultArea = document.getElementById('result-area');
    const resultTitle = document.getElementById('result-title');
    const resultText = document.getElementById('result-text');

    // Lógica de recomendação
    let recomendacao = "";
    let local = "";

    if (motivo === "sintomas") {
        local = "Clínico Geral";
        recomendacao = `Olá, ${nome}. Com base nos sintomas e na urgência ${urgencia}, recomendamos uma consulta com um ${local} para uma avaliação física detalhada.`;
    } else if (motivo === "emocional") {
        local = "Psicologia ou Psiquiatria";
        recomendacao = `Sentimos muito que esteja passando por isso, ${nome}. O cuidado com a mente é fundamental. Sugerimos agendar um acolhimento com nossa equipe de ${local}.`;
    } else if (motivo === "rotina") {
        local = "Medicina Preventiva";
        recomendacao = `Parabéns pela proatividade, ${nome}! Manter os exames em dia é a melhor forma de cuidado. O setor de ${local} está pronto para te receber.`;
    } else {
        local = "Nutrição ou Bem-estar";
        recomendacao = `Excelente escolha, ${nome}. Pequenos hábitos mudam vidas. Recomendamos conversar com nossos especialistas em ${local}.`;
    }

    // Exibir resultado
    resultTitle.innerText = "Nossa recomendação para você:";
    resultText.innerText = recomendacao;
    resultArea.classList.remove('hidden');
});