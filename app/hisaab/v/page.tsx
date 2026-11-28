'use client';

import { useSearchParams, useParams } from 'next/navigation';
import React, { useEffect, useState, Suspense } from 'react';
// pdf-generator dynamically imported
import { downloadAndShareFile } from '../../../lib/utils';
import { useStore } from '../../../lib/store';

const HISAAB_I18N: Record<string, Record<string, string>> = {
    en: {
        statement: 'Account Statement',
        hi: 'Hi',
        advance: 'Advance Balance',
        toPay: 'Amount Payable',
        entries: 'Entries',
        readyPay: 'Your statement is ready. Please pay using the UPI details below.',
        readyPdf: 'Your statement is ready. Download the PDF below.',
        copied: 'Copied!',
        copy: 'Copy',
        pendingTitle: 'Payment Verification Pending',
        pendingDesc1: 'Your payment of',
        pendingDesc2: 'is under verification. The statement will update once accepted by the merchant.',
        payNow: 'Pay Now',
        paidClear: 'Account Clear (Paid)',
        upiNotSet: 'UPI Not Set',
        viewPdf: 'View PDF',
        allEntries: 'All Entries',
        payReceived: 'Payment Received',
        itemGiven: 'Item/Service Given',
        thanks: '🙏 Thank you! Your trust is our strength.',
        promoBadge: '🚀 ALL-IN-ONE BUSINESS APP',
        promoTitle: 'Make Your Business Smart & Digital',
        promoDesc: 'Billing, Ledger, WhatsApp Reminders & much more in one app:',
        f1: '🧾 GST & Non-GST Bills',
        f2: '📒 Credit & Ledger Diary',
        f3: '💬 WhatsApp Reminders',
        f4: '📦 Stock & Inventory',
        f5: '🛍️ Free Online Store',
        f6: '👥 Staff & Attendance',
        f7: '📊 GSTR-1, 3B Reports',
        f8: '☁️ Safe Auto Cloud Backup',
        promoBtn: '⚡ Create Free Account on BillGST',
        promoTrust: '⭐ 100% Free · Trusted by 50,000+ Indian Merchants',
    },
    hi: {
        statement: 'हिसाब स्टेटमेंट',
        hi: 'नमस्ते',
        advance: 'आपका एडवांस जमा है',
        toPay: 'आपको देना है',
        entries: 'एंट्रीज़',
        readyPay: 'आपका हिसाब तैयार है। कृपया नीचे दिए गए UPI से पेमेंट करें।',
        readyPdf: 'आपका हिसाब तैयार है। नीचे से PDF डाउनलोड करें।',
        copied: 'कॉपी हो गया!',
        copy: 'कॉपी',
        pendingTitle: 'पेमेंट वेरिफिकेशन पेंडिंग है',
        pendingDesc1: 'आपका',
        pendingDesc2: 'का पेमेंट वेरिफिकेशन में है। दुकानदार द्वारा स्वीकार करते ही हिसाब अपडेट हो जाएगा।',
        payNow: 'अभी पे करें',
        paidClear: 'हिसाब क्लियर (Paid)',
        upiNotSet: 'UPI सेट नहीं है',
        viewPdf: 'PDF देखें',
        allEntries: 'सभी एंट्रीज़',
        payReceived: 'पेमेंट प्राप्त हुआ',
        itemGiven: 'सामान/सेवा दी गई',
        thanks: '🙏 धन्यवाद! आपका विश्वास हमारी शक्ति है।',
        promoBadge: '🚀 ऑल-इन-वन व्यापार ऐप',
        promoTitle: 'अपने बिज़नेस को बनाएं स्मार्ट और डिजिटल',
        promoDesc: 'बिलिंग, खाता, WhatsApp रिमाइंडर और बहुत कुछ एक ही ऐप में:',
        f1: '🧾 GST और Non-GST बिल',
        f2: '📒 उधार और हिसाब डायरी',
        f3: '💬 WhatsApp रिमाइंडर्स',
        f4: '📦 स्टॉक और इन्वेंटरी',
        f5: '🛍️ फ्री ऑनलाइन दुकान',
        f6: '👥 स्टाफ और अटेंडेंस',
        f7: '📊 GSTR-1, 3B रिपोर्ट्स',
        f8: '☁️ सुरक्षित ऑटो क्लाउड बैकअप',
        promoBtn: '⚡ BillGST पर फ्री अकाउंट बनाएं',
        promoTrust: '⭐ 100% फ्री · 50,000+ भारतीय व्यापारियों का भरोसा',
    },
    gu: {
        statement: 'હિસાબ સ્ટેટમેન્ટ',
        hi: 'નમસ્તે',
        advance: 'તમારું એડવાન્સ જમા છે',
        toPay: 'તમારે આપવાના છે',
        entries: 'એન્ટ્રીઝ',
        readyPay: 'તમારો હિસાબ તૈયાર છે. કૃપા કરીને નીચે આપેલ UPI થી પેમેન્ટ કરો.',
        readyPdf: 'તમારો હિસાબ તૈયાર છે. નીચેથી PDF ડાઉનલોડ કરો.',
        copied: 'કોપી થઈ ગયું!',
        copy: 'કોપી',
        pendingTitle: 'પેમેન્ટ વેરિફિકેશન બાકી છે',
        pendingDesc1: 'તમારું',
        pendingDesc2: 'નું પેમેન્ટ વેરિફિકેશનમાં છે. દુકાનદાર સ્વીકારે એટલે હિસાબ અપડેટ થશે.',
        payNow: 'હવે પે કરો',
        paidClear: 'હિસાબ ક્લિયર (Paid)',
        upiNotSet: 'UPI સેટ નથી',
        viewPdf: 'PDF જુઓ',
        allEntries: 'બધી એન્ટ્રીઝ',
        payReceived: 'પેમેન્ટ મળ્યું',
        itemGiven: 'સામાન/સેવા આપી',
        thanks: '🙏 આભાર! તમારો વિશ્વાસ અમારી શક્તિ છે.',
        promoBadge: '🚀 ઓલ-ઇન-વન વ્યાપાર એપ',
        promoTitle: 'તમારા બિઝનેસને બનાવો સ્માર્ટ અને ડિજિટલ',
        promoDesc: 'બિલિંગ, ખાતું, WhatsApp રિમાઇન્ડર અને ઘણું બધું એક જ એપમાં:',
        f1: '🧾 GST અને Non-GST બિલ',
        f2: '📒 ઉધાર અને હિસાબ ડાયરી',
        f3: '💬 WhatsApp રિમાઇન્ડર્સ',
        f4: '📦 સ્ટોક અને ઇન્વેન્ટરી',
        f5: '🛍️ ફ્રી ઓનલાઇન દુકાન',
        f6: '👥 સ્ટાફ અને હાજરી',
        f7: '📊 GSTR-1, 3B રિપોર્ટ્સ',
        f8: '☁️ સુરક્ષિત ઓટો ક્લાઉડ બેકઅપ',
        promoBtn: '⚡ BillGST પર ફ્રી એકાઉન્ટ બનાવો',
        promoTrust: '⭐ 100% ફ્રી · 50,000+ ભારતીય વેપારીઓનો વિશ્વાસ',
    },
    mr: {
        statement: 'हिशोब स्टेटमेंट',
        hi: 'नमस्कार',
        advance: 'तुमची आगाऊ रक्कम जमा आहे',
        toPay: 'तुम्हाला द्यायचे आहेत',
        entries: 'नोंदी',
        readyPay: 'तुमचा हिशोब तयार आहे. कृपया खालील UPI वर पेमेंट करा.',
        readyPdf: 'तुमचा हिशोब तयार आहे. खालील बटणावरून PDF डाउनलोड करा.',
        copied: 'कॉपी झाले!',
        copy: 'कॉपी',
        pendingTitle: 'पेमेंट पडताळणी प्रलंबित आहे',
        pendingDesc1: 'तुमचे',
        pendingDesc2: 'चे पेमेंट पडताळणीत आहे. दुकानदाराने स्वीकारताच हिशोब अपडेट होईल.',
        payNow: 'आता पे करा',
        paidClear: 'हिशोब पूर्ण (Paid)',
        upiNotSet: 'UPI सेट नाही',
        viewPdf: 'PDF पहा',
        allEntries: 'सर्व नोंदी',
        payReceived: 'पेमेंट मिळाले',
        itemGiven: 'माल/सेवा दिली',
        thanks: '🙏 धन्यवाद! तुमचा विश्वास हीच आमची शक्ती आहे.',
        promoBadge: '🚀 ऑल-इन-वन व्यापार ॲप',
        promoTitle: 'तुमचा व्यवसाय बनवा स्मार्ट आणि डिजिटल',
        promoDesc: 'बिलिंग, खाते, WhatsApp रिमाइंडर आणि बरेच काही एकाच ॲपमध्ये:',
        f1: '🧾 GST आणि Non-GST बिले',
        f2: '📒 उधार आणि हिशोब डायरी',
        f3: '💬 WhatsApp रिमाइंडर्स',
        f4: '📦 स्टॉक आणि इन्व्हेंटरी',
        f5: '🛍️ मोफत ऑनलाइन दुकान',
        f6: '👥 स्टाफ आणि हजेरी',
        f7: '📊 GSTR-1, 3B रिपोर्ट्स',
        f8: '☁️ सुरक्षित ऑटो क्लाउड बॅकअप',
        promoBtn: '⚡ BillGST वर मोफत खाते उघडा',
        promoTrust: '⭐ 100% मोफत · 50,000+ भारतीय व्यापाऱ्यांचा विश्वास',
    },
    ta: {
        statement: 'கணக்கு அறிக்கை',
        hi: 'வணக்கம்',
        advance: 'உங்கள் முன்பணம்',
        toPay: 'செலுத்த வேண்டிய தொகை',
        entries: 'பதிவுகள்',
        readyPay: 'உங்கள் கணக்கு தயார். கீழே உள்ள UPI மூலம் செலுத்தவும்.',
        readyPdf: 'உங்கள் கணக்கு தயார். கீழே PDF பதிவிறக்கவும்.',
        copied: 'நகலெடுக்கப்பட்டது!',
        copy: 'நகலெடு',
        pendingTitle: 'கட்டண சரிபார்ப்பு நிலுவையில் உள்ளது',
        pendingDesc1: 'உங்கள்',
        pendingDesc2: 'கட்டணம் சரிபார்ப்பில் உள்ளது. வணிகர் ஏற்றவுடன் புதுப்பிக்கப்படும்.',
        payNow: 'இப்போது செலுத்து',
        paidClear: 'கணக்கு முடிந்தது (Paid)',
        upiNotSet: 'UPI அமைக்கப்படவில்லை',
        viewPdf: 'PDF பார்க்க',
        allEntries: 'அனைத்து பதிவுகள்',
        payReceived: 'பணம் பெறப்பட்டது',
        itemGiven: 'பொருள்/சேவை வழங்கப்பட்டது',
        thanks: '🙏 நன்றி! உங்கள் நம்பிக்கை எங்கள் பலம்.',
        promoBadge: '🚀 ஆல்-இன்-ஒன் வணிக ஆப்',
        promoTitle: 'உங்கள் வணிகத்தை ஸ்மார்ட் & டிஜிட்டல் ஆக்குங்கள்',
        promoDesc: 'பில்லிங், கணக்கு, WhatsApp நினைவூட்டல்கள் அனைத்தும் ஒரே ஆப்பில்:',
        f1: '🧾 GST & Non-GST பில்கள்',
        f2: '📒 கடன் & கணக்கு டைரி',
        f3: '💬 WhatsApp நினைவூட்டல்கள்',
        f4: '📦 ஸ்டாக் & சரக்கு',
        f5: '🛍️ இலவச ஆன்லைன் கடை',
        f6: '👥 ஊழியர்கள் & வருகை',
        f7: '📊 GSTR-1, 3B அறிக்கைகள்',
        f8: '☁️ பாதுகாப்பான ஆட்டோ கிளவுட் பேக்கப்',
        promoBtn: '⚡ BillGST-ல் இலவச கணக்கு தொடங்கவும்',
        promoTrust: '⭐ 100% இலவசம் · 50,000+ இந்திய வணிகர்களின் நம்பிக்கை',
    },
    te: {
        statement: 'ఖాతా స్టేట్‌మెంట్',
        hi: 'నమస్తే',
        advance: 'మీ అడ్వాన్స్ బ్యాలెన్స్',
        toPay: 'చెల్లించాల్సిన మొత్తం',
        entries: 'ఎంట్రీలు',
        readyPay: 'మీ ఖాతా సిద్ధంగా ఉంది. దయచేసి క్రింది UPI ద్వారా చెల్లించండి.',
        readyPdf: 'మీ ఖాతా సిద్ధంగా ఉంది. క్రింద PDF డౌన్‌లోడ్ చేయండి.',
        copied: 'కాపీ అయింది!',
        copy: 'కాపీ',
        pendingTitle: 'చెల్లింపు నిర్ధారణ పెండింగ్‌లో ఉంది',
        pendingDesc1: 'మీ',
        pendingDesc2: 'చెల్లింపు పరిశీలనలో ఉంది. వ్యాపారి ఆమోదించిన తర్వాత అప్‌డేట్ అవుతుంది.',
        payNow: 'ఇప్పుడే చెల్లించండి',
        paidClear: 'ఖాతా క్లియర్ (Paid)',
        upiNotSet: 'UPI సెట్ చేయలేదు',
        viewPdf: 'PDF చూడండి',
        allEntries: 'అన్ని ఎంట్రీలు',
        payReceived: 'చెల్లింపు అందింది',
        itemGiven: 'వస్తువు/సేవ ఇవ్వబడింది',
        thanks: '🙏 ధన్యవాదాలు! మీ నమ్మకమే మా బలం.',
        promoBadge: '🚀 ఆల్-ఇన్-వన్ బిజినెస్ యాప్',
        promoTitle: 'మీ వ్యాపారాన్ని స్మార్ట్ & డిజిటల్‌గా మార్చండి',
        promoDesc: 'బిల్లింగ్, ఖాతా, WhatsApp రిమైండర్లు అన్నీ ఒకే యాప్‌లో:',
        f1: '🧾 GST & Non-GST బిల్లులు',
        f2: '📒 అప్పు & ఖాతా డైరీ',
        f3: '💬 WhatsApp రిమైండర్లు',
        f4: '📦 స్టాక్ & ఇన్వెంటరీ',
        f5: '🛍️ ఉచిత ఆన్‌లైన్ షాప్',
        f6: '👥 సిబ్బంది & హాజరు',
        f7: '📊 GSTR-1, 3B రిపోర్ట్స్',
        f8: '☁️ సేఫ్ ఆటో క్లౌడ్ బ్యాకప్',
        promoBtn: '⚡ BillGSTలో ఉచిత ఖాతా తెరవండి',
        promoTrust: '⭐ 100% ఉచితం · 50,000+ భారతీయ వ్యాపారుల నమ్మకం',
    },
    bn: {
        statement: 'হিসাব স্টেটমেন্ট',
        hi: 'নমস্কার',
        advance: 'আপনার অগ্রিম জমা আছে',
        toPay: 'আপনাকে দিতে হবে',
        entries: 'এন্ট্রি',
        readyPay: 'আপনার হিসাব তৈরি। অনুগ্রহ করে নিচের UPI-তে পেমেন্ট করুন।',
        readyPdf: 'আপনার হিসাব তৈরি। নিচ থেকে PDF ডাউনলোড করুন।',
        copied: 'কপি হয়েছে!',
        copy: 'কপি',
        pendingTitle: 'পেমেন্ট যাচাইকরণ বাকি আছে',
        pendingDesc1: 'আপনার',
        pendingDesc2: 'পেমেন্ট যাচাই করা হচ্ছে। ব্যবসায়ী গ্রহণ করলে হিসাব আপডেট হবে।',
        payNow: 'এখনই পে করুন',
        paidClear: 'হিসাব ক্লিয়ার (Paid)',
        upiNotSet: 'UPI সেট করা নেই',
        viewPdf: 'PDF দেখুন',
        allEntries: 'সব এন্ট্রি',
        payReceived: 'পেমেন্ট পাওয়া গেছে',
        itemGiven: 'পণ্য/সেবা দেওয়া হয়েছে',
        thanks: '🙏 ধন্যবাদ! আপনার বিশ্বাসই আমাদের শক্তি।',
        promoBadge: '🚀 অল-ইন-ওয়ান ব্যবসা অ্যাপ',
        promoTitle: 'আপনার ব্যবসাকে করুন স্মার্ট ও ডিজিটাল',
        promoDesc: 'বিলিং, খাতা, WhatsApp রিমাইন্ডার এবং আরও অনেক কিছু এক অ্যাপে:',
        f1: '🧾 GST ও Non-GST বিল',
        f2: '📒 বাকি ও হিসাব ডায়েরি',
        f3: '💬 WhatsApp রিমাইন্ডার',
        f4: '📦 স্টক ও ইনভেন্টরি',
        f5: '🛍️ ফ্রি অনলাইন দোকান',
        f6: '👥 স্টাফ ও উপস্থিতি',
        f7: '📊 GSTR-1, 3B রিপোর্ট',
        f8: '☁️ নিরাপদ অটো ক্লাউড ব্যাকআপ',
        promoBtn: '⚡ BillGST-এ ফ্রি অ্যাকাউন্ট তৈরি করুন',
        promoTrust: '⭐ 100% ফ্রি · 50,000+ ভারতীয় ব্যবসায়ীর ভরসা',
    },
    kn: {
        statement: 'ಖಾತೆ ಸ್ಟೇಟ್‌ಮೆಂಟ್',
        hi: 'ನಮಸ್ಕಾರ',
        advance: 'ನಿಮ್ಮ ಮುಂಗಡ ಬಾಕಿ',
        toPay: 'ಪಾವತಿಸಬೇಕಾದ ಮೊತ್ತ',
        entries: 'ನಮೂದುಗಳು',
        readyPay: 'ನಿಮ್ಮ ಖಾತೆ ಸಿದ್ಧವಾಗಿದೆ. ದಯವಿಟ್ಟು ಕೆಳಗಿನ UPI ಮೂಲಕ ಪಾವತಿಸಿ.',
        readyPdf: 'ನಿಮ್ಮ ಖಾತೆ ಸಿದ್ಧವಾಗಿದೆ. ಕೆಳಗೆ PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.',
        copied: 'ಕಾಪಿ ಆಗಿದೆ!',
        copy: 'ಕಾಪಿ',
        pendingTitle: 'ಪಾವತಿ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ',
        pendingDesc1: 'ನಿಮ್ಮ',
        pendingDesc2: 'ಪಾವತಿ ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ. ವ್ಯಾಪಾರಿ ಸ್ವೀಕರಿಸಿದ ನಂತರ ಅಪ್‌ಡೇಟ್ ಆಗುತ್ತದೆ.',
        payNow: 'ಈಗ ಪಾವತಿಸಿ',
        paidClear: 'ಖಾತೆ ಕ್ಲಿಯರ್ (Paid)',
        upiNotSet: 'UPI ಸೆಟ್ ಆಗಿಲ್ಲ',
        viewPdf: 'PDF ನೋಡಿ',
        allEntries: 'ಎಲ್ಲಾ ನಮೂದುಗಳು',
        payReceived: 'ಪಾವತಿ ಸ್ವೀಕರಿಸಲಾಗಿದೆ',
        itemGiven: 'ವಸ್ತು/ಸೇವೆ ನೀಡಲಾಗಿದೆ',
        thanks: '🙏 ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ನಂಬಿಕೆಯೇ ನಮ್ಮ ಶಕ್ತಿ.',
        promoBadge: '🚀 ಆಲ್-ಇನ್-ಒನ್ ವ್ಯಾಪಾರ ಆ್ಯಪ್',
        promoTitle: 'ನಿಮ್ಮ ವ್ಯಾಪಾರವನ್ನು ಸ್ಮಾರ್ಟ್ & ಡಿಜಿಟಲ್ ಮಾಡಿ',
        promoDesc: 'ಬಿಲ್ಲಿಂಗ್, ಖಾತಾ, WhatsApp ರಿಮೈಂಡರ್‌ಗಳು ಒಂದೇ ಆ್ಯಪ್‌ನಲ್ಲಿ:',
        f1: '🧾 GST & Non-GST ಬಿಲ್‌ಗಳು',
        f2: '📒 ಸಾಲ & ಲೆಕ್ಕ ಡೈರಿ',
        f3: '💬 WhatsApp ರಿಮೈಂಡರ್‌ಗಳು',
        f4: '📦 ಸ್ಟಾಕ್ & ಇನ್ವೆಂಟರಿ',
        f5: '🛍️ ಉಚಿತ ಆನ್‌ಲೈನ್ ಅಂಗಡಿ',
        f6: '👥 ಸಿಬ್ಬಂದಿ & ಹಾಜರಾತಿ',
        f7: '📊 GSTR-1, 3B ವರದಿಗಳು',
        f8: '☁️ ಸುರಕ್ಷಿತ ಆಟೋ ಕ್ಲೌಡ್ ಬ್ಯಾಕಪ್',
        promoBtn: '⚡ BillGST ನಲ್ಲಿ ಉಚಿತ ಖಾತೆ ತೆರೆಯಿರಿ',
        promoTrust: '⭐ 100% ಉಚಿತ · 50,000+ ಭಾರತೀಯ ವ್ಯಾಪಾರಿಗಳ ನಂಬಿಕೆ',
    },
    ml: {
        statement: 'അക്കൗണ്ട് സ്റ്റേറ്റ്മെന്റ്',
        hi: 'നമസ്കാരം',
        advance: 'നിങ്ങളുടെ അഡ്വാൻസ് ബാലൻസ്',
        toPay: 'നൽകാനുള്ള തുക',
        entries: 'എൻട്രികൾ',
        readyPay: 'നിങ്ങളുടെ കണക്ക് തയ്യാറാണ്. താഴെ നൽകിയിട്ടുള്ള UPI വഴി പണമടയ്ക്കുക.',
        readyPdf: 'നിങ്ങളുടെ കണക്ക് തയ്യാറാണ്. താഴെ നിന്നും PDF ഡൗൺലോഡ് ചെയ്യുക.',
        copied: 'കോപ്പി ചെയ്തു!',
        copy: 'കോപ്പി',
        pendingTitle: 'പേയ്‌മെന്റ് പരിശോധന ബാക്കിയാണ്',
        pendingDesc1: 'നിങ്ങളുടെ',
        pendingDesc2: 'പേയ്‌മെന്റ് പരിശോധനയിലാണ്. വ്യാപാരി സ്വീകരിക്കുമ്പോൾ അപ്‌ഡേറ്റ് ആകും.',
        payNow: 'ഇപ്പോൾ പണമടയ്ക്കുക',
        paidClear: 'കണക്ക് ക്ലിയർ (Paid)',
        upiNotSet: 'UPI സെറ്റ് ചെയ്തിട്ടില്ല',
        viewPdf: 'PDF കാണുക',
        allEntries: 'എല്ലാ എൻട്രികളും',
        payReceived: 'പണം ലഭിച്ചു',
        itemGiven: 'സാധനം/സേവനം നൽകി',
        thanks: '🙏 നന്ദി! നിങ്ങളുടെ വിശ്വാസമാണ് ഞങ്ങളുടെ ശക്തി.',
        promoBadge: '🚀 ഓൾ-ഇൻ-വൺ ബിസിനസ് ആപ്പ്',
        promoTitle: 'നിങ്ങളുടെ ബിസിനസ് സ്മാർട്ടും ഡിജിറ്റലും ആക്കൂ',
        promoDesc: 'ബില്ലിംഗ്, ഖാതാ, WhatsApp റിമൈൻഡറുകൾ എല്ലാം ഒറ്റ ആപ്പിൽ:',
        f1: '🧾 GST & Non-GST ബില്ലുകൾ',
        f2: '📒 കടം & കണക്ക് ഡയറി',
        f3: '💬 WhatsApp റിമൈൻഡറുകൾ',
        f4: '📦 സ്റ്റോക്ക് & ഇൻവെന്ററി',
        f5: '🛍️ സൗജന്യ ഓൺലൈൻ കട',
        f6: '👥 സ്റ്റാഫ് & ഹാജർ',
        f7: '📊 GSTR-1, 3B റിപ്പോർട്ടുകൾ',
        f8: '☁️ സുരക്ഷിത ഓട്ടോ ക്ലൗഡ് ബാക്കപ്പ്',
        promoBtn: '⚡ BillGST-ൽ സൗജന്യ അക്കൗണ്ട് തുടങ്ങൂ',
        promoTrust: '⭐ 100% സൗജന്യം · 50,000+ ഇന്ത്യൻ വ്യാപാരികളുടെ വിശ്വാസം',
    },
    pa: {
        statement: 'ਹਿਸਾਬ ਸਟੇਟਮੈਂਟ',
        hi: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ',
        advance: 'ਤੁਹਾਡਾ ਐਡਵਾਂਸ ਜਮ੍ਹਾਂ ਹੈ',
        toPay: 'ਤੁਹਾਨੂੰ ਦੇਣੇ ਹਨ',
        entries: 'ਐਂਟਰੀਆਂ',
        readyPay: 'ਤੁਹਾਡਾ ਹਿਸਾਬ ਤਿਆਰ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਹੇਠਾਂ ਦਿੱਤੇ UPI ਰਾਹੀਂ ਭੁਗਤਾਨ ਕਰੋ।',
        readyPdf: 'ਤੁਹਾਡਾ ਹਿਸਾਬ ਤਿਆਰ ਹੈ। ਹੇਠਾਂ ਤੋਂ PDF ਡਾਊਨਲੋਡ ਕਰੋ।',
        copied: 'ਕਾਪੀ ਹੋ ਗਿਆ!',
        copy: 'ਕਾਪੀ',
        pendingTitle: 'ਭੁਗਤਾਨ ਦੀ ਪੁਸ਼ਟੀ ਬਾਕੀ ਹੈ',
        pendingDesc1: 'ਤੁਹਾਡਾ',
        pendingDesc2: 'ਦਾ ਭੁਗਤਾਨ ਜਾਂਚ ਅਧੀਨ ਹੈ। ਦੁਕਾਨਦਾਰ ਦੇ ਸਵੀਕਾਰ ਕਰਨ ਤੇ ਹਿਸਾਬ ਅੱਪਡੇਟ ਹੋ ਜਾਵੇਗਾ।',
        payNow: 'ਹੁਣੇ ਭੁਗਤਾਨ ਕਰੋ',
        paidClear: 'ਹਿਸਾਬ ਕਲੀਅਰ (Paid)',
        upiNotSet: 'UPI ਸੈੱਟ ਨਹੀਂ ਹੈ',
        viewPdf: 'PDF ਦੇਖੋ',
        allEntries: 'ਸਾਰੀਆਂ ਐਂਟਰੀਆਂ',
        payReceived: 'ਭੁਗਤਾਨ ਪ੍ਰਾਪਤ ਹੋਇਆ',
        itemGiven: 'ਸਮਾਨ/ਸੇਵਾ ਦਿੱਤੀ ਗਈ',
        thanks: '🙏 ਧੰਨਵਾਦ! ਤੁਹਾਡਾ ਭਰੋਸਾ ਸਾਡੀ ਤਾਕਤ ਹੈ।',
        promoBadge: '🚀 ਆਲ-ਇਨ-ਵਨ ਵਪਾਰ ਐਪ',
        promoTitle: 'ਆਪਣੇ ਕਾਰੋਬਾਰ ਨੂੰ ਬਣਾਓ ਸਮਾਰਟ ਅਤੇ ਡਿਜੀਟਲ',
        promoDesc: 'ਬਿਲਿੰਗ, ਖਾਤਾ, WhatsApp ਰੀਮਾਈਂਡਰ ਅਤੇ ਹੋਰ ਬਹੁਤ ਕੁਝ ਇੱਕੋ ਐਪ ਵਿੱਚ:',
        f1: '🧾 GST ਅਤੇ Non-GST ਬਿੱਲ',
        f2: '📒 ਉਧਾਰ ਅਤੇ ਹਿਸਾਬ ਡਾਇਰੀ',
        f3: '💬 WhatsApp ਰੀਮਾਈਂਡਰ',
        f4: '📦 ਸਟਾਕ ਅਤੇ ਇਨਵੈਂਟਰੀ',
        f5: '🛍️ ਮੁਫ਼ਤ ਆਨਲਾਈਨ ਦੁਕਾਨ',
        f6: '👥 ਸਟਾਫ ਅਤੇ ਹਾਜ਼ਰੀ',
        f7: '📊 GSTR-1, 3B ਰਿਪੋਰਟਾਂ',
        f8: '☁️ ਸੁਰੱਖਿਅਤ ਆਟੋ ਕਲਾਊਡ ਬੈਕਅੱਪ',
        promoBtn: '⚡ BillGST ਤੇ ਮੁਫ਼ਤ ਖਾਤਾ ਬਣਾਓ',
        promoTrust: '⭐ 100% ਮੁਫ਼ਤ · 50,000+ ਭਾਰਤੀ ਵਪਾਰੀਆਂ ਦਾ ਭਰੋਸਾ',
    }
};

