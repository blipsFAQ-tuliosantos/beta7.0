// ===================================
// SISTEMA DE MODO LEVE - OTIMIZAÇÃO DE PERFORMANCE
// Autor: Sistema FAQ Blips
// Versão: 1.0.0
// ===================================

/**
 * Configurações do Modo Leve
 */
const ModoLeveConfig = {
    storageKey: 'modoLeve',
    enabledValue: 'true',
    disabledValue: 'false',
    className: 'modo-leve',
    indicatorEnabled: true, // Mostra indicador visual quando ativo
    keyboardShortcut: true, // Habilita atalho Ctrl+L
    autoDetect: true, // Detecta computadores fracos automaticamente
};

/**
 * Classe principal do Modo Leve
 */
class ModoLeve {
    constructor() {
        this.isActive = false;
        this.button = null;
        this.indicator = null;
        this.init();
    }

    /**
     * Inicializa o sistema
     */
    init() {
        this.createButton();
        this.createIndicator();
        this.loadPreference();
        this.setupEventListeners();
        
        // Auto-detecta se o computador é fraco
        if (ModoLeveConfig.autoDetect) {
            this.autoDetectPerformance();
        }
        
        console.log('✅ Sistema de Modo Leve inicializado');
    }

    /**
     * Cria o botão de toggle
     */
    createButton() {
        // Verifica se o botão já existe
        if (document.getElementById('modo-leve-toggle')) {
            this.button = document.getElementById('modo-leve-toggle');
            return;
        }

        const button = document.createElement('button');
        button.id = 'modo-leve-toggle';
        button.setAttribute('aria-label', 'Alternar modo de desempenho');
        button.setAttribute('title', 'Clique para ativar/desativar o Modo Leve (Ctrl+L)');
        
        button.innerHTML = `
            <span class="icon">⚡</span>
            <span class="text">Modo Normal</span>
        `;
        
        button.addEventListener('click', () => this.toggle());
        
        document.body.appendChild(button);
        this.button = button;
    }

    /**
     * Cria o indicador visual (opcional)
     */
    createIndicator() {
        if (!ModoLeveConfig.indicatorEnabled) return;

        const indicator = document.createElement('div');
        indicator.className = 'modo-leve-indicator';
        indicator.innerHTML = '🚀 Modo Leve Ativo';
        
        document.body.appendChild(indicator);
        this.indicator = indicator;
    }

    /**
     * Carrega a preferência salva
     */
    loadPreference() {
        try {
            const saved = localStorage.getItem(ModoLeveConfig.storageKey);
            
            if (saved === ModoLeveConfig.enabledValue) {
                this.enable(false); // false = não salvar novamente
            } else {
                this.disable(false);
            }
        } catch (error) {
            console.warn('⚠️ Erro ao carregar preferência do Modo Leve:', error);
        }
    }

    /**
     * Salva a preferência
     */
    savePreference() {
        try {
            const value = this.isActive ? 
                ModoLeveConfig.enabledValue : 
                ModoLeveConfig.disabledValue;
            
            localStorage.setItem(ModoLeveConfig.storageKey, value);
        } catch (error) {
            console.warn('⚠️ Erro ao salvar preferência do Modo Leve:', error);
        }
    }

    /**
     * Alterna entre Modo Normal e Modo Leve
     */
    toggle() {
        if (this.isActive) {
            this.disable();
        } else {
            this.enable();
        }
    }

    /**
     * Ativa o Modo Leve
     * @param {boolean} save - Se deve salvar a preferência
     */
    enable(save = true) {
        document.body.classList.add(ModoLeveConfig.className);
        this.isActive = true;
        
        // Atualiza o botão
        if (this.button) {
            this.button.querySelector('.text').textContent = 'Modo Leve';
            this.button.querySelector('.icon').textContent = '🚀';
            this.button.setAttribute('aria-label', 'Modo Leve ativo - Clique para desativar');
        }
        
        // Salva preferência
        if (save) {
            this.savePreference();
        }
        
        // Dispara evento customizado
        this.dispatchEvent('modoLeveEnabled');
        
        console.log('✅ Modo Leve ATIVADO - Performance otimizada');
        
        // Mostra notificação temporária
        this.showNotification('🚀 Modo Leve Ativado', 'Performance otimizada para computadores mais fracos');
    }

