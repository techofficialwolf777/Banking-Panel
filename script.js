// =====================================
// BANK QR MANAGER V3
// popup.js
// =====================================


if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "index.html";
}


// ---------- STORAGE ----------

let banks = [];

let editingIndex = -1;


// ---------- MAIN ELEMENTS ----------

const bankContainer = document.getElementById("bankContainer");

const searchInput = document.getElementById("searchInput");

const addBankBtn = document.getElementById("addBankBtn");

const exportBtn = document.getElementById("exportBtn");

const importBtn = document.getElementById("importBtn");

const importFile = document.getElementById("importFile");

const totalBanks = document.getElementById("totalBanks");

const favoriteBanks = document.getElementById("favoriteBanks");

const toast = document.getElementById("toast");

const categoryInputs = document.getElementsByName("category");

const homeCount = document.getElementById("homeCount");

const belowCount = document.getElementById("belowCount");

const aboveCount = document.getElementById("aboveCount");

const merchantCount = document.getElementById("merchantCount");

const favoriteBtn = document.getElementById("favoriteBtn");

const favoriteCountSide = document.getElementById("favoriteCountSide");

const closedBtn = document.getElementById("closedBtn");

const closedCount = document.getElementById("closedCount");

// =========================
// OPTIONS
// =========================

const optionsBtn = document.getElementById("optionsBtn");

const optionsModal = document.getElementById("optionsModal");

const closeOptions = document.getElementById("closeOptions");

const backupBtn = document.getElementById("backupBtn");

const restoreBtn = document.getElementById("restoreBtn");

const clearAllBtn = document.getElementById("clearAllBtn");

const resetFavBtn = document.getElementById("resetFavBtn");

const logoutBtn = document.getElementById("logoutBtn");

console.log(optionsBtn);
console.log(logoutBtn);
console.log(optionsModal);



// ===========================
// SIDEBAR BUTTONS
// ===========================

const homeBtn = document.getElementById("homeBtn");

const belowBtn = document.getElementById("belowBtn");

const aboveBtn = document.getElementById("aboveBtn");

const merchantBtn = document.getElementById("merchantBtn");

closedBtn.addEventListener("click", () => {

    currentCategory = "CLOSED";

    document.querySelectorAll(".menuBtn").forEach(btn =>
        btn.classList.remove("active")
    );

    closedBtn.classList.add("active");

    renderBanks();

});

favoriteBtn.addEventListener("click", () => {

    currentCategory = "FAVORITES";

    document.querySelectorAll(".menuBtn").forEach(btn =>
        btn.classList.remove("active")
    );

    favoriteBtn.classList.add("active");

    renderBanks();

});

// Current Filter

let currentCategory = "ALL";


// ---------- MODALS ----------

const addModal = document.getElementById("addModal");

const viewModal = document.getElementById("viewModal");


// ---------- FORM ----------

const displayName = document.getElementById("displayName");
const bankLimit = document.getElementById("bankLimit");

let bankLogos = [];

const defaultBankNames = [

    "Agricultural Development Bank Ltd.",
    "Best Finance Company Ltd.",
    "Central Finance Ltd",
    "Citizens Bank International Limited",
    "Corporate Development Bank Ltd.",
    "Everest Bank Limited",
    "Excel Development Bank Ltd.",
    "Garima Bikas Bank Limited",
    "Global IME Bank Limited",
    "Goodwill Finance Limited",
    "Green Development Bank Ltd.",
    "Guheswori Merchant Banking and Finance Limited",
    "Gurkhas Finance Limited",
    "Himalayan Bank Limited",
    "ICFC Finance Limited",
    "Janaki Finance Ltd.",
    "Jyoti Bikash Bank Ltd",
    "Kamana Sewa Bikas Bank Ltd.",
    "Kumari Bank Limited",
    "Laxmi Sunrise Bank Limited",
    "Lumbini Bikas Bank Limited",
    "Machhapuchchhre Bank Limited",
    "Mahalaxmi Bikas Bank Ltd.",
    "Manjushree Finance Limited",
    "Miteri Development Bank Limited",
    "Muktinath Bikas Bank Limited",
    "Multipurpose Finance Limited",
    "Nabil Bank Limited",
    "Narayani Development Bank Limited",
    "Nepal Bank Limited",
    "Nepal Finance Limited",
    "Nepal Infrastructure Bank Ltd.",
    "Nepal Investment Mega Bank Limited",
    "Nepal SBI Bank Limited",
    "NIC Asia Bank Limited",
    "NMB Bank Limited",
    "Pokhara Finance Ltd.",
    "Prabhu Bank Limited",
    "Prime Commercial Bank Limited",
    "Progressive Finance Co. Ltd.",
    "Rastriya Banijya Bank Limited",
    "Reliance Finance Ltd.",
    "Salapa Bikas Bank Ltd.",
    "Samriddhi Finance Company Ltd.",
    "Sanima Bank Ltd.",
    "Saptakoshi Development Bank Ltd.",
    "Shangrila Development Bank Limited",
    "Shine Resunga Development Bank Ltd.",
    "Shree Investment & Finance Co. Limited",
    "Siddhartha Bank Limited",
    "Sindhu Bikash Bank Ltd.",
    "Standard Chartered Bank Nepal Limited"

];


let selectedBankLogo = "";


const qrImage = document.getElementById("qrImage");

const logoPreview = document.getElementById("logoPreview");

const qrPreview = document.getElementById("qrPreview");

const extraToggle = document.getElementById("extraToggle");

const extraSection = document.getElementById("extraSection");

const holderName = document.getElementById("holderName");

const accountNumber = document.getElementById("accountNumber");

const bankName = document.getElementById("bankName");

const branchName = document.getElementById("branchName");

const remarks = document.getElementById("remarks");

const additionalFieldIds = {
    profileGmail: "profileGmail",
    profileGmailPassword: "profileGmailPassword",
    webGmail: "webGmail",
    webGmailPassword: "webGmailPassword",
    mobileNumber: "mobileNumber",
    fonepayUsername: "fonepayUsername",
    fonepayPassword: "fonepayPassword",
    connectIpsUsername: "connectIpsUsername",
    connectIpsPassword: "connectIpsPassword",
    transactionPin: "transactionPin",
    loginPhoneName: "loginPhoneName"
};
const additionalFields = Object.fromEntries(
    Object.entries(additionalFieldIds).map(([key, id]) => [key, document.getElementById(id)])
);

const fullDetailsModal = document.getElementById("fullDetailsModal");
const fullDetailsTitle = document.getElementById("fullDetailsTitle");
const fullDetailsBody = document.getElementById("fullDetailsBody");

function setAdditionalFields(bank = {}) {
    Object.entries(additionalFields).forEach(([key, input]) => {
        if (input) input.value = bank[key] || "";
    });
}

function showFullBankDetails(bank) {
    const rows = [
        ["Profile Gmail", bank.profileGmail],
        ["Profile Gmail Password", bank.profileGmailPassword],
        ["Web Gmail", bank.webGmail],
        ["Web Gmail Password", bank.webGmailPassword],
        ["Mobile Number", bank.mobileNumber],
        ["Fonepay Username", bank.fonepayUsername],
        ["Fonepay Password", bank.fonepayPassword],
        ["Connect IPS Username", bank.connectIpsUsername],
        ["Connect IPS Password", bank.connectIpsPassword],
        ["Transaction Pin", bank.transactionPin],
        ["Login Mobile — Phone Name", bank.loginPhoneName]
    ];
    fullDetailsTitle.textContent = `${bank.display || "Bank"} — Full Details`;
    fullDetailsBody.innerHTML = rows.map(([label, value]) => `
        <div class="fullDetailRow">
            <div class="fullDetailLabel">${escapeHTML(label)}</div>
            <div class="fullDetailValue">${value ? escapeHTML(value) : '<span class="emptyDetail">Not added</span>'}</div>
        </div>
    `).join("");
    fullDetailsModal.style.display = "flex";
}

