// ===== DATA =====
const servicesData = [
    { icon: 'fa-solid fa-window-maximize', title: 'Instalação de Softwares', description: 'Pacote Office, antivírus, drivers e aplicativos essenciais', features: ['Microsoft Office', 'Antivírus (Kaspersky, Avast)', 'Drivers atualizados', 'Softwares de produtividade'], price: '15.000 AOA', key: 'software' },
    { icon: 'fa-solid fa-laptop-medical', title: 'Manutenção de Computadores', description: 'Diagnóstico completo, limpeza e otimização do sistema', features: ['Diagnóstico gratuito', 'Limpeza interna completa', 'Otimização do Windows', 'Relatório detalhado'], price: '20.000 AOA', key: 'manutencao' },
    { icon: 'fa-solid fa-hard-drive', title: 'Troca de HD para SSD', description: 'Migração completa com backup de todos os seus dados', features: ['Backup dos dados', 'Clonagem do sistema', 'Instalação do SSD', 'Teste de performance'], price: '25.000 AOA', key: 'ssd' },
    { icon: 'fa-brands fa-linux', title: 'Instalação de Sistemas', description: 'Windows 10/11, Linux Mint, Kali Linux e outros', features: ['Windows 10/11 Pro', 'Linux Mint', 'Kali Linux', 'Ubuntu, Debian e outros'], price: '18.000 AOA', key: 'sistema' },
    { icon: 'fa-solid fa-satellite-dish', title: 'GPS Standard', description: '📍 Localização | 🎤 Escuta | 🔒 Bloqueio', features: ['📍 Localização em tempo real', '🎤 Escuta ambiente (áudio)', '🔒 Bloqueio remoto do motor', '📱 App Android/iOS'], price: '75.000 AOA', key: 'gps_standard', badge: 'Mais Vendido' },
    { icon: 'fa-solid fa-satellite', title: 'GPS Premium', description: '📍 Localização | 🎤 Escuta | 🔒 Bloqueio | 🚨 Pânico', features: ['📍 Localização em tempo real', '🎤 Escuta ambiente (áudio)', '🔒 Bloqueio remoto do motor', '🚨 Botão de pânico', '📱 App Android/iOS', '💬 Suporte prioritário 24/7'], price: '80.000 AOA', key: 'gps_premium', featured: true, badge: 'Premium' },
    { icon: 'fa-solid fa-headset', title: 'Suporte Técnico Remoto', description: 'Assistência online via TeamViewer ou AnyDesk', features: ['Conexão segura', 'Resolução rápida', 'Sem deslocação', 'Disponível 24/7'], price: '10.000 AOA', key: 'remoto' }
];

const servicePrices = { software: 15000, manutencao: 20000, ssd: 25000, sistema: 18000, gps_standard: 75000, gps_premium: 80000, remoto: 10000, gps: 75000 };

const distanceMap = {
    belas: { km: 15, min: 25 },
    cacuaco: { km: 28, min: 45 },
    cazenga: { km: 12, min: 20 },
    'icolo-e-bengo': { km: 40, min: 60 },
    'kilamba-kiaxi': { km: 8, min: 15 },
    luanda: { km: 10, min: 18 },
    quiçama: { km: 55, min: 80 },
    talatona: { km: 3, min: 8 },
    viana: { km: 18, min: 30 }
};

// ===== RENDER SERVICES (used on index.html and servicos.html) =====
function renderServices() {
    const grid = document.getElementById('servicesGrid');
    if (!grid) return;
    grid.innerHTML = servicesData.map(s => {
        const featuredClass = s.featured ? ' featured' : '';
        const badgeHTML = s.badge ? `<div class="service-badge">${s.badge}</div>` : '';
        const btnClass = s.featured ? ' gold' : '';
        return `
        <div class="service-card${featuredClass}">
            ${badgeHTML}
            <div class="service-icon-wrapper"><i class="${s.icon}"></i></div>
            <h3>${s.title}</h3>
            <p class="desc">${s.description}</p>
            <ul class="service-features">${s.features.map(f => {
                let iconClass = 'fa-check-circle';
                if (f.includes('🎤')) iconClass = 'fa-microphone';
                if (f.includes('🔒')) iconClass = 'fa-lock';
                if (f.includes('🚨')) iconClass = 'fa-bell';
                if (f.includes('📍')) iconClass = 'fa-map-marker-alt';
                return `<li><i class="fas ${iconClass}"></i> ${f}</li>`;
            }).join('')}</ul>
            <div class="service-price-row">
                <span class="service-price">${s.price}</span>
                <button class="btn-service${btnClass}" onclick="openServiceModal('${s.key}')"><i class="fas fa-arrow-right"></i> Solicitar</button>
            </div>
        </div>`;
    }).join('');
}

