
// ============================================
// ARUSUVAI - FOOD DELIVERY WEBSITE
// Tamil + English + Voice + Chatbot
// ============================================

// FOOD MENU

const MENU = [
    {id:1,name:"Ghee Podi Idli",ta:"நெய் பொடி இட்லி",cat:"Tiffin",veg:true,price:90,icon:"🍚",desc:"Four soft idlis with ghee and podi.",descTa:"நெய் மற்றும் பொடியுடன் நான்கு மென்மையான இட்லிகள்."},
    {id:2,name:"Masala Dosa",ta:"மசாலா தோசை",cat:"Tiffin",veg:true,price:110,icon:"🥞",desc:"Crispy dosa with potato masala.",descTa:"உருளைக்கிழங்கு மசாலா நிரப்பிய மொறுமொறு தோசை."},
    {id:3,name:"Medu Vada (2 pc)",ta:"மெது வடை (2)",cat:"Tiffin",veg:true,price:70,icon:"🍩",desc:"Crispy vada served with sambar.",descTa:"சாம்பாருடன் பரிமாறப்படும் மொறுமொறு வடை."},
    {id:4,name:"Chettinad Chicken Biryani",ta:"செட்டிநாடு சிக்கன் பிரியாணி",cat:"Meals",veg:false,price:260,icon:"🍛",desc:"Traditional Chettinad chicken biryani.",descTa:"பாரம்பரிய செட்டிநாடு சிக்கன் பிரியாணி."},
    {id:5,name:"Veg Meals",ta:"சைவ சாப்பாடு",cat:"Meals",veg:true,price:150,icon:"🍽️",desc:"Rice, sambar, rasam and vegetables.",descTa:"சாதம், சாம்பார், ரசம் மற்றும் காய்கறிகள்."},
    {id:6,name:"Paneer Butter Masala",ta:"பனீர் பட்டர் மசாலா",cat:"Meals",veg:true,price:200,icon:"🧀",desc:"Creamy paneer curry with parotta.",descTa:"பரோட்டாவுடன் கிரீமியான பனீர் மசாலா."},
    {id:7,name:"Pepper Chicken Fry",ta:"பெப்பர் சிக்கன் ஃப்ரை",cat:"Non-veg",veg:false,price:230,icon:"🍗",desc:"Chicken roasted with black pepper.",descTa:"மிளகுடன் வறுத்த சுவையான சிக்கன்."},
    {id:8,name:"Fish Curry Meals",ta:"மீன் குழம்பு சாப்பாடு",cat:"Non-veg",veg:false,price:280,icon:"🐟",desc:"Fish curry served with rice.",descTa:"சாதத்துடன் மீன் குழம்பு."},
    {id:9,name:"Egg Kothu Parotta",ta:"முட்டை கொத்து பரோட்டா",cat:"Non-veg",veg:false,price:160,icon:"🥚",desc:"Parotta mixed with egg and salna.",descTa:"முட்டை மற்றும் சால்னாவுடன் கொத்து பரோட்டா."},
    {id:10,name:"Filter Coffee",ta:"ஃபில்டர் காபி",cat:"Drinks & sweets",veg:true,price:40,icon:"☕",desc:"Traditional South Indian filter coffee.",descTa:"பாரம்பரிய தென்னிந்திய ஃபில்டர் காபி."},
    {id:11,name:"Rose Milk",ta:"ரோஸ் மில்க்",cat:"Drinks & sweets",veg:true,price:60,icon:"🥛",desc:"Chilled milk with rose syrup.",descTa:"ரோஸ் சிரப் கலந்த குளிர்ந்த பால்."},
    {id:12,name:"Semiya Payasam",ta:"சேமியா பாயசம்",cat:"Drinks & sweets",veg:true,price:80,icon:"🍮",desc:"Sweet vermicelli pudding.",descTa:"இனிப்பான சேமியா பாயசம்."}
];

const DELIVERY = 30;
const GST = 0.05;

const $ = s => document.querySelector(s);

let cart = {};
let cat = "All";
let q = "";
let currentLanguage = "en";

// LOAD SAVED CART

try {
    const saved = JSON.parse(
        localStorage.getItem("arusuvai-cart") || "{}"
    );

    for (const [id, qty] of Object.entries(saved)) {
        if (
            MENU.some(m => m.id === Number(id)) &&
            Number.isSafeInteger(qty) &&
            qty > 0
        ) {
            cart[id] = qty;
        }
    }
} catch {
    cart = {};
}

