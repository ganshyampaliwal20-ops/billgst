'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '@/lib/store';

type LangCode = 'en' | 'hi' | 'gu' | 'mr' | 'ta' | 'te' | 'bn' | 'kn' | 'ml' | 'pa';

interface LabeledItem {
    label: string;
    text: string;
}

interface PrivacyContent {
    brandTagline: string;
    navHome: string;
    navAbout: string;
    navLogin: string;
    languageAria: string;
    pageTitle: string;
    lastUpdatedLabel: string;
    lastUpdatedDate: string;
    intro: string;
    s1Title: string;
    s1_1Title: string;
    s1_1Items: LabeledItem[];
    s1_2Title: string;
    s1_2Items: LabeledItem[];
    s2Title: string;
    s2Intro: string;
    s2Items: string[];
    s3Title: string;
    s3Intro: string;
    s3Items: LabeledItem[];
    s4Title: string;
    s4Intro: string;
    s4Items: LabeledItem[];
    s5Title: string;
    s5Intro: string;
    s5Items: LabeledItem[];
    s6Title: string;
    s6Intro: string;
    s6Items: LabeledItem[];
    s6Outro: string;
    s7Title: string;
    s7Intro: string;
    s7Items: string[];
    s7Outro: string;
    s8Title: string;
    s8Body: string;
    s9Title: string;
    s9Intro: string;
    s9Items: LabeledItem[];
    s10Title: string;
    s10Body: string;
    s11Title: string;
    s11Intro: string;
    s11Items: string[];
    s11Outro: string;
    s12Title: string;
    s12Intro: string;
    supportName: string;
    emailLabel: string;
    websiteLabel: string;
    addressLabel: string;
    addressValue: string;
    s13Title: string;
    s13Body: string;
    mattersTitle: string;
    mattersBody: string;
    copyright: string;
}

const LANGUAGE_OPTIONS: { code: LangCode; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिंदी' },
    { code: 'gu', label: 'ગુજરાતી' },
    { code: 'mr', label: 'मराठी' },
    { code: 'ta', label: 'தமிழ்' },
    { code: 'te', label: 'తెలుగు' },
    { code: 'bn', label: 'বাংলা' },
    { code: 'kn', label: 'ಕನ್ನಡ' },
    { code: 'ml', label: 'മലയാളം' },
    { code: 'pa', label: 'ਪੰਜਾਬੀ' },
];