// ===== CALCULATOR =====
function calculateDisplacement() {
    const location = document.getElementById('calcLocation');
    const municipio = document.getElementById('calcMunicipio');
    const serviceKey = document.getElementById('calcService');
    const resultDiv = document.getElementById('calcResult');
    
    if (!location || !municipio || !serviceKey || !resultDiv) return;
    
    const locationVal = location.value.trim();
    const municipioVal = municipio.value;
    const serviceKeyVal = serviceKey.value;
    
    if (!locationVal) { alert('Por favor, insira a sua localização.'); return; }
    if (!municipioVal) { alert('Por favor, selecione o município.'); return; }
    if (!serviceKeyVal) { alert('Por favor, selecione o serviço desejado.'); return; }
    
    const distData = distanceMap[municipioVal] || { km: 12, min: 20 };
    const costPerKm = 500;
    const travelCost = Math.ceil(distData.km * costPerKm);
    const servicePrice = servicePrices[serviceKeyVal] || 0;
    
    document.getElementById('rDistance').textContent = distData.km + ' km';
    document.getElementById('rDuration').textContent = distData.min + ' min';
    document.getElementById('rServicePrice').textContent = servicePrice.toLocaleString() + ' AOA';
    document.getElementById('rCostPerKm').textContent = travelCost.toLocaleString() + ' AOA';
    document.getElementById('rTotal').textContent = travelCost.toLocaleString() + ' AOA';
    
    resultDiv.classList.add('show');
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ===== SERVICE MODAL =====
function openServiceModal(serviceKey = '') {
    const serviceSelect = document.getElementById('reqService');
    if (serviceSelect && serviceKey) {
        serviceSelect.value = serviceKey;
    }
    const modal = document.getElementById('serviceModal');
    if (modal) {
        openModal('serviceModal');
    } else {
        // Fallback: redirect to contact page
        window.location.href = 'contato.html';
    }
}

function handleServiceRequest(event) {
    event.preventDefault();
    const name = document.getElementById('reqName').value.trim();
    const phone = document.getElementById('reqPhone').value.trim();
    const email = document.getElementById('reqEmail').value.trim();
    const service = document.getElementById('reqService').value;
    const location = document.getElementById('reqLocation').value.trim();
    const municipio = document.getElementById('reqMunicipio').value;
    const details = document.getElementById('reqDetails').value.trim();
    
    hideAllErrors();
    let valid = true;
    
    if (!name || name.length < 3) { showError('reqNameError', 'Nome completo é obrigatório (mín. 3 caracteres).'); valid = false; }
    if (!phone || phone.length < 9) { showError('reqPhoneError', 'Telefone/WhatsApp válido é obrigatório.'); valid = false; }
    if (!service) { showError('reqServiceError', 'Selecione o serviço pretendido.'); valid = false; }
    if (!location || location.length < 5) { showError('reqLocationError', 'A localização é obrigatória para a deslocação da equipa.'); valid = false; }
    if (!municipio) { showError('reqMunicipioError', 'Selecione o município.'); valid = false; }
    
    if (!valid) return;
    
    const distData = distanceMap[municipio] || { km: 12, min: 20 };
    const costPerKm = 500;
    const travelCost = Math.ceil(distData.km * costPerKm);
    const servicePrice = servicePrices[service] || 0;
    const serviceName = document.getElementById('reqService').selectedOptions[0].text;
    
    const requestData = {
        id: Date.now(),
        name,
        phone,
        email,
        service: serviceName,
        location,
        municipio,
        distanceKm: distData.km,
        durationMin: distData.min,
        travelCost,
        servicePrice,
        total: servicePrice + travelCost,
        details,
        createdAt: new Date().toISOString()
    };
    
    const requests = JSON.parse(localStorage.getItem('dctech_requests') || '[]');
    requests.push(requestData);
    localStorage.setItem('dctech_requests', JSON.stringify(requests));
    
    document.getElementById('serviceForm').reset();
    closeModal('serviceModal');
    showNotification(`✅ Pedido enviado! Equipa DC Tech chega em ${distData.min} min. Deslocação: ${travelCost.toLocaleString()} AOA.`);
    
    setTimeout(() => {
        const whatsappMsg = encodeURIComponent(
            `Olá DC Tech! Acabei de solicitar um serviço.\n\n` +
            `👤 Nome: ${name}\n📞 Telefone: ${phone}\n🔧 Serviço: ${serviceName}\n` +
            `📍 Localização: ${location}, ${municipio}\n📏 Distância: ${distData.km} km (~${distData.min} min)\n` +
            `💰 Custo deslocação: ${travelCost.toLocaleString()} AOA\n💵 Preço serviço: ${servicePrice.toLocaleString()} AOA\n` +
            (details ? `📝 Detalhes: ${details}` : '')
        );
        window.open(`https://wa.me/244947092305?text=${whatsappMsg}`, '_blank');
    }, 1500);
}

// ===== CONTACT FORM =====
function handleContactSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const phone = document.getElementById('contactPhone').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();
    
    hideAllErrors();
    let valid = true;
    
    if (!name) { showError('contactNameError', 'Nome é obrigatório.'); valid = false; }
    if (!phone || phone.length < 9) { showError('contactPhoneError', 'Telefone válido é obrigatório.'); valid = false; }
    if (!email || !email.includes('@')) { showError('contactEmailError', 'E-mail válido é obrigatório.'); valid = false; }
    if (!message) { showError('contactMessageError', 'Escreva uma mensagem.'); valid = false; }
    
    if (!valid) return;
    
    const contactData = { id: Date.now(), name, phone, email, message, createdAt: new Date().toISOString() };
    const contacts = JSON.parse(localStorage.getItem('dctech_contacts') || '[]');
    contacts.push(contactData);
    localStorage.setItem('dctech_contacts', JSON.stringify(contacts));
    
    showNotification('✅ Mensagem enviada com sucesso! Entraremos em contacto brevemente.');
    document.getElementById('contactForm').reset();
}