// TRANSLATIONS

const T = {
    en: {
        search:"Search dosa, biryani, coffee...",
        cart:"Cart",
        categories:["All","Tiffin","Meals","Non-veg","Drinks & sweets"],
        add:"Add to cart",
        veg:"Veg",
        nonveg:"Non-veg",
        empty:"Nothing matches your search.",
        cartTitle:"Your cart",
        emptyCart:"Your cart is empty. Add a dish to start your order.",
        subtotal:"Subtotal",
        tax:"GST (5%)",
        delivery:"Delivery",
        total:"Total",
        checkout:"Proceed to checkout",
        name:"Full name",
        phone:"Phone number",
        address:"Delivery address",
        payment:"Payment method",
        place:"Place order",
        back:"Back",
        success:"Order placed successfully!",
        done:"Done",
        speak:"🎤 Speak",
        listening:"🎤 Listening...",
        chat:"Chat Help",
        chatTitle:"AruSuvai Assistant",
        chatSubtitle:"Food ordering help",
        chatPlaceholder:"Ask me something...",
        welcome:"Welcome to AruSuvai! How can I help you?",
        added:"added to cart",
        order:"To order food:\n1. Select a food category.\n2. Choose your favourite food.\n3. Click Add to cart.\n4. Open your cart.\n5. Enter delivery details.\n6. Click Place order.",
        menu:"You can choose Tiffin, Meals, Non-veg and Drinks & sweets from the menu.",
        cartHelp:"Open the Cart button to see your selected items and total amount.",
        paymentHelp:"You can choose Cash on delivery, UPI or Card. Real online payment is not connected yet.",
        deliveryHelp:"The delivery fee is ₹30 for a non-empty cart.",
        fallback:"Sorry, I did not understand. Ask about ordering, menu, cart, payment or delivery.",
        voiceError:"Voice recognition is unavailable. Try typing your search.",
        orderThank:"Thank you"
    },

    ta: {
        search:"தோசை, பிரியாணி, காபி தேடுங்கள்...",
        cart:"கார்ட்",
        categories:["அனைத்தும்","சிற்றுண்டி","சாப்பாடு","அசைவம்","பானங்கள் மற்றும் இனிப்புகள்"],
        add:"கார்ட்டில் சேர்",
        veg:"சைவம்",
        nonveg:"அசைவம்",
        empty:"தேடிய உணவு கிடைக்கவில்லை.",
        cartTitle:"உங்கள் கார்ட்",
        emptyCart:"உங்கள் கார்ட் காலியாக உள்ளது. உணவைத் தேர்வு செய்யுங்கள்.",
        subtotal:"துணைத் தொகை",
        tax:"GST (5%)",
        delivery:"டெலிவரி",
        total:"மொத்தம்",
        checkout:"செக் அவுட் செய்யவும்",
        name:"முழுப் பெயர்",
        phone:"தொலைபேசி எண்",
        address:"டெலிவரி முகவரி",
        payment:"பணம் செலுத்தும் முறை",
        place:"ஆர்டர் செய்யவும்",
        back:"பின்னால்",
        success:"ஆர்டர் வெற்றிகரமாக பதிவு செய்யப்பட்டது!",
        done:"முடிந்தது",
        speak:"🎤 பேசவும்",
        listening:"🎤 கேட்கிறது...",
        chat:"உதவி",
        chatTitle:"அருசுவை உதவியாளர்",
        chatSubtitle:"உணவு ஆர்டர் உதவி",
        chatPlaceholder:"உங்கள் கேள்வியை உள்ளிடவும்...",
        welcome:"அருசுவைக்கு வணக்கம்! நான் எப்படி உதவலாம்?",
        added:"கார்ட்டில் சேர்க்கப்பட்டது",
        order:"உணவு ஆர்டர் செய்வது எப்படி?\n1. உணவு வகையைத் தேர்வு செய்யவும்.\n2. உங்களுக்கு பிடித்த உணவைத் தேர்வு செய்யவும்.\n3. கார்ட்டில் சேர் என்பதை அழுத்தவும்.\n4. உங்கள் கார்ட்டைத் திறக்கவும்.\n5. முகவரி விவரங்களை உள்ளிடவும்.\n6. ஆர்டர் செய்யவும் என்பதை அழுத்தவும்.",
        menu:"சிற்றுண்டி, சாப்பாடு, அசைவம் மற்றும் பானங்கள் ஆகியவற்றை உணவு பட்டியலில் பார்க்கலாம்.",
        cartHelp:"கார்ட் பட்டனை அழுத்தி தேர்வு செய்த உணவுகளையும் மொத்தத் தொகையையும் பார்க்கலாம்.",
        paymentHelp:"Cash on delivery, UPI அல்லது Card தேர்வு செய்யலாம். உண்மையான ஆன்லைன் பணப்பரிவர்த்தனை இன்னும் இணைக்கப்படவில்லை.",
        deliveryHelp:"கார்ட்டில் உணவு இருந்தால் ₹30 டெலிவரி கட்டணம் வசூலிக்கப்படும்.",
        fallback:"மன்னிக்கவும், புரியவில்லை. ஆர்டர், உணவு பட்டியல், கார்ட் அல்லது பணம் செலுத்துவது பற்றி கேளுங்கள்.",
        voiceError:"குரல் வசதி கிடைக்கவில்லை. தட்டச்சு செய்து தேடுங்கள்.",
        orderThank:"நன்றி"
    }
};