const PRIVACY_I18N: Record<LangCode, PrivacyContent> = {
    en: {
        brandTagline: 'Professional Billing',
        navHome: 'Home',
        navAbout: 'About',
        navLogin: 'Login',
        languageAria: 'Select Language',
        pageTitle: 'Privacy Policy',
        lastUpdatedLabel: 'Last Updated:',
        lastUpdatedDate: 'January 11, 2026',
        intro: 'Welcome to BillGST ("we," "our," or "us"). We are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our GST billing and inventory management software.',
        s1Title: '1. Information We Collect',
        s1_1Title: '1.1 Information You Provide',
        s1_1Items: [
            { label: 'Account Information:', text: 'Name, email address, phone number, and business details when you register' },
            { label: 'Business Data:', text: 'GST number, business name, address, and other business-related information' },
            { label: 'Transaction Data:', text: 'Invoice details, customer information, product/service information, and payment records' },
            { label: 'Store Configuration:', text: 'UPI details, bank information, and business settings' },
        ],
        s1_2Title: '1.2 Automatically Collected Information',
        s1_2Items: [
            { label: 'Usage Data:', text: 'Information about how you use our application' },
            { label: 'Device Information:', text: 'Device type, operating system, browser type, and IP address' },
            { label: 'Cookies and Similar Technologies:', text: 'To enhance user experience and analyze usage patterns' },
        ],
        s2Title: '2. How We Use Your Information',
        s2Intro: 'We use the collected information for:',
        s2Items: [
            'Providing and maintaining our billing and inventory management services',
            'Processing transactions and generating invoices',
            'Sending important notifications about your account and transactions',
            "Improving and optimizing our application's functionality",
            'Providing customer support and responding to your inquiries',
            'Ensuring compliance with GST regulations and tax laws',
            'Detecting and preventing fraud or unauthorized access',
            'Analyzing usage patterns to enhance user experience',
        ],
        s3Title: '3. Data Storage and Security',
        s3Intro: 'We implement industry-standard security measures to protect your data:',
        s3Items: [
            { label: 'Local Storage:', text: 'Your business data is primarily stored locally on your device for offline access' },
            { label: 'Cloud Backup:', text: 'Optional cloud synchronization for data backup and multi-device access' },
            { label: 'Encryption:', text: 'Data transmission is encrypted using secure protocols (HTTPS/SSL)' },
            { label: 'Authentication:', text: 'Secure login systems to prevent unauthorized access' },
            { label: 'Regular Updates:', text: 'We regularly update our security measures to address emerging threats' },
        ],
        s4Title: '4. Data Sharing and Disclosure',
        s4Intro: 'We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:',
        s4Items: [
            { label: 'With Your Consent:', text: 'When you explicitly authorize us to share specific information' },
            { label: 'Service Providers:', text: 'With trusted third-party service providers who assist in operating our application (e.g., hosting services, email delivery)' },
            { label: 'Legal Compliance:', text: 'When required by law, court order, or governmental regulations' },
            { label: 'Business Transfers:', text: 'In connection with any merger, acquisition, or sale of assets' },
            { label: 'Protection of Rights:', text: 'To protect our rights, property, or safety, or that of our users' },
        ],
        s5Title: '5. Your Data Rights',
        s5Intro: 'You have the following rights regarding your data:',
        s5Items: [
            { label: 'Access:', text: 'Request access to your personal data' },
            { label: 'Correction:', text: 'Request correction of inaccurate or incomplete data' },
            { label: 'Deletion:', text: 'Request deletion of your personal data (subject to legal retention requirements)' },
            { label: 'Export:', text: 'Export your business data in a portable format' },
            { label: 'Opt-out:', text: 'Unsubscribe from marketing communications' },
            { label: 'Data Portability:', text: 'Transfer your data to another service provider' },
        ],
        s6Title: '6. Cookies and Tracking',
        s6Intro: 'We use cookies and similar tracking technologies to enhance your experience. These include:',
        s6Items: [
            { label: 'Essential Cookies:', text: 'Required for basic functionality and authentication' },
            { label: 'Preference Cookies:', text: 'Remember your settings and preferences' },
            { label: 'Analytics Cookies:', text: 'Help us understand how users interact with our application' },
        ],
        s6Outro: 'You can control cookie preferences through your browser settings, but disabling certain cookies may limit functionality.',
        s7Title: '7. Third-Party Services',
        s7Intro: 'Our application may integrate with third-party services for enhanced functionality:',
        s7Items: [
            'Payment gateways for UPI and other payment processing',
            'Email services for sending invoices and notifications',
            'WhatsApp Business API for customer communication',
            'Analytics services to improve our application',
        ],
        s7Outro: 'These third parties have their own privacy policies, and we recommend reviewing them.',
        s8Title: "8. Children's Privacy",
        s8Body: 'BillGST is designed for business use and is not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have collected data from a child, we will take steps to delete such information.',
        s9Title: '9. Data Retention',
        s9Intro: 'We retain your data for as long as necessary to provide our services and comply with legal obligations:',
        s9Items: [
            { label: 'Active Accounts:', text: 'Data is retained while your account is active' },
            { label: 'Tax Compliance:', text: 'Transaction records may be retained for up to 7 years as required by Indian tax laws' },
            { label: 'Deleted Accounts:', text: 'Upon account deletion, we remove personal data within 90 days, except where legal retention is required' },
        ],
        s10Title: '10. International Data Transfers',
        s10Body: 'Your data is primarily stored within India. If data is transferred internationally, we ensure appropriate safeguards are in place to protect your information in accordance with Indian data protection laws.',
        s11Title: '11. Updates to This Policy',
        s11Intro: 'We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of significant changes through:',
        s11Items: [
            'In-app notifications',
            'Email notifications to registered users',
            'Updates on our website with the "Last Updated" date',
        ],
        s11Outro: 'Continued use of BillGST after changes constitutes acceptance of the updated policy.',
        s12Title: '12. Contact Us',
        s12Intro: 'If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:',
        supportName: 'BillGST Support',
        emailLabel: 'Email:',
        websiteLabel: 'Website:',
        addressLabel: 'Address:',
        addressValue: 'India',
        s13Title: '13. Consent',
        s13Body: 'By using BillGST, you consent to the collection, use, and processing of your information as described in this Privacy Policy. If you do not agree with this policy, please discontinue use of our application.',
        mattersTitle: 'Your Privacy Matters',
        mattersBody: "We are committed to transparency and protecting your privacy. This policy is designed to help you understand how we handle your data responsibly. If you have any questions or need clarification on any aspect of this policy, we're here to help.",
        copyright: '© 2026 BillGST. All rights reserved.',
    },
    hi: {
        brandTagline: 'प्रोफेशनल बिलिंग',
        navHome: 'होम',
        navAbout: 'हमारे बारे में',
        navLogin: 'लॉगिन',
        languageAria: 'भाषा चुनें',
        pageTitle: 'गोपनीयता नीति (Privacy Policy)',
        lastUpdatedLabel: 'अंतिम अपडेट:',
        lastUpdatedDate: '11 जनवरी, 2026',
        intro: 'BillGST ("हम", "हमारा" या "हमें") में आपका स्वागत है। हम आपकी गोपनीयता की रक्षा करने और आपकी व्यक्तिगत जानकारी की सुरक्षा सुनिश्चित करने के लिए प्रतिबद्ध हैं। यह गोपनीयता नीति बताती है कि जब आप हमारे जीएसटी बिलिंग और इन्वेंटरी प्रबंधन सॉफ्टवेयर का उपयोग करते हैं, तो हम आपकी जानकारी को कैसे एकत्र, उपयोग, साझा और सुरक्षित करते हैं।',
        s1Title: '1. हम कौन-सी जानकारी एकत्र करते हैं',
        s1_1Title: '1.1 आपके द्वारा प्रदान की गई जानकारी',
        s1_1Items: [
            { label: 'खाता जानकारी:', text: 'रजिस्टर करते समय नाम, ईमेल पता, फोन नंबर और व्यवसाय का विवरण' },
            { label: 'व्यवसाय डेटा:', text: 'GST नंबर, व्यवसाय का नाम, पता और व्यवसाय से संबंधित अन्य जानकारी' },
            { label: 'लेन-देन डेटा:', text: 'इनवॉइस विवरण, ग्राहक की जानकारी, उत्पाद/सेवा विवरण और भुगतान रिकॉर्ड' },
            { label: 'स्टोर कॉन्फ़िगरेशन:', text: 'UPI विवरण, बैंक जानकारी और व्यवसाय सेटिंग्स' },
        ],
        s1_2Title: '1.2 स्वचालित रूप से एकत्र की गई जानकारी',
        s1_2Items: [
            { label: 'उपयोग डेटा:', text: 'आप हमारे एप्लिकेशन का उपयोग कैसे करते हैं, इसकी जानकारी' },
            { label: 'डिवाइस जानकारी:', text: 'डिवाइस का प्रकार, ऑपरेटिंग सिस्टम, ब्राउज़र प्रकार और IP पता' },
            { label: 'कुकीज़ और समान तकनीकें:', text: 'उपयोगकर्ता अनुभव को बेहतर बनाने और उपयोग पैटर्न का विश्लेषण करने के लिए' },
        ],
        s2Title: '2. हम आपकी जानकारी का उपयोग कैसे करते हैं',
        s2Intro: 'हम एकत्र की गई जानकारी का उपयोग निम्न के लिए करते हैं:',
        s2Items: [
            'हमारी बिलिंग और इन्वेंटरी प्रबंधन सेवाएं प्रदान करने और बनाए रखने के लिए',
            'लेन-देन प्रोसेस करने और इनवॉइस बनाने के लिए',
            'आपके खाते और लेन-देन से जुड़ी महत्वपूर्ण सूचनाएं भेजने के लिए',
            'हमारे एप्लिकेशन की कार्यक्षमता को बेहतर और अनुकूलित करने के लिए',
            'ग्राहक सहायता प्रदान करने और आपके प्रश्नों का उत्तर देने के लिए',
            'GST नियमों और कर कानूनों का अनुपालन सुनिश्चित करने के लिए',
            'धोखाधड़ी या अनधिकृत पहुंच का पता लगाने और उसे रोकने के लिए',
            'उपयोगकर्ता अनुभव बढ़ाने हेतु उपयोग पैटर्न का विश्लेषण करने के लिए',
        ],
        s3Title: '3. डेटा भंडारण और सुरक्षा',
        s3Intro: 'हम आपके डेटा की सुरक्षा के लिए उद्योग-मानक सुरक्षा उपाय लागू करते हैं:',
        s3Items: [
            { label: 'लोकल स्टोरेज:', text: 'ऑफलाइन एक्सेस के लिए आपका व्यावसायिक डेटा मुख्य रूप से आपके डिवाइस पर स्थानीय रूप से संग्रहीत होता है' },
            { label: 'क्लाउड बैकअप:', text: 'डेटा बैकअप और मल्टी-डिवाइस एक्सेस के लिए वैकल्पिक क्लाउड सिंक्रोनाइज़ेशन' },
            { label: 'एन्क्रिप्शन:', text: 'डेटा ट्रांसमिशन सुरक्षित प्रोटोकॉल (HTTPS/SSL) का उपयोग करके एन्क्रिप्ट किया जाता है' },
            { label: 'प्रमाणीकरण:', text: 'अनधिकृत पहुंच रोकने के लिए सुरक्षित लॉगिन सिस्टम' },
            { label: 'नियमित अपडेट:', text: 'उभरते खतरों से निपटने के लिए हम नियमित रूप से अपने सुरक्षा उपाय अपडेट करते हैं' },
        ],
        s4Title: '4. डेटा साझाकरण और प्रकटीकरण',
        s4Intro: 'हम आपकी व्यक्तिगत जानकारी तीसरे पक्ष को बेचते, व्यापार करते या किराए पर नहीं देते हैं। हम आपकी जानकारी केवल निम्न परिस्थितियों में साझा कर सकते हैं:',
        s4Items: [
            { label: 'आपकी सहमति से:', text: 'जब आप स्पष्ट रूप से हमें विशिष्ट जानकारी साझा करने के लिए अधिकृत करते हैं' },
            { label: 'सेवा प्रदाता:', text: 'विश्वसनीय तृतीय-पक्ष सेवा प्रदाताओं के साथ जो हमारे ऐप के संचालन में सहायता करते हैं (जैसे होस्टिंग, ईमेल डिलीवरी)' },
            { label: 'कानूनी अनुपालन:', text: 'जब कानून, न्यायालय के आदेश या सरकारी नियमों द्वारा आवश्यक हो' },
            { label: 'व्यापार हस्तांतरण:', text: 'किसी विलय, अधिग्रहण या संपत्ति की बिक्री के संदर्भ में' },
            { label: 'अधिकारों की सुरक्षा:', text: 'हमारे या हमारे उपयोगकर्ताओं के अधिकारों, संपत्ति या सुरक्षा की रक्षा के लिए' },
        ],
        s5Title: '5. आपके डेटा अधिकार',
        s5Intro: 'आपके डेटा के संबंध में आपके पास निम्नलिखित अधिकार हैं:',
        s5Items: [
            { label: 'पहुंच (Access):', text: 'अपने व्यक्तिगत डेटा तक पहुंच का अनुरोध करें' },
            { label: 'सुधार (Correction):', text: 'गलत या अधूरे डेटा में सुधार का अनुरोध करें' },
            { label: 'हटाना (Deletion):', text: 'अपने व्यक्तिगत डेटा को हटाने का अनुरोध करें (कानूनी प्रतिधारण आवश्यकताओं के अधीन)' },
            { label: 'निर्यात (Export):', text: 'अपने व्यावसायिक डेटा को पोर्टेबल फ़ॉर्मेट में एक्सपोर्ट करें' },
            { label: 'ऑप्ट-आउट:', text: 'मार्केटिंग संदेशों से सदस्यता समाप्त करें' },
            { label: 'डेटा पोर्टेबिलिटी:', text: 'अपना डेटा किसी अन्य सेवा प्रदाता को स्थानांतरित करें' },
        ],
        s6Title: '6. कुकीज़ और ट्रैकिंग',
        s6Intro: 'हम आपके अनुभव को बेहतर बनाने के लिए कुकीज़ और समान ट्रैकिंग तकनीकों का उपयोग करते हैं, जिनमें शामिल हैं:',
        s6Items: [
            { label: 'आवश्यक कुकीज़:', text: 'बुनियादी कार्यक्षमता और प्रमाणीकरण के लिए आवश्यक' },
            { label: 'प्राथमिकता कुकीज़:', text: 'आपकी सेटिंग्स और प्राथमिकताओं को याद रखती हैं' },
            { label: 'विश्लेषण कुकीज़:', text: 'यह समझने में मदद करती हैं कि उपयोगकर्ता हमारे ऐप के साथ कैसे इंटरैक्ट करते हैं' },
        ],
        s6Outro: 'आप अपनी ब्राउज़र सेटिंग्स के माध्यम से कुकी प्राथमिकताओं को नियंत्रित कर सकते हैं, लेकिन कुछ कुकीज़ को अक्षम करने से कार्यक्षमता सीमित हो सकती है।',
        s7Title: '7. तृतीय-पक्ष सेवाएं',
        s7Intro: 'बेहतर कार्यक्षमता के लिए हमारा एप्लिकेशन तृतीय-पक्ष सेवाओं के साथ एकीकृत हो सकता है:',
        s7Items: [
            'UPI और अन्य भुगतान प्रोसेसिंग के लिए पेमेंट गेटवे',
            'इनवॉइस और सूचनाएं भेजने के लिए ईमेल सेवाएं',
            'ग्राहक संवाद के लिए WhatsApp Business API',
            'हमारे एप्लिकेशन को बेहतर बनाने के लिए एनालिटिक्स सेवाएं',
        ],
        s7Outro: 'इन तृतीय पक्षों की अपनी गोपनीयता नीतियां हैं, और हम उन्हें पढ़ने की सलाह देते हैं।',
        s8Title: '8. बच्चों की गोपनीयता',
        s8Body: 'BillGST व्यावसायिक उपयोग के लिए बनाया गया है और 18 वर्ष से कम उम्र के व्यक्तियों के लिए नहीं है। हम जानबूझकर बच्चों से व्यक्तिगत जानकारी एकत्र नहीं करते हैं। यदि हमें पता चलता है कि हमने किसी बच्चे से डेटा एकत्र किया है, तो हम उस जानकारी को हटाने के कदम उठाएंगे।',
        s9Title: '9. डेटा प्रतिधारण',
        s9Intro: 'हम आपकी सेवाएं प्रदान करने और कानूनी दायित्वों का पालन करने के लिए आवश्यक समय तक आपका डेटा रखते हैं:',
        s9Items: [
            { label: 'सक्रिय खाते:', text: 'जब तक आपका खाता सक्रिय है, डेटा सुरक्षित रखा जाता है' },
            { label: 'कर अनुपालन:', text: 'भारतीय कर कानूनों के अनुसार लेन-देन रिकॉर्ड 7 वर्षों तक रखे जा सकते हैं' },
            { label: 'हटाए गए खाते:', text: 'खाता हटाने के 90 दिनों के भीतर हम व्यक्तिगत डेटा हटा देते हैं, सिवाय इसके कि कानूनी रूप से रखना आवश्यक हो' },
        ],
        s10Title: '10. अंतर्राष्ट्रीय डेटा स्थानांतरण',
        s10Body: 'आपका डेटा मुख्य रूप से भारत के भीतर संग्रहीत होता है। यदि डेटा को अंतर्राष्ट्रीय स्तर पर स्थानांतरित किया जाता है, तो हम भारतीय डेटा सुरक्षा कानूनों के अनुसार आपकी जानकारी की सुरक्षा सुनिश्चित करते हैं।',
        s11Title: '11. इस नीति में अपडेट',
        s11Intro: 'हम अपनी प्रथाओं या कानूनी आवश्यकताओं में बदलाव को दर्शाने के लिए समय-समय पर इस गोपनीयता नीति को अपडेट कर सकते हैं। हम महत्वपूर्ण बदलावों की सूचना निम्न माध्यमों से देंगे:',
        s11Items: [
            'इन-ऐप सूचनाएं',
            'पंजीकृत उपयोगकर्ताओं को ईमेल सूचनाएं',
            '"अंतिम अपडेट" तिथि के साथ हमारी वेबसाइट पर अपडेट',
        ],
        s11Outro: 'बदलावों के बाद BillGST का निरंतर उपयोग अद्यतन नीति की स्वीकृति माना जाएगा।',
        s12Title: '12. हमसे संपर्क करें',
        s12Intro: 'यदि इस गोपनीयता नीति या हमारे डेटा तरीकों के बारे में आपके कोई प्रश्न, चिंताएं या अनुरोध हैं, तो कृपया हमसे संपर्क करें:',
        supportName: 'BillGST सहायता',
        emailLabel: 'ईमेल:',
        websiteLabel: 'वेबसाइट:',
        addressLabel: 'पता:',
        addressValue: 'भारत',
        s13Title: '13. सहमति',
        s13Body: 'BillGST का उपयोग करके, आप इस गोपनीयता नीति में वर्णित अनुसार अपनी जानकारी के संग्रह, उपयोग और प्रसंस्करण के लिए सहमति देते हैं। यदि आप इस नीति से सहमत नहीं हैं, तो कृपया हमारे एप्लिकेशन का उपयोग बंद कर दें।',
        mattersTitle: 'आपकी गोपनीयता मायने रखती है',
        mattersBody: 'हम पारदर्शिता और आपकी गोपनीयता की रक्षा के लिए प्रतिबद्ध हैं। यह नीति आपको यह समझने में मदद करने के लिए बनाई गई है कि हम आपके डेटा को जिम्मेदारी से कैसे संभालते हैं। यदि आपके कोई प्रश्न हैं, तो हम मदद के लिए हमेशा तैयार हैं।',
        copyright: '© 2026 BillGST. सर्वाधिकार सुरक्षित।',
    },
    gu: {
        brandTagline: 'પ્રોફેશનલ બિલિંગ',
        navHome: 'હોમ',
        navAbout: 'અમારા વિશે',
        navLogin: 'લોગિન',
        languageAria: 'ભાષા પસંદ કરો',
        pageTitle: 'ગોપનીયતા નીતિ (Privacy Policy)',
        lastUpdatedLabel: 'છેલ્લું અપડેટ:',
        lastUpdatedDate: '11 જાન્યુઆરી, 2026',
        intro: 'BillGST ("અમે", "અમારું" અથવા "અમને") માં તમારું સ્વાગત છે. અમે તમારી ગોપનીયતાનું રક્ષણ કરવા અને તમારી વ્યક્તિગત માહિતીની સુરક્ષા સુનિશ્ચિત કરવા માટે પ્રતિબદ્ધ છીએ. જ્યારે તમે અમારા GST બિલિંગ અને ઇન્વેન્ટરી મેનેજમેન્ટ સોફ્ટવેરનો ઉપયોગ કરો છો, ત્યારે અમે તમારી માહિતી કેવી રીતે એકત્રિત કરીએ છીએ, ઉપયોગ કરીએ છીએ અને સુરક્ષિત રાખીએ છીએ તે આ નીતિ સમજાવે છે.',
        s1Title: '1. અમે કઈ માહિતી એકત્રિત કરીએ છીએ',
        s1_1Title: '1.1 તમે આપેલી માહિતી',
        s1_1Items: [
            { label: 'એકાઉન્ટ માહિતી:', text: 'રજિસ્ટર કરતી વખતે નામ, ઇમેઇલ સરનામું, ફોન નંબર અને વ્યવસાયની વિગતો' },
            { label: 'વ્યવસાય ડેટા:', text: 'GST નંબર, વ્યવસાયનું નામ, સરનામું અને વ્યવસાય સંબંધિત અન્ય માહિતી' },
            { label: 'ટ્રાન્ઝેક્શન ડેટા:', text: 'ઇન્વોઇસ વિગતો, ગ્રાહકની માહિતી, ઉત્પાદન/સેવા માહિતી અને ચુકવણી રેકોર્ડ' },
            { label: 'સ્ટોર રૂપરેખાંકન:', text: 'UPI વિગતો, બેંક માહિતી અને વ્યવસાય સેટિંગ્સ' },
        ],
        s1_2Title: '1.2 આપમેળે એકત્રિત થતી માહિતી',
        s1_2Items: [
            { label: 'ઉપયોગ ડેટા:', text: 'તમે અમારી એપ્લિકેશનનો ઉપયોગ કેવી રીતે કરો છો તેની માહિતી' },
            { label: 'ડિવાઇસ માહિતી:', text: 'ડિવાઇસનો પ્રકાર, ઓપરેટિંગ સિસ્ટમ, બ્રાઉઝર પ્રકાર અને IP સરનામું' },
            { label: 'કૂકીઝ અને સમાન ટેક્નોલોજી:', text: 'વપરાશકર્તા અનુભવ સુધારવા અને ઉપયોગની રીતનું વિશ્લેષણ કરવા માટે' },
        ],
        s2Title: '2. અમે તમારી માહિતીનો ઉપયોગ કેવી રીતે કરીએ છીએ',
        s2Intro: 'અમે એકત્રિત કરેલી માહિતીનો ઉપયોગ નીચે મુજબ કરીએ છીએ:',
        s2Items: [
            'અમારી બિલિંગ અને ઇન્વેન્ટરી મેનેજમેન્ટ સેવાઓ પૂરી પાડવા અને જાળવવા',
            'વ્યવહારો પ્રોસેસ કરવા અને ઇન્વોઇસ બનાવવા',
            'તમારા એકાઉન્ટ અને વ્યવહારો વિશે મહત્વપૂર્ણ સૂચનાઓ મોકલવા',
            'અમારી એપ્લિકેશનની કાર્યક્ષમતા સુધારવા અને ઓપ્ટિમાઇઝ કરવા',
            'ગ્રાહક સપોર્ટ આપવા અને તમારા પ્રશ્નોના જવાબ આપવા',
            'GST નિયમો અને કર કાયદાઓનું પાલન સુનિશ્ચિત કરવા',
            'છેતરપિંડી અથવા અનધિકૃત પ્રવેશ અટકાવવા',
            'વપરાશકર્તા અનુભવ સુધારવા ઉપયોગના પેટર્નનું વિશ્લેષણ કરવા',
        ],
        s3Title: '3. ડેટા સ્ટોરેજ અને સુરક્ષા',
        s3Intro: 'તમારા ડેટાની સુરક્ષા માટે અમે ઉદ્યોગ-માનક સુરક્ષા પગલાં અપનાવીએ છીએ:',
        s3Items: [
            { label: 'લોકલ સ્ટોરેજ:', text: 'ઓફલાઇન એક્સેસ માટે તમારો વ્યવસાય ડેટા મુખ્યત્વે તમારા ડિવાઇસ પર સ્થાનિક રીતે સંગ્રહિત થાય છે' },
            { label: 'ક્લાઉડ બેકઅપ:', text: 'ડેટા બેકઅપ અને મલ્ટી-ડિવાઇસ એક્સેસ માટે વૈકલ્પિક ક્લાઉડ સિંક' },
            { label: 'એન્ક્રિપ્શન:', text: 'ડેટા ટ્રાન્સમિશન સુરક્ષિત પ્રોટોકોલ (HTTPS/SSL) દ્વારા એન્ક્રિપ્ટ થાય છે' },
            { label: 'પ્રમાણીકરણ:', text: 'અનધિકૃત પ્રવેશ રોકવા માટે સુરક્ષિત લોગિન સિસ્ટમ' },
            { label: 'નિયમિત અપડેટ્સ:', text: 'નવા જોખમો સામે રક્ષણ માટે અમે નિયમિતપણે સુરક્ષા અપડેટ કરીએ છીએ' },
        ],
        s4Title: '4. ડેટા શેરિંગ અને જાહેરાત',
        s4Intro: 'અમે તમારી વ્યક્તિગત માહિતી તૃતીય પક્ષોને વેચતા, વ્યાપાર કરતા કે ભાડે આપતા નથી. અમે નીચેના સંજોગોમાં જ માહિતી શેર કરી શકીએ છીએ:',
        s4Items: [
            { label: 'તમારી સંમતિથી:', text: 'જ્યારે તમે સ્પષ્ટપણે ચોક્કસ માહિતી શેર કરવાની મંજૂરી આપો છો' },
            { label: 'સેવા પ્રદાતાઓ:', text: 'અમારી એપ ચલાવવામાં મદદ કરતી વિશ્વસનીય તૃતીય-પક્ષ સેવાઓ સાથે (જેમ કે હોસ્ટિંગ, ઇમેઇલ)' },
            { label: 'કાનૂની પાલન:', text: 'જ્યારે કાયદા, કોર્ટના આદેશ અથવા સરકારી નિયમો દ્વારા જરૂરી હોય' },
            { label: 'વ્યવસાય ટ્રાન્સફર:', text: 'કોઈપણ મર્જર, એક્વિઝિશન અથવા સંપત્તિના વેચાણ સંબંધિત' },
            { label: 'અધિકારોનું રક્ષણ:', text: 'અમારા અથવા અમારા વપરાશકર્તાઓના અધિકારો, મિલકત અથવા સુરક્ષાના રક્ષણ માટે' },
        ],
        s5Title: '5. તમારા ડેટા અધિકારો',
        s5Intro: 'તમારા ડેટા અંગે તમારી પાસે નીચેના અધિકારો છે:',
        s5Items: [
            { label: 'એક્સેસ:', text: 'તમારા વ્યક્તિગત ડેટાની ઍક્સેસની વિનંતી કરો' },
            { label: 'સુધારો:', text: 'ખોટા અથવા અધૂરા ડેટામાં સુધારાની વિનંતી કરો' },
            { label: 'ડિલીશન:', text: 'તમારો વ્યક્તિગત ડેટા કાઢી નાખવાની વિનંતી કરો (કાનૂની જરૂરિયાતોને આધીન)' },
            { label: 'એક્સપોર્ટ:', text: 'તમારા વ્યવસાય ડેટાને પોર્ટેબલ ફોર્મેટમાં એક્સપોર્ટ કરો' },
            { label: 'ઓપ્ટ-આઉટ:', text: 'માર્કેટિંગ સંદેશાઓમાંથી અનસબ્સ્ક્રાઇબ કરો' },
            { label: 'ડેટા પોર્ટેબિલિટી:', text: 'તમારો ડેટા અન્ય સેવા પ્રદાતાને ટ્રાન્સફર કરો' },
        ],
        s6Title: '6. કૂકીઝ અને ટ્રેકિંગ',
        s6Intro: 'તમારો અનુભવ સુધારવા અમે કૂકીઝ અને સમાન ટેક્નોલોજીનો ઉપયોગ કરીએ છીએ:',
        s6Items: [
            { label: 'આવશ્યક કૂકીઝ:', text: 'મૂળભૂત કાર્યક્ષમતા અને લોગિન માટે જરૂરી' },
            { label: 'પસંદગી કૂકીઝ:', text: 'તમારી સેટિંગ્સ અને પસંદગીઓ યાદ રાખે છે' },
            { label: 'એનાલિટિક્સ કૂકીઝ:', text: 'વપરાશકર્તાઓ એપ સાથે કેવી રીતે ક્રિયાપ્રતિક્રિયા કરે છે તે સમજવામાં મદદ કરે છે' },
        ],
        s6Outro: 'તમે તમારા બ્રાઉઝર સેટિંગ્સ દ્વારા કૂકી પસંદગીઓ નિયંત્રિત કરી શકો છો, પરંતુ કેટલીક કૂકીઝ બંધ કરવાથી સુવિધાઓ મર્યાદિત થઈ શકે છે.',
        s7Title: '7. તૃતીય-પક્ષ સેવાઓ',
        s7Intro: 'વધુ સારી સુવિધા માટે અમારી એપ તૃતીય-પક્ષ સેવાઓ સાથે જોડાઈ શકે છે:',
        s7Items: [
            'UPI અને અન્ય ચુકવણી માટે પેમેન્ટ ગેટવે',
            'ઇન્વોઇસ અને સૂચનાઓ મોકલવા માટે ઇમેઇલ સેવાઓ',
            'ગ્રાહક સંવાદ માટે WhatsApp Business API',
            'એપ્લિકેશન સુધારવા માટે એનાલિટિક્સ સેવાઓ',
        ],
        s7Outro: 'આ તૃતીય પક્ષોની પોતાની ગોપનીયતા નીતિઓ છે, અને અમે તેને વાંચવાની ભલામણ કરીએ છીએ.',
        s8Title: '8. બાળકોની ગોપનીયતા',
        s8Body: 'BillGST વ્યવસાયિક ઉપયોગ માટે બનાવવામાં આવ્યું છે અને 18 વર્ષથી ઓછી ઉંમરના લોકો માટે નથી. અમે જાણીજોઈને બાળકો પાસેથી વ્યક્તિગત માહિતી એકત્રિત કરતા નથી.',
        s9Title: '9. ડેટા જાળવણી',
        s9Intro: 'સેવાઓ પૂરી પાડવા અને કાનૂની જવાબદારીઓ પૂર્ણ કરવા માટે જરૂરી સમય સુધી અમે તમારો ડેટા રાખીએ છીએ:',
        s9Items: [
            { label: 'સક્રિય એકાઉન્ટ્સ:', text: 'જ્યાં સુધી તમારું એકાઉન્ટ સક્રિય છે ત્યાં સુધી ડેટા સચવાય છે' },
            { label: 'કર પાલન:', text: 'ભારતીય કર કાયદા મુજબ ટ્રાન્ઝેક્શન રેકોર્ડ 7 વર્ષ સુધી રાખી શકાય છે' },
            { label: 'ડિલીટ કરેલા એકાઉન્ટ્સ:', text: 'એકાઉન્ટ ડિલીટ કર્યાના 90 દિવસમાં વ્યક્તિગત ડેટા દૂર કરવામાં આવે છે' },
        ],
        s10Title: '10. આંતરરાષ્ટ્રીય ડેટા ટ્રાન્સફર',
        s10Body: 'તમારો ડેટા મુખ્યત્વે ભારતમાં સંગ્રહિત થાય છે. જો ડેટા આંતરરાષ્ટ્રીય સ્તરે ટ્રાન્સફર થાય, તો ભારતીય ડેટા સુરક્ષા કાયદા અનુસાર યોગ્ય સુરક્ષા રાખવામાં આવે છે.',
        s11Title: '11. આ નીતિમાં અપડેટ્સ',
        s11Intro: 'અમે સમયાંતરે આ ગોપનીયતા નીતિ અપડેટ કરી શકીએ છીએ. મહત્વપૂર્ણ ફેરફારોની જાણ અમે નીચે મુજબ કરીશું:',
        s11Items: [
            'ઇન-એપ સૂચનાઓ',
            'રજિસ્ટર્ડ વપરાશકર્તાઓને ઇમેઇલ સૂચનાઓ',
            '"છેલ્લું અપડેટ" તારીખ સાથે અમારી વેબસાઇટ પર અપડેટ',
        ],
        s11Outro: 'ફેરફારો પછી BillGST નો સતત ઉપયોગ અપડેટ કરેલી નીતિની સ્વીકૃતિ ગણાશે.',
        s12Title: '12. અમારો સંપર્ક કરો',
        s12Intro: 'જો તમને આ ગોપનીયતા નીતિ વિશે કોઈ પ્રશ્નો અથવા વિનંતીઓ હોય, તો કૃપા કરીને સંપર્ક કરો:',
        supportName: 'BillGST સપોર્ટ',
        emailLabel: 'ઇમેઇલ:',
        websiteLabel: 'વેબસાઇટ:',
        addressLabel: 'સરનામું:',
        addressValue: 'ભારત',
        s13Title: '13. સંમતિ',
        s13Body: 'BillGST નો ઉપયોગ કરીને, તમે આ ગોપનીયતા નીતિમાં વર્ણવેલ મુજબ તમારી માહિતીના સંગ્રહ, ઉપયોગ અને પ્રોસેસિંગ માટે સંમતિ આપો છો.',
        mattersTitle: 'તમારી ગોપનીયતા મહત્વપૂર્ણ છે',
        mattersBody: 'અમે પારદર્શિતા અને તમારી ગોપનીયતાની સુરક્ષા માટે પ્રતિબદ્ધ છીએ. જો તમને કોઈ પ્રશ્ન હોય તો અમે મદદ કરવા હંમેશા તૈયાર છીએ.',
        copyright: '© 2026 BillGST. સર્વ હક્ક સ્વાધીન.',
    },
    mr: {
        brandTagline: 'व्यावसायिक बिलिंग',
        navHome: 'होम',
        navAbout: 'आमच्याबद्दल',
        navLogin: 'लॉगिन',
        languageAria: 'भाषा निवडा',
        pageTitle: 'गोपनीयता धोरण (Privacy Policy)',
        lastUpdatedLabel: 'अंतिम अद्यतन:',
        lastUpdatedDate: '११ जानेवारी २०२६',
        intro: 'BillGST ("आम्ही", "आमचे" किंवा "आम्हाला") मध्ये तुमचे स्वागत आहे. आम्ही तुमच्या गोपनीयतेचे संरक्षण करण्यासाठी आणि तुमच्या वैयक्तिक माहितीची सुरक्षितता सुनिश्चित करण्यासाठी कटिबद्ध आहोत. तुम्ही आमचे GST बिलिंग आणि इन्व्हेंटरी मॅनेजमेंट सॉफ्टवेअर वापरता तेव्हा आम्ही तुमची माहिती कशी गोळा करतो, वापरतो आणि सुरक्षित ठेवतो हे हे धोरण स्पष्ट करते.',
        s1Title: '1. आम्ही कोणती माहिती गोळा करतो',
        s1_1Title: '1.1 तुम्ही दिलेली माहिती',
        s1_1Items: [
            { label: 'खाते माहिती:', text: 'नोंदणी करताना नाव, ईमेल पत्ता, फोन नंबर आणि व्यवसायाचा तपशील' },
            { label: 'व्यवसाय डेटा:', text: 'GST क्रमांक, व्यवसायाचे नाव, पत्ता आणि व्यवसायाशी संबंधित इतर माहिती' },
            { label: 'व्यवहार डेटा:', text: 'इनव्हॉइस तपशील, ग्राहकाची माहिती, उत्पादन/सेवा माहिती आणि पेमेंट नोंदी' },
            { label: 'स्टोअर कॉन्फिगरेशन:', text: 'UPI तपशील, बँक माहिती आणि व्यवसाय सेटिंग्ज' },
        ],
        s1_2Title: '1.2 आपोआप गोळा केलेली माहिती',
        s1_2Items: [
            { label: 'वापर डेटा:', text: 'तुम्ही आमचे अॅप्लिकेशन कसे वापरता याची माहिती' },
            { label: 'डिव्हाइस माहिती:', text: 'डिव्हाइस प्रकार, ऑपरेटिंग सिस्टम, ब्राउझर प्रकार आणि IP पत्ता' },
            { label: 'कुकीज आणि तत्सम तंत्रज्ञान:', text: 'वापरकर्ता अनुभव सुधारण्यासाठी आणि वापराचे विश्लेषण करण्यासाठी' },
        ],
        s2Title: '2. आम्ही तुमच्या माहितीचा वापर कसा करतो',
        s2Intro: 'आम्ही गोळा केलेल्या माहितीचा वापर खालील गोष्टींसाठी करतो:',
        s2Items: [
            'आमच्या बिलिंग आणि इन्व्हेंटरी व्यवस्थापन सेवा पुरवणे आणि राखणे',
            'व्यवहार प्रक्रिया करणे आणि इनव्हॉइस तयार करणे',
            'तुमच्या खात्याबद्दल आणि व्यवहारांबद्दल महत्त्वाच्या सूचना पाठवणे',
            'आमच्या अॅपची कार्यक्षमता सुधारणे आणि ऑप्टिमाइझ करणे',
            'ग्राहक सहाय्य देणे आणि तुमच्या प्रश्नांची उत्तरे देणे',
            'GST नियम आणि कर कायद्यांचे पालन सुनिश्चित करणे',
            'फसवणूक किंवा अनधिकृत प्रवेश रोखणे',
            'वापरकर्ता अनुभव सुधारण्यासाठी वापराच्या पद्धतींचे विश्लेषण करणे',
        ],
        s3Title: '3. डेटा साठवणूक आणि सुरक्षा',
        s3Intro: 'तुमच्या डेटाचे संरक्षण करण्यासाठी आम्ही उद्योग-मानक सुरक्षा उपाय लागू करतो:',
        s3Items: [
            { label: 'लोकल स्टोरेज:', text: 'ऑफलाइन प्रवेशासाठी तुमचा व्यवसाय डेटा प्रामुख्याने तुमच्या डिव्हाइसवर स्थानिकरित्या साठवला जातो' },
            { label: 'क्लाउड बॅकअप:', text: 'डेटा बॅकअप आणि मल्टी-डिव्हाइस प्रवेशासाठी पर्यायी क्लाउड सिंक्रोनायझेशन' },
            { label: 'एन्क्रिप्शन:', text: 'डेटा ट्रान्समिशन सुरक्षित प्रोटोकॉल (HTTPS/SSL) वापरून एन्क्रिप्ट केले जाते' },
            { label: 'प्रमाणीकरण:', text: 'अनधिकृत प्रवेश रोखण्यासाठी सुरक्षित लॉगिन प्रणाली' },
            { label: 'नियमित अपडेट्स:', text: 'नवीन धोक्यांपासून संरक्षणासाठी आम्ही नियमितपणे सुरक्षा उपाय अद्यतनित करतो' },
        ],
        s4Title: '4. डेटा शेअरिंग आणि प्रकटीकरण',
        s4Intro: 'आम्ही तुमची वैयक्तिक माहिती तृतीय पक्षांना विकत, व्यापार करत किंवा भाड्याने देत नाही. आम्ही केवळ खालील परिस्थितींतच माहिती शेअर करू शकतो:',
        s4Items: [
            { label: 'तुमच्या संमतीने:', text: 'जेव्हा तुम्ही विशिष्ट माहिती शेअर करण्याची स्पष्ट परवानगी देता' },
            { label: 'सेवा प्रदाते:', text: 'आमचे अॅप चालवण्यास मदत करणाऱ्या विश्वासार्ह तृतीय-पक्ष सेवा प्रदात्यांसोबत' },
            { label: 'कायदेशीर पालन:', text: 'जेव्हा कायदा, न्यायालयाचा आदेश किंवा सरकारी नियमांनुसार आवश्यक असते' },
            { label: 'व्यवसाय हस्तांतरण:', text: 'कोणत्याही विलीनीकरण, अधिग्रहण किंवा मालमत्ता विक्रीच्या संदर्भात' },
            { label: 'हक्कांचे संरक्षण:', text: 'आमचे किंवा आमच्या वापरकर्त्यांचे हक्क, मालमत्ता किंवा सुरक्षितता जपण्यासाठी' },
        ],
        s5Title: '5. तुमचे डेटा अधिकार',
        s5Intro: 'तुमच्या डेटाबाबत तुम्हाला खालील अधिकार आहेत:',
        s5Items: [
            { label: 'प्रवेश (Access):', text: 'तुमच्या वैयक्तिक डेटामध्ये प्रवेश मागणे' },
            { label: 'दुरुस्ती:', text: 'चुकीच्या किंवा अपूर्ण डेटामध्ये दुरुस्ती मागणे' },
            { label: 'हटवणे (Deletion):', text: 'तुमचा वैयक्तिक डेटा हटवण्याची विनंती करणे (कायदेशीर अटींच्या अधीन)' },
            { label: 'निर्यात (Export):', text: 'तुमचा व्यवसाय डेटा पोर्टेबल स्वरूपात एक्सपोर्ट करणे' },
            { label: 'ऑप्ट-आउट:', text: 'मार्केटिंग संदेशांमधून सदस्यता रद्द करणे' },
            { label: 'डेटा पोर्टेबिलिटी:', text: 'तुमचा डेटा दुसऱ्या सेवा प्रदात्याकडे हस्तांतरित करणे' },
        ],
        s6Title: '6. कुकीज आणि ट्रॅकिंग',
        s6Intro: 'तुमचा अनुभव सुधारण्यासाठी आम्ही कुकीज आणि तत्सम तंत्रज्ञान वापरतो:',
        s6Items: [
            { label: 'आवश्यक कुकीज:', text: 'मूलभूत कार्यक्षमता आणि प्रमाणीकरणासाठी आवश्यक' },
            { label: 'प्राधान्य कुकीज:', text: 'तुमच्या सेटिंग्ज आणि प्राधान्ये लक्षात ठेवतात' },
            { label: 'विश्लेषण कुकीज:', text: 'वापरकर्ते आमच्या अॅपशी कसे संवाद साधतात हे समजण्यास मदत करतात' },
        ],
        s6Outro: 'तुम्ही तुमच्या ब्राउझर सेटिंग्जद्वारे कुकी प्राधान्ये नियंत्रित करू शकता, परंतु काही कुकीज बंद केल्यास कार्यक्षमता मर्यादित होऊ शकते.',
        s7Title: '7. तृतीय-पक्ष सेवा',
        s7Intro: 'उत्तम सुविधांसाठी आमचे अॅप तृतीय-पक्ष सेवांशी जोडलेले असू शकते:',
        s7Items: [
            'UPI आणि इतर पेमेंट प्रक्रियेसाठी पेमेंट गेटवे',
            'इनव्हॉइस आणि सूचना पाठवण्यासाठी ईमेल सेवा',
            'ग्राहक संवादासाठी WhatsApp Business API',
            'अॅप सुधारण्यासाठी अॅनालिटिक्स सेवा',
        ],
        s7Outro: 'या तृतीय पक्षांची स्वतःची गोपनीयता धोरणे आहेत आणि ती वाचण्याची आम्ही शिफारस करतो.',
        s8Title: '8. मुलांची गोपनीयता',
        s8Body: 'BillGST व्यावसायिक वापरासाठी तयार केले आहे आणि १८ वर्षांखालील व्यक्तींसाठी नाही. आम्ही जाणूनबुजून मुलांची वैयक्तिक माहिती गोळा करत नाही.',
        s9Title: '9. डेटा साठवणूक कालावधी',
        s9Intro: 'सेवा पुरवण्यासाठी आणि कायदेशीर जबाबदाऱ्या पार पाडण्यासाठी आवश्यक तेवढ्या कालावधीसाठी आम्ही तुमचा डेटा ठेवतो:',
        s9Items: [
            { label: 'सक्रिय खाती:', text: 'तुमचे खाते सक्रिय असेपर्यंत डेटा जतन केला जातो' },
            { label: 'कर पालन:', text: 'भारतीय कर कायद्यांनुसार व्यवहाराच्या नोंदी ७ वर्षांपर्यंत ठेवल्या जाऊ शकतात' },
            { label: 'हटवलेली खाती:', text: 'खाते हटवल्यानंतर ९० दिवसांत वैयक्तिक डेटा काढून टाकला जातो' },
        ],
        s10Title: '10. आंतरराष्ट्रीय डेटा हस्तांतरण',
        s10Body: 'तुमचा डेटा प्रामुख्याने भारतात साठवला जातो. डेटा आंतरराष्ट्रीय स्तरावर हस्तांतरित झाल्यास, भारतीय डेटा संरक्षण कायद्यांनुसार योग्य सुरक्षा उपाय पाळले जातात.',
        s11Title: '11. या धोरणातील अद्यतने',
        s11Intro: 'आम्ही वेळोवेळी हे गोपनीयता धोरण अद्यतनित करू शकतो. महत्त्वाच्या बदलांची माहिती आम्ही खालीलप्रमाणे देऊ:',
        s11Items: [
            'अॅपमधील सूचना',
            'नोंदणीकृत वापरकर्त्यांना ईमेल सूचना',
            '"अंतिम अद्यतन" तारखेसह आमच्या वेबसाइटवर अद्यतने',
        ],
        s11Outro: 'बदलांनंतर BillGST चा सतत वापर म्हणजे अद्यतनित धोरणाची स्वीकृती मानली जाईल.',
        s12Title: '12. आमच्याशी संपर्क साधा',
        s12Intro: 'या गोपनीयता धोरणाबद्दल तुमचे काही प्रश्न किंवा विनंत्या असल्यास कृपया संपर्क साधा:',
        supportName: 'BillGST सहाय्य',
        emailLabel: 'ईमेल:',
        websiteLabel: 'वेबसाइट:',
        addressLabel: 'पत्ता:',
        addressValue: 'भारत',
        s13Title: '13. संमती',
        s13Body: 'BillGST वापरून, तुम्ही या गोपनीयता धोरणात वर्णन केल्यानुसार तुमची माहिती गोळा करण्यास, वापरण्यास आणि प्रक्रिया करण्यास संमती देता.',
        mattersTitle: 'तुमची गोपनीयता महत्त्वाची आहे',
        mattersBody: 'आम्ही पारदर्शकता आणि तुमच्या गोपनीयतेचे रक्षण करण्यासाठी कटिबद्ध आहोत. तुम्हाला कोणताही प्रश्न असल्यास आम्ही मदतीसाठी तयार आहोत.',
        copyright: '© 2026 BillGST. सर्व हक्क राखीव.',
    },
    ta: {
        brandTagline: 'தொழில்முறை பில்லிங்',
        navHome: 'முகப்பு',
        navAbout: 'எங்களை பற்றி',
        navLogin: 'உள்நுழைக',
        languageAria: 'மொழியைத் தேர்ந்தெடுக்கவும்',
        pageTitle: 'தனியுரிமைக் கொள்கை (Privacy Policy)',
        lastUpdatedLabel: 'கடைசியாக புதுப்பிக்கப்பட்டது:',
        lastUpdatedDate: 'ஜனவரி 11, 2026',
        intro: 'BillGST ("நாங்கள்", "எங்கள்") இல் உங்களை வரவேற்கிறோம். உங்கள் தனியுரிமையைப் பாதுகாப்பதிலும், உங்கள் தனிப்பட்ட தகவலின் பாதுகாப்பை உறுதி செய்வதிலும் நாங்கள் உறுதியாக உள்ளோம். எங்கள் GST பில்லிங் மற்றும் சரக்கு மேலாண்மை மென்பொருளை நீங்கள் பயன்படுத்தும்போது உங்கள் தகவல்களை நாங்கள் எவ்வாறு சேகரிக்கிறோம், பயன்படுத்துகிறோம் மற்றும் பாதுகாக்கிறோம் என்பதை இந்தக் கொள்கை விளக்குகிறது.',
        s1Title: '1. நாங்கள் சேகரிக்கும் தகவல்கள்',
        s1_1Title: '1.1 நீங்கள் வழங்கும் தகவல்கள்',
        s1_1Items: [
            { label: 'கணக்கு தகவல்:', text: 'பதிவு செய்யும்போது பெயர், மின்னஞ்சல் முகவரி, தொலைபேசி எண் மற்றும் வணிக விவரங்கள்' },
            { label: 'வணிகத் தரவு:', text: 'GST எண், வணிகப் பெயர், முகவரி மற்றும் வணிகம் தொடர்பான பிற தகவல்கள்' },
            { label: 'பரிவர்த்தனைத் தரவு:', text: 'பில் விவரங்கள், வாடிக்கையாளர் தகவல், பொருள்/சேவை தகவல் மற்றும் கட்டணப் பதிவுகள்' },
            { label: 'ஸ்டோர் அமைப்புகள்:', text: 'UPI விவரங்கள், வங்கித் தகவல் மற்றும் வணிக அமைப்புகள்' },
        ],
        s1_2Title: '1.2 தானாக சேகரிக்கப்படும் தகவல்கள்',
        s1_2Items: [
            { label: 'பயன்பாட்டுத் தரவு:', text: 'நீங்கள் எங்கள் செயலியை எவ்வாறு பயன்படுத்துகிறீர்கள் என்பது குறித்த தகவல்' },
            { label: 'சாதனத் தகவல்:', text: 'சாதன வகை, இயக்க முறைமை, உலாவி வகை மற்றும் IP முகவரி' },
            { label: 'குக்கீகள் மற்றும் ஒத்த தொழில்நுட்பங்கள்:', text: 'பயனர் அனுபவத்தை மேம்படுத்தவும் பயன்பாட்டு முறைகளை பகுப்பாய்வு செய்யவும்' },
        ],
        s2Title: '2. உங்கள் தகவலை நாங்கள் எவ்வாறு பயன்படுத்துகிறோம்',
        s2Intro: 'சேகரிக்கப்பட்ட தகவல்களை பின்வருவனவற்றிற்குப் பயன்படுத்துகிறோம்:',
        s2Items: [
            'எங்கள் பில்லிங் மற்றும் சரக்கு மேலாண்மை சேவைகளை வழங்கவும் பராமரிக்கவும்',
            'பரிவர்த்தனைகளைச் செயல்படுத்தவும் பில்களை உருவாக்கவும்',
            'உங்கள் கணக்கு மற்றும் பரிவர்த்தனைகள் பற்றிய முக்கிய அறிவிப்புகளை அனுப்ப',
            'எங்கள் செயலியின் செயல்பாட்டை மேம்படுத்தவும் சீரமைக்கவும்',
            'வாடிக்கையாளர் ஆதரவை வழங்கவும் உங்கள் கேள்விகளுக்குப் பதிலளிக்கவும்',
            'GST விதிமுறைகள் மற்றும் வரிச் சட்டங்களுடன் இணங்குவதை உறுதி செய்ய',
            'மோசடி அல்லது அங்கீகரிக்கப்படாத அணுகலைக் கண்டறிந்து தடுக்க',
            'பயனர் அனுபவத்தை மேம்படுத்த பயன்பாட்டு முறைகளை பகுப்பாய்வு செய்ய',
        ],
        s3Title: '3. தரவு சேமிப்பு மற்றும் பாதுகாப்பு',
        s3Intro: 'உங்கள் தரவைப் பாதுகாக்க தொழில்துறை-தர பாதுகாப்பு நடவடிக்கைகளைப் பயன்படுத்துகிறோம்:',
        s3Items: [
            { label: 'உள்ளூர் சேமிப்பு:', text: 'ஆஃப்லைன் அணுகலுக்காக உங்கள் வணிகத் தரவு முதன்மையாக உங்கள் சாதனத்தில் சேமிக்கப்படுகிறது' },
            { label: 'கிளவுட் காப்புப்பிரதி:', text: 'தரவு காப்பு மற்றும் பல சாதன அணுகலுக்கான விருப்ப கிளவுட் ஒத்திசைவு' },
            { label: 'குறியாக்கம்:', text: 'தரவுப் பரிமாற்றம் பாதுகாப்பான நெறிமுறைகள் (HTTPS/SSL) மூலம் குறியாக்கம் செய்யப்படுகிறது' },
            { label: 'அங்கீகாரம்:', text: 'அங்கீகரிக்கப்படாத அணுகலைத் தடுக்க பாதுகாப்பான உள்நுழைவு அமைப்புகள்' },
            { label: 'வழக்கமான புதுப்பிப்புகள்:', text: 'புதிய அச்சுறுத்தல்களைத் தடுக்க பாதுகாப்பு நடவடிக்கைகளை தொடர்ந்து புதுப்பிக்கிறோம்' },
        ],
        s4Title: '4. தரவுப் பகிர்வு மற்றும் வெளிப்படுத்தல்',
        s4Intro: 'உங்கள் தனிப்பட்ட தகவலை மூன்றாம் தரப்பினருக்கு நாங்கள் விற்பதில்லை அல்லது வாடகைக்கு விடுவதில்லை. பின்வரும் சூழ்நிலைகளில் மட்டுமே பகிரலாம்:',
        s4Items: [
            { label: 'உங்கள் சம்மதத்துடன்:', text: 'குறிப்பிட்ட தகவலைப் பகிர நீங்கள் வெளிப்படையாக அனுமதிக்கும்போது' },
            { label: 'சேவை வழங்குநர்கள்:', text: 'எங்கள் செயலியை இயக்க உதவும் நம்பகமான மூன்றாம் தரப்பு சேவை வழங்குநர்களுடன்' },
            { label: 'சட்ட இணக்கம்:', text: 'சட்டம், நீதிமன்ற உத்தரவு அல்லது அரசு விதிமுறைகளால் தேவைப்படும்போது' },
            { label: 'வணிக மாற்றங்கள்:', text: 'இணைப்பு, கையகப்படுத்தல் அல்லது சொத்து விற்பனை தொடர்பாக' },
            { label: 'உரிமைகளின் பாதுகாப்பு:', text: 'எங்கள் அல்லது பயனர்களின் உரிமைகள், சொத்து அல்லது பாதுகாப்பைக் காக்க' },
        ],
        s5Title: '5. உங்கள் தரவு உரிமைகள்',
        s5Intro: 'உங்கள் தரவு தொடர்பாக உங்களுக்கு பின்வரும் உரிமைகள் உள்ளன:',
        s5Items: [
            { label: 'அணுகல்:', text: 'உங்கள் தனிப்பட்ட தரவை அணுகக் கோரலாம்' },
            { label: 'திருத்தம்:', text: 'தவறான அல்லது முழுமையற்ற தரவைத் திருத்தக் கோரலாம்' },
            { label: 'நீக்கம்:', text: 'உங்கள் தனிப்பட்ட தரவை நீக்கக் கோரலாம் (சட்டத் தேவைகளுக்கு உட்பட்டு)' },
            { label: 'ஏற்றுமதி:', text: 'உங்கள் வணிகத் தரவை எடுத்துச் செல்லக்கூடிய வடிவத்தில் ஏற்றுமதி செய்யலாம்' },
            { label: 'விலகல்:', text: 'மார்க்கெட்டிங் செய்திகளிலிருந்து விலகலாம்' },
            { label: 'தரவு மாற்றம்:', text: 'உங்கள் தரவை மற்றொரு சேவை வழங்குநருக்கு மாற்றலாம்' },
        ],
        s6Title: '6. குக்கீகள் மற்றும் கண்காணிப்பு',
        s6Intro: 'உங்கள் அனுபவத்தை மேம்படுத்த குக்கீகள் மற்றும் ஒத்த தொழில்நுட்பங்களைப் பயன்படுத்துகிறோம்:',
        s6Items: [
            { label: 'அத்தியாவசிய குக்கீகள்:', text: 'அடிப்படை செயல்பாடு மற்றும் உள்நுழைவுக்கு அவசியமானவை' },
            { label: 'விருப்பக் குக்கீகள்:', text: 'உங்கள் அமைப்புகள் மற்றும் விருப்பங்களை நினைவில் வைத்திருக்கும்' },
            { label: 'பகுப்பாய்வு குக்கீகள்:', text: 'பயனர்கள் செயலியை எவ்வாறு பயன்படுத்துகிறார்கள் என்பதைப் புரிந்துகொள்ள உதவும்' },
        ],
        s6Outro: 'உங்கள் உலாவி அமைப்புகள் மூலம் குக்கீ விருப்பங்களைக் கட்டுப்படுத்தலாம், ஆனால் சில குக்கீகளை முடக்குவது செயல்பாட்டைக் கட்டுப்படுத்தலாம்.',
        s7Title: '7. மூன்றாம் தரப்பு சேவைகள்',
        s7Intro: 'சிறந்த செயல்பாட்டிற்காக எங்கள் செயலி மூன்றாம் தரப்பு சேவைகளுடன் இணையலாம்:',
        s7Items: [
            'UPI மற்றும் பிற கட்டணங்களுக்கான கட்டண நுழைவாயில்கள்',
            'பில்கள் மற்றும் அறிவிப்புகளை அனுப்ப மின்னஞ்சல் சேவைகள்',
            'வாடிக்கையாளர் தொடர்புக்கு WhatsApp Business API',
            'செயலியை மேம்படுத்த பகுப்பாய்வு சேவைகள்',
        ],
        s7Outro: 'இந்த மூன்றாம் தரப்பினருக்கு அவர்களின் சொந்த தனியுரிமைக் கொள்கைகள் உள்ளன; அவற்றைப் படிக்கப் பரிந்துரைக்கிறோம்.',
        s8Title: '8. குழந்தைகளின் தனியுரிமை',
        s8Body: 'BillGST வணிகப் பயன்பாட்டிற்காக வடிவமைக்கப்பட்டுள்ளது மற்றும் 18 வயதுக்குட்பட்டவர்களுக்கானது அல்ல. குழந்தைகளிடமிருந்து தனிப்பட்ட தகவலை நாங்கள் அறிந்தே சேகரிப்பதில்லை.',
        s9Title: '9. தரவு தக்கவைப்பு',
        s9Intro: 'சேவைகளை வழங்கவும் சட்டக் கடமைகளை நிறைவேற்றவும் தேவையான காலம் வரை உங்கள் தரவை வைத்திருக்கிறோம்:',
        s9Items: [
            { label: 'செயலில் உள்ள கணக்குகள்:', text: 'உங்கள் கணக்கு செயலில் இருக்கும் வரை தரவு பாதுகாக்கப்படும்' },
            { label: 'வரி இணக்கம்:', text: 'இந்திய வரிச் சட்டங்களின்படி பரிவர்த்தனை பதிவுகள் 7 ஆண்டுகள் வரை வைக்கப்படலாம்' },
            { label: 'நீக்கப்பட்ட கணக்குகள்:', text: 'கணக்கு நீக்கப்பட்ட 90 நாட்களுக்குள் தனிப்பட்ட தரவு அகற்றப்படும்' },
        ],
        s10Title: '10. சர்வதேச தரவு பரிமாற்றம்',
        s10Body: 'உங்கள் தரவு முதன்மையாக இந்தியாவிற்குள் சேமிக்கப்படுகிறது. தரவு சர்வதேச அளவில் மாற்றப்பட்டால், இந்திய தரவு பாதுகாப்புச் சட்டங்களின்படி உரிய பாதுகாப்புகள் உறுதி செய்யப்படும்.',
        s11Title: '11. இந்தக் கொள்கையில் புதுப்பிப்புகள்',
        s11Intro: 'இந்த தனியுரிமைக் கொள்கையை நாங்கள் அவ்வப்போது புதுப்பிக்கலாம். முக்கிய மாற்றங்களைப் பின்வருமாறு தெரிவிப்போம்:',
        s11Items: [
            'செயலிக்குள் அறிவிப்புகள்',
            'பதிவு செய்த பயனர்களுக்கு மின்னஞ்சல் அறிவிப்புகள்',
            '"கடைசியாக புதுப்பிக்கப்பட்டது" தேதியுடன் எங்கள் இணையதளத்தில் புதுப்பிப்புகள்',
        ],
        s11Outro: 'மாற்றங்களுக்குப் பிறகு BillGST ஐத் தொடர்ந்து பயன்படுத்துவது புதுப்பிக்கப்பட்ட கொள்கையை ஏற்றுக்கொள்வதாகும்.',
        s12Title: '12. எங்களைத் தொடர்பு கொள்ளவும்',
        s12Intro: 'இந்தத் தனியுரிமைக் கொள்கை குறித்து ஏதேனும் கேள்விகள் அல்லது கோரிக்கைகள் இருந்தால் எங்களைத் தொடர்பு கொள்ளவும்:',
        supportName: 'BillGST ஆதரவு',
        emailLabel: 'மின்னஞ்சல்:',
        websiteLabel: 'இணையதளம்:',
        addressLabel: 'முகவரி:',
        addressValue: 'இந்தியா',
        s13Title: '13. சம்மதம்',
        s13Body: 'BillGST ஐப் பயன்படுத்துவதன் மூலம், இந்தத் தனியுரிமைக் கொள்கையில் விவரிக்கப்பட்டுள்ளபடி உங்கள் தகவலைச் சேகரிக்கவும் பயன்படுத்தவும் நீங்கள் சம்மதிக்கிறீர்கள்.',
        mattersTitle: 'உங்கள் தனியுரிமை முக்கியமானது',
        mattersBody: 'வெளிப்படைத்தன்மை மற்றும் உங்கள் தனியுரிமையைப் பாதுகாப்பதில் நாங்கள் உறுதியாக உள்ளோம். உங்களுக்கு ஏதேனும் கேள்விகள் இருந்தால் உதவத் தயாராக உள்ளோம்.',
        copyright: '© 2026 BillGST. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
    },
    te: {
        brandTagline: 'ప్రొఫెషనల్ బిల్లింగ్',
        navHome: 'హోమ్',
        navAbout: 'మా గురించి',
        navLogin: 'లాగిన్',
        languageAria: 'భాషను ఎంచుకోండి',
        pageTitle: 'గోప్యతా విధానం (Privacy Policy)',
        lastUpdatedLabel: 'చివరి అప్‌డేట్:',
        lastUpdatedDate: 'జనవరి 11, 2026',
        intro: 'BillGST ("మేము", "మా") కు స్వాగతం. మీ గోప్యతను రక్షించడానికి మరియు మీ వ్యక్తిగత సమాచారం భద్రతను నిర్ధారించడానికి మేము కట్టుబడి ఉన్నాము. మీరు మా GST బిల్లింగ్ మరియు ఇన్వెంటరీ నిర్వహణ సాఫ్ట్‌వేర్‌ను ఉపయోగించినప్పుడు మేము మీ సమాచారాన్ని ఎలా సేకరిస్తాము, ఉపయోగిస్తాము మరియు రక్షిస్తామో ఈ విధానం వివరిస్తుంది.',
        s1Title: '1. మేము సేకరించే సమాచారం',
        s1_1Title: '1.1 మీరు అందించే సమాచారం',
        s1_1Items: [
            { label: 'ఖాతా సమాచారం:', text: 'నమోదు చేసేటప్పుడు పేరు, ఇమెయిల్ చిరునామా, ఫోన్ నంబర్ మరియు వ్యాపార వివరాలు' },
            { label: 'వ్యాపార డేటా:', text: 'GST నంబర్, వ్యాపార పేరు, చిరునామా మరియు ఇతర వ్యాపార సంబంధిత సమాచారం' },
            { label: 'లావాదేవీ డేటా:', text: 'ఇన్‌వాయిస్ వివరాలు, కస్టమర్ సమాచారం, ఉత్పత్తి/సేవా వివరాలు మరియు చెల్లింపు రికార్డులు' },
            { label: 'స్టోర్ సెటప్:', text: 'UPI వివరాలు, బ్యాంక్ సమాచారం మరియు వ్యాపార సెట్టింగ్‌లు' },
        ],
        s1_2Title: '1.2 స్వయంచాలకంగా సేకరించే సమాచారం',
        s1_2Items: [
            { label: 'వినియోగ డేటా:', text: 'మీరు మా యాప్‌ను ఎలా ఉపయోగిస్తున్నారో తెలియజేసే సమాచారం' },
            { label: 'పరికర సమాచారం:', text: 'పరికర రకం, ఆపరేటింగ్ సిస్టమ్, బ్రౌజర్ రకం మరియు IP చిరునామా' },
            { label: 'కుకీలు మరియు సారూప్య సాంకేతికతలు:', text: 'వినియోగదారు అనుభవాన్ని మెరుగుపరచడానికి మరియు వినియోగ విధానాలను విశ్లేషించడానికి' },
        ],
        s2Title: '2. మేము మీ సమాచారాన్ని ఎలా ఉపయోగిస్తాము',
        s2Intro: 'సేకరించిన సమాచారాన్ని మేము వీటి కోసం ఉపయోగిస్తాము:',
        s2Items: [
            'మా బిల్లింగ్ మరియు ఇన్వెంటరీ నిర్వహణ సేవలను అందించడం మరియు నిర్వహించడం',
            'లావాదేవీలను ప్రాసెస్ చేయడం మరియు ఇన్‌వాయిస్‌లను రూపొందించడం',
            'మీ ఖాతా మరియు లావాదేవీల గురించి ముఖ్యమైన నోటిఫికేషన్‌లు పంపడం',
            'మా యాప్ పనితీరును మెరుగుపరచడం మరియు ఆప్టిమైజ్ చేయడం',
            'కస్టమర్ సపోర్ట్ అందించడం మరియు మీ ప్రశ్నలకు సమాధానం ఇవ్వడం',
            'GST నిబంధనలు మరియు పన్ను చట్టాలకు అనుగుణంగా ఉండేలా చూడటం',
            'మోసం లేదా అనధికార ప్రాప్యతను గుర్తించి నిరోధించడం',
            'వినియోగదారు అనుభవాన్ని పెంచడానికి వినియోగ నమూనాలను విశ్లేషించడం',
        ],
        s3Title: '3. డేటా నిల్వ మరియు భద్రత',
        s3Intro: 'మీ డేటాను రక్షించడానికి మేము పరిశ్రమ-ప్రామాణిక భద్రతా చర్యలను అమలు చేస్తాము:',
        s3Items: [
            { label: 'లోకల్ స్టోరేజ్:', text: 'ఆఫ్‌లైన్ యాక్సెస్ కోసం మీ వ్యాపార డేటా ప్రధానంగా మీ పరికరంలో స్థానికంగా నిల్వ చేయబడుతుంది' },
            { label: 'క్లౌడ్ బ్యాకప్:', text: 'డేటా బ్యాకప్ మరియు మల్టీ-డివైస్ యాక్సెస్ కోసం ఐచ్ఛిక క్లౌడ్ సింక్' },
            { label: 'ఎన్‌క్రిప్షన్:', text: 'సురక్షిత ప్రోటోకాల్స్ (HTTPS/SSL) ద్వారా డేటా ప్రసారం ఎన్‌క్రిప్ట్ చేయబడుతుంది' },
            { label: 'ప్రామాణీకరణ:', text: 'అనధికార ప్రాప్యతను నిరోధించడానికి సురక్షిత లాగిన్ సిస్టమ్‌లు' },
            { label: 'నిరంతర అప్‌డేట్‌లు:', text: 'కొత్త ముప్పులను ఎదుర్కోవడానికి భద్రతా చర్యలను మేము తరచుగా అప్‌డేట్ చేస్తాము' },
        ],
        s4Title: '4. డేటా భాగస్వామ్యం మరియు బహిర్గతం',
        s4Intro: 'మేము మీ వ్యక్తిగత సమాచారాన్ని మూడవ పక్షాలకు అమ్మము, వర్తకం చేయము లేదా అద్దెకు ఇవ్వము. ఈ పరిస్థితులలో మాత్రమే భాగస్వామ్యం చేయవచ్చు:',
        s4Items: [
            { label: 'మీ సమ్మతితో:', text: 'నిర్దిష్ట సమాచారాన్ని పంచుకోవడానికి మీరు స్పష్టంగా అనుమతించినప్పుడు' },
            { label: 'సేవా ప్రదాతలు:', text: 'యాప్ నిర్వహణలో సహాయపడే విశ్వసనీయ మూడవ పక్ష సేవా ప్రదాతలతో' },
            { label: 'చట్టపరమైన నిబంధనలు:', text: 'చట్టం, కోర్టు ఆదేశం లేదా ప్రభుత్వ నిబంధనల ప్రకారం అవసరమైనప్పుడు' },
            { label: 'వ్యాపార బదిలీలు:', text: 'విలీనం, కొనుగోలు లేదా ఆస్తుల అమ్మకం సందర్భంలో' },
            { label: 'హక్కుల రక్షణ:', text: 'మా లేదా వినియోగదారుల హక్కులు, ఆస్తి లేదా భద్రతను కాపాడటానికి' },
        ],
        s5Title: '5. మీ డేటా హక్కులు',
        s5Intro: 'మీ డేటాకు సంబంధించి మీకు ఈ క్రింది హక్కులు ఉన్నాయి:',
        s5Items: [
            { label: 'యాక్సెస్:', text: 'మీ వ్యక్తిగత డేటాకు యాక్సెస్ అభ్యర్థించండి' },
            { label: 'సవరణ:', text: 'తప్పు లేదా అసంపూర్ణ డేటాను సరిచేయమని అభ్యర్థించండి' },
            { label: 'తొలగింపు:', text: 'మీ వ్యక్తిగత డేటాను తొలగించమని అభ్యర్థించండి (చట్టపరమైన నిబంధనలకు లోబడి)' },
            { label: 'ఎగుమతి:', text: 'మీ వ్యాపార డేటాను పోర్టబుల్ ఫార్మాట్‌లో ఎక్స్‌పోర్ట్ చేయండి' },
            { label: 'ఆప్ట్-అవుట్:', text: 'మార్కెటింగ్ సందేశాల నుండి అన్‌సబ్‌స్క్రైబ్ చేయండి' },
            { label: 'డేటా పోర్టబిలిటీ:', text: 'మీ డేటాను మరొక సేవా ప్రదాతకు బదిలీ చేయండి' },
        ],
        s6Title: '6. కుకీలు మరియు ట్రాకింగ్',
        s6Intro: 'మీ అనుభవాన్ని మెరుగుపరచడానికి మేము కుకీలు మరియు సారూప్య సాంకేతికతలను ఉపయోగిస్తాము:',
        s6Items: [
            { label: 'అవసరమైన కుకీలు:', text: 'ప్రాథమిక పనితీరు మరియు లాగిన్ కోసం అవసరం' },
            { label: 'ప్రాధాన్యత కుకీలు:', text: 'మీ సెట్టింగ్‌లు మరియు ప్రాధాన్యతలను గుర్తుంచుకుంటాయి' },
            { label: 'విశ్లేషణ కుకీలు:', text: 'వినియోగదారులు యాప్‌తో ఎలా వ్యవహరిస్తారో అర్థం చేసుకోవడానికి సహాయపడతాయి' },
        ],
        s6Outro: 'మీరు మీ బ్రౌజర్ సెట్టింగ్‌ల ద్వారా కుకీ ప్రాధాన్యతలను నియంత్రించవచ్చు, కానీ కొన్ని కుకీలను ఆపివేయడం వలన ఫీచర్లు పరిమితం కావచ్చు.',
        s7Title: '7. మూడవ పక్ష సేవలు',
        s7Intro: 'మెరుగైన ఫీచర్ల కోసం మా యాప్ మూడవ పక్ష సేవలతో అనుసంధానం కావచ్చు:',
        s7Items: [
            'UPI మరియు ఇతర చెల్లింపుల కోసం పేమెంట్ గేట్‌వేలు',
            'ఇన్‌వాయిస్‌లు మరియు నోటిఫికేషన్‌లు పంపడానికి ఇమెయిల్ సేవలు',
            'కస్టమర్ కమ్యూనికేషన్ కోసం WhatsApp Business API',
            'యాప్‌ను మెరుగుపరచడానికి అనలిటిక్స్ సేవలు',
        ],
        s7Outro: 'ఈ మూడవ పక్షాలకు వాటి స్వంత గోప్యతా విధానాలు ఉన్నాయి; వాటిని సమీక్షించాలని మేము సూచిస్తున్నాము.',
        s8Title: '8. పిల్లల గోప్యత',
        s8Body: 'BillGST వ్యాపార వినియోగం కోసం రూపొందించబడింది మరియు 18 ఏళ్లలోపు వ్యక్తుల కోసం కాదు. మేము తెలిసి పిల్లల నుండి వ్యక్తిగత సమాచారాన్ని సేకరించము.',
        s9Title: '9. డేటా నిలుపుదల',
        s9Intro: 'సేవలు అందించడానికి మరియు చట్టపరమైన బాధ్యతలను నెరవేర్చడానికి అవసరమైనంత కాలం మేము మీ డేటాను ఉంచుతాము:',
        s9Items: [
            { label: 'సక్రియ ఖాతాలు:', text: 'మీ ఖాతా సక్రియంగా ఉన్నంత వరకు డేటా భద్రపరచబడుతుంది' },
            { label: 'పన్ను నిబంధనలు:', text: 'భారత పన్ను చట్టాల ప్రకారం లావాదేవీ రికార్డులను 7 సంవత్సరాల వరకు ఉంచవచ్చు' },
            { label: 'తొలగించిన ఖాతాలు:', text: 'ఖాతా తొలగించిన 90 రోజులలోపు వ్యక్తిగత డేటా తొలగించబడుతుంది' },
        ],
        s10Title: '10. అంతర్జాతీయ డేటా బదిలీలు',
        s10Body: 'మీ డేటా ప్రధానంగా భారతదేశంలో నిల్వ చేయబడుతుంది. డేటా అంతర్జాతీయంగా బదిలీ చేయబడితే, భారత డేటా రక్షణ చట్టాలకు అనుగుణంగా తగిన భద్రతా చర్యలు తీసుకుంటాము.',
        s11Title: '11. ఈ విధానంలో మార్పులు',
        s11Intro: 'మేము కాలానుగుణంగా ఈ గోప్యతా విధానాన్ని అప్‌డేట్ చేయవచ్చు. ముఖ్యమైన మార్పులను వీటి ద్వారా తెలియజేస్తాము:',
        s11Items: [
            'యాప్‌లో నోటిఫికేషన్‌లు',
            'నమోదిత వినియోగదారులకు ఇమెయిల్ నోటిఫికేషన్‌లు',
            '"చివరి అప్‌డేట్" తేదీతో మా వెబ్‌సైట్‌లో అప్‌డేట్‌లు',
        ],
        s11Outro: 'మార్పుల తర్వాత BillGST ని కొనసాగించడం అప్‌డేట్ చేసిన విధానాన్ని అంగీకరించినట్లుగా పరిగణించబడుతుంది.',
        s12Title: '12. మమ్మల్ని సంప్రదించండి',
        s12Intro: 'ఈ గోప్యతా విధానం గురించి మీకు ఏవైనా ప్రశ్నలు లేదా అభ్యర్థనలు ఉంటే మమ్మల్ని సంప్రదించండి:',
        supportName: 'BillGST సపోర్ట్',
        emailLabel: 'ఇమెయిల్:',
        websiteLabel: 'వెబ్‌సైట్:',
        addressLabel: 'చిరునామా:',
        addressValue: 'భారతదేశం',
        s13Title: '13. సమ్మతి',
        s13Body: 'BillGST ని ఉపయోగించడం ద్వారా, ఈ గోప్యతా విధానంలో వివరించిన విధంగా మీ సమాచారాన్ని సేకరించడానికి, ఉపయోగించడానికి మరియు ప్రాసెస్ చేయడానికి మీరు అంగీకరిస్తున్నారు.',
        mattersTitle: 'మీ గోప్యత ముఖ్యం',
        mattersBody: 'పారదర్శకత మరియు మీ గోప్యతను రక్షించడానికి మేము కట్టుబడి ఉన్నాము. మీకు ఏవైనా సందేహాలు ఉంటే సహాయం చేయడానికి మేము సిద్ధంగా ఉన్నాము.',
        copyright: '© 2026 BillGST. అన్ని హక్కులు ప్రత్యేకించబడినవి.',
    },
    bn: {
        brandTagline: 'প্রফেশনাল বিলিং',
        navHome: 'হোম',
        navAbout: 'আমাদের সম্পর্কে',
        navLogin: 'লগইন',
        languageAria: 'ভাষা নির্বাচন করুন',
        pageTitle: 'গোপনীয়তা নীতি (Privacy Policy)',
        lastUpdatedLabel: 'সর্বশেষ আপডেট:',
        lastUpdatedDate: '১১ জানুয়ারি, ২০২৬',
        intro: 'BillGST ("আমরা", "আমাদের")-তে স্বাগতম। আমরা আপনার গোপনীয়তা রক্ষা করতে এবং আপনার ব্যক্তিগত তথ্যের নিরাপত্তা নিশ্চিত করতে প্রতিশ্রুতিবদ্ধ। আপনি যখন আমাদের GST বিলিং ও ইনভেন্টরি ম্যানেজমেন্ট সফটওয়্যার ব্যবহার করেন, তখন আমরা কীভাবে আপনার তথ্য সংগ্রহ, ব্যবহার ও সুরক্ষিত করি তা এই নীতিতে ব্যাখ্যা করা হয়েছে।',
        s1Title: '1. আমরা যে তথ্য সংগ্রহ করি',
        s1_1Title: '1.1 আপনার দেওয়া তথ্য',
        s1_1Items: [
            { label: 'অ্যাকাউন্ট তথ্য:', text: 'রেজিস্টার করার সময় নাম, ইমেল ঠিকানা, ফোন নম্বর এবং ব্যবসার বিবরণ' },
            { label: 'ব্যবসার ডেটা:', text: 'GST নম্বর, ব্যবসার নাম, ঠিকানা এবং ব্যবসা সংক্রান্ত অন্যান্য তথ্য' },
            { label: 'লেনদেনের ডেটা:', text: 'ইনভয়েস বিবরণ, গ্রাহকের তথ্য, পণ্য/পরিষেবার তথ্য এবং পেমেন্ট রেকর্ড' },
            { label: 'স্টোর কনফিগারেশন:', text: 'UPI বিবরণ, ব্যাংক তথ্য এবং ব্যবসার সেটিংস' },
        ],
        s1_2Title: '1.2 স্বয়ংক্রিয়ভাবে সংগৃহীত তথ্য',
        s1_2Items: [
            { label: 'ব্যবহারের ডেটা:', text: 'আপনি কীভাবে আমাদের অ্যাপ্লিকেশন ব্যবহার করেন তার তথ্য' },
            { label: 'ডিভাইসের তথ্য:', text: 'ডিভাইসের ধরন, অপারেটিং সিস্টেম, ব্রাউজারের ধরন এবং IP ঠিকানা' },
            { label: 'কুকিজ ও অনুরূপ প্রযুক্তি:', text: 'ব্যবহারকারীর অভিজ্ঞতা উন্নত করতে এবং ব্যবহারের ধরন বিশ্লেষণ করতে' },
        ],
        s2Title: '2. আমরা কীভাবে আপনার তথ্য ব্যবহার করি',
        s2Intro: 'সংগৃহীত তথ্য আমরা নিম্নলিখিত কাজে ব্যবহার করি:',
        s2Items: [
            'আমাদের বিলিং ও ইনভেন্টরি ম্যানেজমেন্ট পরিষেবা প্রদান ও পরিচালনা করতে',
            'লেনদেন প্রক্রিয়া করতে এবং ইনভয়েস তৈরি করতে',
            'আপনার অ্যাকাউন্ট ও লেনদেন সংক্রান্ত গুরুত্বপূর্ণ বিজ্ঞপ্তি পাঠাতে',
            'আমাদের অ্যাপ্লিকেশনের কার্যকারিতা উন্নত ও অপ্টিমাইজ করতে',
            'গ্রাহক সহায়তা প্রদান করতে এবং আপনার প্রশ্নের উত্তর দিতে',
            'GST নিয়মাবলী ও কর আইন মেনে চলা নিশ্চিত করতে',
            'প্রতারণা বা অননুমোদিত প্রবেশ শনাক্ত ও প্রতিরোধ করতে',
            'ব্যবহারকারীর অভিজ্ঞতা বাড়াতে ব্যবহারের ধরন বিশ্লেষণ করতে',
        ],
        s3Title: '3. ডেটা সংরক্ষণ ও নিরাপত্তা',
        s3Intro: 'আপনার ডেটা সুরক্ষিত রাখতে আমরা শিল্প-মানের নিরাপত্তা ব্যবস্থা গ্রহণ করি:',
        s3Items: [
            { label: 'লোকাল স্টোরেজ:', text: 'অফলাইন অ্যাক্সেসের জন্য আপনার ব্যবসার ডেটা মূলত আপনার ডিভাইসে স্থানীয়ভাবে সংরক্ষিত থাকে' },
            { label: 'ক্লাউড ব্যাকআপ:', text: 'ডেটা ব্যাকআপ ও মাল্টি-ডিভাইস অ্যাক্সেসের জন্য ঐচ্ছিক ক্লাউড সিঙ্ক' },
            { label: 'এনক্রিপশন:', text: 'নিরাপদ প্রোটোকল (HTTPS/SSL) ব্যবহার করে ডেটা ট্রান্সমিশন এনক্রিপ্ট করা হয়' },
            { label: 'প্রমাণীকরণ:', text: 'অননুমোদিত প্রবেশ রোধ করতে নিরাপদ লগইন ব্যবস্থা' },
            { label: 'নিয়মিত আপডেট:', text: 'নতুন ঝুঁকি মোকাবিলায় আমরা নিয়মিত নিরাপত্তা ব্যবস্থা আপডেট করি' },
        ],
        s4Title: '4. ডেটা শেয়ারিং ও প্রকাশ',
        s4Intro: 'আমরা আপনার ব্যক্তিগত তথ্য তৃতীয় পক্ষের কাছে বিক্রি, বিনিময় বা ভাড়া দিই না। কেবল নিম্নলিখিত ক্ষেত্রেই তথ্য শেয়ার করা হতে পারে:',
        s4Items: [
            { label: 'আপনার সম্মতিতে:', text: 'যখন আপনি নির্দিষ্ট তথ্য শেয়ার করার স্পষ্ট অনুমতি দেন' },
            { label: 'পরিষেবা প্রদানকারী:', text: 'আমাদের অ্যাপ পরিচালনায় সহায়তাকারী বিশ্বস্ত তৃতীয়-পক্ষ পরিষেবা প্রদানকারীদের সাথে' },
            { label: 'আইনি সম্মতি:', text: 'আইন, আদালতের আদেশ বা সরকারি বিধি দ্বারা প্রয়োজন হলে' },
            { label: 'ব্যবসা হস্তান্তর:', text: 'কোনো একীভূতকরণ, অধিগ্রহণ বা সম্পদ বিক্রয়ের ক্ষেত্রে' },
            { label: 'অধিকারের সুরক্ষা:', text: 'আমাদের বা আমাদের ব্যবহারকারীদের অধিকার, সম্পত্তি বা নিরাপত্তা রক্ষায়' },
        ],
        s5Title: '5. আপনার ডেটা অধিকার',
        s5Intro: 'আপনার ডেটা সম্পর্কে আপনার নিম্নলিখিত অধিকার রয়েছে:',
        s5Items: [
            { label: 'অ্যাক্সেস:', text: 'আপনার ব্যক্তিগত ডেটা দেখার অনুরোধ করুন' },
            { label: 'সংশোধন:', text: 'ভুল বা অসম্পূর্ণ ডেটা সংশোধনের অনুরোধ করুন' },
            { label: 'মুছে ফেলা:', text: 'আপনার ব্যক্তিগত ডেটা মুছে ফেলার অনুরোধ করুন (আইনি সংরক্ষণ নিয়ম সাপেক্ষে)' },
            { label: 'এক্সপোর্ট:', text: 'আপনার ব্যবসার ডেটা পোর্টেবল ফরম্যাটে এক্সপোর্ট করুন' },
            { label: 'অপ্ট-আউট:', text: 'মার্কেটিং বার্তা থেকে আনসাবস্ক্রাইব করুন' },
            { label: 'ডেটা পোর্টেবিলিটি:', text: 'আপনার ডেটা অন্য পরিষেবা প্রদানকারীর কাছে স্থানান্তর করুন' },
        ],
        s6Title: '6. কুকিজ ও ট্র্যাকিং',
        s6Intro: 'আপনার অভিজ্ঞতা উন্নত করতে আমরা কুকিজ এবং অনুরূপ ট্র্যাকিং প্রযুক্তি ব্যবহার করি:',
        s6Items: [
            { label: 'প্রয়োজনীয় কুকিজ:', text: 'মৌলিক কার্যকারিতা ও লগইনের জন্য অপরিহার্য' },
            { label: 'পছন্দসমূহ কুকিজ:', text: 'আপনার সেটিংস এবং পছন্দ মনে রাখে' },
            { label: 'অ্যানালিটিক্স কুকিজ:', text: 'ব্যবহারকারীরা অ্যাপের সাথে কীভাবে যুক্ত হন তা বুঝতে সাহায্য করে' },
        ],
        s6Outro: 'আপনি ব্রাউজার সেটিংসের মাধ্যমে কুকি নিয়ন্ত্রণ করতে পারেন, তবে কিছু কুকি বন্ধ করলে কার্যকারিতা সীমিত হতে পারে।',
        s7Title: '7. তৃতীয়-পক্ষ পরিষেবা',
        s7Intro: 'উন্নত সুবিধার জন্য আমাদের অ্যাপ তৃতীয়-পক্ষ পরিষেবার সাথে যুক্ত হতে পারে:',
        s7Items: [
            'UPI এবং অন্যান্য পেমেন্ট প্রক্রিয়াকরণের জন্য পেমেন্ট গেটওয়ে',
            'ইনভয়েস ও বিজ্ঞপ্তি পাঠানোর জন্য ইমেল পরিষেবা',
            'গ্রাহক যোগাযোগের জন্য WhatsApp Business API',
            'অ্যাপ উন্নত করার জন্য অ্যানালিটিক্স পরিষেবা',
        ],
        s7Outro: 'এই তৃতীয় পক্ষগুলোর নিজস্ব গোপনীয়তা নীতি রয়েছে এবং আমরা তা পড়ে দেখার পরামর্শ দিই।',
        s8Title: '8. শিশুদের গোপনীয়তা',
        s8Body: 'BillGST ব্যবসায়িক ব্যবহারের জন্য তৈরি এবং ১৮ বছরের কম বয়সীদের জন্য নয়। আমরা জেনেশুনে শিশুদের কাছ থেকে ব্যক্তিগত তথ্য সংগ্রহ করি না।',
        s9Title: '9. ডেটা সংরক্ষণ সময়কাল',
        s9Intro: 'পরিষেবা প্রদান ও আইনি বাধ্যবাধকতা পূরণের জন্য প্রয়োজনীয় সময় পর্যন্ত আমরা আপনার ডেটা সংরক্ষণ করি:',
        s9Items: [
            { label: 'সক্রিয় অ্যাকাউন্ট:', text: 'আপনার অ্যাকাউন্ট সক্রিয় থাকা পর্যন্ত ডেটা সংরক্ষিত থাকে' },
            { label: 'কর সম্মতি:', text: 'ভারতীয় কর আইন অনুযায়ী লেনদেনের রেকর্ড ৭ বছর পর্যন্ত রাখা হতে পারে' },
            { label: 'মুছে ফেলা অ্যাকাউন্ট:', text: 'অ্যাকাউন্ট মুছে ফেলার ৯০ দিনের মধ্যে ব্যক্তিগত ডেটা অপসারণ করা হয়' },
        ],
        s10Title: '10. আন্তর্জাতিক ডেটা স্থানান্তর',
        s10Body: 'আপনার ডেটা মূলত ভারতের মধ্যেই সংরক্ষিত থাকে। যদি ডেটা আন্তর্জাতিকভাবে স্থানান্তরিত হয়, তবে ভারতীয় ডেটা সুরক্ষা আইন অনুযায়ী উপযুক্ত সুরক্ষা নিশ্চিত করা হয়।',
        s11Title: '11. এই নীতিতে আপডেট',
        s11Intro: 'আমরা সময়ে সময়ে এই গোপনীয়তা নীতি আপডেট করতে পারি। গুরুত্বপূর্ণ পরিবর্তনের বিষয়ে আমরা নিম্নলিখিত মাধ্যমে জানাব:',
        s11Items: [
            'অ্যাপের ভেতরে বিজ্ঞপ্তি',
            'নিবন্ধিত ব্যবহারকারীদের ইমেল বিজ্ঞপ্তি',
            '"সর্বশেষ আপডেট" তারিখসহ আমাদের ওয়েবসাইটে আপডেট',
        ],
        s11Outro: 'পরিবর্তনের পরে BillGST ব্যবহার অব্যাহত রাখলে তা আপডেট করা নীতি গ্রহণের শামিল হবে।',
        s12Title: '12. আমাদের সাথে যোগাযোগ করুন',
        s12Intro: 'এই গোপনীয়তা নীতি সম্পর্কে আপনার কোনো প্রশ্ন বা অনুরোধ থাকলে অনুগ্রহ করে যোগাযোগ করুন:',
        supportName: 'BillGST সাপোর্ট',
        emailLabel: 'ইমেল:',
        websiteLabel: 'ওয়েবসাইট:',
        addressLabel: 'ঠিকানা:',
        addressValue: 'ভারত',
        s13Title: '13. সম্মতি',
        s13Body: 'BillGST ব্যবহার করার মাধ্যমে, আপনি এই গোপনীয়তা নীতিতে বর্ণিত অনুযায়ী আপনার তথ্য সংগ্রহ, ব্যবহার ও প্রক্রিয়াকরণে সম্মতি দিচ্ছেন।',
        mattersTitle: 'আপনার গোপনীয়তা গুরুত্বপূর্ণ',
        mattersBody: 'আমরা স্বচ্ছতা এবং আপনার গোপনীয়তা রক্ষায় প্রতিশ্রুতিবদ্ধ। আপনার কোনো প্রশ্ন থাকলে আমরা সাহায্য করতে সর্বদা প্রস্তুত।',
        copyright: '© 2026 BillGST. সর্বস্বত্ব সংরক্ষিত।',
    },
    kn: {
        brandTagline: 'ವೃತ್ತಿಪರ ಬಿಲ್ಲಿಂಗ್',
        navHome: 'ಮುಖಪುಟ',
        navAbout: 'ನಮ್ಮ ಬಗ್ಗೆ',
        navLogin: 'ಲಾಗಿನ್',
        languageAria: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',
        pageTitle: 'ಗೌಪ್ಯತಾ ನೀತಿ (Privacy Policy)',
        lastUpdatedLabel: 'ಕೊನೆಯ ನವೀಕರಣ:',
        lastUpdatedDate: 'ಜನವರಿ 11, 2026',
        intro: 'BillGST ("ನಾವು", "ನಮ್ಮ") ಗೆ ಸ್ವಾಗತ. ನಿಮ್ಮ ಗೌಪ್ಯತೆಯನ್ನು ರಕ್ಷಿಸಲು ಮತ್ತು ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯ ಸುರಕ್ಷತೆಯನ್ನು ಖಚಿತಪಡಿಸಲು ನಾವು ಬದ್ಧರಾಗಿದ್ದೇವೆ. ನೀವು ನಮ್ಮ GST ಬಿಲ್ಲಿಂಗ್ ಮತ್ತು ಇನ್ವೆಂಟರಿ ನಿರ್ವಹಣಾ ಸಾಫ್ಟ್‌ವೇರ್ ಬಳಸುವಾಗ ನಾವು ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ಹೇಗೆ ಸಂಗ್ರಹಿಸುತ್ತೇವೆ, ಬಳಸುತ್ತೇವೆ ಮತ್ತು ರಕ್ಷಿಸುತ್ತೇವೆ ಎಂಬುದನ್ನು ಈ ನೀತಿ ವಿವರಿಸುತ್ತದೆ.',
        s1Title: '1. ನಾವು ಸಂಗ್ರಹಿಸುವ ಮಾಹಿತಿ',
        s1_1Title: '1.1 ನೀವು ಒದಗಿಸುವ ಮಾಹಿತಿ',
        s1_1Items: [
            { label: 'ಖಾತೆ ಮಾಹಿತಿ:', text: 'ನೋಂದಾಯಿಸುವಾಗ ಹೆಸರು, ಇಮೇಲ್ ವಿಳಾಸ, ಫೋನ್ ಸಂಖ್ಯೆ ಮತ್ತು ವ್ಯಾಪಾರದ ವಿವರಗಳು' },
            { label: 'ವ್ಯಾಪಾರ ಡೇಟಾ:', text: 'GST ಸಂಖ್ಯೆ, ವ್ಯಾಪಾರದ ಹೆಸರು, ವಿಳಾಸ ಮತ್ತು ವ್ಯಾಪಾರ ಸಂಬಂಧಿತ ಇತರ ಮಾಹಿತಿ' },
            { label: 'ವಹಿವಾಟು ಡೇಟಾ:', text: 'ಇನ್‌ವಾಯ್ಸ್ ವಿವರಗಳು, ಗ್ರಾಹಕರ ಮಾಹಿತಿ, ಉತ್ಪನ್ನ/ಸೇವೆ ವಿವರಗಳು ಮತ್ತು ಪಾವತಿ ದಾಖಲೆಗಳು' },
            { label: 'ಸ್ಟೋರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು:', text: 'UPI ವಿವರಗಳು, ಬ್ಯಾಂಕ್ ಮಾಹಿತಿ ಮತ್ತು ವ್ಯಾಪಾರ ಸೆಟ್ಟಿಂಗ್‌ಗಳು' },
        ],
        s1_2Title: '1.2 ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಂಗ್ರಹಿಸುವ ಮಾಹಿತಿ',
        s1_2Items: [
            { label: 'ಬಳಕೆ ಡೇಟಾ:', text: 'ನೀವು ನಮ್ಮ ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ಹೇಗೆ ಬಳಸುತ್ತೀರಿ ಎಂಬ ಮಾಹಿತಿ' },
            { label: 'ಸಾಧನ ಮಾಹಿತಿ:', text: 'ಸಾಧನದ ಪ್ರಕಾರ, ಆಪರೇಟಿಂಗ್ ಸಿಸ್ಟಮ್, ಬ್ರೌಸರ್ ಪ್ರಕಾರ ಮತ್ತು IP ವಿಳಾಸ' },
            { label: 'ಕುಕೀಗಳು ಮತ್ತು ತತ್ಸಮಾನ ತಂತ್ರಜ್ಞಾನ:', text: 'ಬಳಕೆದಾರ ಅನುಭವವನ್ನು ಸುಧಾರಿಸಲು ಮತ್ತು ಬಳಕೆಯ ಮಾದರಿಯನ್ನು ವಿಶ್ಲೇಷಿಸಲು' },
        ],
        s2Title: '2. ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ನಾವು ಹೇಗೆ ಬಳಸುತ್ತೇವೆ',
        s2Intro: 'ಸಂಗ್ರಹಿಸಿದ ಮಾಹಿತಿಯನ್ನು ನಾವು ಈ ಕೆಳಗಿನವುಗಳಿಗೆ ಬಳಸುತ್ತೇವೆ:',
        s2Items: [
            'ನಮ್ಮ ಬಿಲ್ಲಿಂಗ್ ಮತ್ತು ಇನ್ವೆಂಟರಿ ನಿರ್ವಹಣೆ ಸೇವೆಗಳನ್ನು ಒದಗಿಸಲು ಮತ್ತು ನಿರ್ವಹಿಸಲು',
            'ವಹಿವಾಟುಗಳನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲು ಮತ್ತು ಇನ್‌ವಾಯ್ಸ್‌ಗಳನ್ನು ರಚಿಸಲು',
            'ನಿಮ್ಮ ಖಾತೆ ಮತ್ತು ವಹಿವಾಟುಗಳ ಕುರಿತು ಪ್ರಮುಖ ಅಧಿಸೂಚನೆಗಳನ್ನು ಕಳುಹಿಸಲು',
            'ನಮ್ಮ ಅಪ್ಲಿಕೇಶನ್ ಕಾರ್ಯಕ್ಷಮತೆಯನ್ನು ಸುಧಾರಿಸಲು ಮತ್ತು ಆಪ್ಟಿಮೈಜ್ ಮಾಡಲು',
            'ಗ್ರಾಹಕ ಬೆಂಬಲ ನೀಡಲು ಮತ್ತು ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಲು',
            'GST ನಿಯಮಗಳು ಮತ್ತು ತೆರಿಗೆ ಕಾನೂನುಗಳ ಪಾಲನೆಯನ್ನು ಖಚಿತಪಡಿಸಲು',
            'ವಂಚನೆ ಅಥವಾ ಅನಧಿಕೃತ ಪ್ರವೇಶವನ್ನು ಪತ್ತೆಹಚ್ಚಿ ತಡೆಯಲು',
            'ಬಳಕೆದಾರರ ಅನುಭವವನ್ನು ಹೆಚ್ಚಿಸಲು ಬಳಕೆಯ ಮಾದರಿಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಲು',
        ],
        s3Title: '3. ಡೇಟಾ ಸಂಗ್ರಹಣೆ ಮತ್ತು ಭದ್ರತೆ',
        s3Intro: 'ನಿಮ್ಮ ಡೇಟಾವನ್ನು ರಕ್ಷಿಸಲು ನಾವು ಉದ್ಯಮ-ಮಟ್ಟದ ಭದ್ರತಾ ಕ್ರಮಗಳನ್ನು ಜಾರಿಗೆ ತರುತ್ತೇವೆ:',
        s3Items: [
            { label: 'ಲೋಕಲ್ ಸ್ಟೋರೇಜ್:', text: 'ಆಫ್‌ಲೈನ್ ಪ್ರವೇಶಕ್ಕಾಗಿ ನಿಮ್ಮ ವ್ಯಾಪಾರ ಡೇಟಾವನ್ನು ಮುಖ್ಯವಾಗಿ ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿ ಸ್ಥಳೀಯವಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗುತ್ತದೆ' },
            { label: 'ಕ್ಲೌಡ್ ಬ್ಯಾಕಪ್:', text: 'ಡೇಟಾ ಬ್ಯಾಕಪ್ ಮತ್ತು ಬಹು-ಸಾಧನ ಪ್ರವೇಶಕ್ಕಾಗಿ ಐಚ್ಛಿಕ ಕ್ಲೌಡ್ ಸಿಂಕ್' },
            { label: 'ಎನ್‌ಕ್ರಿಪ್ಷನ್:', text: 'ಸುರಕ್ಷಿತ ಪ್ರೋಟೋಕಾಲ್‌ಗಳ (HTTPS/SSL) ಮೂಲಕ ಡೇಟಾ ಪ್ರಸರಣವನ್ನು ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಲಾಗುತ್ತದೆ' },
            { label: 'ದೃಢೀಕರಣ:', text: 'ಅನಧಿಕೃತ ಪ್ರವೇಶವನ್ನು ತಡೆಯಲು ಸುರಕ್ಷಿತ ಲಾಗಿನ್ ವ್ಯವಸ್ಥೆಗಳು' },
            { label: 'ನಿಯಮಿತ ನವೀಕರಣಗಳು:', text: 'ಹೊಸ ಬೆದರಿಕೆಗಳನ್ನು ಎದುರಿಸಲು ನಾವು ನಿಯಮಿತವಾಗಿ ಭದ್ರತಾ ಕ್ರಮಗಳನ್ನು ನವೀಕರಿಸುತ್ತೇವೆ' },
        ],
        s4Title: '4. ಡೇಟಾ ಹಂಚಿಕೆ ಮತ್ತು ಬಹಿರಂಗಪಡಿಸುವಿಕೆ',
        s4Intro: 'ನಾವು ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಮೂರನೇ ವ್ಯಕ್ತಿಗಳಿಗೆ ಮಾರಾಟ ಮಾಡುವುದಿಲ್ಲ ಅಥವಾ ಬಾಡಿಗೆಗೆ ನೀಡುವುದಿಲ್ಲ. ಈ ಸಂದರ್ಭಗಳಲ್ಲಿ ಮಾತ್ರ ಹಂಚಿಕೊಳ್ಳಬಹುದು:',
        s4Items: [
            { label: 'ನಿಮ್ಮ ಸಮ್ಮತಿಯೊಂದಿಗೆ:', text: 'ನಿರ್ದಿಷ್ಟ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಲು ನೀವು ಸ್ಪಷ್ಟವಾಗಿ ಅನುಮತಿ ನೀಡಿದಾಗ' },
            { label: 'ಸೇವಾ ಪೂರೈಕೆದಾರರು:', text: 'ನಮ್ಮ ಅಪ್ಲಿಕೇಶನ್ ನಿರ್ವಹಣೆಯಲ್ಲಿ ಸಹಾಯ ಮಾಡುವ ವಿಶ್ವಾಸಾರ್ಹ ಸೇವಾ ಪೂರೈಕೆದಾರರೊಂದಿಗೆ' },
            { label: 'ಕಾನೂನು ಪಾಲನೆ:', text: 'ಕಾನೂನು, ನ್ಯಾಯಾಲಯದ ಆದೇಶ ಅಥವಾ ಸರ್ಕಾರಿ ನಿಯಮಗಳಿಂದ ಅಗತ್ಯವಾದಾಗ' },
            { label: 'ವ್ಯಾಪಾರ ವರ್ಗಾವಣೆ:', text: 'ವಿಲೀನ, ಸ್ವಾಧೀನ ಅಥವಾ ಆಸ್ತಿ ಮಾರಾಟಕ್ಕೆ ಸಂಬಂಧಿಸಿದಂತೆ' },
            { label: 'ಹಕ್ಕುಗಳ ರಕ್ಷಣೆ:', text: 'ನಮ್ಮ ಅಥವಾ ಬಳಕೆದಾರರ ಹಕ್ಕುಗಳು, ಆಸ್ತಿ ಅಥವಾ ಸುರಕ್ಷತೆಯನ್ನು ರಕ್ಷಿಸಲು' },
        ],
        s5Title: '5. ನಿಮ್ಮ ಡೇಟಾ ಹಕ್ಕುಗಳು',
        s5Intro: 'ನಿಮ್ಮ ಡೇಟಾ ಕುರಿತು ನಿಮಗೆ ಈ ಕೆಳಗಿನ ಹಕ್ಕುಗಳಿವೆ:',
        s5Items: [
            { label: 'ಪ್ರವೇಶ:', text: 'ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಡೇಟಾಗೆ ಪ್ರವೇಶವನ್ನು ವಿನಂತಿಸಿ' },
            { label: 'ತಿದ್ದುಪಡಿ:', text: 'ತಪ್ಪಾದ ಅಥವಾ ಅಪೂರ್ಣ ಡೇಟಾವನ್ನು ಸರಿಪಡಿಸಲು ವಿನಂತಿಸಿ' },
            { label: 'ಅಳಿಸುವಿಕೆ:', text: 'ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಡೇಟಾವನ್ನು ಅಳಿಸಲು ವಿನಂತಿಸಿ (ಕಾನೂನು ನಿಯಮಗಳಿಗೆ ಒಳಪಟ್ಟು)' },
            { label: 'ರಫ್ತು:', text: 'ನಿಮ್ಮ ವ್ಯಾಪಾರ ಡೇಟಾವನ್ನು ಪೋರ್ಟಬಲ್ ರೂಪದಲ್ಲಿ ಎಕ್ಸ್‌ಪೋರ್ಟ್ ಮಾಡಿ' },
            { label: 'ಆಪ್ಟ್-ಔಟ್:', text: 'ಮಾರ್ಕೆಟಿಂಗ್ ಸಂದೇಶಗಳಿಂದ ಅನ್‌ಸಬ್‌ಸ್ಕ್ರೈಬ್ ಮಾಡಿ' },
            { label: 'ಡೇಟಾ ಪೋರ್ಟಬಿಲಿಟಿ:', text: 'ನಿಮ್ಮ ಡೇಟಾವನ್ನು ಮತ್ತೊಂದು ಸೇವಾ ಪೂರೈಕೆದಾರರಿಗೆ ವರ್ಗಾಯಿಸಿ' },
        ],
        s6Title: '6. ಕುಕೀಗಳು ಮತ್ತು ಟ್ರ್ಯಾಕಿಂಗ್',
        s6Intro: 'ನಿಮ್ಮ ಅನುಭವವನ್ನು ಸುಧಾರಿಸಲು ನಾವು ಕುಕೀಗಳು ಮತ್ತು ತತ್ಸಮಾನ ತಂತ್ರಜ್ಞಾನಗಳನ್ನು ಬಳಸುತ್ತೇವೆ:',
        s6Items: [
            { label: 'ಅಗತ್ಯ ಕುಕೀಗಳು:', text: 'ಮೂಲಭೂತ ಕಾರ್ಯಕ್ಷಮತೆ ಮತ್ತು ಲಾಗಿನ್‌ಗೆ ಅಗತ್ಯ' },
            { label: 'ಆದ್ಯತೆ ಕುಕೀಗಳು:', text: 'ನಿಮ್ಮ ಸೆಟ್ಟಿಂಗ್‌ಗಳು ಮತ್ತು ಆದ್ಯತೆಗಳನ್ನು ನೆನಪಿನಲ್ಲಿಡುತ್ತವೆ' },
            { label: 'ವಿಶ್ಲೇಷಣಾ ಕುಕೀಗಳು:', text: 'ಬಳಕೆದಾರರು ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ಹೇಗೆ ಬಳಸುತ್ತಾರೆ ಎಂಬುದನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ' },
        ],
        s6Outro: 'ನಿಮ್ಮ ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳ ಮೂಲಕ ಕುಕೀ ಆದ್ಯತೆಗಳನ್ನು ನಿಯಂತ್ರಿಸಬಹುದು, ಆದರೆ ಕೆಲವು ಕುಕೀಗಳನ್ನು ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಿದರೆ ಕಾರ್ಯಕ್ಷಮತೆ ಸೀಮಿತವಾಗಬಹುದು.',
        s7Title: '7. ಮೂರನೇ ವ್ಯಕ್ತಿಯ ಸೇವೆಗಳು',
        s7Intro: 'ಉತ್ತಮ ಸೌಲಭ್ಯಗಳಿಗಾಗಿ ನಮ್ಮ ಅಪ್ಲಿಕೇಶನ್ ಮೂರನೇ ವ್ಯಕ್ತಿಯ ಸೇವೆಗಳೊಂದಿಗೆ ಸಂಪರ್ಕಗೊಳ್ಳಬಹುದು:',
        s7Items: [
            'UPI ಮತ್ತು ಇತರ ಪಾವತಿಗಳಿಗಾಗಿ ಪೇಮೆಂಟ್ ಗೇಟ್‌ವೇಗಳು',
            'ಇನ್‌ವಾಯ್ಸ್ ಮತ್ತು ಅಧಿಸೂಚನೆಗಳನ್ನು ಕಳುಹಿಸಲು ಇಮೇಲ್ ಸೇವೆಗಳು',
            'ಗ್ರಾಹಕರ ಸಂವಹನಕ್ಕಾಗಿ WhatsApp Business API',
            'ಅಪ್ಲಿಕೇಶನ್ ಸುಧಾರಿಸಲು ಅನಾಲಿಟಿಕ್ಸ್ ಸೇವೆಗಳು',
        ],
        s7Outro: 'ಈ ಮೂರನೇ ವ್ಯಕ್ತಿಗಳಿಗೆ ತಮ್ಮದೇ ಆದ ಗೌಪ್ಯತಾ ನೀತಿಗಳಿವೆ; ಅವುಗಳನ್ನು ಓದಲು ನಾವು ಶಿಫಾರಸು ಮಾಡುತ್ತೇವೆ.',
        s8Title: '8. ಮಕ್ಕಳ ಗೌಪ್ಯತೆ',
        s8Body: 'BillGST ವ್ಯಾಪಾರ ಬಳಕೆಗಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ ಮತ್ತು 18 ವರ್ಷದೊಳಗಿನವರಿಗೆ ಉದ್ದೇಶಿಸಿಲ್ಲ. ನಾವು ಉದ್ದೇಶಪೂರ್ವಕವಾಗಿ ಮಕ್ಕಳಿಂದ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ.',
        s9Title: '9. ಡೇಟಾ ಉಳಿಸಿಕೊಳ್ಳುವಿಕೆ',
        s9Intro: 'ಸೇವೆಗಳನ್ನು ಒದಗಿಸಲು ಮತ್ತು ಕಾನೂನು ಬಾಧ್ಯತೆಗಳನ್ನು ಪೂರೈಸಲು ಅಗತ್ಯವಿರುವಷ್ಟು ಕಾಲ ನಾವು ನಿಮ್ಮ ಡೇಟಾವನ್ನು ಉಳಿಸಿಕೊಳ್ಳುತ್ತೇವೆ:',
        s9Items: [
            { label: 'ಸಕ್ರಿಯ ಖಾತೆಗಳು:', text: 'ನಿಮ್ಮ ಖಾತೆ ಸಕ್ರಿಯವಾಗಿರುವವರೆಗೆ ಡೇಟಾ ಸಂಗ್ರಹಿಸಲಾಗುತ್ತದೆ' },
            { label: 'ತೆರಿಗೆ ಪಾಲನೆ:', text: 'ಭಾರತೀಯ ತೆರಿಗೆ ಕಾನೂನುಗಳ ಪ್ರಕಾರ ವಹಿವಾಟು ದಾಖಲೆಗಳನ್ನು 7 ವರ್ಷಗಳವರೆಗೆ ಇರಿಸಬಹುದು' },
            { label: 'ಅಳಿಸಿದ ಖಾತೆಗಳು:', text: 'ಖಾತೆ ಅಳಿಸಿದ 90 ದಿನಗಳಲ್ಲಿ ವೈಯಕ್ತಿಕ ಡೇಟಾವನ್ನು ತೆಗೆದುಹಾಕಲಾಗುತ್ತದೆ' },
        ],
        s10Title: '10. ಅಂತರರಾಷ್ಟ್ರೀಯ ಡೇಟಾ ವರ್ಗಾವಣೆ',
        s10Body: 'ನಿಮ್ಮ ಡೇಟಾವನ್ನು ಮುಖ್ಯವಾಗಿ ಭಾರತದೊಳಗೆ ಸಂಗ್ರಹಿಸಲಾಗುತ್ತದೆ. ಡೇಟಾವನ್ನು ಅಂತರರಾಷ್ಟ್ರೀಯವಾಗಿ ವರ್ಗಾಯಿಸಿದರೆ, ಭಾರತೀಯ ಡೇಟಾ ಸಂರಕ್ಷಣಾ ಕಾನೂನುಗಳ ಪ್ರಕಾರ ಸೂಕ್ತ ಸುರಕ್ಷತೆಗಳನ್ನು ಖಚಿತಪಡಿಸಲಾಗುತ್ತದೆ.',
        s11Title: '11. ಈ ನೀತಿಯಲ್ಲಿ ನವೀಕರಣಗಳು',
        s11Intro: 'ನಾವು ಕಾಲಕಾಲಕ್ಕೆ ಈ ಗೌಪ್ಯತಾ ನೀತಿಯನ್ನು ನವೀಕರಿಸಬಹುದು. ಪ್ರಮುಖ ಬದಲಾವಣೆಗಳನ್ನು ಈ ಮೂಲಕ ತಿಳಿಸುತ್ತೇವೆ:',
        s11Items: [
            'ಅಪ್ಲಿಕೇಶನ್ ಒಳಗಿನ ಅಧಿಸೂಚನೆಗಳು',
            'ನೋಂದಾಯಿತ ಬಳಕೆದಾರರಿಗೆ ಇಮೇಲ್ ಅಧಿಸೂಚನೆಗಳು',
            '"ಕೊನೆಯ ನವೀಕರಣ" ದಿನಾಂಕದೊಂದಿಗೆ ನಮ್ಮ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ನವೀಕರಣಗಳು',
        ],
        s11Outro: 'ಬದಲಾವಣೆಗಳ ನಂತರ BillGST ಬಳಕೆಯನ್ನು ಮುಂದುವರಿಸುವುದು ನವೀಕರಿಸಿದ ನೀತಿಯನ್ನು ಒಪ್ಪಿಕೊಂಡಂತೆ ಆಗುತ್ತದೆ.',
        s12Title: '12. ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ',
        s12Intro: 'ಈ ಗೌಪ್ಯತಾ ನೀತಿಯ ಕುರಿತು ನಿಮಗೆ ಪ್ರಶ್ನೆಗಳು ಅಥವಾ ವಿನಂತಿಗಳಿದ್ದರೆ ದಯವಿಟ್ಟು ಸಂಪರ್ಕಿಸಿ:',
        supportName: 'BillGST ಬೆಂಬಲ',
        emailLabel: 'ಇಮೇಲ್:',
        websiteLabel: 'ವೆಬ್‌ಸೈಟ್:',
        addressLabel: 'ವಿಳಾಸ:',
        addressValue: 'ಭಾರತ',
        s13Title: '13. ಸಮ್ಮತಿ',
        s13Body: 'BillGST ಬಳಸುವ ಮೂಲಕ, ಈ ಗೌಪ್ಯತಾ ನೀತಿಯಲ್ಲಿ ವಿವರಿಸಿದಂತೆ ನಿಮ್ಮ ಮಾಹಿತಿಯ ಸಂಗ್ರಹಣೆ, ಬಳಕೆ ಮತ್ತು ಪ್ರಕ್ರಿಯೆಗೆ ನೀವು ಸಮ್ಮತಿಸುತ್ತೀರಿ.',
        mattersTitle: 'ನಿಮ್ಮ ಗೌಪ್ಯತೆ ಮುಖ್ಯವಾಗಿದೆ',
        mattersBody: 'ಪಾರದರ್ಶಕತೆ ಮತ್ತು ನಿಮ್ಮ ಗೌಪ್ಯತೆಯನ್ನು ರಕ್ಷಿಸಲು ನಾವು ಬದ್ಧರಾಗಿದ್ದೇವೆ. ನಿಮಗೆ ಯಾವುದೇ ಪ್ರಶ್ನೆಗಳಿದ್ದರೆ ಸಹಾಯ ಮಾಡಲು ನಾವು ಸಿದ್ಧರಿದ್ದೇವೆ.',
        copyright: '© 2026 BillGST. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
    },
    ml: {
        brandTagline: 'പ്രൊഫഷണൽ ബില്ലിംഗ്',
        navHome: 'ഹോം',
        navAbout: 'ഞങ്ങളെക്കുറിച്ച്',
        navLogin: 'ലോഗിൻ',
        languageAria: 'ഭാഷ തിരഞ്ഞെടുക്കുക',
        pageTitle: 'സ്വകാര്യതാ നയം (Privacy Policy)',
        lastUpdatedLabel: 'അവസാന അപ്‌ഡേറ്റ്:',
        lastUpdatedDate: 'ജനുവരി 11, 2026',
        intro: 'BillGST ("ഞങ്ങൾ", "ഞങ്ങളുടെ") ലേക്ക് സ്വാഗതം. നിങ്ങളുടെ സ്വകാര്യത സംരക്ഷിക്കുന്നതിനും വ്യക്തിഗത വിവരങ്ങളുടെ സുരക്ഷ ഉറപ്പാക്കുന്നതിനും ഞങ്ങൾ പ്രതിജ്ഞാബദ്ധരാണ്. ഞങ്ങളുടെ GST ബില്ലിംഗ്, ഇൻവെന്ററി മാനേജ്‌മെന്റ് സോഫ്റ്റ്‌വെയർ ഉപയോഗിക്കുമ്പോൾ നിങ്ങളുടെ വിവരങ്ങൾ എങ്ങനെ ശേഖരിക്കുകയും ഉപയോഗിക്കുകയും സംരക്ഷിക്കുകയും ചെയ്യുന്നു എന്ന് ഈ നയം വിശദീകരിക്കുന്നു.',
        s1Title: '1. ഞങ്ങൾ ശേഖരിക്കുന്ന വിവരങ്ങൾ',
        s1_1Title: '1.1 നിങ്ങൾ നൽകുന്ന വിവരങ്ങൾ',
        s1_1Items: [
            { label: 'അക്കൗണ്ട് വിവരങ്ങൾ:', text: 'രജിസ്റ്റർ ചെയ്യുമ്പോൾ പേര്, ഇമെയിൽ വിലാസം, ഫോൺ നമ്പർ, ബിസിനസ്സ് വിവരങ്ങൾ' },
            { label: 'ബിസിനസ്സ് ഡാറ്റ:', text: 'GST നമ്പർ, ബിസിനസ്സ് പേര്, വിലാസം, മറ്റ് ബിസിനസ്സ് വിവരങ്ങൾ' },
            { label: 'ഇടപാട് ഡാറ്റ:', text: 'ഇൻവോയ്സ് വിവരങ്ങൾ, ഉപഭോക്തൃ വിവരങ്ങൾ, ഉൽപ്പന്ന/സേവന വിവരങ്ങൾ, പേയ്‌മെന്റ് രേഖകൾ' },
            { label: 'സ്റ്റോർ ക്രമീകരണങ്ങൾ:', text: 'UPI വിവരങ്ങൾ, ബാങ്ക് വിവരങ്ങൾ, ബിസിനസ്സ് സെറ്റിംഗ്‌സ്' },
        ],
        s1_2Title: '1.2 സ്വയമേവ ശേഖരിക്കുന്ന വിവരങ്ങൾ',
        s1_2Items: [
            { label: 'ഉപയോഗ ഡാറ്റ:', text: 'ഞങ്ങളുടെ ആപ്ലിക്കേഷൻ നിങ്ങൾ എങ്ങനെ ഉപയോഗിക്കുന്നു എന്ന വിവരം' },
            { label: 'ഉപകരണ വിവരങ്ങൾ:', text: 'ഉപകരണ തരം, ഓപ്പറേറ്റിംഗ് സിസ്റ്റം, ബ്രൗസർ തരം, IP വിലാസം' },
            { label: 'കുക്കികളും സമാന സാങ്കേതികവിദ്യകളും:', text: 'ഉപയോക്തൃ അനുഭവം മെച്ചപ്പെടുത്തുന്നതിനും ഉപയോഗ രീതികൾ വിശകലനം ചെയ്യുന്നതിനും' },
        ],
        s2Title: '2. നിങ്ങളുടെ വിവരങ്ങൾ ഞങ്ങൾ എങ്ങനെ ഉപയോഗിക്കുന്നു',
        s2Intro: 'ശേഖരിച്ച വിവരങ്ങൾ ഞങ്ങൾ താഴെ പറയുന്നവയ്ക്കായി ഉപയോഗിക്കുന്നു:',
        s2Items: [
            'ഞങ്ങളുടെ ബില്ലിംഗ്, ഇൻവെന്ററി മാനേജ്‌മെന്റ് സേവനങ്ങൾ നൽകാനും പരിപാലിക്കാനും',
            'ഇടപാടുകൾ പ്രോസസ്സ് ചെയ്യാനും ഇൻവോയ്സുകൾ നിർമ്മിക്കാനും',
            'അക്കൗണ്ടിനെയും ഇടപാടുകളെയും കുറിച്ചുള്ള പ്രധാന അറിയിപ്പുകൾ അയയ്ക്കാൻ',
            'ആപ്ലിക്കേഷന്റെ പ്രവർത്തനം മെച്ചപ്പെടുത്താനും ഒപ്റ്റിമൈസ് ചെയ്യാനും',
            'ഉപഭോക്തൃ പിന്തുണ നൽകാനും നിങ്ങളുടെ ചോദ്യങ്ങൾക്ക് മറുപടി നൽകാനും',
            'GST ചട്ടങ്ങളും നികുതി നിയമങ്ങളും പാലിക്കുന്നുണ്ടെന്ന് ഉറപ്പാക്കാൻ',
            'വഞ്ചനയോ അനധികൃത പ്രവേശനമോ കണ്ടെത്തി തടയാൻ',
            'ഉപയോക്തൃ അനുഭവം മെച്ചപ്പെടുത്തുന്നതിന് ഉപയോഗ രീതികൾ വിശകലനം ചെയ്യാൻ',
        ],
        s3Title: '3. ഡാറ്റ സംഭരണവും സുരക്ഷയും',
        s3Intro: 'നിങ്ങളുടെ ഡാറ്റ സംരക്ഷിക്കാൻ ഞങ്ങൾ വ്യവസായ-നിലവാരത്തിലുള്ള സുരക്ഷാ നടപടികൾ സ്വീകരിക്കുന്നു:',
        s3Items: [
            { label: 'ലോക്കൽ സ്റ്റോറേജ്:', text: 'ഓഫ്‌ലൈൻ ആക്‌സസിനായി നിങ്ങളുടെ ബിസിനസ്സ് ഡാറ്റ പ്രധാനമായും ഉപകരണത്തിൽ പ്രാദേശികമായി സൂക്ഷിക്കുന്നു' },
            { label: 'ക്ലൗഡ് ബാക്കപ്പ്:', text: 'ഡാറ്റ ബാക്കപ്പിനും മൾട്ടി-ഡിവൈസ് ആക്‌സസിനുമുള്ള ഓപ്ഷണൽ ക്ലൗഡ് സിങ്ക്' },
            { label: 'എൻക്രിപ്ഷൻ:', text: 'സുരക്ഷിത പ്രോട്ടോക്കോളുകൾ (HTTPS/SSL) വഴി ഡാറ്റ കൈമാറ്റം എൻക്രിപ്റ്റ് ചെയ്യുന്നു' },
            { label: 'പ്രാമാണീകരണം:', text: 'അനധികൃത പ്രവേശനം തടയാൻ സുരക്ഷിത ലോഗിൻ സംവിധാനങ്ങൾ' },
            { label: 'പതിവ് അപ്‌ഡേറ്റുകൾ:', text: 'പുതിയ ഭീഷണികളെ നേരിടാൻ സുരക്ഷാ നടപടികൾ ഞങ്ങൾ പതിവായി അപ്‌ഡേറ്റ് ചെയ്യുന്നു' },
        ],
        s4Title: '4. ഡാറ്റ പങ്കിടലും വെളിപ്പെടുത്തലും',
        s4Intro: 'ഞങ്ങൾ നിങ്ങളുടെ വ്യക്തിഗത വിവരങ്ങൾ മൂന്നാം കക്ഷികൾക്ക് വിൽക്കുകയോ വാടകയ്ക്ക് നൽകുകയോ ചെയ്യുന്നില്ല. താഴെ പറയുന്ന സാഹചര്യങ്ങളിൽ മാത്രം പങ്കിടാം:',
        s4Items: [
            { label: 'നിങ്ങളുടെ സമ്മതത്തോടെ:', text: 'പ്രത്യേക വിവരങ്ങൾ പങ്കിടാൻ നിങ്ങൾ വ്യക്തമായി അനുമതി നൽകുമ്പോൾ' },
            { label: 'സേവന ദാതാക്കൾ:', text: 'ആപ്പ് പ്രവർത്തിപ്പിക്കാൻ സഹായിക്കുന്ന വിശ്വസ്ത മൂന്നാം കക്ഷി സേവന ദാതാക്കളുമായി' },
            { label: 'നിയമപരമായ ബാധ്യത:', text: 'നിയമം, കോടതി ഉത്തരവ് അല്ലെങ്കിൽ സർക്കാർ ചട്ടങ്ങൾ ആവശ്യപ്പെടുമ്പോൾ' },
            { label: 'ബിസിനസ്സ് കൈമാറ്റങ്ങൾ:', text: 'ലയനം, ഏറ്റെടുക്കൽ അല്ലെങ്കിൽ ആസ്തി വിൽപ്പനയുമായി ബന്ധപ്പെട്ട്' },
            { label: 'അവകാശ സംരക്ഷണം:', text: 'ഞങ്ങളുടെയോ ഉപയോക്താക്കളുടെയോ അവകാശങ്ങൾ, സ്വത്ത്, സുരക്ഷ എന്നിവ സംരക്ഷിക്കാൻ' },
        ],
        s5Title: '5. നിങ്ങളുടെ ഡാറ്റ അവകാശങ്ങൾ',
        s5Intro: 'നിങ്ങളുടെ ഡാറ്റയുമായി ബന്ധപ്പെട്ട് താഴെ പറയുന്ന അവകാശങ്ങളുണ്ട്:',
        s5Items: [
            { label: 'ആക്‌സസ്:', text: 'നിങ്ങളുടെ വ്യക്തിഗത ഡാറ്റയിലേക്ക് പ്രവേശനം അഭ്യർത്ഥിക്കുക' },
            { label: 'തിരുത്തൽ:', text: 'തെറ്റായതോ അപൂർണ്ണമായതോ ആയ ഡാറ്റ തിരുത്താൻ അഭ്യർത്ഥിക്കുക' },
            { label: 'നീക്കം ചെയ്യൽ:', text: 'വ്യക്തിഗത ഡാറ്റ നീക്കം ചെയ്യാൻ അഭ്യർത്ഥിക്കുക (നിയമപരമായ വ്യവസ്ഥകൾക്ക് വിധേയമായി)' },
            { label: 'എക്സ്പോർട്ട്:', text: 'ബിസിനസ്സ് ഡാറ്റ പോർട്ടബിൾ ഫോർമാറ്റിൽ എക്സ്പോർട്ട് ചെയ്യുക' },
            { label: 'ഒഴിവാകൽ:', text: 'മാർക്കറ്റിംഗ് സന്ദേശങ്ങളിൽ നിന്ന് അൺസബ്‌സ്‌ക്രൈബ് ചെയ്യുക' },
            { label: 'ഡാറ്റ പോർട്ടബിലിറ്റി:', text: 'മറ്റൊരു സേവന ദാതാവിലേക്ക് ഡാറ്റ കൈമാറുക' },
        ],
        s6Title: '6. കുക്കികളും ട്രാക്കിംഗും',
        s6Intro: 'നിങ്ങളുടെ അനുഭവം മെച്ചപ്പെടുത്താൻ ഞങ്ങൾ കുക്കികളും സമാന സാങ്കേതികവിദ്യകളും ഉപയോഗിക്കുന്നു:',
        s6Items: [
            { label: 'അത്യാവശ്യ കുക്കികൾ:', text: 'അടിസ്ഥാന പ്രവർത്തനത്തിനും ലോഗിനും ആവശ്യമാണ്' },
            { label: 'മുൻഗണന കുക്കികൾ:', text: 'നിങ്ങളുടെ ക്രമീകരണങ്ങളും മുൻഗണനകളും ഓർമ്മിക്കുന്നു' },
            { label: 'അനലിറ്റിക്സ് കുക്കികൾ:', text: 'ഉപയോക്താക്കൾ ആപ്പുമായി എങ്ങനെ ഇടപഴകുന്നു എന്ന് മനസ്സിലാക്കാൻ സഹായിക്കുന്നു' },
        ],
        s6Outro: 'ബ്രൗസർ സെറ്റിംഗ്‌സ് വഴി കുക്കി മുൻഗണനകൾ നിയന്ത്രിക്കാം, എന്നാൽ ചില കുക്കികൾ പ്രവർത്തനരഹിതമാക്കുന്നത് സൗകര്യങ്ങൾ പരിമിതപ്പെടുത്തിയേക്കാം.',
        s7Title: '7. മൂന്നാം കക്ഷി സേവനങ്ങൾ',
        s7Intro: 'മികച്ച പ്രവർത്തനത്തിനായി ഞങ്ങളുടെ ആപ്പ് മൂന്നാം കക്ഷി സേവനങ്ങളുമായി സംയോജിപ്പിച്ചേക്കാം:',
        s7Items: [
            'UPI, മറ്റ് പേയ്‌മെന്റുകൾക്കുള്ള പേയ്‌മെന്റ് ഗേറ്റ്‌വേകൾ',
            'ഇൻവോയ്സുകളും അറിയിപ്പുകളും അയയ്ക്കുന്നതിനുള്ള ഇമെയിൽ സേവനങ്ങൾ',
            'ഉപഭോക്തൃ ആശയവിനിമയത്തിനുള്ള WhatsApp Business API',
            'ആപ്പ് മെച്ചപ്പെടുത്തുന്നതിനുള്ള അനലിറ്റിക്സ് സേവനങ്ങൾ',
        ],
        s7Outro: 'ഈ മൂന്നാം കക്ഷികൾക്ക് അവരുടേതായ സ്വകാര്യതാ നയങ്ങളുണ്ട്; അവ വായിക്കാൻ ഞങ്ങൾ ശുപാർശ ചെയ്യുന്നു.',
        s8Title: '8. കുട്ടികളുടെ സ്വകാര്യത',
        s8Body: 'BillGST ബിസിനസ്സ് ഉപയോഗത്തിനായി രൂപകൽപ്പന ചെയ്തതാണ്, 18 വയസ്സിന് താഴെയുള്ളവർക്കുള്ളതല്ല. കുട്ടികളിൽ നിന്ന് ഞങ്ങൾ അറിഞ്ഞുകൊണ്ട് വ്യക്തിഗത വിവരങ്ങൾ ശേഖരിക്കില്ല.',
        s9Title: '9. ഡാറ്റ സൂക്ഷിപ്പ്',
        s9Intro: 'സേവനങ്ങൾ നൽകാനും നിയമപരമായ ബാധ്യതകൾ പാലിക്കാനും ആവശ്യമായ കാലത്തോളം ഞങ്ങൾ നിങ്ങളുടെ ഡാറ്റ സൂക്ഷിക്കുന്നു:',
        s9Items: [
            { label: 'സജീവ അക്കൗണ്ടുകൾ:', text: 'അക്കൗണ്ട് സജീവമായിരിക്കുന്നിടത്തോളം ഡാറ്റ സൂക്ഷിക്കും' },
            { label: 'നികുതി പാലനം:', text: 'ഇന്ത്യൻ നികുതി നിയമങ്ങൾ പ്രകാരം ഇടപാട് രേഖകൾ 7 വർഷം വരെ സൂക്ഷിച്ചേക്കാം' },
            { label: 'നീക്കം ചെയ്ത അക്കൗണ്ടുകൾ:', text: 'അക്കൗണ്ട് നീക്കം ചെയ്തതിന് ശേഷം 90 ദിവസത്തിനുള്ളിൽ വ്യക്തിഗത ഡാറ്റ നീക്കം ചെയ്യും' },
        ],
        s10Title: '10. അന്താരാഷ്ട്ര ഡാറ്റ കൈമാറ്റം',
        s10Body: 'നിങ്ങളുടെ ഡാറ്റ പ്രധാനമായും ഇന്ത്യയ്ക്കുള്ളിലാണ് സംഭരിക്കുന്നത്. ഡാറ്റ അന്താരാഷ്ട്രതലത്തിൽ കൈമാറുകയാണെങ്കിൽ, ഇന്ത്യൻ ഡാറ്റ സംരക്ഷണ നിയമങ്ങൾക്കനുസൃതമായി ഉചിതമായ സുരക്ഷ ഉറപ്പാക്കും.',
        s11Title: '11. ഈ നയത്തിലെ മാറ്റങ്ങൾ',
        s11Intro: 'കാലാകാലങ്ങളിൽ ഞങ്ങൾ ഈ സ്വകാര്യതാ നയം അപ്‌ഡേറ്റ് ചെയ്‌തേക്കാം. പ്രധാന മാറ്റങ്ങൾ താഴെ പറയുന്നവയിലൂടെ അറിയിക്കും:',
        s11Items: [
            'ആപ്പിനുള്ളിലെ അറിയിപ്പുകൾ',
            'രജിസ്റ്റർ ചെയ്ത ഉപയോക്താക്കൾക്ക് ഇമെയിൽ അറിയിപ്പുകൾ',
            '"അവസാന അപ്‌ഡേറ്റ്" തീയതി സഹിതം വെബ്സൈറ്റിൽ അപ്‌ഡേറ്റുകൾ',
        ],
        s11Outro: 'മാറ്റങ്ങൾക്ക് ശേഷം BillGST തുടർന്നു ഉപയോഗിക്കുന്നത് പുതുക്കിയ നയം അംഗീകരിക്കുന്നതിന് തുല്യമാണ്.',
        s12Title: '12. ഞങ്ങളെ ബന്ധപ്പെടുക',
        s12Intro: 'ഈ സ്വകാര്യതാ നയത്തെക്കുറിച്ച് നിങ്ങൾക്ക് എന്തെങ്കിലും ചോദ്യങ്ങളോ അഭ്യർത്ഥനകളോ ഉണ്ടെങ്കിൽ ബന്ധപ്പെടുക:',
        supportName: 'BillGST സപ്പോർട്ട്',
        emailLabel: 'ഇമെയിൽ:',
        websiteLabel: 'വെബ്സൈറ്റ്:',
        addressLabel: 'വിലാസം:',
        addressValue: 'ഇന്ത്യ',
        s13Title: '13. സമ്മതം',
        s13Body: 'BillGST ഉപയോഗിക്കുന്നതിലൂടെ, ഈ സ്വകാര്യതാ നയത്തിൽ വിവരിച്ചിരിക്കുന്നതുപോലെ നിങ്ങളുടെ വിവരങ്ങൾ ശേഖരിക്കാനും ഉപയോഗിക്കാനും പ്രോസസ്സ് ചെയ്യാനും നിങ്ങൾ സമ്മതിക്കുന്നു.',
        mattersTitle: 'നിങ്ങളുടെ സ്വകാര്യത പ്രധാനമാണ്',
        mattersBody: 'സുതാര്യതയും നിങ്ങളുടെ സ്വകാര്യത സംരക്ഷിക്കുന്നതും ഞങ്ങളുടെ മുൻഗണനയാണ്. എന്തെങ്കിലും സംശയമുണ്ടെങ്കിൽ സഹായിക്കാൻ ഞങ്ങൾ എപ്പോഴും തയ്യാറാണ്.',
        copyright: '© 2026 BillGST. എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.',
    },
    pa: {
        brandTagline: 'ਪ੍ਰੋਫੈਸ਼ਨਲ ਬਿਲਿੰਗ',
        navHome: 'ਹੋਮ',
        navAbout: 'ਸਾਡੇ ਬਾਰੇ',
        navLogin: 'ਲੌਗਇਨ',
        languageAria: 'ਭਾਸ਼ਾ ਚੁਣੋ',
        pageTitle: 'ਗੋਪਨੀਯਤਾ ਨੀਤੀ (Privacy Policy)',
        lastUpdatedLabel: 'ਆਖਰੀ ਅੱਪਡੇਟ:',
        lastUpdatedDate: '11 ਜਨਵਰੀ, 2026',
        intro: 'BillGST ("ਅਸੀਂ", "ਸਾਡਾ") ਵਿੱਚ ਤੁਹਾਡਾ ਸਵਾਗਤ ਹੈ। ਅਸੀਂ ਤੁਹਾਡੀ ਗੋਪਨੀਯਤਾ ਦੀ ਰੱਖਿਆ ਕਰਨ ਅਤੇ ਤੁਹਾਡੀ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਦੀ ਸੁਰੱਖਿਆ ਯਕੀਨੀ ਬਣਾਉਣ ਲਈ ਵਚਨਬੱਧ ਹਾਂ। ਜਦੋਂ ਤੁਸੀਂ ਸਾਡੇ GST ਬਿਲਿੰਗ ਅਤੇ ਇਨਵੈਂਟਰੀ ਪ੍ਰਬੰਧਨ ਸਾਫਟਵੇਅਰ ਦੀ ਵਰਤੋਂ ਕਰਦੇ ਹੋ ਤਾਂ ਅਸੀਂ ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ ਕਿਵੇਂ ਇਕੱਠੀ, ਵਰਤੋਂ ਅਤੇ ਸੁਰੱਖਿਅਤ ਕਰਦੇ ਹਾਂ, ਇਹ ਨੀਤੀ ਦੱਸਦੀ ਹੈ।',
        s1Title: '1. ਅਸੀਂ ਕਿਹੜੀ ਜਾਣਕਾਰੀ ਇਕੱਠੀ ਕਰਦੇ ਹਾਂ',
        s1_1Title: '1.1 ਤੁਹਾਡੇ ਵੱਲੋਂ ਦਿੱਤੀ ਜਾਣਕਾਰੀ',
        s1_1Items: [
            { label: 'ਖਾਤਾ ਜਾਣਕਾਰੀ:', text: 'ਰਜਿਸਟਰ ਕਰਨ ਵੇਲੇ ਨਾਮ, ਈਮੇਲ ਪਤਾ, ਫ਼ੋਨ ਨੰਬਰ ਅਤੇ ਕਾਰੋਬਾਰ ਦੇ ਵੇਰਵੇ' },
            { label: 'ਕਾਰੋਬਾਰੀ ਡੇਟਾ:', text: 'GST ਨੰਬਰ, ਕਾਰੋਬਾਰ ਦਾ ਨਾਮ, ਪਤਾ ਅਤੇ ਕਾਰੋਬਾਰ ਨਾਲ ਸੰਬੰਧਿਤ ਹੋਰ ਜਾਣਕਾਰੀ' },
            { label: 'ਲੈਣ-ਦੇਣ ਡੇਟਾ:', text: 'ਇਨਵੌਇਸ ਵੇਰਵੇ, ਗਾਹਕ ਜਾਣਕਾਰੀ, ਉਤਪਾਦ/ਸੇਵਾ ਜਾਣਕਾਰੀ ਅਤੇ ਭੁਗਤਾਨ ਰਿਕਾਰਡ' },
            { label: 'ਸਟੋਰ ਸੈਟਿੰਗਾਂ:', text: 'UPI ਵੇਰਵੇ, ਬੈਂਕ ਜਾਣਕਾਰੀ ਅਤੇ ਕਾਰੋਬਾਰੀ ਸੈਟਿੰਗਾਂ' },
        ],
        s1_2Title: '1.2 ਆਪਣੇ ਆਪ ਇਕੱਠੀ ਕੀਤੀ ਜਾਣਕਾਰੀ',
        s1_2Items: [
            { label: 'ਵਰਤੋਂ ਡੇਟਾ:', text: 'ਤੁਸੀਂ ਸਾਡੀ ਐਪਲੀਕੇਸ਼ਨ ਦੀ ਵਰਤੋਂ ਕਿਵੇਂ ਕਰਦੇ ਹੋ ਇਸ ਬਾਰੇ ਜਾਣਕਾਰੀ' },
            { label: 'ਡਿਵਾਈਸ ਜਾਣਕਾਰੀ:', text: 'ਡਿਵਾਈਸ ਦੀ ਕਿਸਮ, ਓਪਰੇਟਿੰਗ ਸਿਸਟਮ, ਬ੍ਰਾਊਜ਼ਰ ਕਿਸਮ ਅਤੇ IP ਪਤਾ' },
            { label: 'ਕੂਕੀਜ਼ ਅਤੇ ਸਮਾਨ ਤਕਨੀਕਾਂ:', text: 'ਉਪਭੋਗਤਾ ਅਨੁਭਵ ਨੂੰ ਬਿਹਤਰ ਬਣਾਉਣ ਅਤੇ ਵਰਤੋਂ ਦੇ ਤਰੀਕੇ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਨ ਲਈ' },
        ],
        s2Title: '2. ਅਸੀਂ ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ ਦੀ ਵਰਤੋਂ ਕਿਵੇਂ ਕਰਦੇ ਹਾਂ',
        s2Intro: 'ਅਸੀਂ ਇਕੱਠੀ ਕੀਤੀ ਜਾਣਕਾਰੀ ਦੀ ਵਰਤੋਂ ਹੇਠ ਲਿਖਿਆਂ ਲਈ ਕਰਦੇ ਹਾਂ:',
        s2Items: [
            'ਸਾਡੀਆਂ ਬਿਲਿੰਗ ਅਤੇ ਇਨਵੈਂਟਰੀ ਪ੍ਰਬੰਧਨ ਸੇਵਾਵਾਂ ਪ੍ਰਦਾਨ ਕਰਨ ਅਤੇ ਕਾਇਮ ਰੱਖਣ ਲਈ',
            'ਲੈਣ-ਦੇਣ ਪ੍ਰੋਸੈਸ ਕਰਨ ਅਤੇ ਇਨਵੌਇਸ ਬਣਾਉਣ ਲਈ',
            'ਤੁਹਾਡੇ ਖਾਤੇ ਅਤੇ ਲੈਣ-ਦੇਣ ਬਾਰੇ ਮਹੱਤਵਪੂਰਨ ਸੂਚਨਾਵਾਂ ਭੇਜਣ ਲਈ',
            'ਸਾਡੀ ਐਪ ਦੀ ਕਾਰਜਕੁਸ਼ਲਤਾ ਨੂੰ ਸੁਧਾਰਨ ਅਤੇ ਬਿਹਤਰ ਬਣਾਉਣ ਲਈ',
            'ਗਾਹਕ ਸਹਾਇਤਾ ਦੇਣ ਅਤੇ ਤੁਹਾਡੇ ਸਵਾਲਾਂ ਦੇ ਜਵਾਬ ਦੇਣ ਲਈ',
            'GST ਨਿਯਮਾਂ ਅਤੇ ਟੈਕਸ ਕਾਨੂੰਨਾਂ ਦੀ ਪਾਲਣਾ ਯਕੀਨੀ ਬਣਾਉਣ ਲਈ',
            'ਧੋਖਾਧੜੀ ਜਾਂ ਅਣਅਧਿਕਾਰਤ ਪਹੁੰਚ ਨੂੰ ਲੱਭਣ ਅਤੇ ਰੋਕਣ ਲਈ',
            'ਉਪਭੋਗਤਾ ਅਨੁਭਵ ਵਧਾਉਣ ਲਈ ਵਰਤੋਂ ਦੇ ਪੈਟਰਨਾਂ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਨ ਲਈ',
        ],
        s3Title: '3. ਡੇਟਾ ਸਟੋਰੇਜ ਅਤੇ ਸੁਰੱਖਿਆ',
        s3Intro: 'ਅਸੀਂ ਤੁਹਾਡੇ ਡੇਟਾ ਦੀ ਸੁਰੱਖਿਆ ਲਈ ਉਦਯੋਗ-ਮਿਆਰੀ ਸੁਰੱਖਿਆ ਉਪਾਅ ਲਾਗੂ ਕਰਦੇ ਹਾਂ:',
        s3Items: [
            { label: 'ਲੋਕਲ ਸਟੋਰੇਜ:', text: 'ਆਫਲਾਈਨ ਪਹੁੰਚ ਲਈ ਤੁਹਾਡਾ ਕਾਰੋਬਾਰੀ ਡੇਟਾ ਮੁੱਖ ਤੌਰ ਤੇ ਤੁਹਾਡੇ ਡਿਵਾਈਸ ਤੇ ਸਥਾਨਕ ਤੌਰ ਤੇ ਸਟੋਰ ਹੁੰਦਾ ਹੈ' },
            { label: 'ਕਲਾਉਡ ਬੈਕਅੱਪ:', text: 'ਡੇਟਾ ਬੈਕਅੱਪ ਅਤੇ ਮਲਟੀ-ਡਿਵਾਈਸ ਪਹੁੰਚ ਲਈ ਵਿਕਲਪਿਕ ਕਲਾਉਡ ਸਿੰਕ' },
            { label: 'ਐਨਕ੍ਰਿਪਸ਼ਨ:', text: 'ਸੁਰੱਖਿਅਤ ਪ੍ਰੋਟੋਕੋਲ (HTTPS/SSL) ਰਾਹੀਂ ਡੇਟਾ ਟ੍ਰਾਂਸਮਿਸ਼ਨ ਐਨਕ੍ਰਿਪਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ' },
            { label: 'ਪ੍ਰਮਾਣੀਕਰਨ:', text: 'ਅਣਅਧਿਕਾਰਤ ਪਹੁੰਚ ਰੋਕਣ ਲਈ ਸੁਰੱਖਿਅਤ ਲੌਗਇਨ ਪ੍ਰਣਾਲੀਆਂ' },
            { label: 'ਨਿਯਮਤ ਅੱਪਡੇਟ:', text: 'ਨਵੇਂ ਖਤਰਿਆਂ ਨਾਲ ਨਜਿੱਠਣ ਲਈ ਅਸੀਂ ਨਿਯਮਤ ਤੌਰ ਤੇ ਸੁਰੱਖਿਆ ਉਪਾਅ ਅੱਪਡੇਟ ਕਰਦੇ ਹਾਂ' },
        ],
        s4Title: '4. ਡੇਟਾ ਸਾਂਝਾ ਕਰਨਾ ਅਤੇ ਪ੍ਰਗਟਾਵਾ',
        s4Intro: 'ਅਸੀਂ ਤੁਹਾਡੀ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਤੀਜੀ ਧਿਰ ਨੂੰ ਵੇਚਦੇ, ਵਪਾਰ ਕਰਦੇ ਜਾਂ ਕਿਰਾਏ ਤੇ ਨਹੀਂ ਦਿੰਦੇ। ਅਸੀਂ ਸਿਰਫ਼ ਹੇਠ ਲਿਖੀਆਂ ਸਥਿਤੀਆਂ ਵਿੱਚ ਜਾਣਕਾਰੀ ਸਾਂਝੀ ਕਰ ਸਕਦੇ ਹਾਂ:',
        s4Items: [
            { label: 'ਤੁਹਾਡੀ ਸਹਿਮਤੀ ਨਾਲ:', text: 'ਜਦੋਂ ਤੁਸੀਂ ਸਪਸ਼ਟ ਤੌਰ ਤੇ ਖਾਸ ਜਾਣਕਾਰੀ ਸਾਂਝੀ ਕਰਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦੇ ਹੋ' },
            { label: 'ਸੇਵਾ ਪ੍ਰਦਾਤਾ:', text: 'ਸਾਡੀ ਐਪ ਚਲਾਉਣ ਵਿੱਚ ਮਦਦ ਕਰਨ ਵਾਲੇ ਭਰੋਸੇਯੋਗ ਤੀਜੀ-ਧਿਰ ਸੇਵਾ ਪ੍ਰਦਾਤਾਵਾਂ ਨਾਲ' },
            { label: 'ਕਾਨੂੰਨੀ ਪਾਲਣਾ:', text: 'ਜਦੋਂ ਕਾਨੂੰਨ, ਅਦਾਲਤੀ ਹੁਕਮ ਜਾਂ ਸਰਕਾਰੀ ਨਿਯਮਾਂ ਅਨੁਸਾਰ ਲੋੜ ਹੋਵੇ' },
            { label: 'ਕਾਰੋਬਾਰ ਟ੍ਰਾਂਸਫਰ:', text: 'ਕਿਸੇ ਰਲੇਵੇਂ, ਪ੍ਰਾਪਤੀ ਜਾਂ ਸੰਪਤੀ ਦੀ ਵਿਕਰੀ ਦੇ ਸੰਬੰਧ ਵਿੱਚ' },
            { label: 'ਅਧਿਕਾਰਾਂ ਦੀ ਸੁਰੱਖਿਆ:', text: 'ਸਾਡੇ ਜਾਂ ਸਾਡੇ ਉਪਭੋਗਤਾਵਾਂ ਦੇ ਅਧਿਕਾਰਾਂ, ਜਾਇਦਾਦ ਜਾਂ ਸੁਰੱਖਿਆ ਦੀ ਰੱਖਿਆ ਲਈ' },
        ],
        s5Title: '5. ਤੁਹਾਡੇ ਡੇਟਾ ਅਧਿਕਾਰ',
        s5Intro: 'ਤੁਹਾਡੇ ਡੇਟਾ ਬਾਰੇ ਤੁਹਾਡੇ ਕੋਲ ਹੇਠ ਲਿਖੇ ਅਧਿਕਾਰ ਹਨ:',
        s5Items: [
            { label: 'ਪਹੁੰਚ:', text: 'ਆਪਣੇ ਨਿੱਜੀ ਡੇਟਾ ਤੱਕ ਪਹੁੰਚ ਦੀ ਬੇਨਤੀ ਕਰੋ' },
            { label: 'ਸੁਧਾਰ:', text: 'ਗਲਤ ਜਾਂ ਅਧੂਰੇ ਡੇਟਾ ਵਿੱਚ ਸੁਧਾਰ ਦੀ ਬੇਨਤੀ ਕਰੋ' },
            { label: 'ਹਟਾਉਣਾ:', text: 'ਆਪਣੇ ਨਿੱਜੀ ਡੇਟਾ ਨੂੰ ਹਟਾਉਣ ਦੀ ਬੇਨਤੀ ਕਰੋ (ਕਾਨੂੰਨੀ ਲੋੜਾਂ ਦੇ ਅਧੀਨ)' },
            { label: 'ਐਕਸਪੋਰਟ:', text: 'ਆਪਣੇ ਕਾਰੋਬਾਰੀ ਡੇਟਾ ਨੂੰ ਪੋਰਟੇਬਲ ਫਾਰਮੈਟ ਵਿੱਚ ਐਕਸਪੋਰਟ ਕਰੋ' },
            { label: 'ਆਪਟ-ਆਉਟ:', text: 'ਮਾਰਕੀਟਿੰਗ ਸੁਨੇਹਿਆਂ ਤੋਂ ਅਨਸਬਸਕ੍ਰਾਈਬ ਕਰੋ' },
            { label: 'ਡੇਟਾ ਪੋਰਟੇਬਿਲਿਟੀ:', text: 'ਆਪਣਾ ਡੇਟਾ ਕਿਸੇ ਹੋਰ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਨੂੰ ਟ੍ਰਾਂਸਫਰ ਕਰੋ' },
        ],
        s6Title: '6. ਕੂਕੀਜ਼ ਅਤੇ ਟ੍ਰੈਕਿੰਗ',
        s6Intro: 'ਤੁਹਾਡੇ ਅਨੁਭਵ ਨੂੰ ਬਿਹਤਰ ਬਣਾਉਣ ਲਈ ਅਸੀਂ ਕੂਕੀਜ਼ ਅਤੇ ਸਮਾਨ ਤਕਨੀਕਾਂ ਵਰਤਦੇ ਹਾਂ:',
        s6Items: [
            { label: 'ਜ਼ਰੂਰੀ ਕੂਕੀਜ਼:', text: 'ਮੁੱਢਲੀ ਕਾਰਜਕੁਸ਼ਲਤਾ ਅਤੇ ਲੌਗਇਨ ਲਈ ਲੋੜੀਂਦੀਆਂ' },
            { label: 'ਤਰਜੀਹ ਕੂਕੀਜ਼:', text: 'ਤੁਹਾਡੀਆਂ ਸੈਟਿੰਗਾਂ ਅਤੇ ਤਰਜੀਹਾਂ ਨੂੰ ਯਾਦ ਰੱਖਦੀਆਂ ਹਨ' },
            { label: 'ਵਿਸ਼ਲੇਸ਼ਣ ਕੂਕੀਜ਼:', text: 'ਇਹ ਸਮਝਣ ਵਿੱਚ ਮਦਦ ਕਰਦੀਆਂ ਹਨ ਕਿ ਉਪਭੋਗਤਾ ਐਪ ਦੀ ਵਰਤੋਂ ਕਿਵੇਂ ਕਰਦੇ ਹਨ' },
        ],
        s6Outro: 'ਤੁਸੀਂ ਆਪਣੇ ਬ੍ਰਾਊਜ਼ਰ ਸੈਟਿੰਗਾਂ ਰਾਹੀਂ ਕੂਕੀ ਤਰਜੀਹਾਂ ਨੂੰ ਕੰਟਰੋਲ ਕਰ ਸਕਦੇ ਹੋ, ਪਰ ਕੁਝ ਕੂਕੀਜ਼ ਬੰਦ ਕਰਨ ਨਾਲ ਸੁਵਿਧਾਵਾਂ ਸੀਮਤ ਹੋ ਸਕਦੀਆਂ ਹਨ।',
        s7Title: '7. ਤੀਜੀ-ਧਿਰ ਸੇਵਾਵਾਂ',
        s7Intro: 'ਬਿਹਤਰ ਸੁਵਿਧਾਵਾਂ ਲਈ ਸਾਡੀ ਐਪ ਤੀਜੀ-ਧਿਰ ਸੇਵਾਵਾਂ ਨਾਲ ਜੁੜ ਸਕਦੀ ਹੈ:',
        s7Items: [
            'UPI ਅਤੇ ਹੋਰ ਭੁਗਤਾਨਾਂ ਲਈ ਪੇਮੈਂਟ ਗੇਟਵੇ',
            'ਇਨਵੌਇਸ ਅਤੇ ਸੂਚਨਾਵਾਂ ਭੇਜਣ ਲਈ ਈਮੇਲ ਸੇਵਾਵਾਂ',
            'ਗਾਹਕ ਸੰਪਰਕ ਲਈ WhatsApp Business API',
            'ਐਪ ਨੂੰ ਬਿਹਤਰ ਬਣਾਉਣ ਲਈ ਐਨਾਲਿਟਿਕਸ ਸੇਵਾਵਾਂ',
        ],
        s7Outro: 'ਇਹਨਾਂ ਤੀਜੀ ਧਿਰਾਂ ਦੀਆਂ ਆਪਣੀਆਂ ਗੋਪਨੀਯਤਾ ਨੀਤੀਆਂ ਹਨ ਅਤੇ ਅਸੀਂ ਉਹਨਾਂ ਨੂੰ ਪੜ੍ਹਨ ਦੀ ਸਿਫਾਰਸ਼ ਕਰਦੇ ਹਾਂ।',
        s8Title: '8. ਬੱਚਿਆਂ ਦੀ ਗੋਪਨੀਯਤਾ',
        s8Body: 'BillGST ਕਾਰੋਬਾਰੀ ਵਰਤੋਂ ਲਈ ਤਿਆਰ ਕੀਤਾ ਗਿਆ ਹੈ ਅਤੇ 18 ਸਾਲ ਤੋਂ ਘੱਟ ਉਮਰ ਦੇ ਵਿਅਕਤੀਆਂ ਲਈ ਨਹੀਂ ਹੈ। ਅਸੀਂ ਜਾਣਬੁੱਝ ਕੇ ਬੱਚਿਆਂ ਤੋਂ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਇਕੱਠੀ ਨਹੀਂ ਕਰਦੇ।',
        s9Title: '9. ਡੇਟਾ ਸੰਭਾਲ',
        s9Intro: 'ਸੇਵਾਵਾਂ ਪ੍ਰਦਾਨ ਕਰਨ ਅਤੇ ਕਾਨੂੰਨੀ ਜ਼ਿੰਮੇਵਾਰੀਆਂ ਪੂਰੀਆਂ ਕਰਨ ਲਈ ਲੋੜੀਂਦੇ ਸਮੇਂ ਤੱਕ ਅਸੀਂ ਤੁਹਾਡਾ ਡੇਟਾ ਰੱਖਦੇ ਹਾਂ:',
        s9Items: [
            { label: 'ਸਰਗਰਮ ਖਾਤੇ:', text: 'ਜਦੋਂ ਤੱਕ ਤੁਹਾਡਾ ਖਾਤਾ ਸਰਗਰਮ ਹੈ ਡੇਟਾ ਸੰਭਾਲਿਆ ਜਾਂਦਾ ਹੈ' },
            { label: 'ਟੈਕਸ ਪਾਲਣਾ:', text: 'ਭਾਰਤੀ ਟੈਕਸ ਕਾਨੂੰਨਾਂ ਅਨੁਸਾਰ ਲੈਣ-ਦੇਣ ਰਿਕਾਰਡ 7 ਸਾਲਾਂ ਤੱਕ ਰੱਖੇ ਜਾ ਸਕਦੇ ਹਨ' },
            { label: 'ਹਟਾਏ ਗਏ ਖਾਤੇ:', text: 'ਖਾਤਾ ਹਟਾਉਣ ਦੇ 90 ਦਿਨਾਂ ਦੇ ਅੰਦਰ ਨਿੱਜੀ ਡੇਟਾ ਹਟਾ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ' },
        ],
        s10Title: '10. ਅੰਤਰਰਾਸ਼ਟਰੀ ਡੇਟਾ ਟ੍ਰਾਂਸਫਰ',
        s10Body: 'ਤੁਹਾਡਾ ਡੇਟਾ ਮੁੱਖ ਤੌਰ ਤੇ ਭਾਰਤ ਵਿੱਚ ਸਟੋਰ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਜੇਕਰ ਡੇਟਾ ਅੰਤਰਰਾਸ਼ਟਰੀ ਤੌਰ ਤੇ ਟ੍ਰਾਂਸਫਰ ਹੁੰਦਾ ਹੈ, ਤਾਂ ਭਾਰਤੀ ਡੇਟਾ ਸੁਰੱਖਿਆ ਕਾਨੂੰਨਾਂ ਅਨੁਸਾਰ ਢੁਕਵੀਂ ਸੁਰੱਖਿਆ ਯਕੀਨੀ ਬਣਾਈ ਜਾਂਦੀ ਹੈ।',
        s11Title: '11. ਇਸ ਨੀਤੀ ਵਿੱਚ ਅੱਪਡੇਟ',
        s11Intro: 'ਅਸੀਂ ਸਮੇਂ-ਸਮੇਂ ਤੇ ਇਸ ਗੋਪਨੀਯਤਾ ਨੀਤੀ ਨੂੰ ਅੱਪਡੇਟ ਕਰ ਸਕਦੇ ਹਾਂ। ਮਹੱਤਵਪੂਰਨ ਤਬਦੀਲੀਆਂ ਦੀ ਜਾਣਕਾਰੀ ਹੇਠ ਲਿਖੇ ਅਨੁਸਾਰ ਦਿੱਤੀ ਜਾਵੇਗੀ:',
        s11Items: [
            'ਐਪ-ਅੰਦਰ ਸੂਚਨਾਵਾਂ',
            'ਰਜਿਸਟਰਡ ਉਪਭੋਗਤਾਵਾਂ ਨੂੰ ਈਮੇਲ ਸੂਚਨਾਵਾਂ',
            '"ਆਖਰੀ ਅੱਪਡੇਟ" ਮਿਤੀ ਸਮੇਤ ਸਾਡੀ ਵੈੱਬਸਾਈਟ ਤੇ ਅੱਪਡੇਟ',
        ],
        s11Outro: 'ਤਬਦੀਲੀਆਂ ਤੋਂ ਬਾਅਦ BillGST ਦੀ ਨਿਰੰਤਰ ਵਰਤੋਂ ਅੱਪਡੇਟ ਕੀਤੀ ਨੀਤੀ ਦੀ ਸਵੀਕ੍ਰਿਤੀ ਮੰਨੀ ਜਾਵੇਗੀ।',
        s12Title: '12. ਸਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੋ',
        s12Intro: 'ਜੇਕਰ ਇਸ ਗੋਪਨੀਯਤਾ ਨੀਤੀ ਬਾਰੇ ਤੁਹਾਡੇ ਕੋਈ ਸਵਾਲ ਜਾਂ ਬੇਨਤੀਆਂ ਹਨ ਤਾਂ ਕਿਰਪਾ ਕਰਕੇ ਸੰਪਰਕ ਕਰੋ:',
        supportName: 'BillGST ਸਹਾਇਤਾ',
        emailLabel: 'ਈਮੇਲ:',
        websiteLabel: 'ਵੈੱਬਸਾਈਟ:',
        addressLabel: 'ਪਤਾ:',
        addressValue: 'ਭਾਰਤ',
        s13Title: '13. ਸਹਿਮਤੀ',
        s13Body: 'BillGST ਦੀ ਵਰਤੋਂ ਕਰਕੇ, ਤੁਸੀਂ ਇਸ ਗੋਪਨੀਯਤਾ ਨੀਤੀ ਵਿੱਚ ਦੱਸੇ ਅਨੁਸਾਰ ਆਪਣੀ ਜਾਣਕਾਰੀ ਦੇ ਸੰਗ੍ਰਹਿ, ਵਰਤੋਂ ਅਤੇ ਪ੍ਰੋਸੈਸਿੰਗ ਲਈ ਸਹਿਮਤੀ ਦਿੰਦੇ ਹੋ।',
        mattersTitle: 'ਤੁਹਾਡੀ ਗੋਪਨੀਯਤਾ ਮਹੱਤਵਪੂਰਨ ਹੈ',
        mattersBody: 'ਅਸੀਂ ਪਾਰਦਰਸ਼ਤਾ ਅਤੇ ਤੁਹਾਡੀ ਗੋਪਨੀਯਤਾ ਦੀ ਰੱਖਿਆ ਲਈ ਵਚਨਬੱਧ ਹਾਂ। ਜੇਕਰ ਤੁਹਾਡੇ ਕੋਈ ਸਵਾਲ ਹਨ ਤਾਂ ਅਸੀਂ ਮਦਦ ਲਈ ਹਮੇਸ਼ਾ ਤਿਆਰ ਹਾਂ।',
        copyright: '© 2026 BillGST. ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ।',
    },
};

