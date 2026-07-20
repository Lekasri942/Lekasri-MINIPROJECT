import express from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';
import LegalInformation from '../models/LegalInformation.js';
import UserQuery from '../models/UserQuery.js';

const router = express.Router();

// Localization dictionary for local database matching fallbacks
const fallbackTemplates = {
  en: {
    prefix: "Based on your inquiry, here is legal awareness information: ",
    noMatch: "Thank you for asking. I am here to help you with legal rights awareness regarding Women, Children, Labor, Consumers, Property, and Cyber Security. Could you please specify your query more clearly?",
    disclaimer: "Disclaimer: This platform provides legal information and awareness, not professional legal advice."
  },
  hi: {
    prefix: "आपकी पूछताछ के आधार पर, यहाँ कानूनी जागरूकता जानकारी दी गई है: ",
    noMatch: "पूछने के लिए धन्यवाद। मैं यहाँ महिलाओं, बच्चों, श्रम, उपभोक्ताओं, संपत्ति और साइबर सुरक्षा से संबंधित कानूनी अधिकारों की जागरूकता में आपकी मदद करने के लिए हूँ। क्या आप अपना प्रश्न और स्पष्ट कर सकते हैं?",
    disclaimer: "अस्वीकरण: यह मंच कानूनी जानकारी और जागरूकता प्रदान करता है, पेशेवर कानूनी सलाह नहीं।"
  },
  ta: {
    prefix: "உங்களது கேள்விக்கு, இதோ சட்ட விழிப்புணர்வு தகவல்: ",
    noMatch: "கேட்டதற்கு நன்றி. பெண்கள், குழந்தைகள், தொழிலாளர்கள், நுகர்வோர்கள், சொத்து மற்றும் சைபர் பாதுகாப்பு தொடர்பான சட்ட உரிமைகள் விழிப்புணர்விற்கு உதவ நான் இருக்கிறேன். தயவுசெய்து உங்கள் கேள்வியை இன்னும் தெளிவாகக் கூற முடியுமா?",
    disclaimer: "பொறுப்புத் துறப்பு: இந்தத் தளம் சட்டத் தகவல்களையும் விழிப்புணர்வையும் மட்டுமே வழங்குகிறது, தொழில்முறை சட்ட ஆலோசனை அல்ல."
  },
  te: {
    prefix: "మీ విచారణ ఆధారంగా, ఇక్కడ చట్టపరమైన అవగాహన సమాచారం ఉంది: ",
    noMatch: "అడిగినందుకు ధన్యవాదాలు. మహిళలు, పిల్లలు, కార్మికులు, వినియోగదారులు, ఆస్తి మరియు సైబర్ భద్రతకు సంబంధించిన చట్టపరమైన హక్కులపై అవగాహన కల్పించడానికి నేను ఇక్కడ ఉన్నాను. దయచేసి మీ ప్రశ్నను మరింత స్పష్టంగా తెలపగలరా?",
    disclaimer: "గమనిక: ఈ ప్లాట్‌ఫారమ్ చట్టపరమైన సమాచారం మరియు అవగాహనను అందిస్తుంది, వృత్తిపరమైన చట్టపరమైన సలహా కాదు."
  },
  ml: {
    prefix: "നിങ്ങളുടെ അന്വേഷണത്തിന്റെ അടിസ്ഥാനത്തിൽ, നിയമപരമായ അവബോധ വിവരങ്ങൾ ഇതാ: ",
    noMatch: "ചോദിച്ചതിന് നന്ദി. സ്ത്രീകൾ, കുട്ടികൾ, തൊഴിലാളികൾ, ഉപഭോക്താക്കൾ, സ്വത്ത്, സൈബർ സുരക്ഷ എന്നിവയെക്കുറിച്ചുള്ള നിയമപരമായ അവകാശങ്ങളെക്കുറിച്ച് നിങ്ങളെ സഹായിക്കാൻ ഞാൻ ഇവിടെയുണ്ട്. ദയവായി നിങ്ങളുടെ ചോദ്യം കൂടുതൽ വ്യക്തമാക്കാമോ?",
    disclaimer: "നിരാകരണം: ഈ പ്ലാറ്റ്‌ഫോം നിയമപരമായ വിവരങ്ങളും അവബോധവും മാത്രമാണ് നൽകുന്നത്, ഔദ്യോഗിക നിയമോപദേശമല്ല."
  },
  kn: {
    prefix: "ನಿಮ್ಮ ವಿಚಾರಣೆಯ ಆಧಾರದ ಮೇಲೆ, ಕಾನೂನು ಜಾಗೃತಿ ಮಾಹಿತಿ ಇಲ್ಲಿದೆ: ",
    noMatch: "ಕೇಳಿದ್ದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು. ಮಹಿಳೆಯರು, ಮಕ್ಕಳು, ಕಾರ್ಮಿಕರು, ಗ್ರಾಹಕರು, ಆಸ್ತಿ ಮತ್ತು ಸೈಬರ್ ಭದ್ರತೆಗೆ ಸಂಬಂಧಿಸಿದ ಕಾನೂನು ಹಕ್ಕುಗಳ ಜಾಗೃತಿಯಲ್ಲಿ ಸಹಾಯ ಮಾಡಲು ನಾನು ಇಲ್ಲಿದ್ದೇನೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಇನ್ನಷ್ಟು ಸ್ಪಷ್ಟಪಡಿಸಬಹುದೇ?",
    disclaimer: "ಹಕ್ಕುತ್ಯಾಗ: ಈ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಕಾನೂನು ಮಾಹಿತಿ ಮತ್ತು ಜಾಗೃತಿಯನ್ನು ಒದಗಿಸುತ್ತದೆ, ವೃತ್ತಿಪರ ಕಾನೂನು ಸಲಹೆಯಲ್ಲ."
  },
  bn: {
    prefix: "আপনার জিজ্ঞাসার ভিত্তিতে, এখানে আইনি সচেতনতামূলক তথ্য দেওয়া হলো: ",
    noMatch: "জিজ্ঞাসা করার জন্য ধন্যবাদ। আমি এখানে নারী, শিশু, श्रम, ভোক্তা, সম্পত্তি এবং সাইবার নিরাপত্তা সংক্রান্ত আইনি অধিকার সম্পর্কে সচেতনতায় সাহায্য করার জন্য আছি। আপনি কি আপনার প্রশ্নটি আরও স্পষ্টভাবে বলতে পারেন?",
    disclaimer: "দাবিত্যাগ: এই প্ল্যাটফর্মটি আইনি তথ্য ও সচেতনতা প্রদান করে, পেশাদার আইনি পরামর্শ নয়।"
  },
  mr: {
    prefix: "तुमच्या चौकशीच्या आधारे, येथे कायदेशीर जागरूकता माहिती दिली आहे: ",
    noMatch: "विचारल्याबद्दल धन्यवाद. मी येथे महिला, बालके, कामगार, ग्राहक, मालमत्ता आणि सायबर सुरक्षा यासंबंधीच्या कायदेशीर हक्कांबद्दल जागरूकता निर्माण करण्यासाठी आहे. आपण आपला प्रश्न अधिक स्पष्ट करू शकाल का?",
    disclaimer: "अस्वीकरण: हे व्यासपीठ कायदेशीर माहिती आणि जागरूकता प्रदान करते, व्यावसायिक कायदेशीर सल्ला नाही।"
  }
};

