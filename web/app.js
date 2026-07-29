/* -------------------------------------------------------------
 * AI Prompt Hub - Core Logic
 * Handles rendering, filtering, dynamic forms and clipboard operations.
 * ------------------------------------------------------------- */

// --- Application State ---
const state = {
    prompts: typeof PROMPTS_DATA !== 'undefined' ? PROMPTS_DATA : [],
    filteredPrompts: [],
    selectedPrompt: null,
    activeCategory: 'all',
    searchQuery: '',
    theme: 'dark-theme'
};

// --- DOM Cache ---
const DOM = {
    themeToggle: document.getElementById('theme-toggle'),
    searchInput: document.getElementById('search-input'),
    filterBtns: document.querySelectorAll('.filter-btn'),
    promptList: document.getElementById('prompt-list'),
    promptCount: document.getElementById('prompt-count'),
    noSelection: document.getElementById('no-selection'),
    detailView: document.getElementById('prompt-detail-view'),
    
    // Detail View Elements
    title: document.getElementById('prompt-title'),
    categoryBadge: document.getElementById('prompt-category-badge'),
    description: document.getElementById('prompt-description'),
    models: document.getElementById('prompt-models'),
    variablesForm: document.getElementById('variables-form'),
    previewOutput: document.getElementById('preview-output'),
    btnCopy: document.getElementById('btn-copy'),
    btnDownload: document.getElementById('btn-download'),
    tipsCard: document.getElementById('tips-card'),
    tipsContent: document.getElementById('prompt-tips'),
    
    // Toast Notification
    toast: document.getElementById('toast'),
    toastMsg: document.getElementById('toast-message')
};

// --- Initializer ---
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    bindEvents();
    renderPromptList();
});

// --- Theme Management ---
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        state.theme = savedTheme;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
        state.theme = 'light-theme';
    }
    
    document.body.className = state.theme;
    updateThemeIcon();
}

function toggleTheme() {
    state.theme = state.theme === 'dark-theme' ? 'light-theme' : 'dark-theme';
    document.body.className = state.theme;
    localStorage.setItem('theme', state.theme);
    updateThemeIcon();
}

function updateThemeIcon() {
    const icon = DOM.themeToggle.querySelector('i');
    if (state.theme === 'dark-theme') {
        icon.className = 'fa-solid fa-sun';
    } else {
        icon.className = 'fa-solid fa-moon';
    }
}

// --- Event Binding ---
function bindEvents() {
    // Theme Toggle
    DOM.themeToggle.addEventListener('click', toggleTheme);
    
    // Search Input
    DOM.searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value.trim().toLowerCase();
        renderPromptList();
    });
    
    // Category Filters
    DOM.filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            DOM.filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.activeCategory = btn.dataset.category;
            renderPromptList();
        });
    });
    
    // Action Buttons
    DOM.btnCopy.addEventListener('click', copyPromptToClipboard);
    DOM.btnDownload.addEventListener('click', downloadPromptAsFile);
}

// --- Rendering List ---
function renderPromptList() {
    // Filter logic
    state.filteredPrompts = state.prompts.filter(prompt => {
        const matchesCategory = state.activeCategory === 'all' || prompt.category === state.activeCategory;
        
        const matchesSearch = !state.searchQuery || 
            prompt.title.toLowerCase().includes(state.searchQuery) ||
            prompt.description.toLowerCase().includes(state.searchQuery) ||
            (prompt.model && prompt.model.toLowerCase().includes(state.searchQuery)) ||
            prompt.raw_prompt.toLowerCase().includes(state.searchQuery);
            
        return matchesCategory && matchesSearch;
    });
    
    // Update count
    DOM.promptCount.textContent = state.filteredPrompts.length;
    
    // Render elements
    DOM.promptList.innerHTML = '';
    
    if (state.filteredPrompts.length === 0) {
        DOM.promptList.innerHTML = `<li class="empty-list-message" style="color: var(--text-muted); font-size: 0.85rem; padding: 1rem; text-align: center;">Eşleşen prompt bulunamadı.</li>`;
        return;
    }
    
    state.filteredPrompts.forEach(prompt => {
        const li = document.createElement('li');
        li.className = 'prompt-item';
        if (state.selectedPrompt && state.selectedPrompt.file_name === prompt.file_name) {
            li.classList.add('active');
        }
        
        li.innerHTML = `
            <div class="prompt-item-title">${escapeHtml(prompt.title)}</div>
            <div class="prompt-item-desc">${escapeHtml(prompt.description || 'Açıklama yok')}</div>
        `;
        
        li.addEventListener('click', () => {
            // Select item
            document.querySelectorAll('.prompt-item').forEach(el => el.classList.remove('active'));
            li.classList.add('active');
            selectPrompt(prompt);
        });
        
        DOM.promptList.appendChild(li);
    });
}

