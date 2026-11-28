/* eslint-disable */
'use client';

import Link from 'next/link';
import { FaRocket, FaGem, FaFlag, FaEnvelope, FaArrowLeft } from 'react-icons/fa';
import { useStore } from '@/lib/store';

type LangCode = 'en' | 'hi' | 'gu' | 'mr' | 'ta' | 'te' | 'bn' | 'kn' | 'ml' | 'pa';

interface AboutTranslations {
    brandTagline: string;
    navHome: string;
    navDashboard: string;
    navPrivacy: string;
    selectLanguage: string;
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    missionTitle: string;
    missionBeforeFree: string;
    missionFreeHighlight: string;
    missionAfterFree: string;
    feat1Title: string;
    feat1Desc: string;
    feat2Title: string;
    feat2Desc: string;
    feat3Title: string;
    feat3Desc: string;
    founderHeading: string;
    founderName: string;
    founderQuote: string;
    linkedinLabel: string;
    twitterLabel: string;
    contactTitle: string;
    contactSubtitle: string;
    contactCta: string;
    footerNote: string;
}

const LANGUAGE_OPTIONS: { code: LangCode; label: string }[] = [
    { code: 'en', label: '🌐 English' },
    { code: 'hi', label: '🌐 हिंदी' },
    { code: 'gu', label: '🌐 ગુજરાતી' },
    { code: 'mr', label: '🌐 मराठी' },
    { code: 'ta', label: '🌐 தமிழ்' },
    { code: 'te', label: '🌐 తెలుగు' },
    { code: 'bn', label: '🌐 বাংলা' },
    { code: 'kn', label: '🌐 ಕನ್ನಡ' },
    { code: 'ml', label: '🌐 മലയാളം' },
    { code: 'pa', label: '🌐 ਪੰਜਾਬੀ' },
];