// MONEY FORMAT

const money = n =>
    "₹" + n.toFixed(2).replace(/\.00$/, "");

// SAVE CART

function save() {
    localStorage.setItem(
        "arusuvai-cart",
        JSON.stringify(cart)
    );
}

// LANGUAGE CHANGE

function changeLanguage(lang) {
    currentLanguage = lang;
    document.documentElement.lang = lang === "ta" ? "ta" : "en";

    const t = T[lang];

    $("#search").placeholder = t.search;
    $("#cartBtn").childNodes[0].textContent = t.cart + " ";
    $("#voiceBtn").textContent = t.speak;
    $("#chatToggle").textContent = "💬 " + t.chat;
    $("#chatTitle").textContent = t.chatTitle;
    $("#chatSubtitle").textContent = t.chatSubtitle;
    $("#chatInput").placeholder = t.chatPlaceholder;

    renderChips();
    renderMenu();
    renderCart();
}

$("#languageSelect").addEventListener("change", e => {
    changeLanguage(e.target.value);
});

// CATEGORY DISPLAY

function renderChips() {
    const t = T[currentLanguage];

    const cats = [
        {key:"All",label:t.categories[0]},
        {key:"Tiffin",label:t.categories[1]},
        {key:"Meals",label:t.categories[2]},
        {key:"Non-veg",label:t.categories[3]},
        {key:"Drinks & sweets",label:t.categories[4]}
    ];

    $("#chips").innerHTML = cats.map(c => `
        <button
            type="button"
            class="${cat === c.key ? "on" : ""}"
            data-c="${c.key}"
            aria-pressed="${cat === c.key}"
        >
            ${c.label}
        </button>
    `).join("");
}

// FOOD MENU

function renderMenu() {
    const t = T[currentLanguage];

    const list = MENU.filter(m =>
        (cat === "All" || m.cat === cat) &&
        (
            m.name + " " + m.ta + " " +
            m.desc + " " + m.descTa
        ).toLowerCase().includes(q)
    );

    $("#menu").innerHTML = list.map(m => `
        <article class="card">
            <div class="thumb">${m.icon}</div>

            <div class="body">
                <h3>
                    ${currentLanguage === "ta" ? m.ta : m.name}
                    <span class="tag ${m.veg ? "veg" : "non"}">
                        ${m.veg ? t.veg : t.nonveg}
                    </span>
                </h3>

                <p>
                    ${currentLanguage === "ta" ? m.descTa : m.desc}
                </p>

                <div class="meta">
                    <span class="price">${money(m.price)}</span>

                    <button class="add" data-id="${m.id}" type="button">
                        ${t.add}
                    </button>
                </div>
            </div>
        </article>
    `).join("");

    $("#empty").hidden = list.length > 0;
    $("#empty").textContent = t.empty;
}

// SEARCH

$("#search").addEventListener("input", e => {
    q = e.target.value.trim().toLowerCase();
    renderMenu();
});

// CATEGORY EVENTS

$("#chips").addEventListener("click", e => {
    const btn = e.target.closest("[data-c]");

    if (!btn) return;

    cat = btn.dataset.c;

    renderChips();
    renderMenu();
});

// TOTAL CALCULATION

function totals() {
    const sub = Object.entries(cart).reduce((sum, [id, qty]) => {
        const item = MENU.find(m => m.id === Number(id));
        return sum + (item ? item.price * qty : 0);
    }, 0);

    const tax = sub * GST;
    const fee = sub > 0 ? DELIVERY : 0;

    return {
        sub,
        tax,
        fee,
        total: sub + tax + fee,
        count: Object.values(cart).reduce((a,b) => a+b, 0)
    };
}