// --- Prompt Selection ---
function selectPrompt(prompt) {
    state.selectedPrompt = prompt;
    
    // UI toggle
    DOM.noSelection.classList.add('hidden');
    DOM.detailView.classList.remove('hidden');
    
    // Set metadata
    DOM.title.textContent = prompt.title;
    DOM.categoryBadge.textContent = getCategoryLabel(prompt.category);
    DOM.description.textContent = prompt.description || '';
    DOM.models.textContent = prompt.model || 'Evrensel (Tüm Modeller)';
    
    // Render variables form
    renderVariablesForm(prompt.placeholders);
    
    // Render tips section
    renderTips(prompt.tips);
    
    // Set initial preview output
    updatePreview();
    
    // Scroll to detail top
    DOM.detailView.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function getCategoryLabel(category) {
    const labels = {
        'coding': '💻 Kodlama',
        'images': '🎨 Görsel',
        'productivity': '🚀 Üretkenlik',
        'writing': '✍️ Yazarlık'
    };
    return labels[category] || category.toUpperCase();
}

// --- Dynamic Form Creation ---
function renderVariablesForm(placeholders) {
    DOM.variablesForm.innerHTML = '';
    
    if (!placeholders || placeholders.length === 0) {
        DOM.variablesForm.innerHTML = `<p style="color: var(--text-secondary); font-size: 0.9rem; text-align: center; margin: 1rem 0;"><i class="fa-solid fa-circle-info"></i> Bu şablonda dinamik değişken bulunmuyor, doğrudan kopyalayabilirsiniz.</p>`;
        return;
    }
    
    placeholders.forEach(ph => {
        const group = document.createElement('div');
        group.className = 'form-group';
        
        const label = document.createElement('label');
        label.textContent = ph;
        
        // Determine input type based on placeholder name or length
        let input;
        const lowerPh = ph.toLowerCase();
        if (lowerPh.includes('kod') || lowerPh.includes('metin') || lowerPh.includes('açıklama') || lowerPh.includes('görev') || lowerPh.includes('şema')) {
            input = document.createElement('textarea');
            input.rows = 4;
            input.placeholder = `${ph} giriniz...`;
        } else {
            input = document.createElement('input');
            input.type = 'text';
            input.placeholder = `${ph} yazınız...`;
        }
        
        input.dataset.placeholder = ph;
        input.addEventListener('input', updatePreview);
        
        group.appendChild(label);
        group.appendChild(input);
        DOM.variablesForm.appendChild(group);
    });
}

// --- Preview Generation ---
function updatePreview() {
    if (!state.selectedPrompt) return;
    
    let text = state.selectedPrompt.raw_prompt;
    
    // Get form inputs
    const inputs = DOM.variablesForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        const ph = input.dataset.placeholder;
        const val = input.value.trim();
        
        // If user entered value, replace, otherwise leave original [PLACEHOLDER] representation
        if (val) {
            text = text.replaceAll(`[${ph}]`, val);
        }
    });
    
    DOM.previewOutput.textContent = text;
}

// --- Render Tips ---
function renderTips(tipsText) {
    if (!tipsText) {
        DOM.tipsCard.classList.add('hidden');
        return;
    }
    
    DOM.tipsCard.classList.remove('hidden');
    
    // Convert basic markdown bullets * and \n to HTML
    let htmlContent = '';
    const lines = tipsText.split('\n');
    let inList = false;
    
    lines.forEach(line => {
        const trimmed = line.trim();
        if (trimmed.startsWith('*') || trimmed.startsWith('-')) {
            if (!inList) {
                htmlContent += '<ul>';
                inList = true;
            }
            htmlContent += `<li>${escapeHtml(trimmed.substring(1).trim())}</li>`;
        } else if (trimmed === '') {
            if (inList) {
                htmlContent += '</ul>';
                inList = false;
            }
            htmlContent += '<br>';
        } else {
            if (inList) {
                htmlContent += '</ul>';
                inList = false;
            }
            htmlContent += `<p>${escapeHtml(trimmed)}</p>`;
        }
    });
    
    if (inList) {
        htmlContent += '</ul>';
    }
    
    DOM.tipsContent.innerHTML = htmlContent;
}

// --- Actions (Copy & Download) ---
function copyPromptToClipboard() {
    const text = DOM.previewOutput.textContent;
    if (!text) return;
    
    navigator.clipboard.writeText(text)
        .then(() => {
            showToast('Prompt başarıyla panoya kopyalandı!');
        })
        .catch(err => {
            console.error('Kopyalama başarısız: ', err);
            // Fallback for older browsers
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed'; // Avoid scrolling to bottom
            document.body.appendChild(textarea);
            textarea.focus();
            textarea.select();
            try {
                document.execCommand('copy');
                showToast('Prompt başarıyla kopyalandı!');
            } catch (e) {
                alert('Pano erişimi başarısız oldu, lütfen manuel kopyalayın.');
            }
            document.body.removeChild(textarea);
        });
}

function downloadPromptAsFile() {
    if (!state.selectedPrompt) return;
    
    const text = DOM.previewOutput.textContent;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    
    // Generate safe filename
    const safeTitle = state.selectedPrompt.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    const filename = `${safeTitle}-output.txt`;
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    
    // Cleanup
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('Dosya indirme başlatıldı!');
}

// --- UI Notification ---
let toastTimeout;
function showToast(message) {
    DOM.toastMsg.textContent = message;
    DOM.toast.classList.remove('hidden');
    
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        DOM.toast.classList.add('hidden');
    }, 3000);
}

// --- Helpers ---
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