const ABOUT_I18N: Record<LangCode, AboutTranslations> = {
    en: {
        brandTagline: 'Professional Billing',
        navHome: 'Home',
        navDashboard: 'Dashboard',
        navPrivacy: 'Privacy Policy',
        selectLanguage: 'Select Language',
        heroBadge: 'Built for Indian Businesses',
        heroTitle: 'We Are BillGST',
        heroSubtitle: 'Empowering Indian Small Businesses with Free, Professional Billing Solutions.',
        missionTitle: 'Our Mission',
        missionBeforeFree:
            "At BillGST, we believe that professional billing shouldn't be a luxury. Our mission is to provide small business owners across India with a ",
        missionFreeHighlight: 'completely free',
        missionAfterFree:
            ', easy-to-use, and powerful tool to manage their invoices, inventory, and customers. We want to help you focus on growing your business, not wrestling with paperwork.',
        feat1Title: 'Simplicity First',
        feat1Desc: 'Designed for everyone. No accounting knowledge needed to create professional invoices.',
        feat2Title: 'Made for India',
        feat2Desc: 'Built specifically for Indian GST standards, ensuring full compliance and peace of mind.',
        feat3Title: 'Always Free',
        feat3Desc: 'Core features are and will always be free. No hidden charges for essential billing needs.',
        founderHeading: 'Meet the Founder',
        founderName: 'Ghanshyam Paliwal',
        founderQuote:
            '"I started BillGST with a simple vision: technology should bridge gaps, not create them. Seeing small shop owners struggle with complex and expensive software, I wanted to build something that was as simple as writing a bill on paper, but with the power of modern cloud computing. BillGST is my contribution to Digital India."',
        linkedinLabel: 'LinkedIn',
        twitterLabel: 'Twitter',
        contactTitle: 'Have Questions?',
        contactSubtitle: "We'd love to hear from you. Whether it's feedback, support, or just a hello.",
        contactCta: 'Contact Support',
        footerNote: '© BillGST. Empowering small businesses across India.',
    },
    hi: {
        brandTagline: 'प्रोफेशनल बिलिंग',
        navHome: 'होम',
        navDashboard: 'डैशबोर्ड',
        navPrivacy: 'प्राइवेसी पॉलिसी',
        selectLanguage: 'भाषा चुनें',
        heroBadge: 'भारतीय व्यापारों के लिए निर्मित',
        heroTitle: 'हम हैं BillGST',
        heroSubtitle: 'भारतीय छोटे व्यवसायों को मुफ़्त और प्रोफेशनल बिलिंग समाधान से सशक्त बनाना।',
        missionTitle: 'हमारा मिशन',
        missionBeforeFree:
            'BillGST में हमारा मानना है कि प्रोफेशनल बिलिंग कोई विलासिता नहीं होनी चाहिए। हमारा मिशन पूरे भारत के छोटे व्यापार मालिकों को उनके इनवॉइस, इन्वेंटरी और ग्राहकों को प्रबंधित करने के लिए एक ',
        missionFreeHighlight: 'पूरी तरह मुफ़्त',
        missionAfterFree:
            ', उपयोग में आसान और शक्तिशाली टूल प्रदान करना है। हम चाहते हैं कि आप कागजी काम में उलझने के बजाय अपने व्यापार को बढ़ाने पर ध्यान दें।',
        feat1Title: 'सरलता सबसे पहले',
        feat1Desc: 'सभी के लिए डिज़ाइन किया गया। प्रोफेशनल बिल बनाने के लिए किसी अकाउंटिंग ज्ञान की आवश्यकता नहीं है।',
        feat2Title: 'भारत के लिए निर्मित',
        feat2Desc: 'विशेष रूप से भारतीय GST मानकों के लिए बनाया गया, जो पूर्ण अनुपालन और मन की शांति सुनिश्चित करता है।',
        feat3Title: 'हमेशा मुफ़्त',
        feat3Desc: 'मुख्य सुविधाएं हमेशा मुफ़्त हैं और रहेंगी। आवश्यक बिलिंग जरूरतों के लिए कोई छिपा हुआ शुल्क नहीं।',
        founderHeading: 'संस्थापक से मिलें',
        founderName: 'घनश्याम पालीवाल',
        founderQuote:
            '"मैंने एक सरल दृष्टिकोण के साथ BillGST की शुरुआत की: तकनीक को दूरियां कम करनी चाहिए, बढ़ानी नहीं। छोटे दुकानदारों को जटिल और महंगे सॉफ्टवेयर से जूझते देख, मैं कुछ ऐसा बनाना चाहता था जो कागज़ पर बिल लिखने जितना सरल हो, लेकिन आधुनिक क्लाउड तकनीक की ताकत के साथ। BillGST डिजिटल इंडिया के लिए मेरा योगदान है।"',
        linkedinLabel: 'लिंक्डइन',
        twitterLabel: 'ट्विटर',
        contactTitle: 'कोई सवाल है?',
        contactSubtitle: 'हम आपसे सुनना पसंद करेंगे — चाहे वह फीडबैक हो, सहायता हो या सिर्फ नमस्ते।',
        contactCta: 'सपोर्ट से संपर्क करें',
        footerNote: '© BillGST. पूरे भारत के छोटे व्यवसायों को सशक्त बनाते हुए।',
    },
    gu: {
        brandTagline: 'પ્રોફેશનલ બિલિંગ',
        navHome: 'હોમ',
        navDashboard: 'ડેશબોર્ડ',
        navPrivacy: 'પ્રાઇવસી પોલિસી',
        selectLanguage: 'ભાષા પસંદ કરો',
        heroBadge: 'ભારતીય વ્યવસાયો માટે નિર્મિત',
        heroTitle: 'અમે છીએ BillGST',
        heroSubtitle: 'ભારતીય નાના વ્યવસાયોને મફત અને પ્રોફેશનલ બિલિંગ સોલ્યુશનથી સશક્ત બનાવવું.',
        missionTitle: 'અમારું મિશન',
        missionBeforeFree:
            'BillGST માં અમારું માનવું છે કે પ્રોફેશનલ બિલિંગ કોઈ વૈભવ ન હોવો જોઈએ. અમારું મિશન સમગ્ર ભારતના નાના વેપારીઓને તેમના ઇન્વૉઇસ, ઇન્વેન્ટરી અને ગ્રાહકોનું સંચાલન કરવા માટે ',
        missionFreeHighlight: 'સંપૂર્ણપણે મફત',
        missionAfterFree:
            ', ઉપયોગમાં સરળ અને શક્તિશાળી સાધન પૂરું પાડવાનું છે. અમે ઈચ્છીએ છીએ કે તમે કાગળના કામમાં અટવાવાને બદલે તમારા વ્યવસાયને વધારવા પર ધ્યાન આપો.',
        feat1Title: 'સરળતા પ્રથમ',
        feat1Desc: 'દરેક માટે ડિઝાઇન કરેલ. પ્રોફેશનલ બિલ બનાવવા માટે એકાઉન્ટિંગ જ્ઞાનની જરૂર નથી.',
        feat2Title: 'ભારત માટે બનાવેલ',
        feat2Desc: 'ખાસ ભારતીય GST ધોરણો મુજબ બનાવેલ, જે સંપૂર્ણ અનુપાલન અને મનની શાંતિ આપે છે.',
        feat3Title: 'હંમેશા મફત',
        feat3Desc: 'મુખ્ય સુવિધાઓ હંમેશા મફત છે અને રહેશે. જરૂરી બિલિંગ માટે કોઈ છુપો ચાર્જ નથી.',
        founderHeading: 'સ્થાપકને મળો',
        founderName: 'ઘનશ્યામ પાલીવાલ',
        founderQuote:
            '"મેં એક સરળ દૃષ્ટિકોણ સાથે BillGST ની શરૂઆત કરી: ટેકનોલોજી અંતર ઘટાડવી જોઈએ, વધારવી નહીં. નાના દુકાનદારોને જટિલ અને મોંઘા સોફ્ટવેરથી પરેશાન થતા જોઈને, હું એવું કંઈક બનાવવા માંગતો હતો જે કાગળ પર બિલ લખવા જેટલું સરળ હોય, પરંતુ આધુનિક ક્લાઉડ ટેકનોલોજીની શક્તિ સાથે. BillGST ડિજિટલ ઇન્ડિયામાં મારું યોગદાન છે."',
        linkedinLabel: 'લિંક્ડઇન',
        twitterLabel: 'ટ્વિટર',
        contactTitle: 'કોઈ પ્રશ્ન છે?',
        contactSubtitle: 'અમને તમારી વાત સાંભળવી ગમશે — પછી ભલે તે ફીડબેક હોય, સપોર્ટ હોય કે માત્ર હેલો.',
        contactCta: 'સપોર્ટનો સંપર્ક કરો',
        footerNote: '© BillGST. સમગ્ર ભારતના નાના વ્યવસાયોને સશક્ત બનાવતું.',
    },
    mr: {
        brandTagline: 'प्रोफेशनल बिलिंग',
        navHome: 'होम',
        navDashboard: 'डॅशबोर्ड',
        navPrivacy: 'गोपनीयता धोरण',
        selectLanguage: 'भाषा निवडा',
        heroBadge: 'भारतीय व्यवसायांसाठी निर्मित',
        heroTitle: 'आम्ही आहोत BillGST',
        heroSubtitle: 'भारतीय लहान व्यवसायांना मोफत आणि व्यावसायिक बिलिंग सोल्यूशन्ससह सक्षम करणे.',
        missionTitle: 'आमचे ध्येय',
        missionBeforeFree:
            'BillGST मध्ये आमचा विश्वास आहे की व्यावसायिक बिलिंग ही चैन नसावी. भारतभरातील लहान व्यवसाय मालकांना त्यांचे इनव्हॉइस, इन्व्हेंटरी आणि ग्राहक व्यवस्थापित करण्यासाठी ',
        missionFreeHighlight: 'पूर्णपणे मोफत',
        missionAfterFree:
            ', वापरण्यास सोपे आणि शक्तिशाली साधन देणे हे आमचे ध्येय आहे. कागदपत्रांमध्ये अडकण्याऐवजी तुम्ही व्यवसाय वाढवण्यावर लक्ष केंद्रित करावे अशी आमची इच्छा आहे.',
        feat1Title: 'सोपेपणा प्रथम',
        feat1Desc: 'सर्वांसाठी डिझाइन केलेले. व्यावसायिक बिल तयार करण्यासाठी अकाउंटिंगच्या ज्ञानाची गरज नाही.',
        feat2Title: 'भारतासाठी बनवलेले',
        feat2Desc: 'विशेषतः भारतीय GST मानकांसाठी तयार केलेले, ज्यामुळे पूर्ण पालन आणि मनःशांती मिळते.',
        feat3Title: 'नेहमी मोफत',
        feat3Desc: 'मुख्य वैशिष्ट्ये नेहमी मोफत आहेत आणि राहतील. आवश्यक बिलिंग गरजांसाठी कोणतेही छुपे शुल्क नाही.',
        founderHeading: 'संस्थापकांना भेटा',
        founderName: 'घनश्याम पालीवाल',
        founderQuote:
            '"मी एका साध्या दृष्टिकोनातून BillGST सुरू केले: तंत्रज्ञानाने दरी कमी करावी, वाढवू नये. लहान दुकानदारांना गुंतागुंतीच्या आणि महागड्या सॉफ्टवेअरशी झगडताना पाहून, मला कागदावर बिल लिहिण्याइतके सोपे पण आधुनिक क्लाउड तंत्रज्ञानाच्या ताकदीसह काहीतरी बनवायचे होते. BillGST हे डिजिटल इंडियासाठी माझे योगदान आहे."',
        linkedinLabel: 'लिंक्डइन',
        twitterLabel: 'ट्विटर',
        contactTitle: 'काही प्रश्न आहेत?',
        contactSubtitle: 'आम्हाला तुमच्याकडून ऐकायला आवडेल — अभिप्राय असो, मदत असो किंवा फक्त नमस्कार.',
        contactCta: 'सपोर्टशी संपर्क साधा',
        footerNote: '© BillGST. भारतभरातील लहान व्यवसायांना सक्षम करत आहे.',
    },
    ta: {
        brandTagline: 'தொழில்முறை பில்லிங்',
        navHome: 'முகப்பு',
        navDashboard: 'டாஷ்போர்டு',
        navPrivacy: 'தனியுரிமைக் கொள்கை',
        selectLanguage: 'மொழியைத் தேர்ந்தெடுக்கவும்',
        heroBadge: 'இந்திய வணிகங்களுக்காக உருவாக்கப்பட்டது',
        heroTitle: 'நாங்கள் BillGST',
        heroSubtitle: 'இந்திய சிறு வணிகங்களுக்கு இலவச மற்றும் தொழில்முறை பில்லிங் தீர்வுகளை வழங்குகிறோம்.',
        missionTitle: 'எங்கள் நோக்கம்',
        missionBeforeFree:
            'தொழில்முறை பில்லிங் ஒரு ஆடம்பரமாக இருக்கக் கூடாது என்பது BillGST-இன் நம்பிக்கை. இந்தியா முழுவதும் உள்ள சிறு வணிக உரிமையாளர்களுக்கு இன்வாய்ஸ்கள், சரக்கு மற்றும் வாடிக்கையாளர்களை நிர்வகிக்க ',
        missionFreeHighlight: 'முழுமையாக இலவசமான',
        missionAfterFree:
            ', எளிதாகப் பயன்படுத்தக்கூடிய மற்றும் சக்திவாய்ந்த கருவியை வழங்குவதே எங்கள் நோக்கம். காகித வேலைகளில் சிக்கிக்கொள்ளாமல் உங்கள் வணிகத்தை வளர்ப்பதில் கவனம் செலுத்த உதவ விரும்புகிறோம்.',
        feat1Title: 'எளிமை முதன்மை',
        feat1Desc: 'அனைவருக்காகவும் வடிவமைக்கப்பட்டது. தொழில்முறை பில்கள் உருவாக்க கணக்கியல் அறிவு தேவையில்லை.',
        feat2Title: 'இந்தியாவுக்காக உருவாக்கப்பட்டது',
        feat2Desc: 'இந்திய GST தரநிலைகளுக்கு ஏற்ப பிரத்யேகமாக உருவாக்கப்பட்டது; முழு இணக்கமும் மன அமைதியும் உறுதி.',
        feat3Title: 'எப்போதும் இலவசம்',
        feat3Desc: 'முக்கிய அம்சங்கள் எப்போதும் இலவசமாகவே இருக்கும். அத்தியாவசிய பில்லிங் தேவைகளுக்கு மறைமுகக் கட்டணம் இல்லை.',
        founderHeading: 'நிறுவனரைச் சந்தியுங்கள்',
        founderName: 'கன்ஷ்யாம் பாலிவால்',
        founderQuote:
            '"தொழில்நுட்பம் இடைவெளிகளை இணைக்க வேண்டும், உருவாக்கக் கூடாது என்ற எளிய தொலைநோக்குடன் BillGST-ஐ தொடங்கினேன். சிறிய கடைக்காரர்கள் சிக்கலான மற்றும் விலையுயர்ந்த மென்பொருட்களால் சிரமப்படுவதைக் கண்டு, காகிதத்தில் பில் எழுதுவது போல் எளிமையானதும் நவீன கிளவுட் சக்தி கொண்டதுமான ஒன்றை உருவாக்க விரும்பினேன். Digital India-விற்கு BillGST எனது பங்களிப்பு."',
        linkedinLabel: 'லிங்க்ட்இன்',
        twitterLabel: 'ட்விட்டர்',
        contactTitle: 'கேள்விகள் உள்ளதா?',
        contactSubtitle: 'உங்கள் கருத்து, உதவித் தேவை அல்லது ஒரு வணக்கம் — உங்களிடமிருந்து கேட்க ஆவலாக உள்ளோம்.',
        contactCta: 'ஆதரவைத் தொடர்பு கொள்ளவும்',
        footerNote: '© BillGST. இந்தியா முழுவதும் உள்ள சிறு வணிகங்களை மேம்படுத்துகிறது.',
    },
    te: {
        brandTagline: 'ప్రొఫెషనల్ బిల్లింగ్',
        navHome: 'హోమ్',
        navDashboard: 'డాష్‌బోర్డ్',
        navPrivacy: 'గోప్యతా విధానం',
        selectLanguage: 'భాషను ఎంచుకోండి',
        heroBadge: 'భారతీయ వ్యాపారాల కోసం రూపొందించబడింది',
        heroTitle: 'మేము BillGST',
        heroSubtitle: 'భారతీయ చిన్న వ్యాపారాలకు ఉచిత, ప్రొఫెషనల్ బిల్లింగ్ పరిష్కారాలతో శక్తినివ్వడం.',
        missionTitle: 'మా లక్ష్యం',
        missionBeforeFree:
            'ప్రొఫెషనల్ బిల్లింగ్ ఒక విలాసంగా ఉండకూడదని BillGST లో మేము నమ్ముతాము. భారతదేశం అంతటా ఉన్న చిన్న వ్యాపార యజమానులకు వారి ఇన్‌వాయిస్‌లు, ఇన్వెంటరీ మరియు కస్టమర్‌లను నిర్వహించడానికి ',
        missionFreeHighlight: 'పూర్తిగా ఉచితమైన',
        missionAfterFree:
            ', సులభంగా ఉపయోగించగల మరియు శక్తివంతమైన సాధనాన్ని అందించడమే మా లక్ష్యం. కాగితపు పనులతో ఇబ్బంది పడకుండా మీ వ్యాపారాన్ని పెంచుకోవడంపై దృష్టి పెట్టడంలో మేము సహాయం చేయాలనుకుంటున్నాము.',
        feat1Title: 'సరళతకు ప్రాధాన్యత',
        feat1Desc: 'అందరి కోసం రూపొందించబడింది. ప్రొఫెషనల్ ఇన్‌వాయిస్‌లు తయారు చేయడానికి అకౌంటింగ్ జ్ఞానం అవసరం లేదు.',
        feat2Title: 'భారతదేశం కోసం తయారు చేయబడింది',
        feat2Desc: 'భారతీయ GST ప్రమాణాల కోసం ప్రత్యేకంగా నిర్మించబడింది, పూర్తి నియమాల అనుసరణ మరియు మనశ్శాంతిని ఇస్తుంది.',
        feat3Title: 'ఎల్లప్పుడూ ఉచితం',
        feat3Desc: 'ప్రధాన ఫీచర్లు ఎప్పుడూ ఉచితంగా ఉంటాయి. అవసరమైన బిల్లింగ్ సేవలకు దాచిన ఛార్జీలు లేవు.',
        founderHeading: 'వ్యవస్థాపకుడిని కలవండి',
        founderName: 'ఘనశ్యామ్ పాలివాల్',
        founderQuote:
            '"టెక్నాలజీ అంతరాలను తగ్గించాలి కానీ పెంచకూడదు అనే సాధారణ దృక్పథంతో నేను BillGST ను ప్రారంభించాను. చిన్న దుకాణదారులు సంక్లిష్టమైన మరియు ఖరీదైన సాఫ్ట్‌వేర్‌తో ఇబ్బంది పడటం చూసి, కాగితంపై బిల్లు రాసినంత సులభంగా ఉంటూ ఆధునిక క్లౌడ్ శక్తిని ఇచ్చే సాధనాన్ని నిర్మించాలనుకున్నాను. డిజిటల్ ఇండియాకు BillGST నా సహకారం."',
        linkedinLabel: 'లింక్డ్‌ఇన్',
        twitterLabel: 'ట్విట్టర్',
        contactTitle: 'ప్రశ్నలు ఉన్నాయా?',
        contactSubtitle: 'మీ అభిప్రాయం, సహాయం లేదా కేవలం హలో చెప్పాలన్నా మీ నుండి వినడానికి మేము సంతోషిస్తాము.',
        contactCta: 'సపోర్ట్‌ను సంప్రదించండి',
        footerNote: '© BillGST. భారతదేశం అంతటా చిన్న వ్యాపారాలను శక్తివంతం చేస్తోంది.',
    },
    bn: {
        brandTagline: 'প্রফেশনাল বিলিং',
        navHome: 'হোম',
        navDashboard: 'ড্যাশবোর্ড',
        navPrivacy: 'গোপনীয়তা নীতি',
        selectLanguage: 'ভাষা নির্বাচন করুন',
        heroBadge: 'ভারতীয় ব্যবসার জন্য নির্মিত',
        heroTitle: 'আমরা BillGST',
        heroSubtitle: 'ভারতের ক্ষুদ্র ব্যবসাগুলোকে বিনামূল্যে পেশাদার বিলিং সমাধানের মাধ্যমে ক্ষমতায়ন করা।',
        missionTitle: 'আমাদের লক্ষ্য',
        missionBeforeFree:
            'BillGST-তে আমরা বিশ্বাস করি যে পেশাদার বিলিং কোনো বিলাসিতা হওয়া উচিত নয়। সারা ভারতের ক্ষুদ্র ব্যবসায়ীদের ইনভয়েস, ইনভেন্টরি এবং গ্রাহকদের পরিচালনা করার জন্য একটি ',
        missionFreeHighlight: 'সম্পূর্ণ বিনামূল্যের',
        missionAfterFree:
            ', সহজে ব্যবহারযোগ্য এবং শক্তিশালী টুল সরবরাহ করাই আমাদের লক্ষ্য। আমরা চাই আপনি কাগজপত্রের ঝামেলা ছেড়ে ব্যবসার বৃদ্ধিতে মনোযোগ দিন।',
        feat1Title: 'সহজতাই প্রথম',
        feat1Desc: 'সবার জন্য তৈরি। পেশাদার ইনভয়েস তৈরি করতে কোনো অ্যাকাউন্টিং জ্ঞানের প্রয়োজন নেই।',
        feat2Title: 'ভারতের জন্য তৈরি',
        feat2Desc: 'বিশেষভাবে ভারতীয় GST মানদণ্ড অনুযায়ী নির্মিত, যা সম্পূর্ণ অনুপালন ও নিশ্চয়তা দেয়।',
        feat3Title: 'সর্বদা বিনামূল্যে',
        feat3Desc: 'মূল ফিচারগুলো সবসময় বিনামূল্যে ছিল এবং থাকবে। প্রয়োজনীয় বিলিংয়ের জন্য কোনো গোপন চার্জ নেই।',
        founderHeading: 'প্রতিষ্ঠাতার সাথে পরিচিত হোন',
        founderName: 'ঘনশ্যাম পালিওয়াল',
        founderQuote:
            '"একটি সহজ ভাবনা থেকে আমি BillGST শুরু করেছিলাম: প্রযুক্তির কাজ হলো দূরত্ব কমানো, বাড়ানো নয়। ছোট দোকানদারদের জটিল ও ব্যয়বহুল সফটওয়্যার নিয়ে সংগ্রাম করতে দেখে আমি এমন কিছু তৈরি করতে চেয়েছিলাম যা কাগজে বিল লেখার মতোই সহজ, অথচ আধুনিক ক্লাউডের শক্তিসম্পন্ন। ডিজিটাল ইন্ডিয়ার প্রতি BillGST আমার অবদান।"',
        linkedinLabel: 'লিঙ্কডইন',
        twitterLabel: 'টুইটার',
        contactTitle: 'কোনো প্রশ্ন আছে?',
        contactSubtitle: 'আমরা আপনার কথা শুনতে আগ্রহী — মতামত, সহায়তা বা শুধু একটি হ্যালো যাই হোক।',
        contactCta: 'সাপোর্টে যোগাযোগ করুন',
        footerNote: '© BillGST. সারা ভারতের ক্ষুদ্র ব্যবসাগুলোকে ক্ষমতায়ন করছে।',
    },
    kn: {
        brandTagline: 'ವೃತ್ತಿಪರ ಬಿಲ್ಲಿಂಗ್',
        navHome: 'ಮುಖಪುಟ',
        navDashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
        navPrivacy: 'ಗೌಪ್ಯತಾ ನೀತಿ',
        selectLanguage: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',
        heroBadge: 'ಭಾರತೀಯ ವ್ಯವಹಾರಗಳಿಗಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ',
        heroTitle: 'ನಾವು BillGST',
        heroSubtitle: 'ಭಾರತೀಯ ಸಣ್ಣ ಉದ್ಯಮಗಳಿಗೆ ಉಚಿತ, ವೃತ್ತಿಪರ ಬಿಲ್ಲಿಂಗ್ ಪರಿಹಾರಗಳೊಂದಿಗೆ ಶಕ್ತಿ ನೀಡುವುದು.',
        missionTitle: 'ನಮ್ಮ ಧ್ಯೇಯ',
        missionBeforeFree:
            'ವೃತ್ತಿಪರ ಬಿಲ್ಲಿಂಗ್ ಐಷಾರಾಮಿಯಾಗಿರಬಾರದು ಎಂದು BillGST ನಲ್ಲಿ ನಾವು ನಂಬುತ್ತೇವೆ. ಭಾರತದಾದ್ಯಂತ ಇರುವ ಸಣ್ಣ ವ್ಯಾಪಾರ ಮಾಲೀಕರಿಗೆ ತಮ್ಮ ಇನ್‌ವಾಯ್ಸ್‌ಗಳು, ದಾಸ್ತಾನು ಮತ್ತು ಗ್ರಾಹಕರನ್ನು ನಿರ್ವಹಿಸಲು ',
        missionFreeHighlight: 'ಸಂಪೂರ್ಣವಾಗಿ ಉಚಿತವಾದ',
        missionAfterFree:
            ', ಬಳಸಲು ಸುಲಭವಾದ ಮತ್ತು ಶಕ್ತಿಶಾಲಿ ಸಾಧನವನ್ನು ಒದಗಿಸುವುದು ನಮ್ಮ ಧ್ಯೇಯವಾಗಿದೆ. ಕಾಗದಪತ್ರಗಳ ಗೊಂದಲದ ಬದಲು ನಿಮ್ಮ ವ್ಯಾಪಾರವನ್ನು ಬೆಳೆಸುವತ್ತ ಗಮನಹರಿಸಲು ನಾವು ಸಹಾಯ ಮಾಡಲು ಬಯಸುತ್ತೇವೆ.',
        feat1Title: 'ಸರಳತೆಗೆ ಆದ್ಯತೆ',
        feat1Desc: 'ಎಲ್ಲರಿಗಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ. ವೃತ್ತಿಪರ ಬಿಲ್‌ಗಳನ್ನು ರಚಿಸಲು ಯಾವುದೇ ಅಕೌಂಟಿಂಗ್ ಜ್ಞಾನ ಬೇಕಾಗಿಲ್ಲ.',
        feat2Title: 'ಭಾರತಕ್ಕಾಗಿ ತಯಾರಿಸಲಾಗಿದೆ',
        feat2Desc: 'ಭಾರತೀಯ GST ಮಾನದಂಡಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ವಿಶೇಷವಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ, ಸಂಪೂರ್ಣ ಅನುಸರಣೆ ಮತ್ತು ನೆಮ್ಮದಿಯನ್ನು ನೀಡುತ್ತದೆ.',
        feat3Title: 'ಯಾವಾಗಲೂ ಉಚಿತ',
        feat3Desc: 'ಮುಖ್ಯ ವೈಶಿಷ್ಟ್ಯಗಳು ಯಾವಾಗಲೂ ಉಚಿತವಾಗಿರುತ್ತವೆ. ಅಗತ್ಯ ಬಿಲ್ಲಿಂಗ್ ಅಗತ್ಯಗಳಿಗೆ ಯಾವುದೇ ಗುಪ್ತ ಶುಲ್ಕಗಳಿಲ್ಲ.',
        founderHeading: 'ಸ್ಥಾಪಕರನ್ನು ಭೇಟಿ ಮಾಡಿ',
        founderName: 'ಘನಶ್ಯಾಮ್ ಪಾಲಿವಾಲ್',
        founderQuote:
            '"ತಂತ್ರಜ್ಞಾನವು ಅಂತರವನ್ನು ಕಡಿಮೆ ಮಾಡಬೇಕೇ ಹೊರತು ಸೃಷ್ಟಿಸಬಾರದು ಎಂಬ ಸರಳ ದೃಷ್ಟಿಕೋನದೊಂದಿಗೆ ನಾನು BillGST ಅನ್ನು ಪ್ರಾರಂಭಿಸಿದೆ. ಸಣ್ಣ ಅಂಗಡಿಯವರು ಸಂಕೀರ್ಣ ಮತ್ತು ದುಬಾರಿ ಸಾಫ್ಟ್‌ವೇರ್‌ನೊಂದಿಗೆ ಒದ್ದಾಡುವುದನ್ನು ನೋಡಿ, ಕಾಗದದ ಮೇಲೆ ಬಿಲ್ ಬರೆಯುವಷ್ಟು ಸುಲಭವಾದ ಆದರೆ ಆಧುನಿಕ ಕ್ಲೌಡ್ ಶಕ್ತಿಯುಳ್ಳ ಸಾಧನವನ್ನು ನಿರ್ಮಿಸಲು ಬಯಸಿದೆ. ಡಿಜಿಟಲ್ ಇಂಡಿಯಾಗೆ BillGST ನನ್ನ ಕೊಡುಗೆಯಾಗಿದೆ."',
        linkedinLabel: 'ಲಿಂಕ್ಡ್‌ಇನ್',
        twitterLabel: 'ಟ್ವಿಟರ್',
        contactTitle: 'ಪ್ರಶ್ನೆಗಳಿವೆಯೇ?',
        contactSubtitle: 'ನಿಮ್ಮಿಂದ ಕೇಳಲು ನಾವು ಬಯಸುತ್ತೇವೆ — ಅದು ಪ್ರತಿಕ್ರಿಯೆಯಾಗಿರಲಿ, ಸಹಾಯವಾಗಿರಲಿ ಅಥವಾ ಕೇವಲ ಹಲೋ ಆಗಿರಲಿ.',
        contactCta: 'ಬೆಂಬಲವನ್ನು ಸಂಪರ್ಕಿಸಿ',
        footerNote: '© BillGST. ಭಾರತದಾದ್ಯಂತ ಸಣ್ಣ ವ್ಯಾಪಾರಗಳನ್ನು ಸಬಲೀಕರಣಗೊಳಿಸುತ್ತಿದೆ.',
    },
    ml: {
        brandTagline: 'പ്രൊഫഷണൽ ബില്ലിംഗ്',
        navHome: 'ഹോം',
        navDashboard: 'ഡാഷ്ബോർഡ്',
        navPrivacy: 'സ്വകാര്യതാ നയം',
        selectLanguage: 'ഭാഷ തിരഞ്ഞെടുക്കുക',
        heroBadge: 'ഇന്ത്യൻ ബിസിനസുകൾക്കായി നിർമ്മിച്ചത്',
        heroTitle: 'ഞങ്ങൾ BillGST',
        heroSubtitle: 'ഇന്ത്യൻ ചെറുകിട ബിസിനസുകളെ സൗജന്യവും പ്രൊഫഷണലുമായ ബില്ലിംഗ് പരിഹാരങ്ങളിലൂടെ ശാക്തീകരിക്കുന്നു.',
        missionTitle: 'ഞങ്ങളുടെ ലക്ഷ്യം',
        missionBeforeFree:
            'പ്രൊഫഷണൽ ബില്ലിംഗ് ഒരു ആഡംബരമാകരുത് എന്ന് BillGST വിശ്വസിക്കുന്നു. ഇന്ത്യയിലുടനീളമുള്ള ചെറുകിട വ്യാപാരികൾക്ക് ഇൻവോയ്‌സുകൾ, സ്റ്റോക്ക്, ഉപഭോക്താക്കൾ എന്നിവ കൈകാര്യം ചെയ്യാൻ ',
        missionFreeHighlight: 'പൂർണ്ണമായും സൗജന്യവും',
        missionAfterFree:
            ' ഉപയോഗിക്കാൻ എളുപ്പമുള്ളതും ശക്തവുമായ ഒരു ഉപകരണം നൽകുക എന്നതാണ് ഞങ്ങളുടെ ദൗത്യം. പേപ്പർവർക്കുകളിൽ കുടുങ്ങാതെ നിങ്ങളുടെ ബിസിനസ്സ് വളർത്തുന്നതിൽ ശ്രദ്ധ കേന്ദ്രീകരിക്കാൻ സഹായിക്കാൻ ഞങ്ങൾ ആഗ്രഹിക്കുന്നു.',
        feat1Title: 'ലളിതമായ ഉപയോഗം',
        feat1Desc: 'എല്ലാവർക്കുമായി രൂപകൽപ്പന ചെയ്തത്. പ്രൊഫഷണൽ ബില്ലുകൾ തയ്യാറാക്കാൻ അക്കൗണ്ടിംഗ് അറിവ് ആവശ്യമില്ല.',
        feat2Title: 'ഇന്ത്യയ്ക്കായി നിർമ്മിച്ചത്',
        feat2Desc: 'ഇന്ത്യൻ GST മാനദണ്ഡങ്ങൾക്കനുസൃതമായി പ്രത്യേകം നിർമ്മിച്ചത്; പൂർണ്ണമായ നിയമപാലനവും മനസ്സമാധാനവും നൽകുന്നു.',
        feat3Title: 'എപ്പോഴും സൗജന്യം',
        feat3Desc: 'പ്രധാന ഫീച്ചറുകൾ എപ്പോഴും സൗജന്യമായിരിക്കും. അടിസ്ഥാന ബില്ലിംഗ് ആവശ്യങ്ങൾക്ക് മറഞ്ഞിരിക്കുന്ന നിരക്കുകളില്ല.',
        founderHeading: 'സ്ഥാപകനെ പരിചയപ്പെടൂ',
        founderName: 'ഘനശ്യാം പാലിവാൾ',
        founderQuote:
            '"സാങ്കേതികവിദ്യ അകലങ്ങൾ കുറയ്ക്കുകയാണ് വേണ്ടത്, സൃഷ്ടിക്കുകയല്ല എന്ന ലളിതമായ കാഴ്ചപ്പാടോടെയാണ് ഞാൻ BillGST ആരംഭിച്ചത്. ചെറുകിട കച്ചവടക്കാർ സങ്കീർണ്ണവും ചെലവേറിയതുമായ സോഫ്റ്റ്‌വെയറുകളുമായി ബുദ്ധിമുട്ടുന്നത് കണ്ടപ്പോൾ, കടലാസിൽ ബിൽ എഴുതുന്നത് പോലെ ലളിതവും എന്നാൽ ആധുനിക ക്ലൗഡ് ശക്തിയുള്ളതുമായ ഒന്ന് നിർമ്മിക്കാൻ ഞാൻ ആഗ്രഹിച്ചു. ഡിജിറ്റൽ ഇന്ത്യയിലേക്കുള്ള എന്റെ സംഭാവനയാണ് BillGST."',
        linkedinLabel: 'ലിങ്ക്ഡ്ഇൻ',
        twitterLabel: 'ട്വിറ്റർ',
        contactTitle: 'ചോദ്യങ്ങളുണ്ടോ?',
        contactSubtitle: 'നിങ്ങളുടെ അഭിപ്രായമോ പിന്തുണയോ അല്ലെങ്കിൽ ഒരു ഹലോയോ — നിങ്ങളിൽ നിന്ന് കേൾക്കാൻ ഞങ്ങൾ ആഗ്രഹിക്കുന്നു.',
        contactCta: 'സപ്പോർട്ടുമായി ബന്ധപ്പെടുക',
        footerNote: '© BillGST. ഇന്ത്യയിലുടനീളമുള്ള ചെറുകിട ബിസിനസുകളെ ശാക്തീകരിക്കുന്നു.',
    },
    pa: {
        brandTagline: 'ਪ੍ਰੋਫੈਸ਼ਨਲ ਬਿਲਿੰਗ',
        navHome: 'ਹੋਮ',
        navDashboard: 'ਡੈਸ਼ਬੋਰਡ',
        navPrivacy: 'ਪ੍ਰਾਈਵੇਸੀ ਪਾਲਿਸੀ',
        selectLanguage: 'ਭਾਸ਼ਾ ਚੁਣੋ',
        heroBadge: 'ਭਾਰਤੀ ਕਾਰੋਬਾਰਾਂ ਲਈ ਬਣਿਆ',
        heroTitle: 'ਅਸੀਂ ਹਾਂ BillGST',
        heroSubtitle: 'ਭਾਰਤੀ ਛੋਟੇ ਕਾਰੋਬਾਰਾਂ ਨੂੰ ਮੁਫ਼ਤ ਅਤੇ ਪ੍ਰੋਫੈਸ਼ਨਲ ਬਿਲਿੰਗ ਹੱਲਾਂ ਨਾਲ ਸਸ਼ਕਤ ਬਣਾਉਣਾ।',
        missionTitle: 'ਸਾਡਾ ਮਿਸ਼ਨ',
        missionBeforeFree:
            'BillGST ਵਿੱਚ ਸਾਡਾ ਮੰਨਣਾ ਹੈ ਕਿ ਪ੍ਰੋਫੈਸ਼ਨਲ ਬਿਲਿੰਗ ਕੋਈ ਐਸ਼ੋ-ਆਰਾਮ ਦੀ ਚੀਜ਼ ਨਹੀਂ ਹੋਣੀ ਚਾਹੀਦੀ। ਸਾਡਾ ਮਿਸ਼ਨ ਪੂਰੇ ਭਾਰਤ ਦੇ ਛੋਟੇ ਕਾਰੋਬਾਰੀਆਂ ਨੂੰ ਉਨ੍ਹਾਂ ਦੇ ਇਨਵੌਇਸ, ਸਟਾਕ ਅਤੇ ਗਾਹਕਾਂ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰਨ ਲਈ ਇੱਕ ',
        missionFreeHighlight: 'ਪੂਰੀ ਤਰ੍ਹਾਂ ਮੁਫ਼ਤ',
        missionAfterFree:
            ', ਵਰਤਣ ਵਿੱਚ ਆਸਾਨ ਅਤੇ ਸ਼ਕਤੀਸ਼ਾਲੀ ਟੂਲ ਪ੍ਰਦਾਨ ਕਰਨਾ ਹੈ। ਅਸੀਂ ਚਾਹੁੰਦੇ ਹਾਂ ਕਿ ਤੁਸੀਂ ਕਾਗਜ਼ੀ ਕਾਰਵਾਈ ਦੀ ਬਜਾਏ ਆਪਣੇ ਕਾਰੋਬਾਰ ਨੂੰ ਵਧਾਉਣ ਉੱਤੇ ਧਿਆਨ ਦਿਓ।',
        feat1Title: 'ਸਰਲਤਾ ਪਹਿਲਾਂ',
        feat1Desc: 'ਹਰ ਕਿਸੇ ਲਈ ਤਿਆਰ ਕੀਤਾ ਗਿਆ। ਪ੍ਰੋਫੈਸ਼ਨਲ ਬਿੱਲ ਬਣਾਉਣ ਲਈ ਅਕਾਊਂਟਿੰਗ ਦੇ ਗਿਆਨ ਦੀ ਲੋੜ ਨਹੀਂ।',
        feat2Title: 'ਭਾਰਤ ਲਈ ਬਣਿਆ',
        feat2Desc: 'ਖਾਸ ਤੌਰ ਤੇ ਭਾਰਤੀ GST ਮਿਆਰਾਂ ਮੁਤਾਬਕ ਬਣਾਇਆ ਗਿਆ, ਜੋ ਪੂਰੀ ਪਾਲਣਾ ਅਤੇ ਮਨ ਦੀ ਸ਼ਾਂਤੀ ਦਿੰਦਾ ਹੈ।',
        feat3Title: 'ਹਮੇਸ਼ਾ ਮੁਫ਼ਤ',
        feat3Desc: 'ਮੁੱਖ ਸਹੂਲਤਾਂ ਹਮੇਸ਼ਾ ਮੁਫ਼ਤ ਹਨ ਅਤੇ ਰਹਿਣਗੀਆਂ। ਜ਼ਰੂਰੀ ਬਿਲਿੰਗ ਲਈ ਕੋਈ ਲੁਕਵਾਂ ਚਾਰਜ ਨਹੀਂ।',
        founderHeading: 'ਸੰਸਥਾਪਕ ਨੂੰ ਮਿਲੋ',
        founderName: 'ਘਣਸ਼ਿਆਮ ਪਾਲੀਵਾਲ',
        founderQuote:
            '"ਮੈਂ ਇੱਕ ਸਾਦੇ ਸੁਪਨੇ ਨਾਲ BillGST ਦੀ ਸ਼ੁਰੂਆਤ ਕੀਤੀ: ਤਕਨਾਲੋਜੀ ਨੂੰ ਦੂਰੀਆਂ ਘਟਾਉਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ, ਵਧਾਉਣੀਆਂ ਨਹੀਂ। ਛੋਟੇ ਦੁਕਾਨਦਾਰਾਂ ਨੂੰ ਗੁੰਝਲਦਾਰ ਅਤੇ ਮਹਿੰਗੇ ਸਾਫਟਵੇਅਰ ਨਾਲ ਜੂਝਦੇ ਦੇਖ ਕੇ, ਮੈਂ ਕੁਝ ਅਜਿਹਾ ਬਣਾਉਣਾ ਚਾਹੁੰਦਾ ਸੀ ਜੋ ਕਾਗਜ਼ ਤੇ ਬਿੱਲ ਲਿਖਣ ਜਿੰਨਾ ਆਸਾਨ ਹੋਵੇ, ਪਰ ਆਧੁਨਿਕ ਕਲਾਉਡ ਤਕਨੀਕ ਦੀ ਤਾਕਤ ਨਾਲ। BillGST ਡਿਜੀਟਲ ਇੰਡੀਆ ਲਈ ਮੇਰਾ ਯੋਗਦਾਨ ਹੈ।"',
        linkedinLabel: 'ਲਿੰਕਡਇਨ',
        twitterLabel: 'ਟਵਿੱਟਰ',
        contactTitle: 'ਕੋਈ ਸਵਾਲ ਹੈ?',
        contactSubtitle: 'ਅਸੀਂ ਤੁਹਾਡੇ ਤੋਂ ਸੁਣਨਾ ਪਸੰਦ ਕਰਾਂਗੇ — ਭਾਵੇਂ ਫੀਡਬੈਕ ਹੋਵੇ, ਮਦਦ ਹੋਵੇ ਜਾਂ ਸਿਰਫ਼ ਹੈਲੋ।',
        contactCta: 'ਸਪੋਰਟ ਨਾਲ ਸੰਪਰਕ ਕਰੋ',
        footerNote: '© BillGST. ਪੂਰੇ ਭਾਰਤ ਵਿੱਚ ਛੋਟੇ ਕਾਰੋਬਾਰਾਂ ਨੂੰ ਸਸ਼ਕਤ ਬਣਾਉਂਦੇ ਹੋਏ।',
    },
};