// CART DISPLAY

function renderCart() {
    const t = T[currentLanguage];
    const data = totals();

    $("#cartCount").textContent = data.count;

    if (data.count > 0) {
        $("#cartItems").innerHTML =
            Object.entries(cart).map(([id, qty]) => {
                const m = MENU.find(x => x.id === Number(id));

                return `
                    <div class="line">
                        <div>
                            <strong>
                                ${currentLanguage === "ta" ? m.ta : m.name}
                            </strong>
                            <br>
                            <small>${money(m.price)} each</small>
                        </div>

                        <div class="qty">
                            <button data-dec="${id}" type="button">−</button>
                            ${qty}
                            <button data-inc="${id}" type="button">+</button>
                        </div>

                        <strong>${money(m.price * qty)}</strong>
                    </div>
                `;
            }).join("");
    } else {
        $("#cartItems").textContent = t.emptyCart;
    }

    $("#totals").innerHTML = `
        <div><span>${t.subtotal}</span><span>${money(data.sub)}</span></div>
        <div><span>${t.tax}</span><span>${money(data.tax)}</span></div>
        <div><span>${t.delivery}</span><span>${money(data.fee)}</span></div>
        <div class="grand"><span>${t.total}</span><span>${money(data.total)}</span></div>
    `;

    $("#checkoutBtn").textContent = t.checkout;
    $("#checkoutBtn").disabled = data.count === 0;

    save();
}

// ADD TO CART

$("#menu").addEventListener("click", e => {
    const btn = e.target.closest("[data-id]");

    if (!btn) return;

    const id = Number(btn.dataset.id);
    const item = MENU.find(m => m.id === id);

    if (!item) return;

    cart[id] = (cart[id] || 0) + 1;

    renderCart();

    toast(
        (currentLanguage === "ta" ? item.ta : item.name) +
        " " + T[currentLanguage].added
    );
});

// CHANGE QUANTITY

$("#cartItems").addEventListener("click", e => {
    const btn = e.target.closest("button");

    if (!btn) return;

    if (btn.dataset.inc) {
        const id = btn.dataset.inc;
        cart[id] = (cart[id] || 0) + 1;
    }

    if (btn.dataset.dec) {
        const id = btn.dataset.dec;

        cart[id]--;

        if (cart[id] <= 0) {
            delete cart[id];
        }
    }

    renderCart();
});

// CART OPEN/CLOSE

function toggleCart(open) {
    $("#drawer").classList.toggle("open", open);
    $("#drawer").setAttribute("aria-hidden", String(!open));
    $("#overlay").hidden = !open;
}

$("#cartBtn").addEventListener("click", () => toggleCart(true));
$("#closeCart").addEventListener("click", () => toggleCart(false));
$("#overlay").addEventListener("click", () => toggleCart(false));

// CHECKOUT

$("#checkoutBtn").addEventListener("click", () => {
    if (!totals().count) return;

    toggleCart(false);

    const lang = currentLanguage;
    const t = T[lang];

    const labels = $("#orderForm").querySelectorAll("label");

    const labelTexts = lang === "ta"
        ? [t.name, t.phone, t.address, t.payment]
        : [t.name, t.phone, t.address, t.payment];

    labels.forEach((label, i) => {
        const control = label.querySelector("input,textarea,select");
        label.firstChild.textContent = labelTexts[i] + " ";
        if (control && i === 3) {
            control.options[0].textContent = "Cash on delivery";
        }
    });

    $("#orderForm button[type='submit']").textContent = t.place;
    $("#cancelCheckout").textContent = t.back;

    $("#checkout").showModal();
});

$("#cancelCheckout").addEventListener("click", () => {
    $("#checkout").close();
});

// PLACE ORDER

