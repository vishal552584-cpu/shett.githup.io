/**
 * ============================================================================
 *  AESTHETIC PRODUCT SHOWCASE + FLOATING AI ASSISTANT (SINGLE JS FILE)
 *  ----------------------------------------------------------------------------
 *  HOW TO USE:
 *  Create a minimal index.html file in the same folder:
 *
 *  <!DOCTYPE html>
 *  <html lang="en">
 *  <head>
 *    <meta charset="UTF-8" />
 *    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
 *    <title>Product Showcase</title>
 *  </head>
 *  <body>
 *    <script src="script.js"></script>
 *  </body>
 *  </html>
 *
 *  EASY UPDATES:
 *  Edit ONLY the `APP_CONFIG` object below to update product details,
 *  cover info, benefits (+), uses, pricing, or AI Q&A answers.
 * ============================================================================
 */

const APP_CONFIG = {
  brandName: "YOUR BRAND",
  product: {
    name: "Premium Product Name",
    tagline: "Sleek. Minimal. Built for everyday performance.",
    price: "₹1,499",
    badge: "NEW EDITION",
    coverLabel: "Less Bongo Cover",
    coverSubtitle: "Minimalist Protective Packaging • Front View",
    // Replace with your real image URLs (or leave blank for the aesthetic CSS cover)
    frontImageUrl: "",
    backImageUrl: "",
    shortDescription:
      "Designed with a clean Less Bongo cover aesthetic, combining durability with modern minimalism. Flip the card to see every plus point (+) and use case.",
    plusPoints: [
      "Ultra-clean Less Bongo minimalist cover finish",
      "Durable, lightweight, and easy to carry everywhere",
      "Quick setup and hassle-free everyday usage",
      "Long-lasting quality built for regular use",
      "Easy to maintain and clean"
    ],
    useCases: [
      "Daily personal and home use",
      "Travel-friendly companion",
      "Ideal for gifting (aesthetic packaging)",
      "Office / workspace organization",
      "Outdoor and on-the-go convenience"
    ],
    specs: [
      { label: "Cover Style", value: "Less Bongo Minimal" },
      { label: "Finish", value: "Matte Soft-Touch" },
      { label: "Compatibility", value: "Universal Everyday Use" },
      { label: "Support", value: "24/7 Multi-Language AI" }
    ]
  },

  // AI Assistant Configuration
  ai: {
    buttonText: "Ask Question",
    assistantName: "Product AI Assistant",
    defaultLanguage: "tanglish", // 'en' | 'ta' | 'hi' | 'tanglish'
    greetings: {
      en: "Hi! Ask me anything about the product, Less Bongo cover, benefits (+), or how to use it.",
      ta: "வணக்கம்! தயாரிப்பு, Less Bongo கவர், நன்மைகள் (+), அல்லது பயன்பாடு பற்றி எதுவும் கேளுங்கள்.",
      hi: "नमस्ते! प्रोडक्ट, Less Bongo कवर, फायदे (+) या उपयोग के बारे में कुछ भी पूछें।",
      tanglish: "Vanakkam! Product pathi, Less Bongo cover, benefits (+), price illa use cases pathi ethuvum kelu!"
    },
    quickChips: {
      en: ["What are the benefits (+)?", "How can I use this?", "Less Bongo cover details", "Price"],
      ta: ["நன்மைகள் (+) என்ன?", "எப்படி பயன்படுத்துவது?", "கவர் விவரம்", "விலை என்ன?"],
      hi: ["फायदे (+) क्या हैं?", "इसका उपयोग कैसे करें?", "कवर की जानकारी", "कीमत क्या है?"],
      tanglish: ["Benefits (+) enna?", "Ethuku use pannalam?", "Less Bongo cover pathi sollu", "Price enna?"]
    },
    // Easy-to-update Q&A Knowledge Base
    knowledgeBase: [
      {
        keywords: ["benefit", "benefits", "plus", "advantage", "nanmai", "fayde", "good", "+"],
        answers: {
          en: "Key Plus Points (+):
• Minimalist Less Bongo cover finish
• Lightweight, durable & travel-ready
• Hassle-free everyday use
• Long-lasting quality & easy maintenance",
          ta: "முக்கிய நன்மைகள் (+):
• எளிமையான Less Bongo கவர் வடிவமைப்பு
• எடை குறைவானது மற்றும் நீடித்து உழைக்கக்கூடியது
• தினசரி பயன்பாட்டிற்கு மிகவும் எளிது
• சுத்தம் செய்து பராமரிக்க எளிதானது",
          hi: "मुख्य फायदे (+):
• मिनिमलिस्ट Less Bongo कवर फिनिश
• हल्का, टिकाऊ और ट्रैवल-फ्रेंडली
• रोज़ाना इस्तेमाल के लिए आसान
• लंबे समय तक चलने वाली क्वालिटी",
          tanglish: "Mukkiyamaana Plus Points (+):
• Clean-ana Less Bongo cover finish
• Light-weight & durable (travel-ku super)
• Daily use panna romba easy
• Long-lasting quality & easy maintenance"
        }
      },
      {
        keywords: ["use", "uses", "usage", "how to", "ethuku", "use pannalam", "upayog", "usecase"],
        answers: {
          en: "You can use it for:
• Daily personal & home use
• Travel and on-the-go convenience
• Office / workspace setups
• Aesthetic gifting with Less Bongo packaging",
          ta: "இதைப் பயன்படுத்தும் இடங்கள்:
• தினசரி தனிப்பட்ட மற்றும் வீட்டுப் பயன்பாடு
• பயணங்களின் போது எளிதாக எடுத்துச் செல்ல
• அலுவலகம் / பணியிடப் பயன்பாடு
• பரிசளிக்க சிறந்த அழகிய பேக்கேஜிங்",
          hi: "आप इसका उपयोग यहाँ कर सकते हैं:
• रोज़ाना घर और व्यक्तिगत उपयोग के लिए
• यात्रा (ट्रेवल) के दौरान
• ऑफिस / वर्कस्पेस के लिए
• आकर्षक गिफ्टिंग पैकेजिंग के रूप में",
          tanglish: "Itha neenga ithukellam use pannalam:
• Daily personal & home use
• Travel & on-the-go convenience
• Office / workspace organization
• Gift kuduka romba aesthetic-a irukum"
        }
      },
      {
        keywords: ["cover", "bongo", "less bongo", "pack", "packaging", "back", "front", "design"],
        answers: {
          en: "The front features the sleek 'Less Bongo' cover design—clean, minimal, and matte-finished. Flip the product card on the page to clearly see all plus points (+) and use cases on the back.",
          ta: "முன்பக்கம் 'Less Bongo' என்ற எளிமையான, அழகிய மேட்-ஃபினிஷ் கவர் உள்ளது. கார்டை திருப்பினால் (Flip) பின்பக்கத்தில் நன்மைகள் (+) மற்றும் பயன்பாடுகளைத் தெளிவாகப் பார்க்கலாம்.",
          hi: "आगे की तरफ स्लीक 'Less Bongo' कवर डिज़ाइन है (मैट फिनिश)। कार्ड को फ्लिप करने पर पीछे की तरफ सभी फायदे (+) और उपयोग साफ-साफ दिखते हैं।",
          tanglish: "Front side-la clean-ana 'Less Bongo' cover (matte finish) irukum. Page-la ulla product card-ah flip panna back side-la plus points (+) matrum use cases clear-ah theriyum."
        }
      },
      {
        keywords: ["price", "cost", "rate", "vilai", "kimat", "money", "rupee"],
        answers: {
          en: "The current price is ₹1,499. You can easily update this anytime inside `APP_CONFIG.product.price` in script.js.",
          ta: "தற்போதைய விலை ₹1,499. இதை எப்போது வேண்டுமானாலும் script.js கோப்பில் உள்ள `APP_CONFIG.product.price` மூலம் மாற்றிக்கொள்ளலாம்.",
          hi: "वर्तमान कीमत ₹1,499 है। आप इसे कभी भी script.js में `APP_CONFIG.product.price` बदलकर अपडेट कर सकते हैं।",
          tanglish: "Current price ₹1,499. Itha eppo venumnalum script.js-la `APP_CONFIG.product.price` edit panni update pannikalam."
        }
      },
      {
        keywords: ["update", "edit", "change", "customize", "config"],
        answers: {
          en: "To update the website, open `script.js` and edit the `APP_CONFIG` object at the top. Changes to names, images, benefits, prices, or Q&A update the whole site automatically.",
          ta: "இணையதளத்தை அப்டேட் செய்ய `script.js` கோப்பின் மேல் உள்ள `APP_CONFIG` பகுதியை மட்டும் மாற்றினால் போதும். முழு பக்கமும் தானாகவே அப்டேட் ஆகிவிடும்.",
          hi: "वेबसाइट अपडेट करने के लिए `script.js` के ऊपर मौजूद `APP_CONFIG` को एडिट करें। पूरा पेज अपने आप अपडेट हो जाएगा।",
          tanglish: "Web-ah update panna `script.js` mela ulla `APP_CONFIG` object-ah mattum edit panna pothum. Product details, price, images & AI Q&A ellame automatic-ah update aagidum!"
        }
      }
    ],
    fallbackAnswers: {
      en: "I can help with product benefits (+), use cases, Less Bongo cover details, pricing, or how to update this site. Try asking one of those!",
      ta: "தயாரிப்பின் நன்மைகள் (+), பயன்பாடுகள், Less Bongo கவர் விவரம் அல்லது விலை பற்றி கேளுங்கள். நான் தெளிவாகப் பதிலளிக்கிறேன்.",
      hi: "मैं प्रोडक्ट के फायदे (+), उपयोग, Less Bongo कवर या कीमत के बारे में बता सकता हूँ। कृपया इनमें से कुछ पूछें!",
      tanglish: "Product benefits (+), use cases, Less Bongo cover details, illa price pathi kelu—naa clear-ah solren!"
    }
  }
};