function LabeledBulletList({ items }: { items: LabeledItem[] }) {
    return (
        <ul className="list-disc pl-5 sm:pl-6 mb-4 space-y-2">
            {items.map((item, idx) => (
                <li key={idx}>
                    <strong>{item.label}</strong> {item.text}
                </li>
            ))}
        </ul>
    );
}

function SimpleBulletList({ items }: { items: string[] }) {
    return (
        <ul className="list-disc pl-5 sm:pl-6 mb-4 space-y-2">
            {items.map((item, idx) => (
                <li key={idx}>{item}</li>
            ))}
        </ul>
    );
}

export default function PrivacyPolicy() {
    const lang = useStore((state: any) => state.settings?.language || 'en') as string;
    const updateSettings = useStore((state: any) => state.updateSettings);

    const activeLang: LangCode = lang in PRIVACY_I18N ? (lang as LangCode) : 'en';
    const t = PRIVACY_I18N[activeLang];

    const handleLangChange = (newLang: string) => {
        if (typeof updateSettings === 'function') {
            updateSettings({ language: newLang });
        }
    };

    return (
        <div className="min-h-screen w-full overflow-x-hidden bg-gradient-to-br from-slate-50 to-indigo-50/40 flex flex-col">
            {/* Responsive Sticky Header */}
            <header
                className="sticky top-0 z-50 w-full bg-gradient-to-r from-indigo-600 via-indigo-600 to-purple-600 text-white shadow-md border-b border-white/10"
                style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
            >
                <div className="max-w-[1024px] mx-auto px-4 md:px-10 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
                    {/* Left: Brand & Logo */}
                    <Link href="/" className="flex items-center gap-2 min-w-0 shrink-0 group">
                        <img
                            src="/logo-full.jpg"
                            alt="BillGST Logo"
                            className="h-8 sm:h-9 w-auto object-contain rounded-lg bg-white px-2 py-0.5 shadow-sm"
                        />
                    </Link>

                    {/* Right: Navigation + Language Select */}
                    <nav className="flex items-center gap-2 sm:gap-3 min-w-0 shrink-0">
                        <Link
                            href="/"
                            className="px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-white/95 hover:text-white hover:bg-white/15 transition-colors whitespace-nowrap"
                        >
                            {t.navHome}
                        </Link>
                        <Link
                            href="/about"
                            className="hidden sm:inline-flex px-2.5 py-1.5 rounded-lg text-sm font-semibold text-white/95 hover:text-white hover:bg-white/15 transition-colors whitespace-nowrap"
                        >
                            {t.navAbout}
                        </Link>
                        <Link
                            href="/login"
                            className="hidden md:inline-flex px-3.5 py-1.5 rounded-lg text-sm font-bold bg-white text-indigo-600 hover:bg-indigo-50 transition-colors shadow-sm whitespace-nowrap"
                        >
                            {t.navLogin}
                        </Link>
                        <select
                            aria-label={t.languageAria}
                            value={activeLang}
                            onChange={(e) => handleLangChange(e.target.value)}
                            className="bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-semibold rounded-lg border border-white/25 px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-white/50 cursor-pointer max-w-[110px] sm:max-w-[136px]"
                        >
                            {LANGUAGE_OPTIONS.map((opt) => (
                                <option key={opt.code} value={opt.code} className="text-slate-900 bg-white">
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                    </nav>
                </div>
            </header>

            {/* Main Content Container */}
            <main className="w-full max-w-[960px] mx-auto px-4 py-4 md:py-8 md:px-10 flex-1" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
                <article className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-4 sm:p-8 md:py-8 md:px-10 break-words">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 mb-6 sm:mb-8 text-center tracking-tight">
                        {t.pageTitle}
                    </h1>

                    <div className="space-y-6 text-gray-700 text-sm sm:text-base leading-relaxed">
                        <section>
                            <p className="text-sm text-gray-500 mb-4 sm:mb-6">
                                <strong>{t.lastUpdatedLabel}</strong> {t.lastUpdatedDate}
                            </p>
                            <p className="mb-4">{t.intro}</p>
                        </section>

                        <section>
                            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4">{t.s1Title}</h2>

                            <h3 className="text-lg sm:text-xl font-medium text-gray-800 mb-3">{t.s1_1Title}</h3>
                            <LabeledBulletList items={t.s1_1Items} />

                            <h3 className="text-lg sm:text-xl font-medium text-gray-800 mb-3">{t.s1_2Title}</h3>
                            <LabeledBulletList items={t.s1_2Items} />
                        </section>

                        <section>
                            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4">{t.s2Title}</h2>
                            <p className="mb-3">{t.s2Intro}</p>
                            <SimpleBulletList items={t.s2Items} />
                        </section>

                        <section>
                            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4">{t.s3Title}</h2>
                            <p className="mb-4">{t.s3Intro}</p>
                            <LabeledBulletList items={t.s3Items} />
                        </section>

                        <section>
                            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4">{t.s4Title}</h2>
                            <p className="mb-4">{t.s4Intro}</p>
                            <LabeledBulletList items={t.s4Items} />
                        </section>

                        <section>
                            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4">{t.s5Title}</h2>
                            <p className="mb-3">{t.s5Intro}</p>
                            <LabeledBulletList items={t.s5Items} />
                        </section>

                        <section>
                            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4">{t.s6Title}</h2>
                            <p className="mb-4">{t.s6Intro}</p>
                            <LabeledBulletList items={t.s6Items} />
                            <p className="mb-4">{t.s6Outro}</p>
                        </section>

                        <section>
                            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4">{t.s7Title}</h2>
                            <p className="mb-4">{t.s7Intro}</p>
                            <SimpleBulletList items={t.s7Items} />
                            <p className="mb-4">{t.s7Outro}</p>
                        </section>

                        <section>
                            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4">{t.s8Title}</h2>
                            <p className="mb-4">{t.s8Body}</p>
                        </section>

                        <section>
                            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4">{t.s9Title}</h2>
                            <p className="mb-4">{t.s9Intro}</p>
                            <LabeledBulletList items={t.s9Items} />
                        </section>

                        <section>
                            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4">{t.s10Title}</h2>
                            <p className="mb-4">{t.s10Body}</p>
                        </section>

                        <section>
                            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4">{t.s11Title}</h2>
                            <p className="mb-4">{t.s11Intro}</p>
                            <SimpleBulletList items={t.s11Items} />
                            <p className="mb-4">{t.s11Outro}</p>
                        </section>

                        <section>
                            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4">{t.s12Title}</h2>
                            <p className="mb-4">{t.s12Intro}</p>
                            <div className="bg-blue-50 p-4 sm:p-6 rounded-lg border border-blue-200">
                                <p className="mb-2">
                                    <strong>{t.supportName}</strong>
                                </p>
                                <p className="mb-2">
                                    {t.emailLabel}{' '}
                                    <a
                                        href="mailto:billgstapp@gmail.com"
                                        className="text-blue-600 hover:text-blue-800 underline break-all"
                                    >
                                        billgstapp@gmail.com
                                    </a>
                                </p>
                                <p className="mb-2">
                                    {t.websiteLabel}{' '}
                                    <a
                                        href="https://billgst.in"
                                        className="text-blue-600 hover:text-blue-800 underline break-all"
                                    >
                                        https://billgst.in
                                    </a>
                                </p>
                                <p className="mb-0">
                                    {t.addressLabel} {t.addressValue}
                                </p>
                            </div>
                        </section>

                        <section className="mt-8 pt-6 border-t border-gray-200">
                            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4">{t.s13Title}</h2>
                            <p className="mb-4">{t.s13Body}</p>
                        </section>

                        <section className="mt-8 p-4 sm:p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3">{t.mattersTitle}</h3>
                            <p className="text-gray-700">{t.mattersBody}</p>
                        </section>
                    </div>

                    <div className="mt-10 pt-6 border-t border-gray-200 text-center">
                        <p className="text-sm text-gray-500">{t.copyright}</p>
                    </div>
                </article>
            </main>
        </div>
    );
}
