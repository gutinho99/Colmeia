// ==========================================
// 1. BANCO DE DADOS DOS PRODUTOS (SEPARADO POR CATEGORIAS)
// ==========================================

const relogios = [
    { id: 1, name: "Galaxy Fit 3 PRETO", price: 209.90, competitorPrice: 284.90, brand: "Samsung", category: "Relogios", description: "O Samsung Smartwatch Galaxy Fit3, É um acessório indispensável para quem busca praticidade e estilo.", img: "https://http2.mlstatic.com/D_NQ_NP_2X_968132-MLB108423127727_032026-F.webp" },
     { id: 2, name: "Garmin FORERUNNER 55 PRETO", price: 950.00, competitorPrice: 1299.00, brand: "Garmin", category: "Relogios", description: "O Garmin Forerunner 55 é um smartwatch completo, desenvolvido para quem busca elevar a performance nos treinos, acompanhar métricas de saúde com precisão e manter uma rotina mais ativa e equilibrada.", img: "https://http2.mlstatic.com/D_NQ_NP_2X_865017-MLB88186787260_072025-F.webp" },
         { id: 3, name: "Relógio Mormaii Mopc21jas PRETO", price: 145.90, competitorPrice: 206.26 , brand: "Mormaii", category: "Relogios", description: "O relógio masculino Mormaii MOPC21JAS/8L é um modelo de grande sucesso, e agora chega em versão com pulseira de silicone, trazendo um estilo mais esportivo. ", img: "https://http2.mlstatic.com/D_NQ_NP_2X_746200-MLB82786137771_022025-F.webp" },


];


const perfumes = [
    { id: 4, name: "Idôle Lancôme 100ML", price: 350.00, competitorPrice: 619.00, brand: "Lancome", category: "Perfumes", description: "Rosa Centifolia e Rosa Damascena formam o coração sofisticado da fragrância, enquanto dois tipos de jasmim adicionam sensualidade envolvente com toque frutado cremoso.", img:"https://img.lojasrenner.com.br/item/553087783/original/11.jpg" },
    { id: 5, name: "La vie Est Belle 150ML", price: 579.90, competitorPrice: 799.00, brand: "Lancome", category: "Perfumes", description: "A composição floral gourmand equilibra perfeitamente a elegância da Íris com a profundidade do Patchouli e um acorde viciante de baunilha, resultando em uma assinatura olfativa inesquecível.", img:"https://www.lancome.com.br/dw/image/v2/AAFM_PRD/on/demandware.static/-/Sites-lancome-latam-master-catalog/default/dw1f3e4f77/images/PACKSHOTS/FRAGRANCE/LVEB/00027-LAC-La-Vie-est-Belle-Eau-de-Parfum/lan_dmi_frag_la-vie-est-belle-edp-150ml_3614273694797_v1.jpg?sw=720&sh=720&sm=cut&sfrm=jpg&q=70" },
    { id: 5, name: "La vie Est Belle Elixir 100ML", price: 549.90, competitorPrice: 823.87, brand: "Lancome", category: "Perfumes", description: "Mais do que uma fragrância, L'Elixir é uma emoção profunda. Um rastro inesperado que nasce do encontro da framboesa com folha de violeta, sublimado pelo absoluto de manteiga de cacau, resultando em uma combinação viciante.", img:"https://http2.mlstatic.com/D_NQ_NP_2X_857702-MLA92402369050_092025-F.webp" },
    { id: 5, name: "Lancôme Miracle EDP 50ML", price: 399.90, competitorPrice: 743.59, brand: "Lancome", category: "Perfumes", description: "Miracle é uma celebração da vida em sua forma mais extraordinária. Com uma fragrância vibrante e luminosa, este perfume feminino encapsula a energia e o otimismo de um novo amanhecer, convidando você a abraçar cada dia como um milagre.", img:"https://amobeleza.vtexassets.com/arquivos/ids/191616-1200-auto?v=639076266111500000&width=1200&height=auto&aspect=true" },
    { id: 5, name: "Lancôme La Vie Est Belle Rosa Extraordinária 100ML", price: 399.90, competitorPrice: 688.92, brand: "Lancome", category: "Perfumes", description: "La Vie est Belle Rosa Extraordinária revela toda a beleza de uma flor única através de um inovador trio de rosas: água de rosas, que é delicada, fresca e alegre; rosa absoluta, que é opulenta, feminina e sensual; e rosa do espaço, que é deslumbrante, pura e misteriosa.", img:"https://acdn-us.mitiendanube.com/stores/006/405/228/products/5220-2dc1beb1ac97c50bd817133591148530-640-0-279d47867e2e99a34617567623676863-1024-1024.webp" },
    { id: 5, name: "Calvin Klein Be Edt 100ML Masculino", price: 189.90, competitorPrice: 219.00, brand: "Calvin Klein", category: "Perfumes", description: "Escolha o spray CK Be eau de toilette como sua fragrância preferida, as notas de topo frescas e frutadas de lavanda limpa e tangerina suculenta fazem com que você se sinta revigorado desde o primeiro cheiro.", img:"https://images.tcdn.com.br/img/img_prod/1337522/90_perfume_unissex_calvin_klein_ck_be_edt_493_1_139c6942e3d1db33ff5dfd7618ca9913.png" },
    { id: 5, name: "Calvin Klein Eternity Amber Essence For Men Parfum 100ml", price: 389.90, competitorPrice: 505.53, brand: "Calvin Klein", category: "Perfumes", description: "Notas de topo nítidas de acorde limpo e tangerina italiana dão lugar à profundidade irresistível de âmbar, baunilha bourbon e benjoim inebriante para um abraço rico e diário que dura horas.", img:"https://calvinklein.vtexassets.com/arquivos/ids/871752-800-800?v=638845533194670000&width=800&height=800&aspect=true" },

];