export default function AboutPage() {
    const rawLang = useStore((state: any) => state.settings?.language || 'en');
    const updateSettings = useStore((state: any) => state.updateSettings);
    const lang: LangCode = rawLang in ABOUT_I18N ? (rawLang as LangCode) : 'en';
    const t = ABOUT_I18N[lang];

    const handleLanguageChange = (newLang: string) => {
        if (newLang in ABOUT_I18N && typeof updateSettings === 'function') {
            updateSettings({ language: newLang });
        }
    };

    return (
        <div className="min-h-screen w-full overflow-x-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50/50 text-slate-800 flex flex-col">
            {/* Responsive Sticky Header */}
            <header
                className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm"
                style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
            >
                <div className="w-full max-w-[1024px] mx-auto px-4 lg:px-[40px] h-16 flex items-center justify-between gap-2 sm:gap-4" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
                    {/* Left: Logo + Brand */}
                    <Link
                        href="/"
                        className="flex items-center gap-2.5 min-w-0 shrink-0 group focus:outline-none"
                    >
                        <img
                            src="/logo-full.jpg"
                            alt="BillGST Logo"
                            className="h-9 sm:h-10 w-auto object-contain rounded-lg"
                        />
                        <div className="flex flex-col leading-tight min-w-0">
                            <span className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 truncate">
                                BillGST
                            </span>
                            <span className="text-[10px] font-semibold text-indigo-600 hidden sm:block truncate">
                                {t.brandTagline}
                            </span>
                        </div>
                    </Link>

                    {/* Right: Navigation + Language Select */}
                    <nav className="flex items-center gap-2 sm:gap-3 shrink-0">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-colors whitespace-nowrap"
                        >
                            <FaArrowLeft className="w-3 h-3 sm:hidden" />
                            <span>{t.navHome}</span>
                        </Link>
                        <Link
                            href="/dashboard"
                            className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-colors whitespace-nowrap"
                        >
                            {t.navDashboard}
                        </Link>
                        <select
                            aria-label={t.selectLanguage}
                            value={lang}
                            onChange={(e) => handleLanguageChange(e.target.value)}
                            className="h-9 max-w-[120px] sm:max-w-[148px] rounded-xl border border-slate-200 bg-slate-50 hover:bg-white px-2 sm:px-3 text-xs sm:text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all cursor-pointer truncate"
                        >
                            {LANGUAGE_OPTIONS.map((opt) => (
                                <option key={opt.code} value={opt.code}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                    </nav>
                </div>
            </header>

            {/* Main Content Container */}
            <main className="flex-1 w-full max-w-[1024px] mx-auto p-4 sm:p-6 lg:px-[40px] lg:py-[32px]" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
                <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl shadow-indigo-950/5 overflow-hidden border border-slate-200/80">
                    {/* Hero Banner */}
                    <section className="relative px-5 py-10 sm:px-10 sm:py-14 bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 text-center">
                        <div className="max-w-2xl mx-auto">
                            <span className="inline-block px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-indigo-50 text-xs sm:text-sm font-semibold tracking-wide mb-4">
                                {t.heroBadge}
                            </span>
                            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white drop-shadow-sm">
                                {t.heroTitle}
                            </h1>
                            <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-indigo-100 font-medium leading-relaxed">
                                {t.heroSubtitle}
                            </p>
                        </div>
                    </section>

                    {/* Body Sections */}
                    <div className="p-4 sm:p-8 lg:p-10 space-y-10 sm:space-y-12">
                        {/* Mission Section */}
                        <section className="text-center max-w-3xl mx-auto pt-2">
                            <h2 className="text-xl sm:text-3xl font-bold text-slate-900 mb-4 sm:mb-5">
                                {t.missionTitle}
                            </h2>
                            <p className="text-sm sm:text-lg text-slate-600 leading-relaxed">
                                {t.missionBeforeFree}
                                <span className="font-bold text-indigo-600">{t.missionFreeHighlight}</span>
                                {t.missionAfterFree}
                            </p>
                        </section>

                        {/* Features Grid */}
                        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                            <div className="p-5 sm:p-7 bg-blue-50/80 rounded-2xl border border-blue-100 flex flex-col items-center text-center">
                                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4 sm:mb-5 text-xl sm:text-2xl shadow-sm shrink-0">
                                    <FaRocket />
                                </div>
                                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 sm:mb-3">
                                    {t.feat1Title}
                                </h3>
                                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                                    {t.feat1Desc}
                                </p>
                            </div>

                            <div className="p-5 sm:p-7 bg-green-50/80 rounded-2xl border border-green-100 flex flex-col items-center text-center">
                                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4 sm:mb-5 text-xl sm:text-2xl shadow-sm shrink-0">
                                    <FaFlag />
                                </div>
                                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 sm:mb-3">
                                    {t.feat2Title}
                                </h3>
                                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                                    {t.feat2Desc}
                                </p>
                            </div>

                            <div className="p-5 sm:p-7 bg-purple-50/80 rounded-2xl border border-purple-100 flex flex-col items-center text-center sm:col-span-2 lg:col-span-1">
                                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-4 sm:mb-5 text-xl sm:text-2xl shadow-sm shrink-0">
                                    <FaGem />
                                </div>
                                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 sm:mb-3">
                                    {t.feat3Title}
                                </h3>
                                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                                    {t.feat3Desc}
                                </p>
                            </div>
                        </section>

                        {/* Founder Section */}
                        <section className="bg-slate-50 rounded-2xl p-5 sm:p-8 border border-slate-200/80">
                            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8">
                                <div className="w-24 h-24 sm:w-28 sm:h-28 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 text-2xl sm:text-3xl font-bold shrink-0 border-4 border-white shadow-md">
                                    GP
                                </div>
                                <div className="text-center md:text-left flex-1 min-w-0">
                                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                                        {t.founderHeading}
                                    </h2>
                                    <h3 className="text-base sm:text-xl text-indigo-600 font-semibold mt-1 mb-3 sm:mb-4">
                                        {t.founderName}
                                    </h3>
                                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5">
                                        {t.founderQuote}
                                    </p>
                                    <div className="flex flex-wrap justify-center md:justify-start gap-5">
                                        <Link
                                            href="#"
                                            className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
                                        >
                                            {t.linkedinLabel}
                                        </Link>
                                        <Link
                                            href="#"
                                            className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
                                        >
                                            {t.twitterLabel}
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Contact CTA */}
                        <section className="text-center pt-6 sm:pt-8 border-t border-slate-100">
                            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                                {t.contactTitle}
                            </h2>
                            <p className="text-sm sm:text-base text-slate-600 mb-6 sm:mb-7 max-w-xl mx-auto">
                                {t.contactSubtitle}
                            </p>
                            <a
                                href="mailto:billgstapp@gmail.com"
                                className="inline-flex items-center justify-center gap-2.5 px-7 py-3 sm:px-9 sm:py-3.5 text-sm sm:text-base font-semibold rounded-full text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-600/20 hover:shadow-xl hover:-translate-y-0.5 transition-all"
                            >
                                <FaEnvelope className="w-4 h-4" />
                                <span>{t.contactCta}</span>
                            </a>
                        </section>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="w-full max-w-[1024px] mx-auto px-4 pb-8 pt-2 lg:px-[40px] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-500" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
                <p className="text-center sm:text-left">{t.footerNote}</p>
                <div className="flex items-center gap-4 shrink-0">
                    <Link href="/privacy" className="hover:text-indigo-600 transition-colors">
                        {t.navPrivacy}
                    </Link>
                    <Link href="/" className="hover:text-indigo-600 transition-colors">
                        {t.navHome}
                    </Link>
                </div>
            </footer>
        </div>
    );
}