    /**
     * Desativa o Modo Leve
     * @param {boolean} save - Se deve salvar a preferência
     */
    disable(save = true) {
        document.body.classList.remove(ModoLeveConfig.className);
        this.isActive = false;
        
        // Atualiza o botão
        if (this.button) {
            this.button.querySelector('.text').textContent = 'Modo Normal';
            this.button.querySelector('.icon').textContent = '⚡';
            this.button.setAttribute('aria-label', 'Modo Normal ativo - Clique para ativar Modo Leve');
        }
        
        // Salva preferência
        if (save) {
            this.savePreference();
        }
        
        // Dispara evento customizado
        this.dispatchEvent('modoLeveDisabled');
        
        console.log('✅ Modo Normal ATIVADO - Todos os efeitos visuais');
        
        // Mostra notificação temporária
        this.showNotification('⚡ Modo Normal Ativado', 'Todos os efeitos visuais estão ativos');
    }

    /**
     * Configura os event listeners
     */
    setupEventListeners() {
        // Atalho de teclado: Ctrl + L
        if (ModoLeveConfig.keyboardShortcut) {
            document.addEventListener('keydown', (e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
                    e.preventDefault();
                    this.toggle();
                }
            });
        }

        // Detecta mudanças de preferência em outras abas
        window.addEventListener('storage', (e) => {
            if (e.key === ModoLeveConfig.storageKey) {
                if (e.newValue === ModoLeveConfig.enabledValue) {
                    this.enable(false);
                } else {
                    this.disable(false);
                }
            }
        });

        // Respeita preferência de movimento reduzido do sistema
        const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (motionQuery.matches) {
            console.log('ℹ️ Sistema detectou preferência por movimento reduzido');
            // Opcionalmente, pode ativar o modo leve automaticamente
            // this.enable();
        }
    }

    /**
     * Auto-detecta se o computador é fraco e sugere Modo Leve
     */
    autoDetectPerformance() {
        // Detecta características de hardware fraco
        const isLowEndDevice = this.detectLowEndDevice();
        
        if (isLowEndDevice && !this.isActive) {
            // Sugere ativar o Modo Leve
            setTimeout(() => {
                this.showSuggestion();
            }, 3000); // Aguarda 3s após o carregamento
        }
    }

    /**
     * Detecta se é um dispositivo de baixo desempenho
     * @returns {boolean}
     */
    detectLowEndDevice() {
        // Verifica memória (se disponível)
        if (navigator.deviceMemory && navigator.deviceMemory < 4) {
            console.log('ℹ️ Detectado: Memória RAM baixa');
            return true;
        }

        // Verifica número de núcleos do processador
        if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
            console.log('ℹ️ Detectado: Processador com poucos núcleos');
            return true;
        }

        // Verifica conexão lenta (pode indicar dispositivo móvel/antigo)
        if (navigator.connection) {
            const connection = navigator.connection;
            if (connection.saveData || 
                connection.effectiveType === 'slow-2g' || 
                connection.effectiveType === '2g') {
                console.log('ℹ️ Detectado: Conexão lenta (modo de economia ativo)');
                return true;
            }
        }

        // Testa a performance de renderização
        const startTime = performance.now();
        for (let i = 0; i < 100000; i++) {
            Math.sqrt(i);
        }
        const endTime = performance.now();
        const duration = endTime - startTime;

        if (duration > 10) { // Se levou mais de 10ms para operações simples
            console.log('ℹ️ Detectado: Performance de processamento baixa');
            return true;
        }

        return false;
    }

    /**
     * Mostra sugestão para ativar o Modo Leve
     */
    showSuggestion() {
        const suggestion = document.createElement('div');
        suggestion.className = 'modo-leve-suggestion';
        suggestion.innerHTML = `
            <div style="
                position: fixed;
                bottom: 80px;
                right: 20px;
                background: rgba(252, 186, 40, 0.95);
                color: #000;
                padding: 16px 20px;
                border-radius: 12px;
                box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
                z-index: 9997;
                max-width: 320px;
                font-size: 14px;
                animation: slideIn 0.5s ease;
            ">
                <strong>💡 Sugestão:</strong><br>
                Detectamos que seu computador pode se beneficiar do <strong>Modo Leve</strong> para melhor performance.
                <div style="margin-top: 12px; display: flex; gap: 10px;">
                    <button onclick="modoLeveInstance.enable(); this.closest('.modo-leve-suggestion').remove();" 
                            style="flex: 1; padding: 8px; background: #000; color: #fff; border: none; border-radius: 6px; cursor: pointer; font-weight: 600;">
                        Ativar
                    </button>
                    <button onclick="this.closest('.modo-leve-suggestion').remove();" 
                            style="flex: 1; padding: 8px; background: rgba(0,0,0,0.2); color: #000; border: none; border-radius: 6px; cursor: pointer;">
                        Não, obrigado
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(suggestion);
        
        // Remove automaticamente após 10 segundos
        setTimeout(() => {
            if (suggestion.parentNode) {
                suggestion.remove();
            }
        }, 10000);
    }

    /**
     * Mostra notificação temporária
     * @param {string} title - Título da notificação
     * @param {string} message - Mensagem da notificação
     */
    showNotification(title, message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: rgba(0, 0, 0, 0.9);
            color: var(--neon-primary);
            padding: 16px 20px;
            border-radius: 12px;
            border: 1px solid rgba(252, 186, 40, 0.3);
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.5);
            z-index: 9996;
            max-width: 300px;
            font-size: 14px;
            animation: slideIn 0.3s ease;
        `;
        
        notification.innerHTML = `
            <strong style="display: block; margin-bottom: 4px;">${title}</strong>
            <span style="color: var(--text-secondary); font-size: 13px;">${message}</span>
        `;
        
        document.body.appendChild(notification);
        
        // Remove após 3 segundos
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    /**
     * Dispara evento customizado
     * @param {string} eventName - Nome do evento
     */
    dispatchEvent(eventName) {
        const event = new CustomEvent(eventName, {
            detail: { isActive: this.isActive }
        });
        window.dispatchEvent(event);
    }

    /**
     * Verifica se o Modo Leve está ativo
     * @returns {boolean}
     */
    isEnabled() {
        return this.isActive;
    }

    /**
     * Força ativação do Modo Leve (API pública)
     */
    forceEnable() {
        this.enable(true);
    }

    /**
     * Força desativação do Modo Leve (API pública)
     */
    forceDisable() {
        this.disable(true);
    }
}