const cosmeticos = [
    { id: 6, name: "Mascara Kérastase Genesis Masque Reconstituant 200ML", price: 199.90, competitorPrice: 299.00, brand: "Kérastase", category: "Cosmeticos", description: "Genesis é a primeira coleção com dupla ação antiqueda: PARA TODAS AS MULHERES, EM TODOS OS ESTILOS DE VIDA, COM TODOS OS GRAUS DE QUEDA DE CABELO. ", img: "https://beautymarket.ma/cdn/shop/files/24.png?v=1770112224" },
   
    { id: 8, name: "Protetor Térmico Capilar Résistance Extentioniste Thermique 150ML Kérastase", price: 159.90, competitorPrice: 346.90, brand: "Kérastase", category: "Cosmeticos", description: "O Protetor Térmico Résistance Extentioniste Thermique 150ml da Kérastase fortalece e protege seus cabelos danificados com um escudo de proteção térmica que suporta até 230 °C! Transforma o processo de secagem em um tratamento nutritivo que reduz a quebra e promove a maciez.", img: "https://imgmarketplace.lojasrenner.com.br/20001/2035/7010704196599/7510708722868/0.jpeg" },
    { id: 9, name: "Shampoo Antiqueda Fortificante Kérastase 250ML", price: 129.00, competitorPrice: 241.90, brand: "Kérastase", category: "Cosmeticos", description: "Indicado para cabelos oleosos, finos ou normais que sofrem com a queda devido à quebra, esse shampoo antiqueda conta com uma fórmula avançada, enriquecida com Células Nativas de Edelweiss e Raiz de Gengibre, atuando diretamente na fibra capilar.", img: "https://www.sephora.com.br/dw/image/v2/BFJC_PRD/on/demandware.static/-/Sites-masterCatalog_Sephora/pt_BR/dw9de7ee0c/images/hi-res-BR/3474636857814%20(1).jpg?sw=400&sh=400&sm=fit" },
     { id: 10, name: "Shampoo Densificante Kérastase 250ML", price: 139.00, competitorPrice: 241.90, brand: "Kérastase", category: "Cosmeticos", description: "Kérastase Densifique Bain Densité ajuda na manutenção da densidade capilar. Assim, aumenta sensação de fios mais encorpados, densos e resistentes.",img: "https://images.tcdn.com.br/img/img_prod/805991/kerastase_densifique_bain_densite_shampoo_250ml_ca_4541_1_20200717235935.jpg" },
    { id: 11, name: "Óleo perfumado para cabelo Kérastase Chronologiste L’Huile de Parfum 75ML", price: 349.90, competitorPrice: 699.98, brand: "Kérastase", category: "Cosmeticos", description: "Desfrute do luxo de um ritual Kérastase em casa e rejuvenesça o seu cabelo da raiz às pontas com o luxuoso Chronologiste. ", img: "https://http2.mlstatic.com/D_NQ_NP_688182-MLA82243756118_022025-O.webp" },
    { id: 12, name: "Sérum Capilar Noturno para Cabelos Secos Kérastase", price: 199.90, competitorPrice: 461.90, brand: "Kérastase", category: "Cosmeticos", description: "Desperte com cabelos transformados e radiantes a cada manhã. O Sérum Kérastase Nutritive 8H Magic Night é o cuidado noturno revolucionário que seus cabelos secos precisam para uma nutrição e hidratação profundas. ", img: "https://belezacare.fbitsstatic.net/img/p/kerastase-nutritive-8h-magic-night-serum-noturno-90ml-151667/338881.jpg?w=500&h=500&v=202511191724" },
    { id: 13, name: "Leave-in Elseve Bond Repair Reconstrução Protetor Térmico Elseve 90ML", price: 59.90, competitorPrice: 78.99, brand: "Elseve", category: "Cosmeticos", description: "Leave-in Elseve Bond Repair, a solução ideal para resgatar a saúde dos seus fios com um tratamento prático e sem enxágue.", img: "https://product-data.raiadrogasil.io/images/15109432.webp" },
    { id: 14, name: "Mascara Kérastase Reconstrução Profunda para Cabelos Danificados 200ML", price: 139.90, competitorPrice: 391.90, brand: "Kérastase", category: "Cosmeticos", description: "Kérastase apresenta a linha Résistance, a solução definitiva para a reconstrução de cabelos superprocessados e quimicamente danificados. ", img: "https://m.magazineluiza.com.br/a-static/420x420/kerastase-resistance-masque-therapiste-mascara-de-tratamento-kerastase/epocacosmeticos-integra/25357/5b9eae0514c1b28cab8adc738a46ad52.jpeg" },
    { id: 15, name: "Mascara Kérastase com ação Anti-Porosidade para Cabelos Coloridos Sensíveis ou Danificados 200ML", price: 199.90, competitorPrice: 359.00, brand: "Kérastase", category: "Cosmeticos", description: "Cansada de ver a cor do seu cabelo desbotar e os fios ficarem porosos e sem vida? Descubra a solução definitiva para cabelos coloridos sensíveis ou danificados com a Máscara Kérastase Chroma Absolu Chroma Filler.", img: "https://cdn.awsli.com.br/2500x2500/2591/2591847/produto/2212514071dfda0195c.jpg" },



];

