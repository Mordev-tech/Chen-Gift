document.addEventListener('DOMContentLoaded', function() {
    const card = document.getElementById('birthdayCard');
    const music = document.getElementById('birthdayAudio');

    // Adiciona um 'ouvinte' para o evento de clique no cartão
    card.addEventListener('click', function() {
        
        // Verifica se o cartão já foi virado para não tocar a música de novo
        if (card.classList.contains('flipped')) {
            return; // Sai da função se já estiver virado
        }

        // Adiciona a classe 'flipped' para ativar a animação de virar no CSS
        card.classList.add('flipped');

        // Tenta tocar a música
        // Navegadores modernos exigem uma interação do usuário para tocar áudio
        music.play().catch(error => {
            console.log("O navegador impediu a reprodução automática. A interação do usuário é necessária.", error);
        });
    });
});