// Map keywords to category types
const keywordMap = [
  {
    category: "Women Rights",
    keywords: ["women", "woman", "domestic violence", "abuse", "harassment", "dowry", "maternity", "equal pay", "safety", "lady", "wife", "marriage", "divorce", "महिला", "स्त्री", "घरेलू हिंसा", "दहेज", "பெண்", "மனைவி", "குடும்ப வன்முறை", "வரதட்சணை", "మహిళ", "ఆడ", "గృహ హింസ", "സ്ത്രീ", "ഭാര്യ", "ഗാർഹിക പീഡനം", "ಮಹಿಳೆ", "ಹೆಣ್ಣು", "ಕೌಟುಂಬಿಕ ಹಿಂಸೆ", "নারী", "বউ", "গার্হস্থ্য হিংসা", "महिला", "स्त्री", "कौटुंबिक हिंसा"]
  },
  {
    category: "Child Rights",
    keywords: ["child", "children", "education", "school", "rte", "minor", "kid", "kids", "juvenile", "child labour", "free education", "बच्चा", "शिक्षा", "बाल श्रम", "குழந்தை", "கல்வி", "பள்ளி", "பிள்ளை", "పిల్లలు", "బడి", "చదువు", "കുട്ടി", "വിദ്യാഭ്യാസം", "സ്കൂൾ", "ಮಗು", "ಶಿಕ್ಷಣ", "ಶಾಲೆ", "শিশু", "শিক্ষা", "স্কুল", "मूल", "शिक्षण", "शाळा"]
  },
  {
    category: "Labour Rights",
    keywords: ["labour", "labor", "work", "worker", "workers", "wage", "wages", "minimum wage", "salary", "bonus", "maternity leave", "factory", "shop", "working hours", "overtime", "मजदूरी", "नौकरी", "श्रमिक", "काम", "வேலை", "தொழிலாளி", "ஊதியம்", "పని", "కార్మికుడు", "జీతం", "തൊഴിലാളി", "ജോലി", "ശമ്പളം", "ಕೆಲಸ", "ಕಾರ್ಮಿಕ", "ವೇತನ", "কাজ", "শ্রমিক", "মজুরি", "कामगार", "नोकरी", "पगार"]
  },
  {
    category: "Consumer Rights",
    keywords: ["consumer", "customer", "shop", "refund", "defective", "product", "goods", "service", "cheated", "bill", "invoice", "guarantee", "warranty", "fraud", "उपभोक्ता", "ग्राहक", "दुकान", "वापसी", "நுகர்வோர்", "வாடிக்கையாளர்", "கடை", "பணம் திரும்ப", "వినియోగదారుడు", "వినియోగదారు", "షాప్", "కొనుగోలు", "ഉപഭോക്താവ്", "കച്ചവടം", "സാധനം", "ಗ್ರಾಹಕ", "ಅಂಗಡಿ", "ಖರೀದಿ", "ভোক্তা", "ক্রেতা", "দোকান", "ফেরত", "ग्राहक", "दुकान", "परतावा"]
  },
  {
    category: "Property Rights",
    keywords: ["property", "land", "house", "inheritance", "tenant", "tenants", "rent", "landlord", "succession", "will", "ancestral", "daughter inheritance", "संपत्ति", "जमीन", "मकान", "किराया", "उत्तराधिकार", "சொத்து", "நிலம்", "வீடு", "வாடகை", "வாரிசு", "ఆస్తి", "భూమి", "ఇల్లు", "అద్దె", "സ്വത്ത്", "ഭൂമി", "വീട്", "വാടക", "ആധാരം", "ಆಸ್ತಿ", "ಭೂಮಿ", "ಮನೆ", "ಬಾಡಿಗೆ", "ಸಂಪತ್ತು", "সম্পত্তি", "জমি", "বাড়ি", "ভাড়া", "মালকিন", "मालमत्ता", "जमीन", "घर", "भाडे", "वारसा"]
  },
  {
    category: "Cyber Crime Awareness",
    keywords: ["cyber", "online", "hack", "hacking", "scam", "otp", "phishing", "fraud", "card", "bank fraud", "social media", "spam", "password", "virus", "cybercrime", "साइबर", "ऑनलाइन", "धोखाधड़ी", "हैकिंग", "சைபர்", "ஆன்லைன்", "மோசடி", "ஹேக்கிங்", "సైబర్", "ఆన్‌లైన్", "మోసం", "హ్యాకిംഗ്", "സൈബർ", "ഓൺലൈൻ", "തട്ടിപ്പ്", "ഹാക്കിംഗ്", "ಸೈಬರ್", "ಆನ್‌ಲೈನ್", "ವಂಚನೆ", "ಹ್ಯಾಕಿಂಗ್", "সাইবার", "অনলাইন", "প্রতারণা", "হ্যাকিং", "सायबर", "ऑनलाईन", "फसवणूक", "हॅकिंग"]
  }
];