const acessórios = [
    { id: 14, name: "Óculos de Sol Oakley Flak 2.0 XL", price: 549.90, competitorPrice: 781.59, brand: "Oakley", category: "Acessorios", description: "Material da Lente: Plutonite (policarbonato específico e purificado para proteção óptica e desempenho elevado).", img: "https://assets2.oakley.com/cdn-record-files-pi/fea5e881-e59a-4543-861f-a71000d28ce6/b8c7eb6a-ef3d-459a-b9fd-ad7901663846/0OO9188__918872__P21__shad__qt.png?impolicy=OO_ratio&width=2000" }
];

const stanley = [
    { id: 15, name: "Garrafa Térmica ADVENTURE 2.0 POLAR | 1L", price: 179.90, competitorPrice: 239.00, brand: "Stanley", category: "Stanley", description: "Feita em aço inoxidável 18/8 e mais moderna, a Garrafa Térmica Adventure 2.0 se mantém como referência de resistência e praticidade, agora com design perfeito para deixar o seu café da tarde ainda mais elegante. ", img: "https://m.media-amazon.com/images/I/61DGtznULZL._AC_SL1500_.jpg" },
        { id: 15, name: "Copo Stanley 473ML", price: 59.90, competitorPrice: 76.00, brand: "Stanley", category: "Stanley", description: "Preserva o estilo aventureiro, mas sem abrir mão da descontração? Este Copo Térmico de Cerveja Pint Stanley foi criado pensando em você! Resistente, durável e atemporal, com capacidade de manter a temperatura da bebida por até 4 horas, possui parede dupla com isolamento a vácuo. ", img: "https://images.tcdn.com.br/img/img_prod/1004808/copo_termico_de_cerveja_473_ml_polar_branco_stanley_2719_2_680eec0d7d9d1f03a5481da4b697d5a3.jpg" }

];