function closeFullBankDetails() {
    fullDetailsModal.style.display = "none";
}
document.getElementById("closeFullDetails").addEventListener("click", closeFullBankDetails);
document.getElementById("closeFullDetailsBottom").addEventListener("click", closeFullBankDetails);
fullDetailsModal.addEventListener("click", event => {
    if (event.target === fullDetailsModal) closeFullBankDetails();
});

// =====================================
// SEARCH-AWARE RIGHT SIDEBAR DETAILS
// =====================================
const rightSidebar = document.querySelector(".rightSidebar");
const originalRightSidebarHTML = rightSidebar ? rightSidebar.innerHTML : "";
function updateSearchDetailsSidebar() {
    if (!rightSidebar) return;
    const term = (searchInput?.value || "").trim().toLowerCase();
    if (!term) {
        rightSidebar.innerHTML = originalRightSidebarHTML;
        rightSidebar.classList.remove("showingBankDetails");
        return;
    }
    const match = banks.find(bank =>
        (bank.bank || "").toLowerCase().includes(term) ||
        (bank.display || "").toLowerCase().includes(term)
    );
    if (!match) {
        rightSidebar.innerHTML = originalRightSidebarHTML;
        rightSidebar.classList.remove("showingBankDetails");
        return;
    }
const details = [
    ["Profile Gmail", match.profileGmail],
    ["Profile Gmail Password", match.profileGmailPassword],

    ["Web Gmail", match.webGmail],
    ["Web Gmail Password", match.webGmailPassword],

    ["Mobile Number", match.mobileNumber],

    ["Fonepay Username", match.fonepayUsername],
    ["Fonepay Password", match.fonepayPassword],

    ["Connect IPS Username", match.connectIpsUsername],
    ["Connect IPS Password", match.connectIpsPassword],

    ["Transaction PIN", match.transactionPin],

    ["Login Mobile — Phone Name", match.loginPhoneName]
];
    rightSidebar.classList.add("showingBankDetails");
    rightSidebar.innerHTML = `
        <div class="rightTitle">🏦 ${escapeHTML(match.display || match.bank || "Bank")} — Full Details</div>
        <div class="autoFullDetails">${details.map(([label,value]) => `
            <div class="autoDetailRow"><span>${escapeHTML(label)}</span><strong>${value ? escapeHTML(value) : '<i>Not added</i>'}</strong></div>
        `).join("")}</div>
        <button type="button" class="rightBtn" id="backToControlPanel">← Control Panel</button>`;
    document.getElementById("backToControlPanel")?.addEventListener("click", () => {
        rightSidebar.innerHTML = originalRightSidebarHTML;
        rightSidebar.classList.remove("showingBankDetails");
    });
}

// =====================================
// BANK DROPDOWN
// =====================================

const bankSearchInput =
    document.getElementById("bankSearchInput");

const bankDropdown =
    document.getElementById("bankDropdown");

const selectedBankPreview =
    document.getElementById("selectedBankPreview");

const selectedBankText =
    document.getElementById("selectedBankText");



// ---------- BUTTONS ----------

const saveBank = document.getElementById("saveBank");

const closeModal = document.getElementById("closeModal");

const closeView = document.getElementById("closeView");

const downloadQR = document.getElementById("downloadQR");


// ---------- VIEW ----------

const viewImage = document.getElementById("viewImage");

// =====================================
// LOAD STORAGE
// =====================================


// =====================================
// SAVE STORAGE
// =====================================
// =====================================
// BANK LOGOS LIVE SYNC
// =====================================

db.collection("bankLogos").onSnapshot((snapshot) => {

    bankLogos = [];

    snapshot.forEach((doc) => {

        bankLogos.push({

            id: doc.id,

            ...doc.data()

        });

    });

    // =========================
    // BANK LOGO COUNT
    // =========================

    if (bankLogoCount) {

        bankLogoCount.textContent =
            bankLogos.length;

    }

    renderBankDropdown();

    renderBankLogoManager();

});



// =====================================
// FIREBASE LIVE SYNC
// =====================================

// =====================================
// FIREBASE LIVE SYNC
// =====================================

// =====================================
// FIREBASE LIVE SYNC
// =====================================

console.log("POPUP JS STARTED");

db.collection("banks")
    .onSnapshot(
        (snapshot) => {

            console.log("FIREBASE CONNECTED");
            console.log("BANK COUNT:", snapshot.size);

            banks = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));

            // COUNTS
            homeCount.textContent = banks.length;

            belowCount.textContent =
                banks.filter(b => b.category === "10K Below").length;

            aboveCount.textContent =
                banks.filter(b => b.category === "10K Above").length;

            merchantCount.textContent =
                banks.filter(b => b.category === "Merchant").length;

            favoriteCountSide.textContent =
                banks.filter(b => b.favorite).length;

            closedCount.textContent =
                banks.filter(b => b.status === "CLOSED").length;

            totalBanks.textContent = banks.length;

            favoriteBanks.textContent =
                banks.filter(b => b.favorite).length;

            const totalBanks2 =
                document.getElementById("totalBanks2");

            const favoriteBanks2 =
                document.getElementById("favoriteBanks2");

            if (totalBanks2) {
                totalBanks2.textContent = banks.length;
            }

            if (favoriteBanks2) {
                favoriteBanks2.textContent =
                    banks.filter(b => b.favorite).length;
            }

            renderBanks();
            renderBankDropdown();

        },

        (error) => {

            console.error(
                "FIRESTORE ERROR:",
                error.code,
                error.message
            );

        }
    );




// =====================================
// OPEN ADD MODAL
// =====================================

addBankBtn.addEventListener("click", () => {

    editingIndex = -1;

    clearForm();

    addModal.style.display = "flex";

});


// =====================================
// CLOSE ADD MODAL
// =====================================

closeModal.addEventListener("click", () => {

    addModal.style.display = "none";

});


// =====================================
// CLOSE VIEW MODAL
// =====================================

closeView.addEventListener("click", () => {

    viewModal.style.display = "none";

});


// =====================================
// OPTIONAL DETAILS
// =====================================

extraToggle.addEventListener("change", () => {

    if (extraToggle.checked) {

        extraSection.style.display = "block";

    } else {

        extraSection.style.display = "none";

    }

});


// =====================================
// CLEAR FORM
// =====================================

function clearForm() {

    displayName.value = "";

    if (bankLimit) bankLimit.value = "";

    qrImage.value = "";

    holderName.value = "";

    accountNumber.value = "";

    bankName.value = "";

    bankSearchInput.value = "";

    branchName.value = "";

    remarks.value = "";

    setAdditionalFields();

    selectedBankLogo = "";

    logoPreview.src = "";

    logoPreview.style.display = "none";

    selectedBankText.textContent =
        "No Bank Selected";

    extraToggle.checked = false;

    extraSection.style.display = "none";

    document.querySelectorAll(
        'input[name="category"]'
    ).forEach(item => {

        item.checked = false;

    });

}


// =====================================
// SAVE BANK
// =====================================