$("#orderForm").addEventListener("submit", e => {
    e.preventDefault();

    if (!e.target.reportValidity()) return;

    const data = totals();

    if (!data.count) return;

    const form = Object.fromEntries(new FormData(e.target));

    const orderId = "AS" + Date.now().toString().slice(-6);

    try {
        const orders = JSON.parse(
            localStorage.getItem("arusuvai-orders") || "[]"
        );

        if (!Array.isArray(orders)) throw new Error("Invalid orders");

        orders.push({
            orderId,
            ...form,
            items: {...cart},
            total: data.total,
            at: new Date().toISOString()
        });

        localStorage.setItem(
            "arusuvai-orders",
            JSON.stringify(orders)
        );

    } catch {
        toast("Unable to save order. Please try again.");
        return;
    }

    cart = {};
    renderCart();

    e.target.reset();
    $("#checkout").close();

    const t = T[currentLanguage];

    $("#success h2").textContent = t.success;
    $("#closeSuccess").textContent = t.done;

    $("#orderInfo").textContent =
        `${t.orderThank}, ${form.name}! Order ${orderId}. ` +
        `${money(data.total)}. ${form.pay}.`;

    const steps = [...document.querySelectorAll("#track li")];

    steps.forEach(step => step.classList.remove("done"));

    steps.forEach((step, i) => {
        setTimeout(() => step.classList.add("done"), i * 2000);
    });

    $("#success").showModal();
});

$("#closeSuccess").addEventListener("click", () => {
    $("#success").close();
});

// TOAST

function toast(message) {
    const box = $("#toast");

    box.textContent = message;
    box.classList.add("show");

    clearTimeout(toast.timer);

    toast.timer = setTimeout(() => {
        box.classList.remove("show");
    }, 2000);
}

// ============================================
// VOICE RECOGNITION
// ============================================

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

let recognition = null;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
        $("#voiceBtn").classList.add("listening");
        $("#voiceBtn").textContent = T[currentLanguage].listening;
    };

    recognition.onresult = e => {
        const spoken = e.results[0][0].transcript;

        $("#search").value = spoken;
        q = spoken.toLowerCase();

        renderMenu();

        toast(
            currentLanguage === "ta"
                ? "தேடப்பட்டது: " + spoken
                : "Searching: " + spoken
        );
    };

    recognition.onerror = () => {
        toast(T[currentLanguage].voiceError);
    };

    recognition.onend = () => {
        $("#voiceBtn").classList.remove("listening");
        $("#voiceBtn").textContent = T[currentLanguage].speak;
    };

    $("#voiceBtn").addEventListener("click", () => {
        try {
            recognition.lang =
                currentLanguage === "ta" ? "ta-IN" : "en-IN";

            recognition.start();
        } catch {
            toast(T[currentLanguage].voiceError);
        }
    });

} else {
    $("#voiceBtn").addEventListener("click", () => {
        toast(T[currentLanguage].voiceError);
    });
}

// ============================================
// CHATBOT
// ============================================

function addChatMessage(message, type) {
    const div = document.createElement("div");

    div.className = type === "user"
        ? "user-message"
        : "bot-message";

    div.textContent = message;

    $("#chatMessages").appendChild(div);

    $("#chatMessages").scrollTop =
        $("#chatMessages").scrollHeight;
}

function getAnswer(message) {
    const text = message.toLowerCase();
    const t = T[currentLanguage];

    if (/order|ஆர்டர்|செய்வது/.test(text)) return t.order;

    if (/menu|food|dish|மெனு|உணவு|சாப்பாடு/.test(text)) return t.menu;

    if (/cart|கார்ட்|கூடை/.test(text)) return t.cartHelp;

    if (/payment|pay|upi|card|பணம்|செலுத்த/.test(text)) return t.paymentHelp;

    if (/delivery|deliver|டெலிவரி/.test(text)) return t.deliveryHelp;

    return t.fallback;
}

function sendChat(message) {
    const clean = message.trim();

    if (!clean) return;

    addChatMessage(clean, "user");
    addChatMessage(getAnswer(clean), "bot");
}

$("#chatForm").addEventListener("submit", e => {
    e.preventDefault();

    const input = $("#chatInput");

    sendChat(input.value);

    input.value = "";
});

// QUICK CHAT BUTTONS

document.querySelectorAll(".chat-quick button").forEach(btn => {
    btn.addEventListener("click", () => {
        const questions = {
            order: currentLanguage === "ta" ? "ஆர்டர் செய்வது எப்படி?" : "How to order?",
            menu: currentLanguage === "ta" ? "உணவு பட்டியல்" : "Show menu",
            cart: currentLanguage === "ta" ? "எனது கார்ட்" : "My cart"
        };

        sendChat(questions[btn.dataset.question]);
    });
});

// CHAT OPEN/CLOSE

$("#chatToggle").addEventListener("click", () => {
    $("#chatBox").hidden = false;
});

$("#chatClose").addEventListener("click", () => {
    $("#chatBox").hidden = true;
});

// INITIALIZE

changeLanguage("en");
renderChips();
renderMenu();
renderCart();