// O código abaixo junta todas as categorias automaticamente em uma única lista
const products = [...relogios, ...perfumes, ...cosmeticos, ...acessórios, ...stanley];


// ==========================================
// 2. CONFIGURAÇÕES GERAIS 
// ==========================================
let cart = [];
let valorFrete = 0;
const whatsappNumber = "5548996168426";
const taxasMaquininha = { 1: 5.99, 2: 11.39, 3: 12.49, 4: 13.09, 5: 13.79, 6: 14.49, 7: 15.49, 8: 16.09, 9: 16.69, 10: 17.39, 11: 18.39, 12: 18.79 };

// ==========================================
// 3. VITRINE E FILTROS
// ==========================================
function displayProducts(items) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    grid.innerHTML = items.length ? '' : '<p class="col-span-full text-center py-20 text-gray-400">Nenhum produto encontrado.</p>';
    
    items.forEach(p => {
        grid.innerHTML += `
            <div class="bg-white rounded-lg md:rounded-2xl p-1.5 md:p-4 shadow-sm border border-gray-100 hover:shadow-xl transition duration-300 group flex flex-col h-full overflow-hidden">
                
                <div onclick="openProductModal(${p.id})" class="cursor-pointer flex-grow flex flex-col">
                    <div class="relative bg-gray-50 rounded md:rounded-xl mb-1.5 md:mb-3 aspect-square flex items-center justify-center overflow-hidden">
                        <img src="${p.img}" class="object-cover w-full h-full group-hover:scale-110 transition duration-700 mix-blend-multiply">
                    </div>
                    <span class="text-[6px] md:text-[10px] font-bold w-fit uppercase bg-brand-yellow/10 text-brand-yellow px-1 py-0.5 rounded truncate max-w-full">${p.brand}</span>
                    <h3 class="font-semibold md:font-bold text-[8px] md:text-sm text-gray-800 mt-1 line-clamp-2 leading-tight">${p.name}</h3>
                    
                    <p class="text-[7px] md:text-xs text-gray-500 mt-1 md:mt-2 line-clamp-2 leading-tight flex-grow">${p.description}</p>
                    
                    <div class="mt-1 md:mt-auto pt-1 flex flex-col">
                        ${p.competitorPrice ? `<span class="text-[8px] md:text-xs text-gray-500">No Mercado Livre: R$ ${p.competitorPrice.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>` : ''}
                        <div class="flex items-center gap-2">
                            <p class="font-black text-[9px] md:text-xl text-brand-darker leading-none truncate">R$ ${p.price.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
                        </div>
                    </div>
                </div>

                <div class="mt-1.5 pt-1.5 border-t border-gray-100 space-y-1 md:space-y-2 relative z-10">
                    <button onclick="openInstallmentModal('${p.name}', ${p.price})" class="w-full text-[7px] md:text-xs font-semibold text-gray-600 flex items-center justify-center gap-0.5 hover:text-brand-yellow transition">
                        <i class="fa-solid fa-calculator text-[8px] md:text-sm"></i> <span class="hidden md:inline">Simular Parcelas</span><span class="md:hidden">Parc.</span>
                    </button>
                    <button onclick="addToCart('${p.name}', ${p.price}, '${p.img}')" class="w-full bg-brand-darker text-white py-1 md:py-2.5 rounded md:rounded-lg text-[8px] md:text-sm font-bold hover:bg-brand-yellow hover:text-brand-darker transition-all flex items-center justify-center gap-1 shadow-sm">
                        <i class="fa-solid fa-cart-plus text-[8px] md:text-sm"></i> <span class="hidden md:inline">Adicionar</span><span class="md:hidden">+</span>
                    </button>
                </div>
            </div>`;
    });
}