saveBank.addEventListener("click", async () => {

    let selectedCategory = "";

categoryInputs.forEach(item=>{

    if(item.checked){

        selectedCategory = item.value;

    }

});

if(selectedCategory===""){

    showToast("Select a Bank Category", "warning");

    return;

}

    if (displayName.value.trim() === "") {

        showToast("Enter Display Name");
        return;

    }

if (editingIndex === -1 &&
    qrImage.files.length === 0) {

    showToast("Select QR Image");
    return;

}


let logoData = "";
let qrData = "";

if (editingIndex !== -1) {

    logoData = banks[editingIndex].logo || "";

    qrData = banks[editingIndex].qr || "";

}

if (selectedBankLogo) {

    logoData = selectedBankLogo;

}


    // New QR
    if (qrImage.files.length > 0) {

        qrData = await uploadToCloudinary(qrImage.files[0]);

    }

const bank = {

    display: displayName.value.trim(),

    limit: bankLimit ? bankLimit.value.trim() : "",

    logo: logoData,

    qr: qrData,

    category: selectedCategory,

    holder: holderName.value.trim(),

    account: accountNumber.value.trim(),

    bank: bankName.value.trim(),

    branch: branchName.value.trim(),

    remarks: remarks.value.trim(),

    profileGmail: additionalFields.profileGmail.value.trim(),
    profileGmailPassword: additionalFields.profileGmailPassword.value,
    webGmail: additionalFields.webGmail.value.trim(),
    webGmailPassword: additionalFields.webGmailPassword.value,
    mobileNumber: additionalFields.mobileNumber.value.trim(),
    fonepayUsername: additionalFields.fonepayUsername.value.trim(),
    fonepayPassword: additionalFields.fonepayPassword.value,
    connectIpsUsername: additionalFields.connectIpsUsername.value.trim(),
    connectIpsPassword: additionalFields.connectIpsPassword.value,
    transactionPin: additionalFields.transactionPin.value,
    loginPhoneName: additionalFields.loginPhoneName.value.trim(),

    favorite:
        editingIndex !== -1
            ? banks[editingIndex].favorite
            : false,

    status:
        editingIndex !== -1
            ? (banks[editingIndex].status || "ACTIVE")
            : "ACTIVE"

};

try {

    if (editingIndex !== -1) {

        const bankId = banks[editingIndex].id;

        await db
            .collection("banks")
            .doc(bankId)
            .update(bank);

        showToast("Bank Updated");

    } else {

        await db
            .collection("banks")
            .add({

                ...bank,

                createdAt:
                    firebase.firestore.FieldValue.serverTimestamp()

            });

        showToast("Bank Added");

    }

    addModal.style.display = "none";

    clearForm();

} catch (error) {

    console.error("Bank Save Error:", error);

    showToast("Bank Save Failed", "error");

}

});



// =====================================
// FILE → BASE64
// =====================================

function fileToBase64(file) {

    return new Promise((resolve) => {

        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);

        reader.readAsDataURL(file);

    });

}



// =====================================
// RENDER BANKS
// =====================================

// =====================================
// RENDER BANKS - OPTIMIZED
// =====================================

function renderBanks() {

    // Clear container once
    bankContainer.innerHTML = "";

    let filteredBanks = [...banks];

    // ---------------------------------
    // CLOSED FILTER
    // ---------------------------------

    if (currentCategory !== "CLOSED") {

        filteredBanks = filteredBanks.filter(
            bank => bank.status !== "CLOSED"
        );

    }

    // ---------------------------------
    // CATEGORY FILTER
    // ---------------------------------

    if (currentCategory === "10K Below") {

        filteredBanks = filteredBanks.filter(
            bank => bank.category === "10K Below"
        );

    }

    else if (currentCategory === "10K Above") {

        filteredBanks = filteredBanks.filter(
            bank => bank.category === "10K Above"
        );

    }

    else if (currentCategory === "Merchant") {

        filteredBanks = filteredBanks.filter(
            bank => bank.category === "Merchant"
        );

    }

    // ---------------------------------
    // CLOSED
    // ---------------------------------

    else if (currentCategory === "CLOSED") {

        filteredBanks = filteredBanks.filter(
            bank => bank.status === "CLOSED"
        );

    }

    // ---------------------------------
    // FAVORITES
    // ---------------------------------

    if (currentCategory === "FAVORITES") {

        filteredBanks = filteredBanks.filter(
            bank => bank.favorite
        );

    }

    // ---------------------------------
    // SEARCH
    // ---------------------------------

    const keyword =
        (searchInput.value || "")
            .toLowerCase()
            .trim();

    const filtered = filteredBanks.filter(bank => {

        return (

            (bank.display || "")
                .toLowerCase()
                .includes(keyword)

            ||

            (bank.holder || "")
                .toLowerCase()
                .includes(keyword)

            ||

            (bank.account || "")
                .toLowerCase()
                .includes(keyword)

            ||

            (bank.bank || "")
                .toLowerCase()
                .includes(keyword)

        );

    });

    // ---------------------------------
    // EMPTY
    // ---------------------------------

    if (filtered.length === 0) {

        bankContainer.innerHTML = `
            <div class="empty">No Banks Added</div>
        `;
        updateSearchDetailsSidebar();
        return;

    }

    // ---------------------------------
    // CREATE HTML ONCE
    // ---------------------------------

    const html = filtered.map(bank => {

        const logo =
            optimizeCloudinary(bank.logo || "", 120);

        const qr =
            optimizeCloudinary(bank.qr || "", 400);

        return `

        <div
            class="bankCard"
            data-id="${bank.id}"
        >

            <!-- HEADER -->

            <div class="cardHeader">

                <div class="displayName">
                    <img class="titleBankIcon" src="${logo}" alt="">
                    <span>${escapeHTML(bank.display || "")}</span>
                </div>

                <div class="favorite">

                    ${bank.favorite ? "⭐" : "☆"}

                </div>

            </div>


            <!-- BODY -->

            <div class="cardBody">


                <!-- BANK LOGO -->

                <img
                    class="bankLogo"
                    src="${logo}"
                    loading="lazy"
                    decoding="async"
                    alt="Bank Logo"
                >


                <!-- DETAILS -->

                <div class="details">


                    <div class="detailRow">

                        <div class="detailLabel">

                            Holder Name

                        </div>

                        <div class="detailValue">

                            ${escapeHTML(
                                bank.holder || "-"
                            )}

                        </div>

                    </div>


                    <div class="detailRow">

                        <div class="detailLabel">

                            Account Number

                        </div>

                        <div class="detailValue">

                            ${escapeHTML(
                                bank.account || "-"
                            )}

                        </div>

                    </div>


                    <div class="detailRow">

                        <div class="detailLabel">

                            Bank Name

                        </div>

                        <div class="detailValue">

                            ${escapeHTML(
                                bank.bank || "-"
                            )}

                        </div>

                    </div>


                    ${bank.limit ? `
                    <div class="detailRow">
                        <div class="detailLabel">Limit</div>
                        <div class="detailValue">${escapeHTML(bank.limit)}</div>
                    </div>
                    ` : ""}

                    <div class="detailRow">

                        <div class="detailLabel">

                            Branch Name

                        </div>

                        <div class="detailValue">

                            ${escapeHTML(
                                bank.branch || "-"
                            )}

                        </div>

                    </div>


                    <div class="detailRow">

                        <div class="detailLabel">

                            Remarks

                        </div>

                        <div class="detailValue">

                            ${escapeHTML(
                                bank.remarks || "-"
                            )}

                        </div>

                    </div>


                </div>


                <!-- QR -->

                <div class="qrArea">

                    <img
                        class="qrImage"
                        src="${qr}"
                        loading="lazy"
                        decoding="async"
                        alt="QR Code"
                    >

                </div>

                <button class="actionBtn viewBtn qrViewButton">👁 View QR</button>

            </div>


            <!-- ACTION BAR -->

            <div class="actionBar">


                ${
                    currentCategory === "CLOSED"

                    ?

                    `

                    <button
                        class="actionBtn reactivateBtn"
                    >

                        ✅ Reactivate

                    </button>


                    <button
                        class="actionBtn deleteBtn"
                    >

                        🗑 Delete

                    </button>

                    `

                    :

                    `

                    <button
                        class="actionBtn copyQrBtn"
                    >

                        📷 Copy QR

                    </button>


                    <button
                        class="actionBtn copyDetailsBtn"
                    >

                        📄 Details

                    </button>


                    <button
                        class="actionBtn copyAccBtn"
                    >

                        📦 Move

                    </button>


                    <button
                        class="actionBtn editBtn"
                    >

                        ✏ Edit

                    </button>


                    <button
                        class="actionBtn deleteBtn"
                    >

                        🗑 Delete

                    </button>

                    `
                }


            </div>


        </div>

        `;

    }).join("");


    // ---------------------------------
    // ONE DOM UPDATE
    // ---------------------------------

    bankContainer.innerHTML = html;

}



