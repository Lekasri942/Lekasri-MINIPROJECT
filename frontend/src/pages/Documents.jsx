import React, { useState } from 'react';
import { FileText, ChevronDown, ChevronUp, Download, Eye, EyeOff } from 'lucide-react';

export default function Documents({ lang, translations }) {
  const t = translations[lang].documents;
  const [activeDoc, setActiveDoc] = useState(null);

  const documentTemplates = [
    {
      id: 'fir',
      title: t.firTitle,
      desc: t.firDesc,
      steps: {
        en: [
          "Go to the police station nearest to the crime scene.",
          "Speak to the Officer-in-Charge (OIC) and describe what happened.",
          "The police will write down your oral details, or you can submit a written application.",
          "Read the written report carefully before signing it.",
          "Ensure you receive a free copy of the registered FIR (it is your legal right)."
        ],
        hi: [
          "अपराध स्थल के निकटतम पुलिस स्टेशन पर जाएं।",
          "प्रभारी अधिकारी (ओआईसी) से बात करें और बताएं कि क्या हुआ था।",
          "पुलिस आपकी मौखिक बातें लिखेगी, या आप लिखित आवेदन जमा कर सकते हैं।",
          "हस्ताक्षर करने से पहले लिखी गई रिपोर्ट को ध्यान से पढ़ें।",
          "सुनिश्चित करें कि आपको पंजीकृत प्राथमिकी (एफआईआर) की एक मुफ्त प्रति मिले (यह आपका कानूनी अधिकार है)।"
        ],
        ta: [
          "குற்றம் நடந்த இடத்திற்கு அருகில் உள்ள காவல் நிலையத்திற்குச் செல்லவும்.",
          "காவல் நிலைய பொறுப்பு அதிகாரியிடம் (OIC) நடந்து நடந்தவற்றைக் விவரிக்கவும்.",
          "காவல்துறையினர் உங்கள் வாக்குமூலத்தை எழுதுவார்கள், அல்லது நீங்கள் எழுதப்பட்ட புகாரை அளிக்கலாம்.",
          "கையெழுத்திடுவதற்கு முன் எழுதப்பட்ட புகாரை கவனமாகப் படிக்கவும்.",
          "பதிவு செய்யப்பட்ட FIR-ன் இலவச நகலைப் பெறுவதை உறுதிசெய்க (இது உங்கள் சட்டபூர்வ உரிமை)."
        ],
        te: [
          "నేరం జరిగిన ప్రదేశానికి సమీపంలోని పోలీస్ స్టేషన్‌కు వెళ్లండి.",
          "స్టేషన్ అధికారి (OIC) తో మాట్లాడి ఏమి జరిగిందో వివరించండి.",
          "పోలీసులు మీ మౌఖిక వివరాలను రాసుకుంటారు, లేదా మీరు వ్రాతపూర్వక దరఖాస్తును సమర్పించవచ్చు.",
          "సంతకం చేయడానికి ముందు వ్రాసిన నివేదికను జాగ్రత్తగా చదవండి.",
          "నమోదైన ఎఫ్‌ఐఆర్ (FIR) ఉచిత కాపీని పొందడం మీ హక్కు, కాబట్టి దానిని తప్పక తీసుకోండి."
        ],
        ml: [
          "കുറ്റകൃത്യം നടന്ന സ്ഥലത്തിന് അടുത്തുള്ള പോലീസ് സ്റ്റേഷനിൽ പോകുക.",
          "സ്റ്റേഷൻ ഇൻ-ചാർജ്ജ് (OIC) ഉദ്യോഗസ്ഥനോട് സംസാരിച്ച് സംഭവം വിവരിക്കുക.",
          "പോലീസ് നിങ്ങളുടെ മൊഴി രേഖപ്പെടുത്തും, അല്ലെങ്കിൽ നിങ്ങൾക്ക് എഴുതി തയ്യാറാക്കിയ പരാതി നൽകാം.",
          "ഒപ്പിടുന്നതിന് മുമ്പ് എഴുതിയ പരാതി റിപ്പോർട്ട് ശ്രദ്ധാപൂർവ്വം വായിക്കുക.",
          "രജിസ്റ്റർ ചെയ്ത FIR-ന്റെ ഒരു സൗജന്യ പകർപ്പ് നിങ്ങൾക്ക് ലഭിക്കുമെന്ന് ഉറപ്പാക്കുക (ഇത് നിങ്ങളുടെ നിയമപരമായ അവകാശമാണ്)."
        ],
        kn: [
          "ಅಪರಾಧ ನಡೆದ ಸ್ಥಳಕ್ಕೆ ಹತ್ತಿರದ ಪೊಲೀಸ್ ಠಾಣೆಗೆ ಹೋಗಿ.",
          "ಠಾಣಾಧಿಕಾರಿಯೊಂದಿಗೆ (OIC) ಮಾತನಾಡಿ ನಡೆದ ಘಟನೆಯನ್ನು ವಿವರಿಸಿ.",
          "ಪೊಲೀಸರು ನಿಮ್ಮ ಮೌಖಿಕ ವಿವರಗಳನ್ನು ಬರೆದುಕೊಳ್ಳುತ್ತಾರೆ, ಅಥವಾ ನೀವು ಲಿಖಿತ ಅರ್ಜಿಯನ್ನು ಸಲ್ಲಿಸಬಹುದು.",
          "ಸಹಿ ಮಾಡುವ ಮೊದಲು ಬರೆದ ವರದಿಯನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಓದಿ.",
          "ನೋಂದಾಯಿತ ಎಫ್‌ಐಆರ್‌ನ ಉಚಿತ ನಕಲನ್ನು ಪಡೆಯುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ (ಇದು ನಿಮ್ಮ ಕಾನೂನುಬದ್ಧ ಹಕ್ಕು)."
        ],
        bn: [
          "ঘটনাস্থলের নিকটতম থানায় যান।",
          "ভারপ্রাপ্ত কর্মকর্তার (OIC) সাথে কথা বলুন এবং ঘটনাটি বর্ণনা করুন।",
          "পুলিশ আপনার মৌখিক বিবরণ লিখে নেবে, অথবা আপনি একটি লিখিত আবেদন জমা দিতে পারেন।",
          "স্বাক্ষর করার আগে লিখিত রিপোর্টটি মনোযোগ সহকারে পড়ুন।",
          "নিবন্ধিত এফআইআর-এর একটি বিনামূল্যের অনুলিপি সংগ্রহ নিশ্চিত করুন (এটি আপনার আইনি অধিকার)।"
        ],
        mr: [
          "गुन्हा घडलेल्या ठिकाणच्या जवळच्या पोलीस स्टेशनमध्ये जा.",
          "प्रभारी अधिकाऱ्याशी (OIC) बोला आणि घडलेली घटना सांगा.",
          "पोलीस तुमचे तोंडी तपशील लिहून घेतील, किंवा तुम्ही लेखी अर्ज सादर करू शकता.",
          "स्वाक्षरी करण्यापूर्वी लिहिलेला अहवाल काळजीपूर्वक वाचा.",
          "नोंदणीकृत एफआयआरची एक विनामूल्य प्रत मिळाल्याची खात्री करा (हा तुमचा कायदेशीर अधिकार आहे)."
        ]
      },
      template: {
        en: `To,\nThe Officer-in-Charge,\n[Name of Police Station], [District/City]\n\nSubject: Request to register FIR regarding [Brief Description of Crime]\n\nRespected Sir/Madam,\nI, [Your Name], residing at [Your Address], wish to report an incident which occurred on [Date] at approximately [Time] at [Specific Location of Incident].\n\n[Details of the incident, names of accused if known, and list of witnesses]\n\nI request you to kindly register a First Information Report (FIR) and take necessary action.\n\nYours faithfully,\n[Your Name/Signature]\nContact Number: [Your Phone]`,
        hi: `सेवा में,\nथानाध्यक्ष महोदय,\n[थाने का नाम], [जिला/शहर]\n\nविषय: [अपराध का संक्षिप्त विवरण] के संबंध में प्राथमिकी (FIR) दर्ज करने हेतु आवेदन।\n\nमहोदय/महोदया,\nमैं, [आपका नाम], निवासी [आपका पता], एक घटना की रिपोर्ट करना चाहता हूँ जो [तारीख] को लगभग [समय] बजे [घटना का स्थान] पर घटित हुई थी।\n\n[घटना का विस्तृत विवरण, यदि आरोपी का नाम पता हो तो, और गवाहों की सूची]\n\nअतः आपसे निवेदन है कि कृपया प्राथमिकी दर्ज कर आवश्यक कार्रवाई करने की कृपा करें।\n\nभवदीय,\n[आपका नाम/हस्ताक्षर]\nमोबाइल नंबर: [आपका फोन नंबर]`,
        ta: `பெறுநர்,\nகாவல் நிலைய பொறுப்பு அதிகாரி,\n[காவல் நிலைய பெயர்], [மாவட்டம்/நகரம்]\n\nபொருள்: [குற்றம் பற்றிய சுருக்கமான விவரம்] தொடர்பாக முதல் தகவல் அறிக்கை (FIR) பதிவு செய்யக் கோருதல்.\n\nமதிப்பிற்குரிய ஐயா/அம்மா,\n[உங்கள் பெயர்] ஆகிய நான், [உங்கள் முகவரி]-ൽ வசித்து வருகிறேன். [தேதி] அன்று சுமார் [நேரம்] மணியளவில் [குற்றம் நடந்த இடம்]-ல் நடந்த ஒரு சம்பவத்தை புகாரளிக்க விரும்புகிறேன்.\n\n[சம்பவத்தின் விவரங்கள், தெரிந்தால் குற்றவாளிகளின் பெயர் மற்றும் சாட்சிகளின் பட்டியல்]\n\nஎனவே, தயவுசெய்து முதல் தகவல் அறிக்கை (FIR) பதிவு செய்து உரிய நடவடிக்கை எடுக்குமாறு கேட்டுக்கொள்கிறேன்.\n\nதங்கள் உண்மையுள்ள,\n[உங்கள் பெயர்/கையொப்பம்]\nதொலைபேசி எண்: [உங்கள் தொலைபேசி எண்]`,
        te: `గౌరవనీయులైన స్టేషన్ హౌస్ ఆఫీసర్ గారికి,\n[పోలీస్ స్టేషన్ పేరు], [జిల్లా/నగరం]\n\nవిషయం: [నేరం యొక్క సంక్షిప్త వివరణ] కి సంబంధించి ఎఫ్‌ఐఆర్ (FIR) నమోదు చేయవలసిందిగా విన్నపం.\n\nఅయ్యా/అమ్మ,\nనేను, [మీ పేరు], నివాసం [మీ చిరునామా], [తేదీ] నాడు సుమారు [సమయం] గంటలకు [నేరం జరిగిన ప్రదేశం] వద్ద జరిగిన ఒక సంఘటనను నివేదించాలనుకుంటున్నాను.\n\n[సంఘటన వివరాలు, నిందితుల పేర్లు తెలిస్తే రాయండి, మరియు సాక్షుల వివరాలు]\n\nదయచేసి దీనిపై ప్రథమ సమాచార నివేదిక (FIR) నమోదు చేసి తగిన చర్యలు తీసుకోవాల్సిందిగా కోరుతున్నాను.\n\nభవదీయుడు/భవదీయురాలు,\n[మీ పేరు/సంతకం]\nఫోన్ నంబర్: [మీ ఫోన్ నంబర్]`,
        ml: `സ്വീകർത്താവ്,\nസ്റ്റേഷൻ ഹൗസ് ഓഫീസർ,\n[പോലീസ് സ്റ്റേഷന്റെ പേര്], [ജില്ല/നഗരം]\n\nവിഷയം: [കുറ്റകൃത്യത്തിന്റെ വിവരണം] സംബന്ധിച്ച് പ്രഥമ വിവര റിപ്പോർട്ട് (FIR) രജിസ്റ്റർ ചെയ്യുന്നതിനുള്ള അപേക്ഷ.\n\nബഹുമാനപ്പെട്ട സാർ/മാഡം,\n[നിങ്ങളുടെ വിലാസം] താമസിക്കുന്ന [നിങ്ങളുടെ പേര്] ആയ ഞാൻ, [തീയതി] ഏകദേശം [സമയം] മണിക്ക് [സംഭവം നടന്ന സ്ഥലം] നടന്ന ഒരു സംഭവത്തെക്കുറിച്ച് പരാതിപ്പെടാൻ ആഗ്രഹിക്കുന്നു.\n\n[സംഭവത്തെക്കുറിച്ചുള്ള വിവരങ്ങൾ, പ്രതികളുടെ പേര് അറിയാമെങ്കിൽ അത്, സാക്ഷികളുടെ പട്ടിക]\n\nആയതിനാൽ ദയവായി എഫ്.ഐ.ആർ രജിസ്റ്റർ ചെയ്ത് ആവശ്യമായ നടപടികൾ സ്വീകരിക്കണമെന്ന് അഭ്യർത്ഥിക്കുന്നു.\n\nവിശ്വസ്തതയോടെ,\n[നിങ്ങളുടെ പേര്/ഒപ്പ്]\nഫോൺ നമ്പർ: [നിങ്ങളുടെ ഫോൺ]`
      }
    },
    {
      id: 'rti',
      title: t.rtiTitle,
      desc: t.rtiDesc,
      steps: {
        en: [
          "Identify the department and the Public Information Officer (PIO) from whom you want information.",
          "Write the specific questions you want answered. Keep them direct and clear.",
          "Pay the prescribed RTI fee (₹10 for central departments, either online or via postal stamp/court fee).",
          "Ensure you mention your name, contact details, and address for post delivery.",
          "The PIO is legally mandated to respond within 30 days of receiving the request."
        ],
        hi: [
          "उस विभाग और लोक सूचना अधिकारी (PIO) की पहचान करें जिससे आप जानकारी चाहते हैं।",
          "उन विशिष्ट प्रश्नों को लिखें जिनका आप उत्तर चाहते हैं। उन्हें सीधा और स्पष्ट रखें।",
          "निर्धारित आरटीआई शुल्क (केंद्रीय विभागों के लिए ₹10) का भुगतान करें।",
          "पोस्ट डिलीवरी के लिए अपना नाम, संपर्क विवरण और पता अवश्य लिखें।",
          "पीआईओ कानूनी रूप से अनुरोध प्राप्त होने के 30 दिनों के भीतर जवाब देने के लिए बाध्य है।"
        ],
        ta: [
          "நீங்கள் தகவல் பெற விரும்பும் அரசுத் துறை மற்றும் பொதுத் தகவல் அதிகாரியை (PIO) அடையாளம் காணவும்.",
          "பதில் பெற வேண்டிய குறிப்பிட்ட கேள்விகளை எழுதவும். கேள்விகள் தெளிவாக இருக்க வேண்டும்.",
          "நிர்ணயிக்கப்பட்ட RTI கட்டணத்தை செலுத்தவும் (மத்திய அரசு துறைகளுக்கு ₹10, அஞ்சல் தலை அல்லது ஆன்லைன் மூலம்).",
          "தகவலை தபால் மூலம் பெற உங்கள் பெயர், தொடர்பு எண் மற்றும் முகவரியைக் குறிப்பிடவும்.",
          "விண்ணப்பம் கிடைத்த 30 நாட்களுக்குள் PIO பதிலளிக்க வேண்டும் என்பது சட்டபூர்வ விதியாகும்."
        ],
        te: [
          "మీరు ఏ ప్రభుత్వ శాఖ నుండి సమాచారం పొందాలనుకుంటున్నారో ఆ శాఖ మరియు పబ్లిక్ ఇన్ఫర్మేషన్ ఆఫీసర్ (PIO) ని గుర్తించండి.",
          "మీకు సమాధానాలు కావలసిన ప్రశ్నలను స్పష్టంగా వ్రాయండి.",
          "నిర్ణీత RTI రుసుమును (కేంద్ర విభాగాలకు ₹10) పోస్టల్ ఆర్డర్ లేదా ఆన్‌లైన్ ద్వారా చెల్లించండి.",
          "తపాలా ద్వారా సమాచారం పంపడానికి మీ పేరు, చిరునామా మరియు ఫోన్ నంబర్ రాయండి.",
          "PIO దరఖాస్తు అందిన 30 రోజులలోపు చట్టబద్ధంగా సమాచారం అందించాలి."
        ],
        ml: [
          "നിങ്ങൾക്ക് വിവരം ലഭിക്കേണ്ട സർക്കാർ വകുപ്പും പബ്ലിക് ഇൻഫർമേഷൻ ഓഫീസറും (PIO) ഏതാണെന്ന് കണ്ടെത്തുക.",
          "നിങ്ങൾക്ക് ഉത്തരം ലഭിക്കേണ്ട ചോദ്യങ്ങൾ കൃത്യമായി എഴുതുക. അവ വ്യക്തമായിരിക്കണം.",
          "നിയമപരമായ RTI ഫീസ് (കേന്ദ്ര വകുപ്പുകൾക്ക് ₹10) അടയ്ക്കുക.",
          "പോസ്റ്റലായി മറുപടി ലഭിക്കുന്നതിന് നിങ്ങളുടെ പേരും ഫോൺ നമ്പറും വിലാസവും നൽകുക.",
          "അപേക്ഷ ലഭിച്ച് 30 ദിവസത്തിനുള്ളിൽ മറുപടി നൽകാൻ PIO ബാധ്യസ്ഥനാണ്."
        ]
      },
      template: {
        en: `APPLICATION UNDER SECTION 6(1) OF THE RIGHT TO INFORMATION ACT, 2005\n\nTo,\nThe Public Information Officer,\n[Name of Government Department/Office],\n[Address]\n\n1. Full Name of the Applicant: [Your Name]\n2. Address: [Your Address]\n3. Details of Information Required:\n   [Write specific questions e.g. What is the status of construction of the public road in Colony X? List total budget spent.]\n4. Application Fee Details: Demand Draft / Indian Postal Order No. [Insert Number] of Rs. 10/-\n5. State of Applicant: I am a citizen of India.\n\nDate: [Date]\nPlace: [Place]\n\n[Signature of Applicant]\nAddress for Correspondence: [Your Address]\nPhone Number: [Your Phone]`,
        hi: `सूचना का अधिकार अधिनियम, 2005 की धारा 6(1) के तहत आवेदन पत्र\n\nसेवा में,\nलोक सूचना अधिकारी,\n[सरकारी विभाग/कार्यालय का नाम],\n[पता]\n\n1. आवेदक का नाम: [आपका नाम]\n2. पता: [आपका पता]\n3. मांगी गई सूचना का विवरण:\n   [स्पष्ट प्रश्न लिखें, उदा. कॉलोनी X में सार्वजनिक सड़क के निर्माण की स्थिति क्या है? खर्च किए गए कुल बजट का विवरण दें।]\n4. आवेदन शुल्क विवरण: पोस्टल आर्डर संख्या [संख्या दर्ज करें] मूल्य ₹10/-\n5. आवेदक की स्थिति: मैं भारत का नागरिक हूँ।\n\nदिनांक: [दिनांक]\nस्थान: [स्थान]\n\n[आवेदक का हस्ताक्षर]\nपता: [आपका पता]\nदूरभाष संख्या: [आपका फोन]`
      }
    },
    {
      id: 'consumer',
      title: t.consumerTitle,
      desc: t.consumerDesc,
      steps: {
        en: [
          "Send a written notice to the seller/provider stating the grievance and giving them 15 days to resolve it.",
          "If they fail to resolve, identify the appropriate Consumer Forum based on claim amount (District Forum for claims up to ₹50 Lakhs).",
          "Draft your complaint explaining dates of purchase, defects, and loss suffered.",
          "Attach supporting documents: cash memo, bills, warranty cards, and letters sent to the seller.",
          "Submit complaint copy along with court fee (fee is nominal and waived for low-income brackets)."
        ],
        hi: [
          "विक्रेता को लिखित नोटिस भेजें और उन्हें समाधान के लिए 15 दिन का समय दें।",
          "यदि वे समाधान नहीं करते हैं, तो राशि के आधार पर उपभोक्ता मंच की पहचान करें (₹50 लाख तक जिला मंच)।",
          "खरीद की तारीख, दोष और नुकसान का विवरण देते हुए शिकायत का मसौदा तैयार करें।",
          "दस्तावेज़ संलग्न करें: रसीद, वारंटी कार्ड और विक्रेता को भेजे गए पत्र।",
          "अदालती शुल्क के साथ शिकायत की प्रति जमा करें (कम आय वालों के लिए शुल्क माफ है)।"
        ],
        ta: [
          "விற்பனையாளருக்கு உங்கள் குறையைக் கூறி எழுதப்பட்ட நோட்டீஸ் அனுப்பி, தீர்வு காண 15 நாட்கள் அவகாசம் அளிக்கவும்.",
          "அவர்கள் தீர்க்காவிட்டால், உரிமைக் கோரிக்கை தொகையின் அடிப்படையில் நுகர்வோர் நீதிமன்றத்தை அணுகவும் (₹50 லட்சம் வரை மாவட்ட நுகர்வோர் மன்றம்).",
          "பொருட்களை வாங்கிய தேதி, குறைபாடு மற்றும் உங்களுக்கு ஏற்பட்ட இழப்புகளை விளக்கி புகாரை எழுதவும்.",
          "ஆவணங்களை இணைக்கவும்: ரசீது, பில், வாரண்டி கார்டு மற்றும் விற்பனையாளருக்கு அனுப்பிய கடிதங்கள்.",
          "நீதிமன்றக் கட்டணத்துடன் புகாரின் நகலை சமர்ப்பிக்கவும் (குறைந்த வருமானம் உடையவர்களுக்கு கட்டணம் இல்லை)."
        ],
        te: [
          "విక్రేతకు మీ సమస్యను వ్రాతపూర్వకంగా తెలియజేస్తూ, పరిష్కారానికి 15 రోజుల సమయం ఇవ్వండి.",
          "వారు పరిష్కరించకపోతే, క్లెయిమ్ మొత్తం ఆధారంగా తగిన వినియోగదారుల కోర్టును సంప్రదించండి (రూ. 50 లక్షల వరకు జిల్లా ఫోరమ్).",
          "కొనుగోలు తేదీ, లోపాలు మరియు నష్టాన్ని వివరిస్తూ మీ ఫిర్యాదును రాయండి.",
          "సహాయక పత్రాలను జతచేయండి: కొనుగోలు రసీదులు, బిల్లులు, వారంటీ కార్డులు మరియు నోటీసు కాపీలు.",
          "కోర్టు రుసుముతో పాటు ఫిర్యాదు కాపీని సమర్పించండి."
        ],
        ml: [
          "പരാതി രേഖപ്പെടുത്തി 15 ദിവസത്തിനകം പരിഹാരം കാണാൻ ആവശ്യപ്പെട്ട് കച്ചവടക്കാരന് നോട്ടീസ് അയക്കുക.",
          "അവർ പരിഹരിച്ചില്ലെങ്കിൽ, തുകയുടെ അടിസ്ഥാനത്തിൽ ഉചിതമായ ഉപഭോക്തൃ ഫോറം കണ്ടെത്തുക (₹50 ലക്ഷം വരെ ജില്ലാ ഫോറം).",
          "വാങ്ങിയ തീയതി, പോരായ്മകൾ, സംഭവിച്ച നഷ്ടം എന്നിവ വ്യക്തമാക്കി പരാതി തയ്യാറാക്കുക.",
          "ബില്ലുകൾ, വാറന്റി കാർഡ്, കച്ചവടക്കാരന് അയച്ച കത്തുകൾ എന്നിവ പരാതിയോടൊപ്പം നൽകുക.",
          "കോടതി ഫീസ് സഹിതം പരാതി സമർപ്പിക്കുക (കുറഞ്ഞ വരുമാനമുള്ളവർക്ക് ഫീസ് ഇളവുണ്ട്)."
        ]
      },
      template: {
        en: `BEFORE THE DISTRICT CONSUMER DISPUTES REDRESSAL COMMISSION AT [Insert District]\n\nComplaint No. _______ of 20___\n\nIn the matter of:\n[Your Name] ...Complainant\nVS\n[Name of Shop/Company] ...Opposite Party\n\nCOMPLAINT UNDER SECTION 35 OF THE CONSUMER PROTECTION ACT, 2019\n\n1. The Complainant purchased [Product Name] from the Opposite Party on [Date] for Rs. [Amount]. Copy of bill is attached.\n2. The product developed following defect within warranty: [Describe defect, e.g. motor burned].\n3. The Opposite Party refused to repair/replace the product despite multiple requests and written notice dated [Date].\n4. Relief Prayed: Refund of Rs. [Amount] and compensation of Rs. [Amount] for mental harassment.\n\nDate: [Date]\nPlace: [Place]\n\n[Complainant Signature]`,
        hi: `जिला उपभोक्ता विवाद निवारण आयोग, [जिला का नाम] के समक्ष\n\nशिकायत संख्या: _______ वर्ष 20___\n\nमामले में:\n[आपका नाम] ...शिकायतकर्ता\nबनाम\n[दुकान/कंपनी का नाम] ...विपक्षी दल\n\nउपभोक्ता संरक्षण अधिनियम, 2019 की धारा 35 के तहत शिकायत\n\n1. शिकायतकर्ता ने [तारीख] को विपक्षी दल से ₹ [राशि] में [उत्पाद का नाम] खरीदा था। बिल की प्रति संलग्न है।\n2. वारंटी अवधि के भीतर उत्पाद में निम्नलिखित खराबी आ गई: [खराबी का विवरण दें]।\n3. विपक्षी दल ने बार-बार अनुरोध करने और [तारीख] के लिखित नोटिस के बावजूद उत्पाद को ठीक करने/बदलने से इनकार कर दिया।\n4. मांगी गई राहत: ₹ [राशि] की वापसी और मानसिक उत्पीड़न के लिए ₹ [राशि] का मुआवजा दिया जाए।\n\nदिनांक: [दिनांक]\nस्थान: [स्थान]\n\n[शिकायतकर्ता का हस्ताक्षर]`
      }
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
          {t.title}
        </h1>
        <p className="text-slate-650 text-sm sm:text-base">
          {t.subtitle}
        </p>
      </div>

      <div className="space-y-6 max-w-4xl mx-auto">
        {documentTemplates.map((doc) => {
          const isExpanded = activeDoc === doc.id;
          
          // Get translated lists/text or fallback to english
          const stepsList = doc.steps[lang] || doc.steps['en'];
          const sampleTemplate = doc.template[lang] || doc.template['en'];

          return (
            <div 
              key={doc.id} 
              className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm"
            >
              {/* Header Button */}
              <button
                onClick={() => setActiveDoc(isExpanded ? null : doc.id)}
                className="w-full text-left p-6 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-indigo-50 text-indigo-900 rounded-lg shrink-0">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{doc.title}</h3>
                    <p className="text-slate-550 text-xs sm:text-sm mt-1">{doc.desc}</p>
                  </div>
                </div>
                <div className="text-slate-400">
                  {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                </div>
              </button>

              {/* Collapsible Content */}
              {isExpanded && (
                <div className="p-6 border-t border-slate-100 bg-slate-50 space-y-6">
                  {/* Step Instructions */}
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm sm:text-base mb-3">{t.howToFile}</h4>
                    <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-slate-700">
                      {stepsList.map((step, idx) => (
                        <li key={idx} className="pl-1 leading-relaxed">{step}</li>
                      ))}
                    </ol>
                  </div>

                  {/* Template View */}
                  {sampleTemplate && (
                    <div className="space-y-3">
                      <h4 className="font-bold text-slate-800 text-sm sm:text-base">{t.downloadTemplate}</h4>
                      <pre className="bg-slate-900 text-slate-100 p-4 rounded-xl text-xs sm:text-sm font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed shadow-inner max-h-96 border border-slate-850">
                        {sampleTemplate}
                      </pre>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
