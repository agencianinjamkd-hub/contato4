document.addEventListener('DOMContentLoaded', function() {
    // --- 1. DADOS DO CONTATO (PARA QR CODE) ---
    // (Mantido da versão anterior, com '\n' corrigido)
    const vcard_begin = 'BEGIN:VCARD\nVERSION:3.0\n';
    const nome = 'FN:Maximo Beal de Souza\n';
    const tel = 'TEL;TYPE=CELL:+5546999999991\n';
    const email = 'EMAIL:salesioninja@gmail.com\n';
    const site = 'URL;TYPE=Site:https://acessaronline.com.br\n';
    const instagram = 'URL;TYPE=Instagram:https://instagram.com/professor.salesio\n';
    const youtube = 'URL;TYPE=YouTube:https://youtube.com/@salesioninja\n';
    const tiktok = 'URL;TYPE=TikTok:https://tiktok.com/@salesio_ninja\n';
    const vcard_end = 'END:VCARD';

    const vcard_qr = vcard_begin + 
                  nome + 
                  tel + 
                  email + 
                  site + 
                  instagram +
                  youtube +
                  tiktok +
                  vcard_end;

    // --- 2. GERA O QR CODE DINAMICAMENTE ---
    if (typeof jQuery !== 'undefined' && jQuery.fn.qrcode) {
         jQuery('#qrcode').qrcode({
            width: 200,
            height: 200,
            text: vcard_qr, // Usa a string do QR Code
            fill: '#1e293b' // Cor de preenchimento
        });
    } else {
        console.error("As bibliotecas necessárias (jQuery ou qrcode.js) não estão carregadas.");
    }
    
    // --- 3. LÓGICA DO BOTÃO (ADICIONADA CONFORME INSTRUÇÃO) ---
    const btn = document.getElementById('btn-salvar-contato');
    
    if (btn) { // Adiciona verificação para segurança
        btn.addEventListener('click', function (e) {
          e.preventDefault();

          // Dados do vCard para o botão (conforme sua instrução)
          const vcard_btn = [
            'BEGIN:VCARD',
            'VERSION:3.0',
            'N:Beal de Souza;Maximo;;;',
            'FN:Maximo Beal de Souza',
            'TITLE:Prof. & Empreendedor Digital',
            'TEL;TYPE=CELL,VOICE:+5546999999991',
            'EMAIL;TYPE=INTERNET:salesioninja@gmail.com',
            'URL:https://agencianinjamkd-hub.github.io/contato/', // URL da sua instrução
            'END:VCARD'
          ].join('\r\n'); // Usa \r\n (CRLF)

          const dataUrl = 'data:text/vcard;charset=utf-8,' + encodeURIComponent(vcard_btn);

          // Tenta abrir em nova aba (melhor para mobile abrir no app de contatos)
          const win = window.open(dataUrl, '_blank', 'noopener');
          
          if (!win) {
            // Fallback: criar e clicar em link temporário (para caso de bloqueador de popup)
            const a = document.createElement('a');
            a.href = dataUrl;
            a.target = '_blank';
            document.body.appendChild(a);
            a.click();
            a.remove();
          }
        });
    } // Fim do if(btn)
});