// Helper to find category based on query keywords
function identifyCategory(question) {
  const cleanQ = question.toLowerCase();
  for (const mapping of keywordMap) {
    for (const kw of mapping.keywords) {
      if (cleanQ.includes(kw)) {
        return mapping.category;
      }
    }
  }
  return null;
}

// Ask legal chatbot route
router.post('/ask', async (req, res) => {
  try {
    const { question, language, userId } = req.body;
    const selectedLang = language || 'en';

    if (!question) {
      return res.status(400).json({ message: 'Question is required' });
    }

    let responseText = '';
    let matchedCategory = identifyCategory(question);
    
    // Check if Gemini API key is available
    if (process.env.GEMINI_API_KEY) {
      try {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        
        // Construct prompt ensuring it responds in the user's selected language
        const prompt = `
          You are a legal awareness assistant designed to help marginalized communities in India. 
          Respond to the following legal question: "${question}"
          
          Guidelines:
          1. Provide simple, easy-to-understand legal information and awareness.
          2. Respond strictly in the following language: ${selectedLang} (use local scripts like Hindi, Tamil, Telugu, Malayalam, Kannada, Bengali, Marathi, or English).
          3. Address the specific legal query. Explain relevant Indian laws in simple terms.
          4. Keep your answer under 150 words.
          5. Include this exact legal disclaimer at the very end of your response in the target language: "${fallbackTemplates[selectedLang]?.disclaimer || fallbackTemplates.en.disclaimer}"
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        responseText = response.text();
      } catch (geminiError) {
        console.error('Gemini API call failed, falling back to local DB match:', geminiError.message);
        matchedCategory = matchedCategory || 'General'; // Force DB evaluation
      }
    }

    // Local DB retrieval fallback if Gemini didn't run or failed
    if (!responseText) {
      const texts = fallbackTemplates[selectedLang] || fallbackTemplates.en;
      
      if (matchedCategory) {
        // Query legal articles in database for this category
        const articles = await LegalInformation.find({ category: matchedCategory });
        
        if (articles && articles.length > 0) {
          const article = articles[0]; // Take first matching article
          
          let title = article.title;
          let desc = article.description;

          // Check if translation exists for selected language
          if (selectedLang !== 'en' && article.translations && article.translations.get(selectedLang)) {
            const trans = article.translations.get(selectedLang);
            title = trans.title;
            desc = trans.description;
          }

          responseText = `${texts.prefix}\n\n● **${title}**\n${desc}\n\n${texts.disclaimer}`;
        } else {
          // If category matched but no seeding exists, return nice default text
          responseText = `${texts.prefix} regarding ${matchedCategory}. Under Indian law, specific regulations govern this area to protect your rights. Please explore our Legal Information section to learn more.\n\n${texts.disclaimer}`;
        }
      } else {
        responseText = `${texts.noMatch}\n\n${texts.disclaimer}`;
      }
    }

    // Save query to Database
    const userQuery = new UserQuery({
      userId: userId || null,
      question,
      response: responseText,
      language: selectedLang,
    });
    await userQuery.save();

    res.json({
      response: responseText,
      queryId: userQuery._id,
      category: matchedCategory,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error processing chatbot question', error: error.message });
  }
});

// Get user query history
router.get('/history', async (req, res) => {
  try {
    const { userId } = req.query;
    let query = {};
    if (userId) {
      query.userId = userId;
    }
    const history = await UserQuery.find(query).sort({ timestamp: -1 }).limit(10);
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving query history', error: error.message });
  }
});

export default router;