// ===================================
// INICIALIZAÇÃO AUTOMÁTICA
// ===================================

let modoLeveInstance;

/**
 * Inicializa o sistema quando o DOM estiver pronto
 */
function initModoLeve() {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            modoLeveInstance = new ModoLeve();
        });
    } else {
        modoLeveInstance = new ModoLeve();
    }
}

// Inicia automaticamente
initModoLeve();

// ===================================
// API PÚBLICA (Funções Legacy)
// ===================================

/**
 * Alterna entre Modo Normal e Modo Leve (função pública)
 */
function toggleModoLeve() {
    if (modoLeveInstance) {
        modoLeveInstance.toggle();
    }
}

/**
 * Ativa o Modo Leve (função pública)
 */
function ativarModoLeve() {
    if (modoLeveInstance) {
        modoLeveInstance.enable();
    }
}

/**
 * Desativa o Modo Leve (função pública)
 */
function desativarModoLeve() {
    if (modoLeveInstance) {
        modoLeveInstance.disable();
    }
}

/**
 * Verifica se o Modo Leve está ativo (função pública)
 * @returns {boolean}
 */
function isModoLeveAtivo() {
    return modoLeveInstance ? modoLeveInstance.isEnabled() : false;
}

// ===================================
// EVENTOS DISPONÍVEIS
// ===================================

/**
 * Exemplo de uso dos eventos:
 * 
 * window.addEventListener('modoLeveEnabled', (e) => {
 *     console.log('Modo Leve foi ativado!');
 *     // Seu código aqui
 * });
 * 
 * window.addEventListener('modoLeveDisabled', (e) => {
 *     console.log('Modo Leve foi desativado!');
 *     // Seu código aqui
 * });
 */

// ===================================
// ANIMAÇÕES CSS INLINE
// ===================================

// Adiciona as animações necessárias ao documento
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(50px);
        }
    }
`;
document.head.appendChild(style);

// ===================================
// EXPORTAÇÃO (para módulos ES6)
// ===================================

// Se estiver usando módulos, pode exportar assim:
// export { ModoLeve, toggleModoLeve, ativarModoLeve, desativarModoLeve, isModoLeveAtivo };

console.log('✅ modo-leve.js carregado com sucesso');