function applyFilters() {
    const maxPrice = parseFloat(document.getElementById('filter-price').value);
    document.getElementById('price-label').innerText = `R$ ${maxPrice.toLocaleString('pt-BR')}`;
    const selectedCats = Array.from(document.querySelectorAll('#filter-categories input:checked')).map(i => i.value);
    const selectedBrands = Array.from(document.querySelectorAll('#filter-brands input:checked')).map(i => i.value);
    
    // NOVO: Captura o que o usuário digitou na barra de pesquisa
    const searchInput = document.getElementById('search-input');
    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';

    const filtered = products.filter(p => {
        const matchPrice = p.price <= maxPrice;
        const matchCat = selectedCats.length === 0 || selectedCats.includes(p.category);
        const matchBrand = selectedBrands.length === 0 || selectedBrands.includes(p.brand);
        
        // NOVO: Verifica se o nome do produto contém o texto digitado
        const matchSearch = p.name.toLowerCase().includes(searchTerm);
        
        // Agora retorna considerando também a pesquisa de texto
        return matchPrice && matchCat && matchBrand && matchSearch;
    });
    
    displayProducts(filtered);
}

function toggleMobileFilters() {
    const container = document.getElementById('filter-container');
    const icon = document.getElementById('filter-icon');
    
    if (container.classList.contains('hidden')) {
        container.classList.remove('hidden');
        icon.style.transform = "rotate(180deg)";
    } else {
        container.classList.add('hidden');
        icon.style.transform = "rotate(0deg)";
    }
}

// ==========================================
// 4. LÓGICA DA CESTA
// ==========================================
function toggleCart() {
    const modal = document.getElementById('cart-modal');
    if (modal) {
        modal.classList.toggle('hidden');
        if (!modal.classList.contains('hidden')) updateCartUI();
    }
}

function addToCart(name, price, img) {
    const item = cart.find(i => i.name === name);
    if (item) { item.quantity++; } 
    else { cart.push({ name, price: parseFloat(price), img, quantity: 1 }); }
    updateCartUI();
    document.getElementById('cart-modal').classList.remove('hidden');
}

function changeQty(name, delta) {
    const item = cart.find(i => i.name === name);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) cart = cart.filter(i => i.name !== name);
        updateCartUI();
    }
}

function updateCartUI() {
    const container = document.getElementById('cart-items');
    const totalDisplay = document.getElementById('cart-total');
    const subtotalDisplay = document.getElementById('cart-subtotal');
    const countBadge = document.getElementById('cart-count');
    
    if (!container) return;
    container.innerHTML = cart.length ? '' : '<p class="text-center py-10 text-gray-400">Cesta vazia</p>';
    
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        container.innerHTML += `
            <div class="flex gap-4 bg-white p-3 rounded-2xl border border-gray-100 shadow-sm">
                <img src="${item.img}" class="w-16 h-16 rounded-xl object-cover bg-gray-50">
                <div class="flex-grow min-w-0">
                    <h4 class="text-sm font-bold text-gray-800 truncate">${item.name}</h4>
                    <p class="text-brand-yellow font-black text-sm">R$ ${item.price.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</p>
                    <div class="flex items-center gap-3 mt-2 bg-gray-100 w-fit rounded-lg p-1">
                        <button onclick="changeQty('${item.name}', -1)" class="w-6 h-6 flex items-center justify-center font-bold">-</button>
                        <span class="text-xs font-bold w-4 text-center">${item.quantity}</span>
                        <button onclick="changeQty('${item.name}', 1)" class="w-6 h-6 flex items-center justify-center font-bold">+</button>
                    </div>
                </div>
            </div>`;
    });

    const totalGeral = subtotal + valorFrete;
    if (subtotalDisplay) subtotalDisplay.innerText = `R$ ${subtotal.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`;
    if (totalDisplay) totalDisplay.innerText = `R$ ${totalGeral.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`;
    if (countBadge) {
        const qtd = cart.reduce((acc, i) => acc + i.quantity, 0);
        countBadge.innerText = qtd;
        countBadge.classList.toggle('hidden', qtd === 0);
    }
}