function formatCurrency(amount: number) {
    if (isNaN(amount) || amount === undefined || amount === null) return '₹0';
    return '₹' + new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2 }).format(amount);
}

function HisaabViewerContent() {
    const searchParams = useSearchParams();
    const params = useParams();
    const { settings } = useStore();
    const [lang, setLang] = useState<string>('en');

    useEffect(() => {
        if (settings?.language && HISAAB_I18N[settings.language]) {
            setLang(settings.language);
        } else {
            setLang('en');
        }
    }, [settings?.language]);

    const L = HISAAB_I18N[lang] || HISAAB_I18N.en;
    const [data, setData] = useState<any>(null);
    const [rawData, setRawData] = useState<any>(null);
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(true);
    const [mounted, setMounted] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [pdfGenerating, setPdfGenerating] = useState(false);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [isProcessingPayment, setIsProcessingPayment] = useState(false);
    const [paymentStep, setPaymentStep] = useState<'select' | 'confirm'>('select');
    const [selectedMethod, setSelectedMethod] = useState('');

    useEffect(() => {
        setMounted(true);
        const fetchData = async () => {
            const dataStr = searchParams?.get('d');
            const idStr = searchParams?.get('id') || params?.id as string;

            if (idStr) {
                try {
                    const res = await fetch(`/api/hisaab/share/${idStr}?t=${Date.now()}`, { cache: 'no-store' });
                    if (!res.ok) throw new Error('Not found');
                    const json = await res.json();

                    setRawData(json);

                    let c = 0, d = 0;
                    const txns = json.txns || [];
                    txns.sort((a: any, b: any) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime());
                    txns.forEach((t: any) => { if (t.type === 'credit' || t.y === 'c') c += Number(t.amt || t.a || 0); else d += Number(t.amt || t.a || 0); });
                    const computedBalance = d - c;
                    const balance = json.balance !== undefined ? json.balance : computedBalance;
                    const isNeg = balance < 0;
                    const net = Math.abs(balance);

                    const shapedData = {
                        c: { n: json.name || json.customer?.name || 'Customer', p: json.phone || json.customer?.phone || '', t: json.type || 'Customer' },
                        s: { net, neg: isNeg, r: c, g: d, entries: txns.length },
                        t: txns.map((t: any) => ({
                            d: t.date ? t.date.split('T')[0] : '',
                            a: t.amt || 0,
                            y: t.type ? t.type[0] : 'd',
                            n: t.name || ''
                        })),
                        pt: json.pending_txns || [],
                        b: json.businessProfile || null
                    };
                    setData(shapedData);
                } catch (e) {
                    console.error("Hisaab Viewer Error:", e);
                    setError(true);
                }
            } else if (dataStr) {
                try {
                    const decoded = atob(dataStr);
                    const decodedURIComponent = decodeURIComponent(escape(decoded));
                    const json = JSON.parse(decodedURIComponent);
                    setRawData(json);

                    let c = 0, d = 0;
                    const txns = json.txns || [];
                    txns.sort((a: any, b: any) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime());
                    txns.forEach((t: any) => { if (t.type === 'credit' || t.y === 'c') c += Number(t.amt || t.a || 0); else d += Number(t.amt || t.a || 0); });
                    const computedBalance = d - c;
                    const balance = json.balance !== undefined ? json.balance : computedBalance;
                    const isNeg = balance < 0;
                    const net = Math.abs(balance);

                    const shapedData = {
                        c: { n: json.name || json.customer?.name || 'Customer', p: json.phone || json.customer?.phone || '', t: json.type || 'Customer' },
                        s: { net, neg: isNeg, r: c, g: d, entries: txns.length },
                        t: txns.map((t: any) => ({
                            d: t.date ? t.date.split('T')[0] : '',
                            a: t.amt || 0,
                            y: t.type ? t.type[0] : 'd',
                            n: t.name || ''
                        })),
                        b: json.businessProfile || null
                    };
                    setData(shapedData);
                } catch (e) {
                    console.error("Hisaab Viewer Error:", e);
                    setError(true);
                }
            } else {
                setError(true);
            }
            setLoading(false);
        };
        fetchData();
    }, [searchParams]);

    if (!mounted) return null;

    if (loading) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f0f2f5' }}>
                <div style={{ width: '40px', height: '40px', border: '3px solid #1B5E3B', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div style={{ background: '#f0f2f5', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '20px', fontFamily: "sans-serif" }}>
                <div style={{ background: '#fff', borderRadius: '16px', padding: '30px', textAlign: 'center', maxWidth: '360px', width: '100%', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }}>
                    <h2 style={{ fontSize: '20px', color: '#1B5E3B', margin: '0 0 10px 0' }}>Hisaab Not Found</h2>
                    <p style={{ fontSize: '13px', color: '#888', margin: '0 0 20px 0' }}>The statement you are looking for does not exist or has been deleted.</p>
                </div>
            </div>
        );
    }

    const { c, s, t, b } = data;

    const handleGeneratePDF = async (action: 'view' | 'download' | 'share') => {
        if (!rawData) return;

        let newWindow = null;
        if (action === 'view') {
            const isNative = typeof window !== 'undefined' && (window as any).Capacitor && (window as any).Capacitor.isNativePlatform && (window as any).Capacitor.isNativePlatform();
            if (!isNative) newWindow = window.open('', '_blank');
        }

        setPdfGenerating(true);
        try {
            const businessDetails = b ? { name: b.business_name, phone: b.business_phone, email: b.business_email, logo: b.logo } : { name: 'Business Statement' };
            const custStats = { credit: s.r, debit: s.g, net: s.net, isNeg: s.neg };

            const { generateHisaabPDF } = await import('../../../lib/pdf-generator');
            const doc = await generateHisaabPDF(rawData, businessDetails, custStats, false);
            if (!doc) throw new Error('Failed to generate');

            const base64Data = doc.output('datauristring').split(',')[1];
            const fileName = `Hisaab_${c.n || 'Customer'}.pdf`;
            await downloadAndShareFile(base64Data, fileName, 'application/pdf', action, newWindow as any);
        } catch (e) {
            if (newWindow) newWindow.close();
            console.error('PDF error', e);
            alert('Failed to generate PDF. Please try again later.');
        } finally {
            setPdfGenerating(false);
        }
    };

    const handlePayment = (method: string) => {
        setSelectedMethod(method);
        const upiLink = b?.business_upi_id ? `upi://pay?pa=${b.business_upi_id}&pn=${encodeURIComponent(b.business_name || 'Business')}&am=${s.net}&tn=Hisaab` : '#';
        window.location.href = upiLink;
        setPaymentStep('confirm');
    };

    const confirmPayment = async (success: boolean) => {
        if (!success) {
            setIsPaymentModalOpen(false);
            setPaymentStep('select');
            return;
        }

        setIsProcessingPayment(true);
        try {
            const idStr = searchParams?.get('id') || params?.id as string;
            const res = await fetch(`/api/public/hisaab/pay/${idStr}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ amt: data.s.net, method: selectedMethod })
            });
            if (res.ok) {
                const newTxn = {
                    d: new Date().toISOString().split('T')[0],
                    a: data.s.net,
                    y: 'c',
                    n: selectedMethod,
                    status: 'pending'
                };
                setData((prev: any) => ({
                    ...prev,
                    pt: [newTxn, ...(prev.pt || [])]
                }));
                alert('Aapka payment submit ho gaya hai! Dukandar ke "Accept" karne par aapka Hisaab update ho jayega.');
            }
        } catch (e) {
            console.error("Payment logging failed", e);
        } finally {
            setIsProcessingPayment(false);
            setIsPaymentModalOpen(false);
            setPaymentStep('select');
        }
    };

    const upiLink = b?.business_upi_id ? `upi://pay?pa=${b.business_upi_id}&pn=${encodeURIComponent(b.business_name || 'Business')}&am=${s.net}&tn=Hisaab` : '#';

    return (
        <div style={{ background: '#f0f2f5', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', padding: '2rem 1rem', fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
            <style dangerouslySetInnerHTML={{
                __html: `
                @import url('https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/dist/tabler-icons.min.css');
                * { box-sizing: border-box; margin: 0; padding: 0; }
                
                .inv-wrap { max-width: 420px; width: 100%; }
                .inv-card { background: #fff; border: 1px solid #e0e0e0; border-radius: 16px; overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,0.08); }

                .inv-header { background: #1B5E3B; padding: 20px 24px 16px; }
                .inv-header-row { display: flex; align-items: center; gap: 10px; }
                .inv-logo { width: 42px; height: 42px; border-radius: 50%; background: rgba(255,255,255,0.2); display: flex; align-items: center; justify-content: center; overflow: hidden; }
                .inv-logo img { width: 100%; height: 100%; object-fit: cover; }
                .inv-logo i { color: #fff; font-size: 22px; }
                .inv-brand { color: #fff; font-size: 20px; font-weight: 600; letter-spacing: 0.3px; }
                .inv-tagline { color: rgba(255,255,255,0.65); font-size: 12px; margin-top: 2px; }

                .inv-body { padding: 20px 24px; }
                .inv-greeting { font-size: 15px; color: #1a1a1a; margin-bottom: 14px; }

                .inv-amount-row { display: flex; align-items: center; justify-content: space-between; background: #f6f8f6; border-radius: 10px; padding: 12px 16px; margin-bottom: 14px; }
                .inv-label { font-size: 11px; color: #888; margin-bottom: 2px; }
                .inv-value { font-size: 24px; font-weight: 700; color: #1B5E3B; }
                .inv-value.give { color: #C0392B; }
                .inv-value.get { color: #1B5E3B; }
                .inv-inv-no { font-size: 13px; font-weight: 600; color: #333; }

                .inv-subtitle { font-size: 13px; color: #777; margin-bottom: 14px; }
                .inv-divider { border: none; border-top: 1px solid #f0f0f0; margin: 14px 0; }

                .inv-contact-row { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; font-size: 13px; color: #555; }
                .inv-contact-row i { color: #1B5E3B; font-size: 16px; }
                .inv-contact-row a { color: #1B5E3B; text-decoration: none; }

                .inv-upi-box { background: #EAF4EE; border: 1px solid #9DD4B4; border-radius: 10px; padding: 12px 16px; margin: 14px 0; }
                .inv-upi-label { font-size: 11px; color: #2E7D52; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px; }
                .inv-upi-id { font-size: 14px; color: #1B5E3B; font-weight: 600; display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
                .inv-copy-btn { background: #1B5E3B; border: none; color: #fff; border-radius: 6px; padding: 3px 10px; font-size: 12px; cursor: pointer; }

                .inv-btn-row { display: flex; gap: 8px; margin-top: 10px; }
                .inv-pay-btn { flex: 2; display: flex; align-items: center; justify-content: center; gap: 6px; background: #1B5E3B; color: #fff; border: none; border-radius: 10px; padding: 12px; font-size: 14px; font-weight: 600; cursor: pointer; text-decoration: none; }
                .inv-pay-btn:hover { background: #174f31; }
                .inv-pay-btn.disabled { opacity: 0.6; pointer-events: none; }
                .inv-pdf-btn { flex: 1; display: flex; align-items: center; justify-content: center; gap: 6px; background: transparent; color: #1B5E3B; border: 1.5px solid #1B5E3B; border-radius: 10px; padding: 12px; font-size: 13px; font-weight: 600; cursor: pointer; }
                .inv-pdf-btn:hover { background: #EAF4EE; }

                .inv-footer { background: #15472d; padding: 20px 16px; text-align: center; color: #fff; }
                .inv-thanks { color: rgba(255,255,255,0.92); font-size: 13.5px; font-style: italic; margin-bottom: 14px; display: block; }
                .inv-promo-card { background: rgba(0, 0, 0, 0.28); border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 16px; padding: 16px 14px; text-align: center; box-shadow: 0 4px 20px rgba(0,0,0,0.15); }
                .inv-promo-badge { display: inline-block; background: #eab308; color: #000; font-size: 10px; font-weight: 800; padding: 3px 10px; border-radius: 20px; letter-spacing: 0.5px; margin-bottom: 8px; }
                .inv-promo-title { font-size: 15px; font-weight: 800; color: #ffffff; margin: 0 0 4px; line-height: 1.3; }
                .inv-promo-desc { font-size: 11.5px; color: #cbd5e1; margin: 0 0 12px; }
                .inv-feature-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; margin-bottom: 14px; text-align: left; }
                .inv-feature-chip { background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.12); border-radius: 8px; padding: 6px 8px; font-size: 11px; font-weight: 600; color: #f1f5f9; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
                .inv-promo-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; width: 100%; background: linear-gradient(135deg, #22c55e, #16a34a); color: #ffffff; font-size: 14px; font-weight: 800; padding: 12px 18px; border-radius: 12px; text-decoration: none; box-shadow: 0 4px 14px rgba(34, 197, 94, 0.4); transition: transform 0.2s, filter 0.2s; }
                .inv-promo-btn:hover { filter: brightness(1.1); transform: translateY(-1px); }
                .inv-promo-trust { font-size: 11px; color: #fef08a; font-weight: 600; margin-top: 10px; }
                .inv-powered { font-size: 10.5px; color: rgba(255, 255, 255, 0.65); margin-top: 8px; }
                .inv-powered a { color: #86efac; text-decoration: underline; font-weight: 600; }

                /* PDF Modal */
                .pdf-modal-bg { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 100; align-items: center; justify-content: center; padding: 1rem; }
                .pdf-modal-bg.open { display: flex; }
                .pdf-modal { background: #fff; border-radius: 16px; width: 100%; max-width: 340px; overflow: hidden; box-shadow: 0 8px 32px rgba(0,0,0,0.18); }
                .pdf-modal-header { background: #1B5E3B; padding: 14px 18px; display: flex; justify-content: space-between; align-items: center; }
                .pdf-modal-header span { color: #fff; font-size: 14px; font-weight: 600; }
                .pdf-modal-close { background: transparent; border: none; color: rgba(255,255,255,0.8); cursor: pointer; font-size: 22px; line-height: 1; }
                .pdf-modal-body { padding: 18px; }
                .pdf-preview-box { background: #f6f8f6; border-radius: 10px; border: 1px solid #e8e8e8; padding: 18px; text-align: center; margin-bottom: 14px; }
                .pdf-icon-big { font-size: 48px; color: #C0392B; display: block; margin-bottom: 8px; }
                .pdf-fname { font-size: 13px; font-weight: 600; color: #333; }
                .pdf-size { font-size: 12px; color: #888; margin-top: 2px; }
                .pdf-detail-row { display: flex; justify-content: space-between; font-size: 13px; color: #777; padding: 7px 0; border-bottom: 1px solid #f0f0f0; }
                .pdf-detail-row:last-child { border-bottom: none; }
                .pdf-detail-row span:last-child { color: #1a1a1a; font-weight: 600; text-align: right; }
                .pdf-action-row { display: flex; gap: 8px; margin-top: 14px; }
                .pdf-open-btn { flex: 1; background: #1B5E3B; color: #fff; border: none; border-radius: 10px; padding: 11px; font-size: 13px; font-weight: 600; cursor: pointer; display: flex; justify-content: center; align-items: center; }
                .pdf-open-btn:hover { background: #174f31; }
                .pdf-open-btn:disabled { opacity: 0.6; cursor: not-allowed; }
                .pdf-dl-btn { flex: 1; background: transparent; color: #1B5E3B; border: 1.5px solid #1B5E3B; border-radius: 10px; padding: 11px; font-size: 13px; font-weight: 600; cursor: pointer; display: flex; justify-content: center; align-items: center; }
                .pdf-dl-btn:hover { background: #EAF4EE; }
                .pdf-dl-btn:disabled { opacity: 0.6; cursor: not-allowed; }
                
                .txn-section { margin-top: 20px; text-align: left; }
                .txn-section-title { font-size: 14px; font-weight: 700; color: #1a1a1a; margin-bottom: 12px; border-bottom: 1px solid #eaeaea; padding-bottom: 6px; }
                .txn-item { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid #f4f4f4; }
                .txn-item:last-child { border-bottom: none; }
                .txn-left { display: flex; flex-direction: column; }
                .txn-date { font-size: 10px; color: #888; margin-bottom: 2px; }
                .txn-name { font-size: 12px; color: #333; font-weight: 600; }
                .txn-amt { font-size: 13px; font-weight: 700; }
                .txn-amt.credit { color: #1B5E3B; }
                .txn-amt.debit { color: #C0392B; }

                @media (min-width: 768px) {
                    .inv-wrap { max-width: 760px; }
                    .inv-header { padding: 24px 36px 20px; }
                    .inv-body { padding: 28px 36px; }
                    .inv-footer { padding: 24px 36px; }
                    .inv-feature-grid { grid-template-columns: repeat(4, 1fr); gap: 8px; }
                    .inv-amount-row { padding: 16px 24px; }
                    .inv-value { font-size: 28px; }
                }
            `}} />

            <div className="inv-wrap">
                <div className="inv-card">

                    <div className="inv-header">
                        <div className="inv-header-row" style={{ justifyContent: 'space-between' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div className="inv-logo">
                                    {b?.logo ? <img src={b.logo} alt="Logo" /> : <i className="ti ti-diamond"></i>}
                                </div>
                                <div>
                                    <div className="inv-brand">{b?.business_name || 'Business'}</div>
                                    <div className="inv-tagline">{L.statement}</div>
                                </div>
                            </div>
                            <select
                                value={lang}
                                onChange={(e) => setLang(e.target.value)}
                                style={{
                                    background: 'rgba(255,255,255,0.18)',
                                    border: '1px solid rgba(255,255,255,0.3)',
                                    color: '#fff',
                                    borderRadius: '8px',
                                    padding: '5px 8px',
                                    fontSize: '11px',
                                    fontWeight: 700,
                                    cursor: 'pointer',
                                    outline: 'none'
                                }}
                                title="Select Language"
                            >
                                <option value="en" style={{ color: '#000' }}>🌐 English</option>
                                <option value="hi" style={{ color: '#000' }}>🌐 हिन्दी</option>
                                <option value="gu" style={{ color: '#000' }}>🌐 ગુજરાતી</option>
                                <option value="mr" style={{ color: '#000' }}>🌐 मराठी</option>
                                <option value="ta" style={{ color: '#000' }}>🌐 தமிழ்</option>
                                <option value="te" style={{ color: '#000' }}>🌐 తెలుగు</option>
                                <option value="bn" style={{ color: '#000' }}>🌐 বাংলা</option>
                                <option value="kn" style={{ color: '#000' }}>🌐 ಕನ್ನಡ</option>
                                <option value="ml" style={{ color: '#000' }}>🌐 മലയാളം</option>
                                <option value="pa" style={{ color: '#000' }}>🌐 ਪੰਜਾਬੀ</option>
                            </select>
                        </div>
                    </div>

                    <div className="inv-body">
                        <p className="inv-greeting">{L.hi} <strong>{c.n || 'Customer'}</strong> 👋</p>

                        <div className="inv-amount-row">
                            <div>
                                <div className="inv-label">{s.neg ? L.advance : L.toPay}</div>
                                <div className={`inv-value ${s.neg ? 'get' : 'give'}`}>{formatCurrency(s.net)}</div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div className="inv-label">{L.entries}</div>
                                <div className="inv-inv-no">{s.entries}</div>
                            </div>
                        </div>

                        <p className="inv-subtitle">
                            {s.neg ? L.readyPay : L.readyPdf}
                        </p>



                        {b?.business_phone && (
                            <div className="inv-contact-row">
                                <i className="ti ti-phone"></i>
                                <a href={`tel:+91${b.business_phone.replace(/[^0-9]/g, '').slice(-10)}`}>
                                    +91 {b.business_phone.replace(/[^0-9]/g, '').slice(-10)}
                                </a>
                            </div>
                        )}
                        {b?.business_email && (
                            <div className="inv-contact-row">
                                <i className="ti ti-mail"></i>
                                <a href={`mailto:${b.business_email}`}>{b.business_email}</a>
                            </div>
                        )}

                        {s.neg && b?.business_upi_id && (
                            <>
                                <hr className="inv-divider" />
                                <div className="inv-upi-box">
                                    <div className="inv-upi-label"><i className="ti ti-qrcode" style={{ fontSize: '13px', verticalAlign: '-1px' }}></i> UPI ID</div>
                                    <div className="inv-upi-id">
                                        {b.business_upi_id}
                                        <button className="inv-copy-btn" onClick={(e) => {
                                            navigator.clipboard.writeText(b.business_upi_id);
                                            const target = e.target as HTMLButtonElement;
                                            target.textContent = L.copied;
                                            setTimeout(() => target.textContent = L.copy, 1500);
                                        }}>{L.copy}</button>
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Pending Approval Info Box if any transactions are pending */}
                        {data.pt && data.pt.length > 0 && (
                            <div style={{ background: '#fff3cd', border: '1px solid #ffeeba', color: '#856404', borderRadius: '10px', padding: '10px 14px', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                                <span style={{ fontSize: '18px' }}>🔔</span>
                                <div style={{ flex: 1 }}>
                                    <strong style={{ display: 'block', color: '#856404', fontSize: '13px' }}>{L.pendingTitle}</strong>
                                    <span style={{ fontSize: '11.5px', color: '#664d03' }}>
                                        {L.pendingDesc1} ₹{data.pt.reduce((sum: number, p: any) => sum + (p.amt || 0), 0)} {L.pendingDesc2}
                                    </span>
                                </div>
                            </div>
                        )}

                        <div className="inv-btn-row">
                            {!s.neg && b?.business_upi_id && s.net > 0 ? (
                                <a
                                    href={`/pay?pa=${encodeURIComponent(b.business_upi_id)}&pn=${encodeURIComponent(b.business_name || b.name || 'Merchant')}&am=${Math.round(s.net)}&sid=${encodeURIComponent(searchParams?.get('id') || (params?.id as string) || '')}&cname=${encodeURIComponent(c.n || '')}`}
                                    className="inv-pay-btn"
                                    style={{ textDecoration: 'none', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer' }}
                                >
                                    <i className="ti ti-device-mobile-payment" style={{ fontSize: '17px' }}></i>
                                    {L.payNow}
                                </a>
                            ) : s.net <= 0 ? (
                                <div className="inv-pay-btn" style={{ background: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', cursor: 'default' }}>
                                    <i className="ti ti-circle-check" style={{ fontSize: '17px' }}></i>
                                    {L.paidClear}
                                </div>
                            ) : (
                                <div className="inv-pay-btn disabled" style={{ background: '#777', display: !s.neg ? 'flex' : 'none' }}>
                                    <i className="ti ti-device-mobile-payment" style={{ fontSize: '17px' }}></i>
                                    {L.upiNotSet}
                                </div>
                            )}
                            <button className="inv-pdf-btn" onClick={() => setIsModalOpen(true)}>
                                <i className="ti ti-file-type-pdf" style={{ fontSize: '18px', color: '#fff' }}></i>
                                {L.viewPdf}
                            </button>
                        </div>

                        {t && t.length > 0 && (
                            <div className="txn-section">
                                <div className="txn-section-title">{L.allEntries} ({t.length})</div>
                                {t.map((txn: any, idx: number) => (
                                    <div className="txn-item" key={idx}>
                                        <div className="txn-left">
                                            <div className="txn-date">{new Date(txn.d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</div>
                                            <div className="txn-name">{txn.n || (txn.y === 'c' ? L.payReceived : L.itemGiven)}</div>
                                        </div>
                                        <div className={`txn-amt ${txn.y === 'c' ? 'credit' : 'debit'}`}>
                                            {txn.y === 'c' ? '+' : '-'}{formatCurrency(txn.a)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="inv-footer">
                        <span className="inv-thanks">{L.thanks}</span>
                        <div className="inv-promo-card">
                            <div className="inv-promo-badge">
                                {L.promoBadge}
                            </div>
                            <h4 className="inv-promo-title">
                                {L.promoTitle}
                            </h4>
                            <p className="inv-promo-desc">
                                {L.promoDesc}
                            </p>

                            <div className="inv-feature-grid">
                                <div className="inv-feature-chip">{L.f1}</div>
                                <div className="inv-feature-chip">{L.f2}</div>
                                <div className="inv-feature-chip">{L.f3}</div>
                                <div className="inv-feature-chip">{L.f4}</div>
                                <div className="inv-feature-chip">{L.f5}</div>
                                <div className="inv-feature-chip">{L.f6}</div>
                                <div className="inv-feature-chip">{L.f7}</div>
                                <div className="inv-feature-chip">{L.f8}</div>
                            </div>

                            <a href="https://billgst.in/register" target="_blank" rel="noopener noreferrer" className="inv-promo-btn">
                                <span>{L.promoBtn}</span>
                                <i className="ti ti-arrow-right"></i>
                            </a>

                            <div className="inv-promo-trust">
                                {L.promoTrust}
                            </div>

                            <div className="inv-powered">
                                Made with ❤️ in India · <a href="https://billgst.in" target="_blank" rel="noopener noreferrer">BillGST.in</a>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* PDF Modal */}
            <div className={`pdf-modal-bg ${isModalOpen ? 'open' : ''}`} id="pdfModal">
                <div className="pdf-modal">
                    <div className="pdf-modal-header">
                        <span><i className="ti ti-file-type-pdf" style={{ fontSize: '15px', verticalAlign: '-2px', marginRight: '6px' }}></i>Hisaab PDF</span>
                        <button className="pdf-modal-close" onClick={() => setIsModalOpen(false)}>×</button>
                    </div>
                    <div className="pdf-modal-body">
                        <div className="pdf-preview-box">
                            <i className="ti ti-file-type-pdf pdf-icon-big"></i>
                            <div className="pdf-fname">Hisaab_{c.n || 'Customer'}.pdf</div>
                            <div className="pdf-size">{b?.business_name || 'Business'}</div>
                        </div>
                        <div className="pdf-detail-row"><span>Customer</span><span>{c.n || 'Customer'}</span></div>
                        <div className="pdf-detail-row"><span>Total Given</span><span style={{ color: '#fff' }}>{formatCurrency(s.g)}</span></div>
                        <div className="pdf-detail-row"><span>Total Rcvd</span><span style={{ color: '#1B5E3B' }}>{formatCurrency(s.r)}</span></div>
                        <div className="pdf-detail-row"><span>Net Balance</span><span style={{ color: s.neg ? '#C0392B' : '#1B5E3B', fontWeight: 700 }}>{formatCurrency(s.net)}</span></div>
                        <div className="pdf-action-row">
                            <button className="pdf-open-btn" onClick={() => handleGeneratePDF('view')} disabled={pdfGenerating}>
                                {pdfGenerating ? 'Generating...' : <><i className="ti ti-eye" style={{ fontSize: '14px', verticalAlign: '-2px', marginRight: '4px' }}></i>View PDF</>}
                            </button>
                            <button className="pdf-dl-btn" onClick={() => handleGeneratePDF('download')} disabled={pdfGenerating}>
                                <i className="ti ti-download" style={{ fontSize: '14px', verticalAlign: '-2px', marginRight: '4px' }}></i>Download
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Payment Modal */}
            <div className={`pdf-modal-bg ${isPaymentModalOpen ? 'open' : ''}`} onClick={() => !isProcessingPayment && setIsPaymentModalOpen(false)}>
                <div className="pdf-modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '350px' }}>
                    <div className="pdf-modal-header" style={{ background: '#1B5E3B' }}>
                        <div>{paymentStep === 'select' ? 'Aap kis app se pay karenge?' : 'Payment Confirmation'}</div>
                        {!isProcessingPayment && <button className="pdf-modal-close" onClick={() => { setIsPaymentModalOpen(false); setPaymentStep('select'); }}>✕</button>}
                    </div>

                    {paymentStep === 'select' ? (
                        <div className="pdf-modal-body" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <div style={{ textAlign: 'center', marginBottom: '10px', color: '#555', fontSize: '13px' }}>
                                Aap {formatCurrency(data?.s?.net)} pay kar rahe hain. Niche apna payment app select karein.
                            </div>
                            <button onClick={() => handlePayment('Google Pay')} disabled={isProcessingPayment} style={{ cursor: 'pointer', background: '#fff', border: '1px solid #ddd', padding: '12px', borderRadius: '8px', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                                <img src="https://upload.wikimedia.org/wikipedia/commons/c/c5/Google_Pay_Logo.svg" alt="GPay" style={{ height: '20px' }} /> Google Pay
                            </button>
                            <button onClick={() => handlePayment('PhonePe')} disabled={isProcessingPayment} style={{ cursor: 'pointer', background: '#fff', border: '1px solid #ddd', padding: '12px', borderRadius: '8px', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', color: '#5f259f' }}>
                                PhonePe
                            </button>
                            <button onClick={() => handlePayment('Paytm')} disabled={isProcessingPayment} style={{ cursor: 'pointer', background: '#fff', border: '1px solid #ddd', padding: '12px', borderRadius: '8px', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', color: '#002970' }}>
                                Paytm
                            </button>
                            <button onClick={() => handlePayment('Other UPI')} disabled={isProcessingPayment} style={{ cursor: 'pointer', background: '#f5f5f5', border: '1px solid #ddd', padding: '12px', borderRadius: '8px', fontWeight: 600, color: '#333' }}>
                                Other App
                            </button>
                        </div>
                    ) : (
                        <div className="pdf-modal-body" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <div style={{ textAlign: 'center', color: '#333', fontSize: '14px', fontWeight: 500 }}>
                                Kya aapka {formatCurrency(data?.s?.net)} ka payment successfully complete ho gaya?
                            </div>
                            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                                <button onClick={() => confirmPayment(true)} disabled={isProcessingPayment} style={{ flex: 1, cursor: 'pointer', background: '#1B5E3B', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: 600 }}>
                                    {isProcessingPayment ? 'Wait...' : 'Haan, Ho Gaya'}
                                </button>
                                <button onClick={() => confirmPayment(false)} disabled={isProcessingPayment} style={{ flex: 1, cursor: 'pointer', background: '#f8d7da', color: '#721c24', border: '1px solid #f5c6cb', padding: '12px', borderRadius: '8px', fontWeight: 600 }}>
                                    Nahi, Fail Hua
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

        </div >
    );
}

export default function HisaabViewer() {
    return (
        <Suspense fallback={
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f0f2f5' }}>
                <div style={{ width: '40px', height: '40px', border: '3px solid #1B5E3B', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
            </div>
        }>
            <HisaabViewerContent />
        </Suspense>
    );
}
