/* =====================================================
   YMS STORE
   SYSTEME MULTILINGUE + YMS AI
   FRANÇAIS / ENGLISH / KISWAHILI
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* =================================================
       ELEMENTS
    ================================================= */

    const languageToggle =
        document.getElementById("languageToggle");

    const languageMenu =
        document.getElementById("languageMenu");

    const currentLanguage =
        document.getElementById("currentLanguage");

    const aiButton =
        document.getElementById("ymsAiButton");

    const aiChat =
        document.getElementById("ymsAiChat");

    const closeAi =
        document.getElementById("closeYmsAi");

    const aiForm =
        document.getElementById("ymsAiForm");

    const aiInput =
        document.getElementById("ymsAiInput");


    /* =================================================
       VERIFICATION
    ================================================= */

    if (!languageToggle || !languageMenu) {
        console.warn("YMS Language : éléments manquants.");
    }


    /* =================================================
       TRADUCTIONS
    ================================================= */

    const translations = {

        /* =================================================
           FRANÇAIS
        ================================================= */

        fr: {

            language: "FR",

            search:
                "Rechercher un produit...",

            home:
                "Accueil",

            shop:
                "Boutique",

            men:
                "Homme",

            women:
                "Femme",

            shoes:
                "Chaussures",

            bags:
                "Sacs",

            accessories:
                "Accessoires",

            watches:
                "Montres",

            new:
                "Nouveautés",

            cart:
                "Panier",

            promotions:
                "Promotions",

            contact:
                "Contact",

            buy:
                "Acheter maintenant",

            discover:
                "Découvrir",

            add:
                "Ajouter au panier",

            newsletter:
                "Recevez nos nouveautés",

            aiSubtitle:
                "Assistant YMS STORE",

            aiWelcome: `
                Bonjour 👋

                <br><br>

                Je suis <strong>YMS AI</strong>,
                votre assistant virtuel.

                <br><br>

                Je peux vous aider à trouver un produit,
                comprendre une promotion, consulter les
                informations de livraison ou vous orienter
                vers le service approprié.
            `,

            aiProducts:
                "Produits",

            aiPayment:
                "Paiement",

            aiDelivery:
                "Livraison",

            aiContact:
                "Contact",

            aiPlaceholder:
                "Écrivez votre message..."

        },


        /* =================================================
           ENGLISH
        ================================================= */

        en: {

            language: "EN",

            search:
                "Search for a product...",

            home:
                "Home",

            shop:
                "Shop",

            men:
                "Men",

            women:
                "Women",

            shoes:
                "Shoes",

            bags:
                "Bags",

            accessories:
                "Accessories",

            watches:
                "Watches",

            new:
                "New Arrivals",

            cart:
                "Cart",

            promotions:
                "Promotions",

            contact:
                "Contact",

            buy:
                "Shop now",

            discover:
                "Discover",

            add:
                "Add to cart",

            newsletter:
                "Get our latest news",

            aiSubtitle:
                "YMS STORE Assistant",

            aiWelcome: `
                Hello 👋

                <br><br>

                I am <strong>YMS AI</strong>,
                your virtual assistant.

                <br><br>

                I can help you find a product,
                understand a promotion, check delivery
                information or direct you to the appropriate
                service.
            `,

            aiProducts:
                "Products",

            aiPayment:
                "Payment",

            aiDelivery:
                "Delivery",

            aiContact:
                "Contact",

            aiPlaceholder:
                "Write your message..."

        },


        /* =================================================
           KISWAHILI
        ================================================= */

        sw: {

            language: "SW",

            search:
                "Tafuta bidhaa...",

            home:
                "Mwanzo",

            shop:
                "Duka",

            men:
                "Wanaume",

            women:
                "Wanawake",

            shoes:
                "Viatu",

            bags:
                "Mifuko",

            accessories:
                "Vifaa",

            watches:
                "Saa",

            new:
                "Bidhaa mpya",

            cart:
                "Kikapu",

            promotions:
                "Matangazo",

            contact:
                "Wasiliana",

            buy:
                "Nunua sasa",

            discover:
                "Gundua",

            add:
                "Ongeza kwenye kikapu",

            newsletter:
                "Pokea habari zetu mpya",

            aiSubtitle:
                "Msaidizi wa YMS STORE",

            aiWelcome: `
                Habari 👋

                <br><br>

                Mimi ni <strong>YMS AI</strong>,
                msaidizi wako wa mtandaoni.

                <br><br>

                Ninaweza kukusaidia kupata bidhaa,
                kuelewa ofa, kupata taarifa kuhusu
                usafirishaji au kukuunganisha na huduma
                inayofaa.
            `,

            aiProducts:
                "Bidhaa",

            aiPayment:
                "Malipo",

            aiDelivery:
                "Usafirishaji",

            aiContact:
                "Mawasiliano",

            aiPlaceholder:
                "Andika ujumbe wako..."

        }

    };


    /* =================================================
       LANGUE ACTIVE
    ================================================= */

    let currentLang =
        localStorage.getItem("ymsLanguage") || "fr";


    /* =================================================
       MENU LANGUE
    ================================================= */

    if (languageToggle) {

        languageToggle.addEventListener(
            "click",
            function (event) {

                event.stopPropagation();

                languageMenu.classList.toggle("active");

            }
        );

    }


    document.addEventListener(
        "click",
        function () {

            if (languageMenu) {

                languageMenu.classList.remove("active");

            }

        }
    );


    /* =================================================
       CHOIX LANGUE
    ================================================= */

    document
        .querySelectorAll("#languageMenu button")
        .forEach(button => {

            button.addEventListener(
                "click",
                function (event) {

                    event.stopPropagation();

                    const language =
                        this.dataset.lang;

                    changeLanguage(language);

                    languageMenu.classList.remove(
                        "active"
                    );

                }
            );

        });


    /* =================================================
       CHANGEMENT DE LANGUE
    ================================================= */

    function changeLanguage(language) {

        if (!translations[language]) {

            language = "fr";

        }

        currentLang = language;

        localStorage.setItem(
            "ymsLanguage",
            language
        );

        currentLanguage.textContent =
            translations[language].language;

        translatePage(language);

        updateAI(language);

    }


    /* =================================================
       TRADUIRE LA PAGE
    ================================================= */

    function translatePage(language) {

        const t =
            translations[language];

        if (!t) return;


        /* -----------------------------
           RECHERCHE
        ----------------------------- */

        const searchInput =
            document.querySelector(
                ".search-box input"
            );

        if (searchInput) {

            searchInput.placeholder =
                t.search;

        }


        /* -----------------------------
           NAVIGATION
        ----------------------------- */

        const navLinks =
            document.querySelectorAll(
                ".nav-menu > li > a"
            );


        navLinks.forEach(link => {

            const text =
                link.textContent
                    .trim()
                    .toLowerCase();


            if (text.includes("accueil") ||
                text.includes("home") ||
                text.includes("mwanzo")) {

                link.firstChild.textContent =
                    t.home + " ";

            }


            else if (
                text.includes("boutique") ||
                text.includes("shop") ||
                text.includes("duka")
            ) {

                link.firstChild.textContent =
                    t.shop + " ";

            }


            else if (
                text.includes("homme") ||
                text === "men" ||
                text === "wanaume"
            ) {

                link.textContent =
                    t.men;

            }


            else if (
                text.includes("femme") ||
                text === "women" ||
                text === "wanawake"
            ) {

                link.textContent =
                    t.women;

            }


            else if (
                text.includes("chaussures") ||
                text.includes("shoes") ||
                text.includes("viatu")
            ) {

                link.textContent =
                    t.shoes;

            }


            else if (
                text.includes("sacs") ||
                text.includes("bags") ||
                text.includes("mifuko")
            ) {

                link.textContent =
                    t.bags;

            }


            else if (
                text.includes("accessoires") ||
                text.includes("accessories") ||
                text.includes("vifaa")
            ) {

                link.textContent =
                    t.accessories;

            }


            else if (
                text.includes("montres") ||
                text.includes("watches") ||
                text.includes("saa")
            ) {

                link.textContent =
                    t.watches;

            }


            else if (
                text.includes("nouveautés") ||
                text.includes("new arrivals") ||
                text.includes("bidhaa mpya")
            ) {

                link.textContent =
                    t.new;

            }


            else if (
                text.includes("panier") ||
                text.includes("cart") ||
                text.includes("kikapu")
            ) {

                link.textContent =
                    t.cart;

            }


            else if (
                text.includes("promotions") ||
                text.includes("matangazo")
            ) {

                link.textContent =
                    t.promotions;

            }


            else if (
                text.includes("contact") ||
                text.includes("wasiliana")
            ) {

                link.textContent =
                    t.contact;

            }

        });


        /* -----------------------------
           BOUTONS PANIER
        ----------------------------- */

        document
            .querySelectorAll(".add-cart")
            .forEach(button => {

                button.textContent =
                    t.add;

            });


        /* -----------------------------
           BOUTONS ACHETER
        ----------------------------- */

        document
            .querySelectorAll(".primary-btn")
            .forEach(button => {

                const icon =
                    button.querySelector("i");

                button.childNodes[0].textContent =
                    t.buy + " ";

            });


        /* -----------------------------
           BOUTONS DECOUVRIR
        ----------------------------- */

        document
            .querySelectorAll(".outline-btn")
            .forEach(button => {

                button.textContent =
                    t.discover;

            });

    }


    /* =================================================
       TRADUCTION YMS AI
    ================================================= */

    function updateAI(language) {

        const t =
            translations[language];

        if (!t) return;


        const subtitle =
            document.getElementById("aiSubtitle");

        if (subtitle) {

            subtitle.textContent =
                t.aiSubtitle;

        }


        const welcome =
            document.getElementById("aiWelcome");

        if (welcome) {

            welcome.innerHTML =
                t.aiWelcome;

        }


        document
            .querySelectorAll(
                "[data-i18n='aiProducts']"
            )
            .forEach(element => {

                element.textContent =
                    t.aiProducts;

            });


        document
            .querySelectorAll(
                "[data-i18n='aiPayment']"
            )
            .forEach(element => {

                element.textContent =
                    t.aiPayment;

            });


        document
            .querySelectorAll(
                "[data-i18n='aiDelivery']"
            )
            .forEach(element => {

                element.textContent =
                    t.aiDelivery;

            });


        document
            .querySelectorAll(
                "[data-i18n='aiContact']"
            )
            .forEach(element => {

                element.textContent =
                    t.aiContact;

            });


        if (aiInput) {

            aiInput.placeholder =
                t.aiPlaceholder;

        }

    }


    /* =================================================
       OUVRIR YMS AI
    ================================================= */

    if (aiButton) {

        aiButton.addEventListener(
            "click",
            function () {

                aiChat.classList.toggle(
                    "active"
                );

                if (aiChat.classList.contains("active")) {

                    setTimeout(() => {

                        if (aiInput) {

                            aiInput.focus();

                        }

                    }, 200);

                }

            }
        );

    }


    /* =================================================
       FERMER YMS AI
    ================================================= */

    if (closeAi) {

        closeAi.addEventListener(
            "click",
            function () {

                aiChat.classList.remove(
                    "active"
                );

            }
        );

    }


    /* =================================================
       QUESTIONS RAPIDES
    ================================================= */

    document
        .querySelectorAll(
            ".yms-ai-suggestions button"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                function () {

                    const question =
                        this.dataset.question;

                    sendQuickQuestion(
                        question
                    );

                }
            );

        });


    function sendQuickQuestion(type) {

        const questions = {

            fr: {

                products:
                    "Quels sont vos produits ?",

                payment:
                    "Quels sont vos moyens de paiement ?",

                delivery:
                    "Comment fonctionne la livraison ?",

                contact:
                    "Comment contacter YMS STORE ?"

            },

            en: {

                products:
                    "What products do you sell?",

                payment:
                    "What payment methods do you accept?",

                delivery:
                    "How does delivery work?",

                contact:
                    "How can I contact YMS STORE?"

            },

            sw: {

                products:
                    "Mnauza bidhaa gani?",

                payment:
                    "Mnatumia njia gani za malipo?",

                delivery:
                    "Usafirishaji unafanyaje kazi?",

                contact:
                    "Ninawezaje kuwasiliana na YMS STORE?"

            }

        };


        const question =
            questions[currentLang][type];

        sendUserMessage(question);

    }


    /* =================================================
       FORMULAIRE IA
    ================================================= */

    if (aiForm) {

        aiForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                const message =
                    aiInput.value.trim();

                if (!message) return;

                sendUserMessage(message);

                aiInput.value = "";

            }
        );

    }


    /* =================================================
       ENVOYER MESSAGE
    ================================================= */

    function sendUserMessage(message) {

        addMessage(
            message,
            "user"
        );


        setTimeout(
            function () {

                const response =
                    generateAIResponse(
                        message,
                        currentLang
                    );


                addMessage(
                    response,
                    "ai"
                );

            },
            500
        );

    }


    /* =================================================
       REPONSES IA MULTILINGUES
    ================================================= */

    function generateAIResponse(
        message,
        language
    ) {

        const text =
            message
                .toLowerCase()
                .normalize("NFD")
                .replace(
                    /[\u0300-\u036f]/g,
                    ""
                );


        /* =================================================
           PRODUITS
        ================================================= */

        if (
            text.includes("produit") ||
            text.includes("article") ||
            text.includes("acheter") ||
            text.includes("product") ||
            text.includes("buy") ||
            text.includes("bidhaa") ||
            text.includes("nunua")
        ) {

            if (language === "en") {

                return `
                    🛍️ <strong>YMS STORE</strong> offers
                    premium clothing, shoes, bags, watches
                    and accessories.

                    <br><br>

                    Visit our shop to discover
                    the available products.
                `;

            }


            if (language === "sw") {

                return `
                    🛍️ <strong>YMS STORE</strong> inatoa
                    nguo, viatu, mifuko, saa na vifaa
                    vya ubora wa juu.

                    <br><br>

                    Tembelea duka letu ili kuona
                    bidhaa zinazopatikana.
                `;

            }


            return `
                🛍️ <strong>YMS STORE</strong> propose
                des vêtements, chaussures, sacs, montres
                et accessoires premium.

                <br><br>

                Consultez notre boutique pour découvrir
                les produits disponibles.
            `;

        }


        /* =================================================
           PAIEMENT
        ================================================= */

        if (
            text.includes("paiement") ||
            text.includes("payment") ||
            text.includes("malipo") ||
            text.includes("mpesa") ||
            text.includes("m-pesa") ||
            text.includes("airtel")
        ) {

            if (language === "en") {

                return `
                    💳 We offer several payment options,
                    including mobile payments and bank cards.

                    <br><br>

                    For assistance with a transaction,
                    please contact our customer service.
                `;

            }


            if (language === "sw") {

                return `
                    💳 Tunatoa njia mbalimbali za malipo,
                    ikiwa ni pamoja na malipo ya simu
                    na kadi za benki.

                    <br><br>

                    Kwa msaada kuhusu muamala,
                    wasiliana na huduma kwa wateja.
                `;

            }


            return `
                💳 Nous proposons plusieurs solutions
                de paiement, notamment les paiements
                mobiles et les cartes bancaires.

                <br><br>

                Pour une assistance concernant une
                transaction, contactez notre service client.
            `;

        }


        /* =================================================
           LIVRAISON
        ================================================= */

        if (
            text.includes("livraison") ||
            text.includes("livrer") ||
            text.includes("delivery") ||
            text.includes("deliver") ||
            text.includes("usafirishaji")
        ) {

            if (language === "en") {

                return `
                    🚚 <strong>YMS STORE</strong> provides
                    delivery in several regions of the
                    Democratic Republic of Congo.

                    <br><br>

                    Contact our team for delivery details.
                `;

            }


            if (language === "sw") {

                return `
                    🚚 <strong>YMS STORE</strong> inafanya
                    usafirishaji katika maeneo mbalimbali
                    ya Jamhuri ya Kidemokrasia ya Kongo.

                    <br><br>

                    Wasiliana na timu yetu kwa maelezo
                    zaidi kuhusu usafirishaji.
                `;

            }


            return `
                🚚 <strong>YMS STORE</strong> assure la
                livraison dans plusieurs régions de la RDC.

                <br><br>

                Pour connaître les détails d'une livraison,
                contactez notre équipe.
            `;

        }


        /* =================================================
           CONTACT
        ================================================= */

        if (
            text.includes("contact") ||
            text.includes("whatsapp") ||
            text.includes("telephone") ||
            text.includes("téléphone") ||
            text.includes("wasiliana")
        ) {

            if (language === "en") {

                return `
                    📞 You can contact <strong>YMS STORE</strong>:

                    <br><br>

                    WhatsApp:
                    <strong>+243 971 917 222</strong>

                    <br>

                    Phone:
                    <strong>+243 972 215 398</strong>

                    <br><br>

                    📧 contact@ymsstore.com
                `;

            }


            if (language === "sw") {

                return `
                    📞 Unaweza kuwasiliana na
                    <strong>YMS STORE</strong>:

                    <br><br>

                    WhatsApp:
                    <strong>+243 971 917 222</strong>

                    <br>

                    Simu:
                    <strong>+243 972 215 398</strong>

                    <br><br>

                    📧 contact@ymsstore.com
                `;

            }


            return `
                📞 Vous pouvez contacter
                <strong>YMS STORE</strong> :

                <br><br>

                WhatsApp :
                <strong>+243 971 917 222</strong>

                <br>

                Téléphone :
                <strong>+243 972 215 398</strong>

                <br><br>

                📧 contact@ymsstore.com
            `;

        }


        /* =================================================
           SALUTATION
        ================================================= */

        if (
            text.includes("bonjour") ||
            text.includes("salut") ||
            text.includes("hello") ||
            text.includes("hi") ||
            text.includes("habari")
        ) {

            if (language === "en") {

                return `
                    Hello 👋

                    <br><br>

                    Welcome to <strong>YMS STORE</strong>.

                    How can I help you today?
                `;

            }


            if (language === "sw") {

                return `
                    Habari 👋

                    <br><br>

                    Karibu kwenye <strong>YMS STORE</strong>.

                    Ninawezaje kukusaidia leo?
                `;

            }


            return `
                Bonjour 👋

                <br><br>

                Bienvenue chez <strong>YMS STORE</strong>.

                Comment puis-je vous aider aujourd'hui ?
            `;

        }


        /* =================================================
           REPONSE PAR DEFAUT
        ================================================= */

        if (language === "en") {

            return `
                🤖 Thank you for your message.

                <br><br>

                I can help you with:

                <br>
                • 🛍️ Products
                <br>
                • 💳 Payments
                <br>
                • 🚚 Delivery
                <br>
                • 📞 Contact

                <br><br>

                Please ask me your question.
            `;

        }


        if (language === "sw") {

            return `
                🤖 Asante kwa ujumbe wako.

                <br><br>

                Ninaweza kukusaidia kuhusu:

                <br>
                • 🛍️ Bidhaa
                <br>
                • 💳 Malipo
                <br>
                • 🚚 Usafirishaji
                <br>
                • 📞 Mawasiliano

                <br><br>

                Uliza swali lako.
            `;

        }


        return `
            🤖 Merci pour votre message.

            <br><br>

            Je peux vous aider concernant :

            <br>
            • 🛍️ Produits
            <br>
            • 💳 Paiements
            <br>
            • 🚚 Livraison
            <br>
            • 📞 Contact

            <br><br>

            Posez-moi votre question.
        `;

    }


    /* =================================================
       AFFICHER MESSAGE
    ================================================= */

    function addMessage(
        message,
        type
    ) {

        const container =
            document.getElementById(
                "ymsAiMessages"
            );


        if (!container) return;


        const wrapper =
            document.createElement("div");


        wrapper.className =
            type === "user"
                ? "user-message"
                : "ai-message";


        if (type === "ai") {

            wrapper.innerHTML = `

                <div class="message-avatar">

                    <i class="fa-solid fa-robot"></i>

                </div>

                <div class="message-content">

                    ${message}

                </div>

            `;

        }

        else {

            wrapper.innerHTML = `

                <div class="message-content">

                    ${escapeHTML(message)}

                </div>

            `;

        }


        container.appendChild(
            wrapper
        );


        container.scrollTop =
            container.scrollHeight;

    }


    /* =================================================
       SECURITE HTML
    ================================================= */

    function escapeHTML(text) {

        const div =
            document.createElement("div");

        div.textContent =
            text;

        return div.innerHTML;

    }


    /* =================================================
       INITIALISATION
    ================================================= */

    if (!translations[currentLang]) {

        currentLang = "fr";

    }


    currentLanguage.textContent =
        translations[currentLang].language;


    translatePage(currentLang);

    updateAI(currentLang);


});