// =====================================
// SIDEBAR FILTER
// =====================================

homeBtn.addEventListener("click", () => {

    currentCategory = "ALL";

    document.querySelectorAll(".menuBtn").forEach(btn => btn.classList.remove("active"));

    homeBtn.classList.add("active");

    renderBanks();

});

belowBtn.addEventListener("click", () => {

    currentCategory = "10K Below";

    document.querySelectorAll(".menuBtn").forEach(btn => btn.classList.remove("active"));

    belowBtn.classList.add("active");

    renderBanks();

});

aboveBtn.addEventListener("click", () => {

    currentCategory = "10K Above";

    document.querySelectorAll(".menuBtn").forEach(btn => btn.classList.remove("active"));

    aboveBtn.classList.add("active");

    renderBanks();

});

merchantBtn.addEventListener("click", () => {

    currentCategory = "Merchant";

    document.querySelectorAll(".menuBtn").forEach(btn => btn.classList.remove("active"));

    merchantBtn.classList.add("active");

    renderBanks();

});

// =====================================
// OPTIONS
// =====================================

optionsBtn.addEventListener("click", () => {

    optionsModal.style.display = "flex";

});

closeOptions.addEventListener("click", () => {

    optionsModal.style.display = "none";

});

optionsModal.addEventListener("click", (e) => {

    if (e.target === optionsModal) {

        optionsModal.style.display = "none";

    }

});

logoutBtn.addEventListener("click", () => {

    Swal.fire({
        title: "Are you sure?",
        text: "Do you want to logout from Panel?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Yes, Logout",
        cancelButtonText: "Cancel"
    }).then((result) => {

        if (result.isConfirmed) {

            localStorage.removeItem("loggedIn");

            window.location.href = "index.html";

        }

    });

});

// =====================================
// RESTORE
// =====================================

restoreBtn.addEventListener("click", () => {

    importFile.click();

    optionsModal.style.display = "none";

});

// =====================================
// CLEAR ALL
// =====================================

clearAllBtn.addEventListener("click", async () => {

    if (!confirm("Delete ALL Banks?")) return;

    const snapshot = await db.collection("banks").get();

    const batch = db.batch();

    snapshot.forEach((doc) => {

        batch.delete(doc.ref);

    });

    await batch.commit();

    optionsModal.style.display = "none";

    showToast("All Banks Deleted");

});

// =====================================
// RESET FAVORITES
// =====================================

resetFavBtn.addEventListener("click", async () => {

    const snapshot = await db.collection("banks").get();

    const batch = db.batch();

    snapshot.forEach((doc) => {

        batch.update(doc.ref, {

            favorite: false

        });

    });

    await batch.commit();

    optionsModal.style.display = "none";

    showToast("Favorites Reset");

});

// =====================================
// SEARCH
// =====================================

searchInput.addEventListener("input", () => { renderBanks(); updateSearchDetailsSidebar(); });


// =====================================
// ACTION EVENTS
// =====================================

bankContainer.addEventListener("click", async (e) => {

    const button = e.target.closest("button");

    if (!button) return;

    const card = button.closest(".bankCard");

    if (!card) return;

    const bank = banks.find(b => b.id === card.dataset.id);

    if (!bank) return;

    // ---------------- FULL DETAILS ----------------

    if (button.classList.contains("fullDetailsBtn")) {
        showFullBankDetails(bank);
        return;
    }

    // ---------------- VIEW ----------------

    if (button.classList.contains("viewBtn")) {

        viewImage.src = bank.qr;

        viewModal.style.display = "flex";

    }

    // ---------------- COPY DETAILS ----------------

    if (button.classList.contains("copyDetailsBtn")) {

        const text =

`Holder Name : ${bank.holder}
Account No  : ${bank.account}
Bank Name   : ${bank.bank}
Branch Name : ${bank.branch}`;

        await navigator.clipboard.writeText(text);

        showToast("Bank Details Copied");

    }



if (button.classList.contains("copyQrBtn")) {

    try {

        const response = await fetch(bank.qr);
        let blob = await response.blob();

        // JPEG → PNG
        if (blob.type !== "image/png") {

            const img = new Image();

            img.src = URL.createObjectURL(blob);

            await new Promise(resolve => img.onload = resolve);

            const canvas = document.createElement("canvas");

            canvas.width = img.width;
            canvas.height = img.height;

            const ctx = canvas.getContext("2d");

            ctx.drawImage(img, 0, 0);

            blob = await new Promise(resolve =>
                canvas.toBlob(resolve, "image/png")
            );

        }

        await navigator.clipboard.write([
            new ClipboardItem({
                "image/png": blob
            })
        ]);

        showToast("QR Image Copied");

    } catch (err) {

        console.error(err);

        showToast("QR Copy Failed");

    }

}

if (button.classList.contains("reactivateBtn")) {

    const result = await Swal.fire({
        title: "Reactivate Bank?",
        text: "Are you sure you want to reactivate this bank?",
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#16a34a",
        cancelButtonColor: "#6b7280",
        confirmButtonText: "Yes, Reactivate",
        cancelButtonText: "Cancel",
        reverseButtons: true
    });

    if (!result.isConfirmed) return;

    await db.collection("banks")
        .doc(bank.id)
        .update({
            status: "ACTIVE"
        });

    showToast("Bank Reactivated");

    return;
}

    // ---------------- DELETE ----------------

if (button.classList.contains("deleteBtn")) {

    const result = await Swal.fire({
        title: "Delete this bank?",
        text: "This action cannot be undone.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, Delete",
        cancelButtonText: "Cancel",
        confirmButtonColor: "#d33",
        cancelButtonColor: "#6c757d"
    });

    if (!result.isConfirmed) return;

    await db.collection("banks")
        .doc(bank.id)
        .delete();

    showToast("Bank Deleted");

}


if (button.classList.contains("copyAccBtn")) {

    const result = await Swal.fire({
        title: "Are you sure?",
        text: "Move this bank to Temporary Closed?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#6c757d",
        confirmButtonText: "Yes, Move",
        cancelButtonText: "Cancel"
    });

    if (!result.isConfirmed) return;

    bank.status = "CLOSED";

    await db.collection("banks")
        .doc(bank.id)
        .update({
            status: "CLOSED"
        });

    showToast("Moved to Temporary Closed");

    return;
}

    // ---------------- EDIT ----------------

    if (button.classList.contains("editBtn")) {

        editingIndex = banks.findIndex(b => b.id === bank.id);

        displayName.value = bank.display;

        if (bankLimit) bankLimit.value = bank.limit || "";

        holderName.value = bank.holder;

        accountNumber.value = bank.account;

        bankName.value = bank.bank;

        bankSearchInput.value = bank.bank;

selectedBankLogo = bank.logo || "";

selectedBankText.textContent =
    bank.bank || "No Bank Selected";

    document.querySelectorAll('input[name="category"]').forEach(item => {

    item.checked = item.value === bank.category;

});


if(bank.logo){

    logoPreview.src = bank.logo;

    logoPreview.style.display = "block";

}else{

    logoPreview.style.display = "none";

}


        branchName.value = bank.branch || "";

        remarks.value = bank.remarks || "";

        setAdditionalFields(bank);

        extraToggle.checked = true;

        extraSection.style.display = "block";

        addModal.style.display = "flex";

    }

});

