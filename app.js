// --- 1. MOCK DATA ---
const loggedInUser = {
    name: "Sam_Unit_2",
    yearOfStudy: 2, 
    major: "CompSci",
    itemsBoughtThisSemester: 1,
    isVerifiedStudent: true
};

const products = [
    {
        id: 1,
        name: "Algorithm Data Modules",
        seller: "Senior_Alex.v4",
        originalPrice: 80,
        seniorPrice: 25,
        targetAudience: ["CompSci", "SoftEng"],
        maxYearAllowed: 2 
    },
    {
        id: 2,
        name: "Mech-Drafting Laser Set",
        seller: "Eng_Priya.v3",
        originalPrice: 45,
        seniorPrice: 15,
        targetAudience: ["MechEng", "CivilEng"],
        maxYearAllowed: 2
    },
     {
        id: 3,
        name: "Quantum Physics Notes (Legacy Edition)",
        seller: "Dr_Venkman.PhD",
        originalPrice: 120,
        seniorPrice: 40,
        targetAudience: ["Physics", "CompSci"],
        maxYearAllowed: 3
    }
];

// --- 2. RENDER PRODUCTS TO SCREEN ---
function renderProducts() {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = ''; 

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        // Updated HTML structure to match new CSS
        card.innerHTML = `
            <h3>${product.name}</h3>
            <div class="seller-info">SOURCE: ${product.seller}</div>
            <div class="price-container">
                <span class="original-price">MSRP: $${product.originalPrice}</span>
                <div class="price">JUNIOR CREDIT: $${product.seniorPrice}</div>
            </div>
            <div class="criteria-text">
                [PROTOCOLS]: MAX LEVEL ${product.maxYearAllowed} <br>
                [REQUIRED SPEC]: ${product.targetAudience.join(" / ")}
            </div>
            <button onclick="attemptPurchase(${product.id})">INITIATE TRANSFER</button>
        `;
        
        grid.appendChild(card);
    });
}

// --- 3. PURCHASE LOGIC & CRITERIA CHECKS ---
function attemptPurchase(productId) {
    const product = products.find(p => p.id === productId);

    // CRITERIA 1: Verified Student
    if (!loggedInUser.isVerifiedStudent) {
        showNotification("SYSTEM ALERT: UNVERIFIED ID. ACCESS DENIED.", true);
        return;
    }

    // CRITERIA 2: Year of Study Limit
    if (loggedInUser.yearOfStudy > product.maxYearAllowed) {
        showNotification(`CLEARANCE DENIED: ITEM RESERVED FOR LEVEL ${product.maxYearAllowed} UNITS AND BELOW.`, true);
        return;
    }

    // CRITERIA 3: Major Match
    if (!product.targetAudience.includes(loggedInUser.major)) {
        showNotification(`INCOMPATIBLE SPEC: RESERVED FOR [${product.targetAudience.join(" / ")}] MAJORS.`, true);
        return;
    }

    // CRITERIA 4: Purchase Limit
    if (loggedInUser.itemsBoughtThisSemester >= 5) {
        showNotification("PROTOCOL VIOLATION: SEMESTER ACQUISITION LIMIT REACHED.", true);
        return;
    }

    // If all checks pass
    showNotification(`TRANSACTION AUTHORIZED: REQUEST FOR "${product.name}" TRANSMITTED TO SOURCE.`, false);
}

// --- 4. UI NOTIFICATIONS (Hologram style) ---
function showNotification(message, isError) {
    const notifyArea = document.getElementById('notification-area');
    
    const toast = document.createElement('div');
    toast.className = `toast ${isError ? 'error' : 'success'}`;
    // Added a little prefix icon/text
    toast.innerHTML = `<strong>[>_] ${isError ? 'ERROR' : 'SUCCESS'}:</strong> ${message}`;

    notifyArea.appendChild(toast);

    setTimeout(() => {
        // Add a fade-out effect before removing
        toast.style.opacity = '0';
        toast.style.filter = 'blur(10px)';
        toast.style.transition = 'all 0.5s ease';
        setTimeout(() => toast.remove(), 500);
    }, 4000);
}

// --- 5. INITIALIZE APP ---
window.onload = () => {
    renderProducts();
};