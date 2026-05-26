/* ==========================================================================
   INTERATIVIDADE JAVASCRIPT - JC ELETRODIESEL
   Calculadora de Downtime, Menu Mobile, Tabs de Serviços, FAQ & Lead WhatsApp
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. MENU MOBILE (HAMBÚRGUER)
       ========================================================================== */
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Fechar menu ao clicar em qualquer link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Fechar menu ao clicar fora
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !menuToggle.contains(e.target) && navMenu.classList.contains('active')) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }


    /* ==========================================================================
       2. TABS INTERATIVAS DE SERVIÇOS
       ========================================================================== */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    if (tabBtns.length > 0 && tabPanes.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetTab = btn.getAttribute('data-tab');

                // Remover classe ativa de todos os botões e panes
                tabBtns.forEach(b => b.classList.remove('active'));
                tabPanes.forEach(p => p.classList.remove('active'));

                // Adicionar classe ativa no botão clicado e no respectivo painel
                btn.classList.add('active');
                const activePane = document.getElementById(targetTab);
                if (activePane) {
                    activePane.classList.add('active');
                }
            });
        });
    }


    /* ==========================================================================
       3. CALCULADORA DE DOWNTIME (FROTISTAS B2B)
       ========================================================================== */
    const numVeiculosInput = document.getElementById('numVeiculos');
    const faturamentoDiarioInput = document.getElementById('faturamentoDiario');
    const diasParadosInput = document.getElementById('diasParados');
    
    const lossValueEl = document.getElementById('lossValue');
    const savingsValueEl = document.getElementById('savingsValue');

    function formatCurrency(val) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(val);
    }

    function calculateDowntime() {
        if (!numVeiculosInput || !faturamentoDiarioInput || !diasParadosInput) return;

        const numVeiculos = parseInt(numVeiculosInput.value) || 0;
        const faturamentoDiario = parseFloat(faturamentoDiarioInput.value) || 0;
        const diasParados = parseInt(diasParadosInput.value) || 0;

        // Prejuízo Total = Veículos * Faturamento Diário * Dias Parados
        const totalLoss = numVeiculos * faturamentoDiario * diasParados;

        // Economia de Downtime projetada com plano de manutenção (40% de redução no tempo de parada)
        const totalSavings = totalLoss * 0.40;

        // Atualizar interface
        if (lossValueEl) {
            lossValueEl.textContent = formatCurrency(totalLoss);
        }
        if (savingsValueEl) {
            savingsValueEl.textContent = formatCurrency(totalSavings);
        }
    }

    // Ouvir alterações nos inputs da calculadora
    if (numVeiculosInput && faturamentoDiarioInput && diasParadosInput) {
        [numVeiculosInput, faturamentoDiarioInput, diasParadosInput].forEach(input => {
            input.addEventListener('input', calculateDowntime);
            input.addEventListener('change', calculateDowntime);
        });

        // Inicializar cálculo na primeira carga
        calculateDowntime();
    }


    /* ==========================================================================
       4. FAQ ACCORDION
       ========================================================================== */
    const faqTriggers = document.querySelectorAll('.faq-trigger');

    if (faqTriggers.length > 0) {
        faqTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const parent = trigger.parentElement;
                const isActive = parent.classList.contains('active');

                // Fechar todos os itens do FAQ abertos
                document.querySelectorAll('.faq-item').forEach(item => {
                    item.classList.remove('active');
                });

                // Se o clicado não estava ativo, ativar ele
                if (!isActive) {
                    parent.classList.add('active');
                }
            });
        });
    }


    /* ==========================================================================
       5. FORMULÁRIO DE ORÇAMENTO INTELIGENTE (WHATSAPP DE CHUMBO)
       ========================================================================== */
    const leadForm = document.getElementById('leadForm');

    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Obter os valores preenchidos no formulário
            const nome = document.getElementById('formName').value.trim();
            const telefone = document.getElementById('formPhone').value.trim();
            const perfilSelect = document.getElementById('formProfile');
            const perfil = perfilSelect.options[perfilSelect.selectedIndex].text;
            const veiculo = document.getElementById('formVehicle').value.trim();
            const mensagem = document.getElementById('formMessage').value.trim();

            // Formatar mensagem final de forma técnica e profissional
            const textoMensagem = 
`Olá JC Eletrodiesel! 

Gostaria de solicitar uma análise técnica de orçamento rápido enviado pelo site.

📌 *DADOS DO SOLICITANTE:*
• *Nome/Razão Social:* ${nome}
• *WhatsApp de Contato:* ${telefone}
• *Perfil do Cliente:* ${perfil}

🚗 *INFORMAÇÕES OPERACIONAIS:*
• *Modelo do Veículo/Motor:* ${veiculo}
• *Sintoma/Serviço Necessário:* ${mensagem}

---
*Enviado automaticamente pelo Gerador de Orçamentos do Site JC Eletrodiesel.*`;

            // Codificar texto para URL
            const urlWhatsApp = `https://wa.me/5571987413376?text=${encodeURIComponent(textoMensagem)}`;

            // Redirecionar usuário para o WhatsApp oficial
            window.open(urlWhatsApp, '_blank');
        });
    }

    /* ==========================================================================
       6. HEADER STICKY E MUDANÇA DE COR AO ROLAR
       ========================================================================== */
    const header = document.querySelector('.main-header');
    
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.padding = '10px 0';
                header.style.backgroundColor = 'rgba(6, 8, 12, 0.95)';
                header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
            } else {
                header.style.padding = '15px 0';
                header.style.backgroundColor = 'rgba(8, 10, 15, 0.75)';
                header.style.boxShadow = 'none';
            }
        });
    }

});