// ===== AUTH =====
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    hideAllErrors();
    let valid = true;
    
    if (!email || !email.includes('@')) { showError('loginEmailError', 'E-mail válido é obrigatório.'); valid = false; }
    if (!password || password.length < 6) { showError('loginPasswordError', 'Senha (mín. 6 caracteres).'); valid = false; }
    
    if (!valid) return;
    
    const users = JSON.parse(localStorage.getItem('dctech_users') || '[]');
    const user = users.find(u => u.email === email);
    
    if (!user) { showError('loginGeneralError', 'Conta não encontrada. Cadastre-se.'); return; }
    if (user.password !== password) { showError('loginGeneralError', 'Senha incorreta.'); return; }
    
    localStorage.setItem('dctech_token', 'token_' + Date.now());
    localStorage.setItem('dctech_user', JSON.stringify({ id: user.id, name: user.name, email: user.email, phone: user.phone }));
    
    showNotification(`👋 Bem-vindo de volta, ${user.name}!`);
    setTimeout(() => { window.location.href = 'index.html'; }, 1500);
}

function handleRegister(event) {
    event.preventDefault();
    const name = document.getElementById('registerName').value.trim();
    const phone = document.getElementById('registerPhone').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirm = document.getElementById('registerConfirmPassword').value;
    
    hideAllErrors();
    let valid = true;
    
    if (!name || name.length < 3) { showError('registerNameError', 'Nome (mín. 3 caracteres).'); valid = false; }
    if (!phone || phone.length < 9) { showError('registerPhoneError', 'Telefone válido é obrigatório.'); valid = false; }
    if (!email || !email.includes('@')) { showError('registerEmailError', 'E-mail válido é obrigatório.'); valid = false; }
    if (!password || password.length < 6) { showError('registerPasswordError', 'Senha (mín. 6 caracteres).'); valid = false; }
    if (password !== confirm) { showError('registerConfirmPasswordError', 'As senhas não conferem.'); valid = false; }
    
    if (!valid) return;
    
    const users = JSON.parse(localStorage.getItem('dctech_users') || '[]');
    if (users.find(u => u.email === email)) { showError('registerGeneralError', 'E-mail já cadastrado.'); return; }
    
    const newUser = { id: Date.now(), name, phone, email, password, createdAt: new Date().toISOString() };
    users.push(newUser);
    localStorage.setItem('dctech_users', JSON.stringify(users));
    localStorage.setItem('dctech_token', 'token_' + Date.now());
    localStorage.setItem('dctech_user', JSON.stringify({ id: newUser.id, name, email, phone }));
    
    showNotification(`🎉 Conta criada com sucesso! Bem-vindo, ${name}!`);
    setTimeout(() => { window.location.href = 'index.html'; }, 1500);
}

// ===== HELPERS =====
function showError(id, msg) {
    const el = document.getElementById(id);
    if (el) { el.textContent = msg; el.classList.add('show'); }
}

function hideAllErrors() {
    document.querySelectorAll('.form-error').forEach(e => { e.classList.remove('show'); e.textContent = ''; });
}

function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) { modal.classList.add('active'); document.body.style.overflow = 'hidden'; }
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) { modal.classList.remove('active'); document.body.style.overflow = ''; }
}

function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('active');
    document.getElementById('hamburger').classList.toggle('active');
}

function showNotification(msg) {
    const notif = document.getElementById('notification');
    const msgSpan = document.getElementById('notificationMsg');
    if (notif && msgSpan) {
        msgSpan.textContent = msg;
        notif.classList.add('show');
        setTimeout(() => notif.classList.remove('show'), 5000);
    }
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    renderServices();
    
    // Close modals on overlay click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', function(e) {
            if (e.target === this) this.classList.remove('active');
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
    
    // Close mobile menu on link click
    document.querySelectorAll('#navLinks a').forEach(link => {
        link.addEventListener('click', () => {
            document.getElementById('navLinks').classList.remove('active');
            document.getElementById('hamburger').classList.remove('active');
        });
    });
});