// =====================================
// FAVORITE
// =====================================

bankContainer.addEventListener("dblclick", async (e) => {

    const header = e.target.closest(".favorite");

    if (!header) return;

    const card = header.closest(".bankCard");

    const bank = banks.find(b => b.id === card.dataset.id);

    if (!bank) return;

    await db.collection("banks")
    
        .doc(bank.id)
        .update({
            favorite: !bank.favorite
        });

});


// =====================================
// EXPORT
// =====================================

exportBtn.addEventListener("click", () => {

    const blob = new Blob(

        [JSON.stringify(banks, null, 2)],

        { type: "application/json" }

    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;

    a.download = "BankQR_Backup.json";

    a.click();

    URL.revokeObjectURL(url);

});


// =====================================
// IMPORT
// =====================================

importBtn.addEventListener("click", () => {

    importFile.click();

});


importFile.addEventListener("change", (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = async () => {

    try {

        const importedBanks = JSON.parse(reader.result);

        const snapshot = await db.collection("banks").get();

        const batch = db.batch();

        // പഴയ ബാങ്കുകൾ delete ചെയ്യുക
        snapshot.forEach((doc) => {

            batch.delete(doc.ref);

        });

        await batch.commit();

        // പുതിയ ബാങ്കുകൾ add ചെയ്യുക
        for (const bank of importedBanks) {

            delete bank.id;

            await db.collection("banks").add(bank);

        }

        showToast("Import Successful");

    } catch (e) {

        console.error(e);

        showToast("Invalid Backup File");

    }

};

    reader.readAsText(file);

});

// =====================================
// DOWNLOAD QR
// =====================================

downloadQR.addEventListener("click", () => {

    const a = document.createElement("a");

    a.href = viewImage.src;

    a.download = "QR.png";

    a.click();

});


// =====================================
// CLOSE MODAL (CLICK OUTSIDE)
// =====================================

window.addEventListener("click", (e) => {

    if (e.target === addModal) {

        addModal.style.display = "none";

    }

    if (e.target === viewModal) {

        viewModal.style.display = "none";

    }

});


qrImage.addEventListener("change", () => {

    const file = qrImage.files[0];

    if (!file) {

        qrPreview.style.display = "none";
        return;

    }

    qrPreview.src = URL.createObjectURL(file);

    qrPreview.style.display = "block";

});

// =====================================
// TOAST
// =====================================

function showToast(message, type = "success") {

    Swal.fire({
        toast: true,
        position: "top-end",
        icon: type,
        title: message,
        showConfirmButton: false,
        timer: 1800,
        timerProgressBar: true
    });

}


// =====================================
// RIGHT SIDEBAR BUTTONS
// =====================================

const addBankBtn2 = document.getElementById("addBankBtn2");
const exportBtn2 = document.getElementById("exportBtn2");
const importBtn2 = document.getElementById("importBtn2");

const settingsBtn2 = document.getElementById("settingsBtn2");

const gridViewBtn = document.getElementById("gridViewBtn");
const listViewBtn = document.getElementById("listViewBtn");


// Add Bank
if(addBankBtn2){
    addBankBtn2.addEventListener("click", () => {
        editingIndex = -1;
clearForm();
addModal.style.display = "flex";
    });
}

// Export
if(exportBtn2){
    exportBtn2.addEventListener("click", () => {
        const blob = new Blob(
    [JSON.stringify(banks, null, 2)],
    { type: "application/json" }
);

const url = URL.createObjectURL(blob);

const a = document.createElement("a");

a.href = url;
a.download = "BankQR_Backup.json";
a.click();

URL.revokeObjectURL(url);
    });
}

// Import
if(importBtn2){
    importBtn2.addEventListener("click", () => {
        importFile.click();
    });
}

// Settings
if(settingsBtn2){
    settingsBtn2.addEventListener("click", () => {
        optionsModal.style.display = "flex";
    });
}

if(gridViewBtn){
    gridViewBtn.addEventListener("click", () => {

        document.body.classList.remove("listMode");
        document.body.classList.add("gridMode");

        localStorage.setItem("viewMode","grid");

    });
}

if(listViewBtn){
    listViewBtn.addEventListener("click", () => {

        document.body.classList.remove("gridMode");
        document.body.classList.add("listMode");

        localStorage.setItem("viewMode","list");

    });
}


// Load saved mode
const savedView = localStorage.getItem("viewMode");

if(savedView === "list"){
    document.body.classList.add("listMode");
    document.body.classList.remove("gridMode");
}

// =====================================
// BANK DROPDOWN FUNCTIONS
// =====================================

function getAvailableBanks(){

    const firebaseNames =
        bankLogos
            .map(item => item.name)
            .filter(Boolean);

    const allNames =
        [...defaultBankNames, ...firebaseNames];

    return [...new Set(allNames)].sort();

}


function getBankLogo(name){

    const item = bankLogos.find(
        b =>
            b.name &&
            b.name.toLowerCase() === name.toLowerCase()
    );

    return item ? item.logo : "";

}


function renderBankDropdown(keyword = ""){

    if(!bankDropdown) return;

    const search =
        String(keyword || "").toLowerCase().trim();

    const names =
        getAvailableBanks().filter(name =>
            name.toLowerCase().includes(search)
        );

    bankDropdown.innerHTML = "";

    if(names.length === 0){

        bankDropdown.innerHTML = `
            <div class="bankOption">
                No Bank Found
            </div>
        `;

        return;

    }

    names.forEach(name => {

        const logo = getBankLogo(name);

        const option =
            document.createElement("div");

        option.className = "bankOption";

        option.innerHTML = `
            ${
                logo
                ?
                `<img src="${logo}">`
                :
                `<div class="noBankLogo">🏦</div>`
            }

            <div class="bankOptionName">
                ${escapeHTML(name)}
            </div>
        `;

        option.addEventListener("click", () => {
            selectBank(name);
        });

        bankDropdown.appendChild(option);

    });

}



function selectBank(name){

    bankName.value = name;

    bankSearchInput.value = name;

    selectedBankLogo = getBankLogo(name);

    selectedBankText.textContent = name;

    if(selectedBankLogo){

        logoPreview.src = selectedBankLogo;

        logoPreview.style.display = "block";

    }else{

        logoPreview.style.display = "none";

    }

    bankDropdown.classList.remove("show");

}

bankSearchInput.addEventListener("focus", () => {

    renderBankDropdown(
        bankSearchInput.value
    );

    bankDropdown.classList.add("show");

});


bankSearchInput.addEventListener("input", () => {

    renderBankDropdown(
        bankSearchInput.value
    );

    bankDropdown.classList.add("show");

});


document.addEventListener("click", (e) => {

    if(!e.target.closest("#bankSelector")){

        bankDropdown.classList.remove("show");

    }

});


// =====================================
// BANK LOGO MANAGER
// =====================================

const bankLogoBtn =
    document.getElementById("bankLogoBtn");

const bankLogoCount =
    document.getElementById("bankLogoCount");

const bankLogoModal =
    document.getElementById("bankLogoModal");

const closeBankLogoModal =
    document.getElementById("closeBankLogoModal");

const logoBankName =
    document.getElementById("logoBankName");

const logoBankFile =
    document.getElementById("logoBankFile");

const bankLogoManagerPreview =
    document.getElementById(
        "bankLogoManagerPreview"
    );

const saveBankLogo =
    document.getElementById("saveBankLogo");

const logoSearch =
    document.getElementById("logoSearch");

const bankLogoList =
    document.getElementById("bankLogoList");

let editingLogoId = null;

let logoPreviewData = "";


bankLogoBtn.addEventListener("click", () => {

    document.querySelectorAll(".menuBtn")
        .forEach(btn =>
            btn.classList.remove("active")
        );

    bankLogoBtn.classList.add("active");

    bankLogoModal.style.display = "flex";

    renderBankLogoManager();

});


closeBankLogoModal.addEventListener("click", () => {

    bankLogoModal.style.display = "none";

    clearLogoManagerForm();

});


logoBankFile.addEventListener("change", async () => {

    const file = logoBankFile.files[0];

    if(!file) return;

    logoPreviewData = await uploadToCloudinary(file);

    bankLogoManagerPreview.src =
        logoPreviewData;

    bankLogoManagerPreview.style.display =
        "block";

});


saveBankLogo.addEventListener("click", async () => {

    const name =
        logoBankName.value.trim();

    if(!name){

        showToast("Enter Bank Name");

        return;

    }

    if(!logoPreviewData){

        showToast("Select Bank Logo");

        return;

    }

    try{

        if(editingLogoId){

            await db.collection("bankLogos")
                .doc(editingLogoId)
                .update({

                    name: name,

                    logo: logoPreviewData

                });

            showToast("Bank Logo Updated");

        }else{

            const existing =
                bankLogos.find(
                    b =>
                    b.name.toLowerCase() ===
                    name.toLowerCase()
                );

            if(existing){

                await db.collection("bankLogos")
                    .doc(existing.id)
                    .update({

                        name: name,

                        logo: logoPreviewData

                    });

                showToast("Bank Logo Updated");

            }else{

                await db.collection("bankLogos")
                    .add({

                        name: name,

                        logo: logoPreviewData,

                        createdAt:
                            firebase.firestore.FieldValue.serverTimestamp()

                    });

                showToast("Bank Logo Added");

            }

        }

        clearLogoManagerForm();

    }catch(error){

        console.error(error);

        showToast("Logo Save Failed");

    }

});


function clearLogoManagerForm(){

    editingLogoId = null;

    logoBankName.value = "";

    logoBankFile.value = "";

    logoPreviewData = "";

    bankLogoManagerPreview.src = "";

    bankLogoManagerPreview.style.display =
        "none";

}


function renderBankLogoManager(){

    if(!bankLogoList) return;

    const keyword =
        (logoSearch.value || "")
        .toLowerCase()
        .trim();

const filtered =
    bankLogos.filter(bank =>
        (bank.name || "")
            .toLowerCase()
            .includes(keyword)
    );


    bankLogoList.innerHTML = "";

    if(filtered.length === 0){

        bankLogoList.innerHTML = `
            <div class="empty">
                No Bank Logos Added
            </div>
        `;

        return;

    }

    filtered.forEach(bank => {

        const item =
            document.createElement("div");

        item.className =
            "logoManagerItem";

        item.innerHTML = `

            <img src="${bank.logo}">

            <div class="logoManagerName">
                ${escapeHTML(bank.name)}
            </div>

            <div class="logoManagerActions">

                <button
                    class="logoEditBtn"
                    data-id="${bank.id}">
                    ✏️ Edit
                </button>

                <button
                    class="logoDeleteBtn"
                    data-id="${bank.id}">
                    🗑
                </button>

            </div>

        `;

        bankLogoList.appendChild(item);

    });

}


logoSearch.addEventListener("input", () => {

    renderBankLogoManager();

});


bankLogoList.addEventListener("click", async (e) => {

    const editBtn =
        e.target.closest(".logoEditBtn");

    const deleteBtn =
        e.target.closest(".logoDeleteBtn");


    if(editBtn){

        const id = editBtn.dataset.id;

        const bank =
            bankLogos.find(b => b.id === id);

        if(!bank) return;

        editingLogoId = bank.id;

        logoBankName.value =
            bank.name;

        logoPreviewData =
            bank.logo;

        bankLogoManagerPreview.src =
            bank.logo;

        bankLogoManagerPreview.style.display =
            "block";

        return;

    }


    if(deleteBtn){

        const id =
            deleteBtn.dataset.id;

        const bank =
            bankLogos.find(b => b.id === id);

        if(!bank) return;

        if(!confirm(
            `Delete logo for ${bank.name}?`
        )) return;

        await db.collection("bankLogos")
            .doc(id)
            .delete();

        showToast("Bank Logo Deleted");

    }

});

function escapeHTML(value){

    return String(value || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}

// =====================================
// CLOUDINARY UPLOAD
// =====================================

const CLOUDINARY_CLOUD_NAME = "wychgvzg";
const CLOUDINARY_UPLOAD_PRESET = "bank_qr_upload";

async function uploadToCloudinary(file) {

    const formData = new FormData();

    formData.append("file", file);
    formData.append(
        "upload_preset",
        CLOUDINARY_UPLOAD_PRESET
    );

    const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
        {
            method: "POST",
            body: formData
        }
    );

    if (!response.ok) {

        const errorText = await response.text();

        console.error(
            "Cloudinary Upload Error:",
            errorText
        );

        throw new Error("Cloudinary upload failed");
    }

    const data = await response.json();

    return data.secure_url;
}

// =====================================
// CLOUDINARY IMAGE OPTIMIZATION
// =====================================

function optimizeCloudinary(url, width) {

    if (!url || !url.includes("res.cloudinary.com")) {
        return url;
    }

    return url.replace(
        "/image/upload/",
        `/image/upload/f_auto,q_auto,w_${width}/`
    );
}

// Keep the details panel synchronized with the bank-name search.
if (searchInput) searchInput.addEventListener("input", updateSearchDetailsSidebar);

// =====================================
// AUTO SYSTEM - INDEPENDENT QR OCR ADD
// Existing Manual Add / Edit functions are intentionally untouched.
// =====================================
(() => {
    const autoBtn = document.getElementById("autoSystemBtn");
    const autoModal = document.getElementById("autoSystemModal");
    const autoClose = document.getElementById("closeAutoSystem");
    const autoCloseBottom = document.getElementById("closeAutoSystemBottom");
    const autoReset = document.getElementById("resetAutoSystem");
    const autoDisplay = document.getElementById("autoDisplayName");
    const autoQrFile = document.getElementById("autoQrFile");
    const autoQrPreview = document.getElementById("autoQrPreview");
    const autoAnalyze = document.getElementById("analyzeAutoImage");
    const autoStatus = document.getElementById("autoOcrStatus");
    const autoHolder = document.getElementById("autoHolderName");
    const autoAccount = document.getElementById("autoAccountNumber");
    const autoBankSelect = document.getElementById("autoBankSelect");
    const autoBankDetected = document.getElementById("autoBankDetected");
    const autoBranch = document.getElementById("autoBranchName");
    const autoSave = document.getElementById("saveAutoBank");
    let autoImageUrl = "";

    if (!autoBtn || !autoModal) return;

    function autoSetStatus(message, isError = false) {
        autoStatus.textContent = message;
        autoStatus.style.color = isError ? "#dc2626" : "";
    }

    function autoPopulateBankOptions() {
        const previous = autoBankSelect.value;
        const names = typeof getAvailableBanks === "function" ? getAvailableBanks() : [];
        autoBankSelect.innerHTML = '<option value="">Select bank name</option>';
        names.forEach(name => {
            const option = document.createElement("option");
            option.value = name;
            option.textContent = name;
            autoBankSelect.appendChild(option);
        });
        if (names.includes(previous)) autoBankSelect.value = previous;
    }

    function autoResetForm() {
        autoDisplay.value = "";
        autoQrFile.value = "";
        autoQrPreview.removeAttribute("src");
        autoQrPreview.hidden = true;
        autoHolder.value = "";
        autoAccount.value = "";
        autoBankDetected.value = "";
        autoBranch.value = "";
        autoBankSelect.value = "";
        document.querySelectorAll('input[name="autoCategory"]').forEach(r => r.checked = false);
        autoSetStatus("Upload an image and click Detect Details.");
        autoImageUrl = "";
    }

    function autoOpen() {
        autoResetForm();
        autoPopulateBankOptions();
        autoModal.style.display = "flex";
        document.querySelectorAll(".menuBtn").forEach(btn => btn.classList.remove("active"));
        autoBtn.classList.add("active");
    }

    function autoCloseModal() {
        autoModal.style.display = "none";
    }

    autoBtn.addEventListener("click", autoOpen);
    autoClose.addEventListener("click", autoCloseModal);
    autoCloseBottom.addEventListener("click", autoCloseModal);
    autoReset.addEventListener("click", autoResetForm);
    autoModal.addEventListener("click", event => {
        if (event.target === autoModal) autoCloseModal();
    });

    autoQrFile.addEventListener("change", () => {
        const file = autoQrFile.files && autoQrFile.files[0];
        if (!file) {
            autoQrPreview.hidden = true;
            autoQrPreview.removeAttribute("src");
            return;
        }
        if (!file.type.startsWith("image/")) {
            autoSetStatus("Please select a valid image file.", true);
            autoQrFile.value = "";
            return;
        }
        if (autoImageUrl) URL.revokeObjectURL(autoImageUrl);
        autoImageUrl = URL.createObjectURL(file);
        autoQrPreview.src = autoImageUrl;
        autoQrPreview.hidden = false;
        autoSetStatus("Image ready. Click Detect Details to run OCR.");
    });

    function autoNormalize(value) {
        return String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    }

    function autoFindBankName(text) {
        const names = typeof getAvailableBanks === "function" ? getAvailableBanks() : [];
        const normalizedText = autoNormalize(text);
        if (!normalizedText) return "";
        let bestName = "";
        let bestScore = 0;
        names.forEach(name => {
            const normalizedName = autoNormalize(name);
            if (!normalizedName) return;
            if (normalizedText.includes(normalizedName)) {
                if (normalizedName.length > bestScore) {
                    bestName = name;
                    bestScore = normalizedName.length;
                }
                return;
            }
            // OCR may omit suffixes such as "Limited" or "Ltd".
            const core = normalizedName
                .replace(/limited|ltd|bank|company|finance|development/g, "");
            if (core.length >= 5 && normalizedText.includes(core) && core.length > bestScore) {
                bestName = name;
                bestScore = core.length;
            }
        });
        return bestName;
    }

    function autoCleanCandidate(value) {
        return String(value || "")
            .replace(/[|•]+/g, " ")
            .replace(/^\s*(?:name|account holder|holder name|beneficiary)\s*[:#-]?\s*/i, "")
            .replace(/[,:;\s]+$/g, "")
            .replace(/^[,:;\s]+/g, "")
            .replace(/\s{2,}/g, " ")
            .trim();
    }

    function autoIsLikelyHolder(value) {
        const candidate = autoCleanCandidate(value);
        if (candidate.length < 4 || candidate.length > 90) return false;
        if (/\d{4,}/.test(candidate)) return false;
        if (/^(?:name|account|account number|account no|a\/c|holder|beneficiary|scan this|copy account information)$/i.test(candidate)) return false;
        if (/\b(?:bank|branch|limited|ltd|banking|qr code|mobile application)\b/i.test(candidate) && /\b(?:bank|branch)\b/i.test(candidate)) return false;
        if (/^[^a-z]*$/i.test(candidate)) return false;
        return candidate.split(/\s+/).length >= 2;
    }

    function autoExtractHolder(lines, fullText, matchedBank) {
        // Explicit beneficiary/account-holder labels are the strongest signal.
        const labeled = autoExtractLabeledValue(lines, [
            "account holder", "holder name", "account name", "beneficiary", "a/c name", "payee name", "customer name"
        ]);
        if (labeled && autoIsLikelyHolder(labeled)) return autoCleanCandidate(labeled);

        // Split both lines and comma-separated payment-slip footers. Many banks print
        // "BUSINESS NAME, Bank Name, Account Number" as one long line.
        const segments = String(fullText || "")
            .split(/[\r\n,;|]+/)
            .map(autoCleanCandidate)
            .filter(Boolean);

        // If a saved bank name is recognized, prefer the text immediately before it.
        if (matchedBank) {
            const bankNorm = autoNormalize(matchedBank);
            for (const segment of segments) {
                const normalized = autoNormalize(segment);
                const pos = normalized.indexOf(bankNorm);
                if (pos > 0) {
                    const before = segment.slice(0, pos).replace(/[,:;\s]+$/g, "").trim();
                    if (autoIsLikelyHolder(before)) return before;
                }
            }
        }

        const reject = /\b(?:bank|branch|scan|mobile application|copy account|cancel|swift|ifsc|routing|account number|account no|a\/c|qr code|payment|transaction|amount|date|time|phone|contact|website|www)\b/i;
        const candidates = [
            ...segments.map((line, index) => ({ line, index, source: 2 })),
            ...lines.map((line, index) => ({ line: autoCleanCandidate(line), index, source: 1 }))
        ].filter(item => autoIsLikelyHolder(item.line))
         .filter(item => !reject.test(item.line))
         .filter(item => !/\d{5,}/.test(item.line))
         .filter(item => !matchedBank || autoNormalize(item.line) !== autoNormalize(matchedBank));
        if (!candidates.length) return "";

        // Favor standalone prominent names and long business/legal names, not just
        // conventional personal-name patterns. Preserve names such as KIRANA PASAL
        // and ENTERPRISES PRIVATE LIMITED.
        candidates.sort((a, b) => {
            const score = item => {
                const words = item.line.split(/\s+/).length;
                const upper = item.line === item.line.toUpperCase();
                const business = /\b(?:PVT|PRIVATE|LTD|LIMITED|ENTERPRISES|ENTERPRISE|TRADERS|STORE|SHOP|KIRANA|PASAL|INDUSTRIES|COMPANY|CO\.)\b/i.test(item.line);
                return item.source + Math.min(item.line.length, 55) * 0.055 + Math.min(words, 7) * 0.55 + (upper ? 1.4 : 0) + (business ? 2.2 : 0) - Math.min(item.index, 12) * 0.11;
            };
            return score(b) - score(a);
        });
        return candidates[0].line;
    }

    async function autoMakeOcrVariants(file) {
        const image = new Image();
        const url = URL.createObjectURL(file);
        try {
            await new Promise((resolve, reject) => {
                image.onload = resolve;
                image.onerror = reject;
                image.src = url;
            });
            const variants = [];
            const makeCanvas = (sx, sy, sw, sh, threshold = false) => {
                const scale = Math.max(2, Math.min(3, 1800 / Math.max(sw, sh)));
                const canvas = document.createElement("canvas");
                canvas.width = Math.max(1, Math.round(sw * scale));
                canvas.height = Math.max(1, Math.round(sh * scale));
                const ctx = canvas.getContext("2d", { willReadFrequently: true });
                ctx.fillStyle = "#fff";
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = "high";
                ctx.drawImage(image, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
                const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const data = pixels.data;
                for (let i = 0; i < data.length; i += 4) {
                    const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
                    let value = Math.max(0, Math.min(255, (gray - 128) * 1.55 + 128));
                    if (threshold) value = value > 165 ? 255 : 0;
                    data[i] = data[i + 1] = data[i + 2] = value;
                }
                ctx.putImageData(pixels, 0, 0);
                return canvas;
            };
            const w = image.naturalWidth, h = image.naturalHeight;
            variants.push(file); // Original color image
            variants.push(makeCanvas(0, 0, w, h, false)); // Enlarged, grayscale + contrast
            variants.push(makeCanvas(0, 0, w, h, true)); // High contrast threshold
            // Names are often printed in a top header or a footer under the QR.
            variants.push(makeCanvas(0, 0, w, Math.max(1, Math.round(h * 0.48)), false));
            variants.push(makeCanvas(0, Math.round(h * 0.52), w, Math.max(1, h - Math.round(h * 0.52)), false));
            return variants;
        } finally {
            URL.revokeObjectURL(url);
        }
    }

    function autoExtractLabeledValue(lines, labels) {
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const lower = line.toLowerCase();
            if (labels.some(label => lower.includes(label))) {
                const after = line.replace(/^.*?(?:account\s*holder|holder\s*name|account\s*name|beneficiary|a\/c\s*name|payee\s*name)\s*[:#\-]?\s*/i, "").trim();
                if (after.length >= 3 && !/^[\d\s\-]+$/.test(after)) return after;
                const next = (lines[i + 1] || "").trim();
                if (next && next.length >= 3) return next;
            }
        }
        return "";
    }

    function autoExtractBranch(lines) {
        for (const line of lines) {
            // Examples: "DUHABI BRANCH", "Branch: Kathmandu", "Branch - Main".
            const match = line.match(/(?:^|\b)([A-Z][A-Z0-9 .'-]{1,45}?)\s+BRANCH\b/i) ||
                          line.match(/\bBRANCH\s*[:#-]?\s*([A-Z0-9][A-Z0-9 .'-]{1,45})/i);
            if (match && match[1]) {
                const value = match[1].replace(/\s+/g, " ").trim();
                if (value && !/^(?:bank|account|name)$/i.test(value)) return value;
            }
        }
        return "";
    }

    function autoExtractAccount(text, lines) {
        const labeled = text.match(/(?:account\s*(?:number|no\.?|#)|a\/c\s*(?:no\.?|number)?|acct\s*(?:no\.?)?)\s*[:#\-]?\s*([0-9][0-9\s\-]{5,24})/i);
        if (labeled) {
            const value = labeled[1].replace(/[\s-]/g, "");
            if (value.length >= 6) return value;
        }
        // Only accept a clear long numeric token; avoid guessing from short numbers.
        const candidates = [];
        lines.forEach(line => {
            const matches = line.match(/\b\d[\d -]{6,22}\d\b/g) || [];
            matches.forEach(value => {
                const digits = value.replace(/\D/g, "");
                if (digits.length >= 8 && digits.length <= 20) candidates.push(digits);
            });
        });
        return candidates.sort((a, b) => b.length - a.length)[0] || "";
    }

    async function autoDecodeQr(file) {
        if (typeof jsQR !== "function") return "";
        try {
            const image = new Image();
            const url = URL.createObjectURL(file);
            try {
                await new Promise((resolve, reject) => {
                    image.onload = resolve;
                    image.onerror = reject;
                    image.src = url;
                });
                const canvas = document.createElement("canvas");
                const scale = Math.min(1, 1800 / Math.max(image.naturalWidth, image.naturalHeight));
                canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
                canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
                const context = canvas.getContext("2d", { willReadFrequently: true });
                context.drawImage(image, 0, 0, canvas.width, canvas.height);
                const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
                const result = jsQR(pixels.data, pixels.width, pixels.height);
                return result && result.data ? result.data : "";
            } finally {
                URL.revokeObjectURL(url);
            }
        } catch (error) {
            console.warn("QR decode skipped:", error);
            return "";
        }
    }

    autoAnalyze.addEventListener("click", async () => {
        const file = autoQrFile.files && autoQrFile.files[0];
        if (!file) {
            autoSetStatus("Please upload a QR / bank slip image first.", true);
            return;
        }
        if (!window.Tesseract || typeof window.Tesseract.recognize !== "function") {
            autoSetStatus("OCR library could not load. Check internet and refresh the page.", true);
            return;
        }

        autoAnalyze.disabled = true;
        autoAnalyze.textContent = "⏳ Reading image...";
        autoSetStatus("Reading visible text from image. This may take a little time.");

        try {
            const qrText = await autoDecodeQr(file);
            const variants = await autoMakeOcrVariants(file);
            const ocrResults = [];
            for (let index = 0; index < variants.length; index++) {
                autoSetStatus(`Reading image variation ${index + 1} of ${variants.length}...`);
                try {
                    const result = await Tesseract.recognize(variants[index], "eng", {
                        logger: info => {
                            if (info.status === "recognizing text") {
                                autoSetStatus(`Reading image variation ${index + 1}/${variants.length}... ${Math.round((info.progress || 0) * 100)}%`);
                            }
                        }
                    });
                    const text = result && result.data ? result.data.text : "";
                    if (text.trim()) ocrResults.push(text);
                } catch (passError) {
                    console.warn(`OCR variation ${index + 1} failed:`, passError);
                }
            }
            const ocrText = ocrResults.join("\n");
            const combinedText = [ocrText, qrText].filter(Boolean).join("\n");
            const lines = combinedText.split(/\r?\n/).map(line => line.trim()).filter(Boolean);

            const matchedBank = autoFindBankName(combinedText);
            const holder = autoExtractHolder(lines, combinedText, matchedBank);
            const account = autoExtractAccount(combinedText, lines);
            const branch = autoExtractBranch(lines);

            if (holder) autoHolder.value = holder.replace(/^[|:;\-\s]+|[|:;\-\s]+$/g, "");
            if (branch) autoBranch.value = branch;
            if (account) autoAccount.value = account;
            if (matchedBank) {
                autoBankSelect.value = matchedBank;
                autoBankDetected.value = matchedBank;
            } else {
                autoBankDetected.value = "";
            }

            const found = [holder && "holder / shop / company name", account && "account number", matchedBank && "bank name", branch && "branch name"].filter(Boolean);
            autoSetStatus(
                found.length
                    ? `Detection complete: ${found.join(", ")} found. Please verify every field before saving.`
                    : "Image read, but no reliable account details were found. Please enter the details manually.",
                false
            );
            if (!found.length) console.info("OCR text for review:", combinedText);
        } catch (error) {
            console.error("AUTO SYSTEM OCR ERROR:", error);
            autoSetStatus("Could not read this image. Try a clearer image or enter the details manually.", true);
        } finally {
            autoAnalyze.disabled = false;
            autoAnalyze.textContent = "🔍 Detect Details Automatically";
        }
    });

    autoBankSelect.addEventListener("change", () => {
        autoBankDetected.value = autoBankSelect.value || "";
    });

    autoSave.addEventListener("click", async () => {
        const display = autoDisplay.value.trim();
        const categoryInput = document.querySelector('input[name="autoCategory"]:checked');
        const category = categoryInput ? categoryInput.value : "";
        const file = autoQrFile.files && autoQrFile.files[0];

        if (!display) return autoSetStatus("Enter a display name.", true);
        if (!category) return autoSetStatus("Select 10K Above, 10K Below, or Merchant.", true);
        if (!file) return autoSetStatus("Upload the QR image.", true);
        if (!autoBankSelect.value) return autoSetStatus("Select the bank name. You can choose from your saved bank names.", true);

        autoSave.disabled = true;
        autoSave.textContent = "⏳ Saving...";
        try {
            const qrUrl = await uploadToCloudinary(file);
            const selectedBank = autoBankSelect.value;
            const logo = typeof getBankLogo === "function" ? getBankLogo(selectedBank) : "";
            const newBank = {
                display,
                logo: logo || "",
                qr: qrUrl,
                category,
                holder: autoHolder.value.trim(),
                account: autoAccount.value.trim(),
                bank: selectedBank,
                branch: autoBranch.value.trim(),
                remarks: "",
                autoSystem: true,
                favorite: false,
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            };
            await db.collection("banks").add(newBank);
            if (typeof showToast === "function") showToast("Auto System bank added successfully");
            autoCloseModal();
            autoResetForm();
        } catch (error) {
            console.error("AUTO SYSTEM SAVE ERROR:", error);
            autoSetStatus("Save failed. Check your internet connection and Firebase / image upload settings.", true);
        } finally {
            autoSave.disabled = false;
            autoSave.textContent = "💾 Save Bank";
        }
    });
})();