// ==========================================
// 5. FRETE E WHATSAPP
// ==========================================
async function calcularFrete() {
    const cep = document.getElementById('cep-input').value.replace(/\D/g, '');
    const resultadoDiv = document.getElementById('frete-resultado');
    if (cep.length !== 8) return alert("CEP inválido");

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();
        if (data.erro) return alert("CEP não encontrado");

        const cidade = data.localidade;
        const bairro = data.bairro;
        resultadoDiv.classList.remove('hidden');
        resultadoDiv.className = "mt-3 p-3 rounded-xl text-sm font-bold bg-gray-100";

        if (cidade === "Biguaçu") {
            const gratis = ["Centro", "Praia João Rosa", "Fundos", "Rio Caveiras"];
            valorFrete = gratis.includes(bairro) ? 0 : 5;
            resultadoDiv.innerHTML = valorFrete === 0 ? "🚚 Frete Grátis (Biguaçu)" : "🚚 Frete: R$ 5,00 (Biguaçu)";
        } else if (cidade === "São José") {
            valorFrete = 10;
            resultadoDiv.innerHTML = "🚚 Frete: R$ 10,00 (São José)";
        } else if (cidade === "Florianópolis" || cidade === "Palhoça") {
            valorFrete = 15;
            resultadoDiv.innerHTML = `🚚 Frete: R$ 15,00 (${cidade})`;
        } else {
            valorFrete = 0;
            resultadoDiv.innerHTML = "Consulte valor via WhatsApp";
        }
        updateCartUI();
    } catch (e) { alert("Erro ao buscar CEP"); }
}

function sendToWhatsApp() {
    if (cart.length === 0) return alert("Cesta vazia!");
    let msg = "Olá! *Quero saber mais sobre os produtos que selecionei no site.*\n\n--- *PRODUTOS* ---\n";
    cart.forEach(i => { msg += `• ${i.quantity}x ${i.name}\n`; });
    if (valorFrete > 0) msg += `\n*Frete:* R$ ${valorFrete.toFixed(2)}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
}

// ==========================================
// 6. CALCULADORA DE JUROS
// ==========================================
function openInstallmentModal(name, price) {
    const modal = document.getElementById('installment-modal');
    document.getElementById('modal-product-name').innerText = name;
    document.getElementById('modal-product-price').innerText = `À vista: R$ ${price.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`;
    
    const list = document.getElementById('installment-list');
    list.innerHTML = '';
    
    for (let i = 1; i <= 12; i++) {
        const taxa = taxasMaquininha[i] / 100;
        const totalV = price / (1 - taxa);
        const valorP = totalV / i;
        
        list.innerHTML += `
            <div class="flex justify-between p-2 bg-gray-50 rounded-lg text-sm border-b border-gray-100">
                <span class="font-bold">${i}x de R$ ${valorP.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                <span class="text-gray-400 text-[10px]">Total: R$ ${totalV.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
            </div>`;
    }
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeInstallmentModal() {
    document.getElementById('installment-modal').classList.add('hidden');
}

// ==========================================
// 7. MODAL DE DETALHES DO PRODUTO
// ==========================================
function openProductModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    document.getElementById('detail-img').src = product.img;
    document.getElementById('detail-brand').innerText = product.brand;
    document.getElementById('detail-name').innerText = product.name;
    document.getElementById('detail-desc').innerText = product.description;
    
    const competitorEl = document.getElementById('detail-competitor-price');
    if (product.competitorPrice) {
        competitorEl.innerText = `No Mercado Livre: R$ ${product.competitorPrice.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
        competitorEl.classList.remove('hidden');
    } else {
        competitorEl.classList.add('hidden');
    }

    document.getElementById('detail-price').innerText = `R$ ${product.price.toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;

    const btnInstallments = document.getElementById('btn-detail-installments');
    btnInstallments.onclick = () => {
        closeProductModal();
        openInstallmentModal(product.name, product.price);
    };

    const btnAdd = document.getElementById('btn-detail-add');
    btnAdd.onclick = () => {
        addToCart(product.name, product.price, product.img);
        closeProductModal();
    };

    const modal = document.getElementById('product-modal');
    modal.classList.remove('hidden');
}

function closeProductModal() {
    document.getElementById('product-modal').classList.add('hidden');
}

document.addEventListener('DOMContentLoaded', () => displayProducts(products));