/* ============================================================================
 *  INJECT STYLES (Responsive Mobile & PC + 3D Flip + GPay QR-Style Button)
 * ============================================================================ */
function injectStyles() {
  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

    :root {
      --bg: #0f1115;
      --surface: #171a21;
      --surface-2: #1f242e;
      --text: #f3f5f8;
      --muted: #9aa4b2;
      --accent: #6c8cff;
      --accent-2: #34d399;
      --border: rgba(255, 255, 255, 0.08);
      --shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
      --radius: 22px;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      background:
        radial-gradient(circle at 15% 15%, rgba(108, 140, 255, 0.14), transparent 40%),
        radial-gradient(circle at 85% 80%, rgba(52, 211, 153, 0.10), transparent 40%),
        var(--bg);
      color: var(--text);
      min-height: 100vh;
      overflow-x: hidden;
      line-height: 1.55;
      padding-bottom: 110px;
    }

    /* Header */
    .header {
      position: sticky;
      top: 0;
      z-index: 40;
      backdrop-filter: blur(14px);
      background: rgba(15, 17, 21, 0.75);
      border-bottom: 1px solid var(--border);
    }
    .header-inner {
      max-width: 1180px;
      margin: 0 auto;
      padding: 16px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .brand {
      font-weight: 700;
      letter-spacing: 0.08em;
      font-size: 0.95rem;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .brand-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--accent), var(--accent-2));
      box-shadow: 0 0 12px var(--accent);
    }
    .nav-badge {
      font-size: 0.75rem;
      color: var(--accent-2);
      background: rgba(52, 211, 153, 0.12);
      border: 1px solid rgba(52, 211, 153, 0.28);
      padding: 5px 12px;
      border-radius: 999px;
      font-weight: 600;
    }

    /* Main Container */
    .container {
      max-width: 1180px;
      margin: 0 auto;
      padding: 40px 24px;
    }

    /* Hero Grid (Responsive Mobile -> PC) */
    .hero {
      display: grid;
      grid-template-columns: 1fr;
      gap: 44px;
      align-items: center;
    }
    @media (min-width: 900px) {
      .hero {
        grid-template-columns: 1.05fr 0.95fr;
        gap: 64px;
        padding-top: 24px;
      }
    }

    .eyebrow {
      display: inline-block;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 14px;
    }
    .hero h1 {
      font-size: clamp(2rem, 4.5vw, 3.3rem);
      line-height: 1.1;
      letter-spacing: -0.025em;
      margin-bottom: 16px;
    }
    .hero-tagline {
      color: var(--muted);
      font-size: 1.05rem;
      margin-bottom: 24px;
      max-width: 520px;
    }
    .price-row {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 28px;
      flex-wrap: wrap;
    }
    .price {
      font-size: 2rem;
      font-weight: 700;
      color: #fff;
    }
    .btn-primary {
      background: linear-gradient(135deg, var(--accent), #4f6ef7);
      color: #fff;
      border: none;
      padding: 13px 24px;
      border-radius: 14px;
      font-weight: 600;
      font-size: 0.95rem;
      cursor: pointer;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      box-shadow: 0 10px 25px rgba(108, 140, 255, 0.3);
    }
    .btn-primary:hover { transform: translateY(-2px); }

    .btn-ghost {
      background: var(--surface-2);
      color: var(--text);
      border: 1px solid var(--border);
      padding: 13px 22px;
      border-radius: 14px;
      font-weight: 600;
      font-size: 0.95rem;
      cursor: pointer;
      transition: background 0.2s ease, transform 0.2s ease;
    }
    .btn-ghost:hover { background: #262c38; transform: translateY(-2px); }

    /* 3D Flip Card */
    .flip-stage {
      perspective: 1400px;
      width: 100%;
      max-width: 440px;
      margin: 0 auto;
    }
    .flip-card {
      position: relative;
      width: 100%;
      min-height: 500px;
      transform-style: preserve-3d;
      transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
      cursor: pointer;
    }
    .flip-card.is-flipped {
      transform: rotateY(180deg);
    }
    .card-face {
      position: absolute;
      inset: 0;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      border-radius: var(--radius);
      border: 1px solid var(--border);
      background: linear-gradient(160deg, var(--surface), #12151b);
      box-shadow: var(--shadow);
      padding: 28px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .card-back {
      transform: rotateY(180deg);
      overflow-y: auto;
    }

    /* Less Bongo Cover Visual */
    .cover-art {
      flex: 1;
      border-radius: 16px;
      margin: 18px 0;
      background: linear-gradient(145deg, #212632, #14171f);
      border: 1px solid rgba(255,255,255,0.08);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 24px;
      position: relative;
      overflow: hidden;
    }
    .cover-art img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 12px;
    }
    .cover-art::after {
      content: "";
      position: absolute;
      width: 220px;
      height: 220px;
      background: radial-gradient(circle, rgba(108,140,255,0.22), transparent 70%);
      top: -60px;
      right: -60px;
      pointer-events: none;
    }
    .cover-title {
      font-size: 1.5rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      z-index: 1;
    }
    .cover-sub {
      color: var(--muted);
      font-size: 0.85rem;
      margin-top: 8px;
      z-index: 1;
    }
    .flip-hint {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.85rem;
      color: var(--accent-2);
      font-weight: 600;
    }

    /* Back Face Content */
    .back-section { margin-bottom: 18px; }
    .back-section h3 {
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--accent);
      margin-bottom: 10px;
    }
    .back-list {
      list-style: none;
      display: grid;
      gap: 8px;
      font-size: 0.9rem;
      color: var(--text);
    }
    .back-list li {
      display: flex;
      gap: 8px;
      align-items: flex-start;
    }
    .plus-icon {
      color: var(--accent-2);
      font-weight: 700;
    }

    /* Details Grid */
    .details-section {
      margin-top: 64px;
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
    }
    @media (min-width: 768px) {
      .details-section { grid-template-columns: repeat(2, 1fr); }
    }
    @media (min-width: 1024px) {
      .details-section { grid-template-columns: repeat(4, 1fr); }
    }
    .info-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 18px;
      padding: 20px;
      transition: transform 0.25s ease, border-color 0.25s ease;
    }
    .info-card:hover {
      transform: translateY(-4px);
      border-color: rgba(108, 140, 255, 0.4);
    }
    .info-label {
      font-size: 0.78rem;
      color: var(--muted);
      text-transform: uppercase;
      letter-spacing: 0.08em;
      margin-bottom: 6px;
    }
    .info-value {
      font-size: 1rem;
      font-weight: 600;
    }

    /* Scroll Reveal Animation */
    .reveal {
      opacity: 0;
      transform: translateY(24px);
      transition: opacity 0.65s ease, transform 0.65s ease;
    }
    .reveal.visible {
      opacity: 1;
      transform: translateY(0);
    }

    /* GPay QR-Style Floating "Ask Question" Pill Button */
    .floating-ai-btn {
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 90;
      display: flex;
      align-items: center;
      gap: 10px;
      background: #1a73e8;
      color: #fff;
      border: 2px solid rgba(255, 255, 255, 0.25);
      padding: 14px 26px;
      border-radius: 999px;
      font-size: 0.98rem;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 12px 32px rgba(26, 115, 232, 0.5), 0 0 0 0 rgba(26, 115, 232, 0.55);
      animation: gpayPulse 2.4s infinite;
      transition: transform 0.2s ease, background 0.2s ease;
      white-space: nowrap;
    }
    @media (min-width: 900px) {
      .floating-ai-btn {
        left: auto;
        right: 28px;
        transform: none;
      }
      .floating-ai-btn:hover { transform: translateY(-3px) scale(1.03); }
    }
    @media (max-width: 899px) {
      .floating-ai-btn:hover { transform: translateX(-50%) scale(1.03); }
    }
    @keyframes gpayPulse {
      0% { box-shadow: 0 12px 32px rgba(26, 115, 232, 0.5), 0 0 0 0 rgba(26, 115, 232, 0.55); }
      70% { box-shadow: 0 12px 32px rgba(26, 115, 232, 0.5), 0 0 0 14px rgba(26, 115, 232, 0); }
      100% { box-shadow: 0 12px 32px rgba(26, 115, 232, 0.5), 0 0 0 0 rgba(26, 115, 232, 0); }
    }

    /* AI Chat Drawer */
    .ai-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.55);
      backdrop-filter: blur(4px);
      z-index: 100;
      display: none;
      align-items: flex-end;
      justify-content: center;
    }
    @media (min-width: 900px) {
      .ai-overlay {
        align-items: flex-end;
        justify-content: flex-end;
        padding: 24px;
      }
    }
    .ai-overlay.open { display: flex; }

    .ai-drawer {
      width: 100%;
      max-width: 440px;
      height: 78vh;
      max-height: 620px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 24px 24px 0 0;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      box-shadow: var(--shadow);
      animation: slideUp 0.3s ease;
    }
    @media (min-width: 900px) {
      .ai-drawer { border-radius: 24px; }
    }
    @keyframes slideUp {
      from { transform: translateY(40px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }

    .ai-header {
      padding: 16px 18px;
      border-bottom: 1px solid var(--border);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
    }
    .ai-title { font-weight: 700; font-size: 0.98rem; }
    .ai-controls { display: flex; align-items: center; gap: 8px; }
    .lang-select {
      background: var(--surface-2);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 6px 10px;
      font-size: 0.82rem;
      outline: none;
      cursor: pointer;
    }
    .close-btn {
      background: transparent;
      color: var(--muted);
      border: none;
      font-size: 1.4rem;
      cursor: pointer;
      line-height: 1;
      padding: 2px 6px;
    }

    .ai-messages {
      flex: 1;
      overflow-y: auto;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .msg {
      max-width: 85%;
      padding: 11px 14px;
      border-radius: 16px;
      font-size: 0.9rem;
      white-space: pre-line;
    }
    .msg.bot {
      align-self: flex-start;
      background: var(--surface-2);
      border: 1px solid var(--border);
      border-bottom-left-radius: 4px;
    }
    .msg.user {
      align-self: flex-end;
      background: #1a73e8;
      color: #fff;
      border-bottom-right-radius: 4px;
    }

    .ai-chips {
      padding: 0 14px 10px;
      display: flex;
      gap: 8px;
      overflow-x: auto;
      scrollbar-width: none;
    }
    .chip {
      background: var(--surface-2);
      color: var(--text);
      border: 1px solid var(--border);
      padding: 7px 12px;
      border-radius: 999px;
      font-size: 0.78rem;
      white-space: nowrap;
      cursor: pointer;
      transition: background 0.2s ease;
    }
    .chip:hover { background: #2a3140; }

    .ai-input-row {
      padding: 12px 14px;
      border-top: 1px solid var(--border);
      display: flex;
      gap: 8px;
    }
    .ai-input {
      flex: 1;
      background: var(--bg);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 11px 14px;
      font-size: 0.9rem;
      outline: none;
    }
    .ai-send {
      background: #1a73e8;
      color: #fff;
      border: none;
      border-radius: 12px;
      padding: 0 18px;
      font-weight: 600;
      cursor: pointer;
    }
  `;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);
}

/* ============================================================================
 *  RENDER APP
 * ============================================================================ */
function renderApp() {
  const { brandName, product, ai } = APP_CONFIG;

  const frontVisual = product.frontImageUrl
    ? `<img src="${product.frontImageUrl}" alt="${product.name}" />`
    : `<div class="cover-title">${product.coverLabel}</div>
       <div class="cover-sub">${product.coverSubtitle}</div>`;

  const plusListHtml = product.plusPoints
    .map((p) => `<li><span class="plus-icon">+</span><span>${p}</span></li>`)
    .join("");

  const useListHtml = product.useCases
    .map((u) => `<li><span class="plus-icon">•</span><span>${u}</span></li>`)
    .join("");

  const specsHtml = product.specs
    .map(
      (s) => `
      <div class="info-card reveal">
        <div class="info-label">${s.label}</div>
        <div class="info-value">${s.value}</div>
      </div>`
    )
    .join("");

  document.body.innerHTML = `
    <header class="header">
      <div class="header-inner">
        <div class="brand"><span class="brand-dot"></span> ${brandName}</div>
        <div class="nav-badge">${product.badge}</div>
      </div>
    </header>

    <main class="container">
      <section class="hero">
        <div class="reveal">
          <span class="eyebrow">${product.coverLabel}</span>
          <h1>${product.name}</h1>
          <p class="hero-tagline">${product.shortDescription}</p>
          <div class="price-row">
            <span class="price">${product.price}</span>
            <button class="btn-primary" id="flipToggleBtn">View Back Details (+)</button>
            <button class="btn-ghost" id="openAiInlineBtn">${ai.buttonText}</button>
          </div>
        </div>

        <div class="flip-stage reveal">
          <div class="flip-card" id="productFlipCard" title="Click to flip card">
            <!-- FRONT: Less Bongo Cover -->
            <div class="card-face card-front">
              <div class="flip-hint">
                <span>FRONT • ${product.coverLabel}</span>
                <span>Tap to Flip ↻</span>
              </div>
              <div class="cover-art">${frontVisual}</div>
              <div style="font-size:0.85rem; color:var(--muted);">
                ${product.tagline}
              </div>
            </div>

            <!-- BACK: Plus Points (+) & Use Cases -->
            <div class="card-face card-back">
              <div>
                <div class="flip-hint" style="margin-bottom:16px;">
                  <span>BACK • Plus Points & Uses</span>
                  <span>Flip Front ↺</span>
                </div>
                <div class="back-section">
                  <h3>Plus Points (+)</h3>
                  <ul class="back-list">${plusListHtml}</ul>
                </div>
                <div class="back-section">
                  <h3>Where It Can Be Used</h3>
                  <ul class="back-list">${useListHtml}</ul>
                </div>
              </div>
              <div style="font-size:0.8rem; color:var(--muted); border-top:1px solid var(--border); padding-top:10px;">
                Need more clarity? Tap <strong>"${ai.buttonText}"</strong> below.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="details-section">
        ${specsHtml}
      </section>
    </main>

    <!-- GPay QR-Style Floating Pill Button -->
    <button class="floating-ai-btn" id="floatingAiBtn" aria-label="${ai.buttonText}">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
      </svg>
      <span>${ai.buttonText}</span>
    </button>

    <!-- Multi-Language AI Chat Drawer -->
    <div class="ai-overlay" id="aiOverlay">
      <div class="ai-drawer" role="dialog" aria-modal="true">
        <div class="ai-header">
          <div class="ai-title">${ai.assistantName}</div>
          <div class="ai-controls">
            <select class="lang-select" id="langSelect" aria-label="Language">
              <option value="tanglish">Tanglish</option>
              <option value="en">English</option>
              <option value="ta">தமிழ் (Tamil)</option>
              <option value="hi">हिंदी (Hindi)</option>
            </select>
            <button class="close-btn" id="closeAiBtn" aria-label="Close">&times;</button>
          </div>
        </div>

        <div class="ai-messages" id="aiMessages"></div>
        <div class="ai-chips" id="aiChips"></div>

        <div class="ai-input-row">
          <input type="text" class="ai-input" id="aiInput" placeholder="Ask any question..." />
          <button class="ai-send" id="aiSendBtn">Send</button>
        </div>
      </div>
    </div>
  `;
}

/* ============================================================================
 *  INTERACTIONS, ANIMATIONS & MULTI-LANGUAGE AI LOGIC
 * ============================================================================ */
function initInteractions() {
  // 1. 3D Flip Card
  const flipCard = document.getElementById("productFlipCard");
  const flipToggleBtn = document.getElementById("flipToggleBtn");

  function toggleFlip() {
    flipCard.classList.toggle("is-flipped");
    const isFlipped = flipCard.classList.contains("is-flipped");
    flipToggleBtn.textContent = isFlipped ? "View Front Cover" : "View Back Details (+)";
  }

  flipCard.addEventListener("click", toggleFlip);
  flipToggleBtn.addEventListener("click", toggleFlip);

  // 2. Scroll Reveal Animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // 3. AI Chat Drawer Logic
  const overlay = document.getElementById("aiOverlay");
  const floatingBtn = document.getElementById("floatingAiBtn");
  const inlineBtn = document.getElementById("openAiInlineBtn");
  const closeBtn = document.getElementById("closeAiBtn");
  const langSelect = document.getElementById("langSelect");
  const messagesEl = document.getElementById("aiMessages");
  const chipsEl = document.getElementById("aiChips");
  const inputEl = document.getElementById("aiInput");
  const sendBtn = document.getElementById("aiSendBtn");

  let currentLang = APP_CONFIG.ai.defaultLanguage || "tanglish";
  langSelect.value = currentLang;

  function addMessage(text, sender = "bot") {
    const div = document.createElement("div");
    div.className = `msg ${sender}`;
    div.textContent = text;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function renderChips() {
    chipsEl.innerHTML = "";
    const chips = APP_CONFIG.ai.quickChips[currentLang] || APP_CONFIG.ai.quickChips.en;
    chips.forEach((label) => {
      const btn = document.createElement("button");
      btn.className = "chip";
      btn.textContent = label;
      btn.addEventListener("click", () => handleUserQuery(label));
      chipsEl.appendChild(btn);
    });
  }

  function findAnswer(query) {
    const q = query.toLowerCase();
    for (const item of APP_CONFIG.ai.knowledgeBase) {
      if (item.keywords.some((kw) => q.includes(kw.toLowerCase()))) {
        return item.answers[currentLang] || item.answers.en;
      }
    }
    return APP_CONFIG.ai.fallbackAnswers[currentLang] || APP_CONFIG.ai.fallbackAnswers.en;
  }

  function handleUserQuery(text) {
    const trimmed = text.trim();
    if (!trimmed) return;
    addMessage(trimmed, "user");
    inputEl.value = "";
    setTimeout(() => {
      addMessage(findAnswer(trimmed), "bot");
    }, 260);
  }

  function openChat() {
    overlay.classList.add("open");
    if (messagesEl.children.length === 0) {
      addMessage(APP_CONFIG.ai.greetings[currentLang] || APP_CONFIG.ai.greetings.en, "bot");
      renderChips();
    }
    inputEl.focus();
  }

  function closeChat() {
    overlay.classList.remove("open");
  }

  floatingBtn.addEventListener("click", openChat);
  inlineBtn.addEventListener("click", openChat);
  closeBtn.addEventListener("click", closeChat);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeChat();
  });

  langSelect.addEventListener("change", () => {
    currentLang = langSelect.value;
    addMessage(APP_CONFIG.ai.greetings[currentLang] || APP_CONFIG.ai.greetings.en, "bot");
    renderChips();
  });

  sendBtn.addEventListener("click", () => handleUserQuery(inputEl.value));
  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleUserQuery(inputEl.value);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  injectStyles();
  renderApp();
  initInteractions();
});
