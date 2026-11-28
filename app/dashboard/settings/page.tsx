/* eslint-disable */
'use client';

import { useState, useEffect, useRef } from 'react';
import { useStore } from '@/lib/store';
import { toast } from 'react-hot-toast';
import SignatureModal from '@/app/components/SignatureModal';
import { optimizeImage } from '@/lib/utils';
import { languages } from '@/lib/translations';
import { QRCodeSVG } from 'qrcode.react';
import { translations } from '@/lib/translations';

const THEMES = {
    TEMPLATE_1: { accent: '#7c3aed', nameKey: 'themeModernPurple' },
    TEMPLATE_2: { accent: '#2563eb', nameKey: 'themeRoyalBlue' },
    TEMPLATE_3: { accent: '#475569', nameKey: 'themeSlateGray' },
    TEMPLATE_4: { accent: '#ea580c', nameKey: 'themeEnergeticOrange' },
    TEMPLATE_5: { accent: '#16a34a', nameKey: 'themeClassicGreen' },
    TEMPLATE_6: { accent: '#e11d48', nameKey: 'themeRosePink' },
    TEMPLATE_7: { accent: '#1a1a1a', nameKey: 'themeClassicBW' },
    TEMPLATE_8: { accent: '#3b82f6', nameKey: 'themeProfessionalBoxed' },
} as const;

const LAYOUTS = [
    { id: 'FORMAT_1', nameKey: 'layoutStandard', descKey: 'layoutStandardDesc' },
    { id: 'FORMAT_2', nameKey: 'layoutGridBox', descKey: 'layoutGridBoxDesc' },
    { id: 'FORMAT_3', nameKey: 'layoutMinimal', descKey: 'layoutMinimalDesc' },
    { id: 'FORMAT_4', nameKey: 'layoutModern', descKey: 'layoutModernDesc' },
    { id: 'FORMAT_5', nameKey: 'layoutCompact', descKey: 'layoutCompactDesc' },
] as const;

const MODULES = [
    { id: 'invoicing', labelKey: 'modInvoicing', descKey: 'modInvoicingDesc', color: 'rgba(99,102,241,0.16)', iconColor: '#a5b4fc' },
    { id: 'accounting', labelKey: 'modAccounting', descKey: 'modAccountingDesc', color: 'rgba(34,197,94,0.16)', iconColor: '#86efac' },
    { id: 'staff', labelKey: 'modStaff', descKey: 'modStaffDesc', color: 'rgba(245,158,11,0.16)', iconColor: '#fcd34d' },
    { id: 'inventory', labelKey: 'modInventory', descKey: 'modInventoryDesc', color: 'rgba(244,114,182,0.16)', iconColor: '#f9a8d4' },
] as const;

const SETTINGS_I18N: Record<string, Record<string, string>> = {
    en: {
        settings: 'Business Settings',
        manageProfile: 'Manage your business profile, tax settings, and invoice preferences',
        businessProfile: 'Business Profile',
        taxSettings: 'Tax Settings',
        ewayBillApi: 'E-Way Bill API',
        bankDetails: 'Bank Account Details',
        payments: 'Payments',
        whatsapp: 'WhatsApp',
        branding: 'Branding',
        signatory: 'Signatory',
        termsAndConditions: 'Terms & Conditions',
        featuresAndModules: 'Features & Modules',
        invoiceDesign: 'Invoice Design',
        preferences: 'Preferences',
        accountSecurity: 'Account Security',
        saveAllSettings: 'Save All Settings',
        selectDisplayLanguage: 'Select display language for your dashboard',
        language: 'Language',
        optional: 'Optional',
        gstin: 'GSTIN',
        bankName: 'Bank Name',
        accountHolder: 'Account Holder Name',
        accountNo: 'Account Number',
        ifscCode: 'IFSC Code',
        navProfile: 'Profile',
        navTax: 'Tax',
        navBank: 'Bank',
        navPayments: 'Payments',
        navWhatsapp: 'WhatsApp',
        navBranding: 'Branding',
        navSignatory: 'Signatory',
        navTerms: 'Terms',
        navModules: 'Modules',
        navDesign: 'Design',
        navPrefs: 'Prefs',
        navSecurity: 'Security',
        profile80Complete: 'Profile 80% complete',
        profile100Complete: 'Profile 100% complete',
        profileIncompleteHint: 'Add signature and logo to make your invoices 100% professional',
        profileCompleteHint: 'Your business profile is fully complete!',
        businessProfileSub: 'Basic details about your business',
        businessName: 'Business Name',
        businessNamePlaceholder: 'e.g. Acme Enterprises',
        mobileNumber: 'Mobile Number',
        emailAddress: 'Email Address',
        emailPlaceholder: 'Email ID',
        businessAddress: 'Business Address',
        businessAddressPlaceholder: 'Building, street, area, landmark',
        city: 'City',
        state: 'State',
        selectState: 'Select State',
        stateRajasthan: 'Rajasthan',
        stateMaharashtra: 'Maharashtra',
        stateGujarat: 'Gujarat',
        stateMadhyaPradesh: 'Madhya Pradesh',
        stateUttarPradesh: 'Uttar Pradesh',
        stateDelhi: 'Delhi',
        stateKarnataka: 'Karnataka',
        stateTamilNadu: 'Tamil Nadu',
        statePunjab: 'Punjab',
        stateWestBengal: 'West Bengal',
        taxStateHint: '⚠ Tax (CGST+SGST or IGST) is automatically determined based on State',
        taxSettingsSub: 'GST configuration applied on invoices',
        haveGstin: 'I have a GSTIN Number',
        haveGstinSub: 'When disabled, non-GST invoices will be generated',
        checking: 'Checking...',
        invalidGst: 'Invalid GST',
        verified: 'Verified',
        gstinHint: '15 digit GSTIN: State Code (2) + PAN (10) + Entity (1) + Z + Checksum (1)',
        ewayNicTitle: 'E-Way Bill NIC Credentials',
        ewayNicSub: 'Used to auto-generate E-Way bills directly from the app',
        nicUsername: 'NIC E-Way Bill Username',
        nicUsernamePlaceholder: 'e.g. AB123456',
        nicPassword: 'NIC E-Way Bill Password',
        nicHint: 'These are your GSP credentials from the Govt E-Way bill portal (Not your regular login password). They are stored securely and used only for API.',
        bankDetailsSub: 'Payment information printed on invoice footer',
        bankNamePlaceholder: 'e.g. HDFC Bank, SBI',
        upiPaymentsTitle: 'UPI & Online Payments',
        upiPaymentsSub: 'QR Code automatically generated on invoices for instant payment',
        upiIdLabel: 'UPI ID (VPA)',
        upiIdHint: 'Customers can scan the Dynamic QR code on your bills to pay directly to this UPI ID',
        waAutomationTitle: 'WhatsApp Automation & Reminders',
        autoReminderSub: 'Send automatic payment reminders to customers — 100% Free!',
        autoReminderOn: '🔔 Turn ON Auto Payment Reminder',
        autoReminderDesc: 'Pending customers will automatically receive reminders on your behalf via the BillGST Support Bot (+7498571873).',
        autoReminderPreviewTitle: '📱 This is how the message will look to your customers',
        yourBusinessName: 'Your Business Name',
        sentAutoViaBillGST: '- Sent automatically via BillGST App',
        reminderDaysLabel: '📅 Send reminder after how many days?',
        days1: 'After 1 day',
        days2: 'After 2 days',
        days3: 'After 3 days',
        days5: 'After 5 days',
        days7: 'After 7 days (1 week)',
        days14: 'After 14 days',
        days30: 'After 30 days',
        reminderDaysHint: 'Send reminder if invoice is pending for these many days after creation',
        reminderTimeLabel: '⏰ At what time should we send it?',
        reminderTimeHint: 'Reminders will be automatically sent at this time',
        reminderSuccessMsg1: '✅ All set! Save settings — starting tomorrow, automatic reminders will be sent to pending customers every day at',
        reminderSuccessMsg2: 'on your behalf.',
        waPreviewDear: 'Dear,',
        waPreviewCustomerName: '[Customer Name]',
        waPreviewPaymentOf: 'Your payment of',
        waPreviewPendingWith: 'is pending with',
        waPreviewIgnore: 'If you have already made the payment, kindly ignore this message.',
        waPreviewThankYou: 'Thank You',
        personalWaTitle: 'Personal WhatsApp Connection (For PDF Invoices & Bot Reminders)',
        personalWaSub: 'Scan the QR code below via WhatsApp "Linked Devices" to allow the system to send PDFs directly from your own number.',
        waStarting: 'Starting Bot Engine...',
        waConnectBtn: 'Connect Your WhatsApp',
        waGeneratingQr: '⏳ Generating QR...',
        waScanHint: 'Scan via WhatsApp Linked Devices',
        waConnectedActive: 'WhatsApp is Connected & Active',
        waDisconnecting: 'Disconnecting...',
        waDisconnectBtn: 'Disconnect WhatsApp',
        waConnectedToast: 'WhatsApp Connected Successfully! 🎉',
        waGeneratingQrToast: 'Generating WhatsApp QR... Please wait 5-10 seconds ⏳',
        waStartFailedToast: 'Failed to start WhatsApp connect',
        waDisconnectConfirm: 'Do you want to disconnect WhatsApp?',
        waDisconnectedToast: 'WhatsApp Disconnected',
        waDisconnectFailedToast: 'Failed to disconnect',
        savingSettings: 'Saving your settings...',
        settingsSaved: 'Settings saved successfully! ✅',
        settingsSaveError: 'Could not save settings',
        logoUploaded: 'Logo uploaded!',
        signatureUploaded: 'Signature uploaded!',
        uploadFailed: 'Upload failed!',
        registeredEntity: 'Registered Entity',
        brandingSignatureTitle: 'Branding & Signature',
        brandingSignatureSub: 'Your logo and authorized signature printed on invoices',
        businessLogo: 'Business Logo',
        uploadLogo: 'Upload Logo',
        logoHint: 'Square PNG/JPG max 2MB',
        authorizedSignature: 'Authorized Signature',
        signatoryNamePlaceholder: 'Signatory Name (e.g. John Doe)',
        drawSignature: 'Draw Signature',
        draw: 'Draw',
        upload: 'Upload',
        defaultTermsTitle: 'Default Terms & Conditions',
        defaultTermsSub: 'Printed automatically on every new invoice',
        termsLabel: 'Terms',
        termsOpt: 'will appear on every new invoice',
        termsPlaceholderSample: '1. Goods once sold will not be taken back.',
        termsHint: 'These terms will automatically appear on all new bills and quotations',
        closeUp: 'Close ▲',
        openDown: 'Open ▼',
        modulesSub: 'Enable or disable dashboard modules based on your business needs',
        modInvoicing: 'Invoicing & Sales',
        modInvoicingDesc: 'Create tax invoices, quotations, manage customers',
        modAccounting: 'Accounting & Expenses',
        modAccountingDesc: 'Track daily expenses and financial reports',
        modStaff: 'Staff & Attendance',
        modStaffDesc: 'Manage employees and track daily attendance',
        modInventory: 'Inventory & Items',
        modInventoryDesc: 'Track products and low stock alerts',
        designInvoiceTitle: 'Design Your Invoice',
        designInvoiceSub: 'Customize invoice color theme, table layout, and logo position',
        invoiceColorTheme: 'Invoice Color Theme',
        invoiceTableLayout: 'Invoice Table Layout',
        logoAlignment: 'Logo Alignment on Invoice',
        themeModernPurple: 'Modern Purple',
        themeRoyalBlue: 'Royal Blue',
        themeSlateGray: 'Slate Gray',
        themeEnergeticOrange: 'Energetic Orange',
        themeClassicGreen: 'Classic Green',
        themeRosePink: 'Rose Pink',
        themeClassicBW: 'Classic B&W',
        themeProfessionalBoxed: 'Professional Boxed',
        layoutStandard: 'Standard',
        layoutStandardDesc: 'Default look',
        layoutGridBox: 'Grid Box',
        layoutGridBoxDesc: 'Full borders',
        layoutMinimal: 'Minimal',
        layoutMinimalDesc: 'Clean lines',
        layoutModern: 'Modern',
        layoutModernDesc: 'Striped rows',
        layoutCompact: 'Compact',
        layoutCompactDesc: 'More items',
        alignLeft: 'Left Side',
        alignCenter: 'Center Top',
        alignRight: 'Right Side',
        liveDemoPreview: 'LIVE DEMO PREVIEW',
        sampleData: 'Sample Data',
        previewTaxInvoice: 'TAX INVOICE',
        yourBusinessAddress: 'Your Business Address',
        billTo: 'Bill To:',
        billedTo: 'BILLED TO',
        customerName: 'Customer Name',
        invoiceDetails: 'Invoice Details:',
        invoiceTotal: 'Invoice Total',
        accountSecuritySub: 'Manage how you sign in and keep your account safe',
        expensePinLabel: 'Expense Deletion PIN (4 digits)',
        pinIsSetPlaceholder: '**** (PIN is set)',
        enter4DigitPin: 'Enter 4-digit PIN',
        pinActiveHint: 'A PIN is currently active. Enter a new PIN to change it, or leave blank and save to remove it.',
        pinSetupHint: 'Set a 4-digit PIN to restrict who can delete expenses.',
    },
    hi: {
        settings: 'बिज़नेस सेटिंग्स',
        manageProfile: 'अपना बिज़नेस प्रोफ़ाइल, टैक्स सेटिंग्स और इनवॉइस प्राथमिकताएं प्रबंधित करें',
        businessProfile: 'बिज़नेस प्रोफ़ाइल',
        taxSettings: 'टैक्स सेटिंग्स',
        ewayBillApi: 'ई-वे बिल API',
        bankDetails: 'बैंक खाता विवरण',
        payments: 'भुगतान',
        whatsapp: 'व्हाट्सएप',
        branding: 'ब्रांडिंग',
        signatory: 'हस्ताक्षरकर्ता',
        termsAndConditions: 'नियम और शर्तें',
        featuresAndModules: 'फीचर्स और मॉड्यूल',
        invoiceDesign: 'इनवॉइस डिज़ाइन',
        preferences: 'प्राथमिकताएं',
        accountSecurity: 'खाता सुरक्षा',
        saveAllSettings: 'सभी सेटिंग्स सेव करें',
        selectDisplayLanguage: 'अपने डैशबोर्ड की भाषा चुनें',
        language: 'भाषा',
        optional: 'वैकल्पिक',
        gstin: 'जीएसटीआईएन',
        bankName: 'बैंक का नाम',
        accountHolder: 'अकाउंट होल्डर का नाम',
        accountNo: 'अकाउंट नंबर',
        ifscCode: 'IFSC कोड',
        navProfile: 'प्रोफ़ाइल',
        navTax: 'टैक्स',
        navBank: 'बैंक',
        navPayments: 'भुगतान',
        navWhatsapp: 'व्हाट्सएप',
        navBranding: 'ब्रांडिंग',
        navSignatory: 'हस्ताक्षर',
        navTerms: 'शर्तें',
        navModules: 'मॉड्यूल',
        navDesign: 'डिज़ाइन',
        navPrefs: 'भाषा',
        navSecurity: 'सुरक्षा',
        profile80Complete: 'प्रोफ़ाइल 80% पूर्ण',
        profile100Complete: 'प्रोफ़ाइल 100% पूर्ण',
        profileIncompleteHint: 'अपने इनवॉइस को 100% प्रोफेशनल बनाने के लिए हस्ताक्षर और लोगो जोड़ें',
        profileCompleteHint: 'आपका बिज़नेस प्रोफ़ाइल पूरी तरह से तैयार है!',
        businessProfileSub: 'आपके बिज़नेस के बारे में बुनियादी जानकारी',
        businessName: 'बिज़नेस का नाम',
        businessNamePlaceholder: 'जैसे: Acme Enterprises',
        mobileNumber: 'मोबाइल नंबर',
        emailAddress: 'ईमेल पता',
        emailPlaceholder: 'ईमेल आईडी',
        businessAddress: 'बिज़नेस का पता',
        businessAddressPlaceholder: 'भवन, गली, क्षेत्र, लैंडमार्क',
        city: 'शहर',
        state: 'राज्य',
        selectState: 'राज्य चुनें',
        stateRajasthan: 'राजस्थान',
        stateMaharashtra: 'महाराष्ट्र',
        stateGujarat: 'गुजरात',
        stateMadhyaPradesh: 'मध्य प्रदेश',
        stateUttarPradesh: 'उत्तर प्रदेश',
        stateDelhi: 'दिल्ली',
        stateKarnataka: 'कर्नाटक',
        stateTamilNadu: 'तमिलनाडु',
        statePunjab: 'पंजाब',
        stateWestBengal: 'पश्चिम बंगाल',
        taxStateHint: '⚠ राज्य के आधार पर टैक्स (CGST+SGST या IGST) अपने आप तय होता है',
        taxSettingsSub: 'इनवॉइस पर लागू GST कॉन्फ़िगरेशन',
        haveGstin: 'मेरे पास GSTIN नंबर है',
        haveGstinSub: 'बंद होने पर बिना GST वाले इनवॉइस बनेंगे',
        checking: 'जांच जारी...',
        invalidGst: 'अमान्य GST',
        verified: 'सत्यापित',
        gstinHint: '15 अंकों का GSTIN: राज्य कोड (2) + PAN (10) + इकाई (1) + Z + चेकसम (1)',
        ewayNicTitle: 'ई-वे बिल NIC क्रेडेंशियल',
        ewayNicSub: 'ऐप से सीधे ई-वे बिल ऑटो-जेनरेट करने के लिए उपयोग किया जाता है',
        nicUsername: 'NIC ई-वे बिल यूज़रनेम',
        nicUsernamePlaceholder: 'जैसे: AB123456',
        nicPassword: 'NIC ई-वे बिल पासवर्ड',
        nicHint: 'ये सरकारी ई-वे बिल पोर्टल के आपके GSP क्रेडेंशियल हैं (आपका सामान्य लॉगिन पासवर्ड नहीं)। ये सुरक्षित रूप से सेव रहते हैं और केवल API के लिए उपयोग होते हैं।',
        bankDetailsSub: 'इनवॉइस के नीचे प्रिंट होने वाली भुगतान जानकारी',
        bankNamePlaceholder: 'जैसे: HDFC Bank, SBI',
        upiPaymentsTitle: 'UPI और ऑनलाइन भुगतान',
        upiPaymentsSub: 'तुरंत भुगतान के लिए इनवॉइस पर QR कोड अपने आप बनता है',
        upiIdLabel: 'UPI आईडी (VPA)',
        upiIdHint: 'ग्राहक आपके बिल पर डायनामिक QR कोड स्कैन करके सीधे इस UPI आईडी पर भुगतान कर सकते हैं',
        waAutomationTitle: 'व्हाट्सएप ऑटोमेशन और रिमाइंडर',
        autoReminderSub: 'ग्राहकों को ऑटोमैटिक पेमेंट रिमाइंडर भेजें — 100% मुफ़्त!',
        autoReminderOn: '🔔 ऑटो भुगतान रिमाइंडर चालू करें',
        autoReminderDesc: 'बाकी ग्राहकों को आपकी ओर से BillGST सपोर्ट बॉट (+7498571873) द्वारा ऑटोमैटिक रिमाइंडर भेजे जाएंगे।',
        autoReminderPreviewTitle: '📱 आपके ग्राहकों को संदेश ऐसा दिखाई देगा',
        yourBusinessName: 'आपके बिज़नेस का नाम',
        sentAutoViaBillGST: '- BillGST ऐप द्वारा स्वतः भेजा गया',
        reminderDaysLabel: '📅 कितने दिनों बाद रिमाइंडर भेजें?',
        days1: '1 दिन बाद',
        days2: '2 दिनों बाद',
        days3: '3 दिनों बाद',
        days5: '5 दिनों बाद',
        days7: '7 दिनों बाद (1 सप्ताह)',
        days14: '14 दिनों बाद',
        days30: '30 दिनों बाद',
        reminderDaysHint: 'यदि इनवॉइस बनने के इतने दिनों बाद भी बकाया हो तो रिमाइंडर भेजें',
        reminderTimeLabel: '⏰ किस समय भेजा जाना चाहिए?',
        reminderTimeHint: 'रिमाइंडर इसी समय पर अपने आप भेजे जाएंगे',
        reminderSuccessMsg1: '✅ सब सेट है! सेटिंग्स सेव करें — कल से आपकी ओर से बकाया ग्राहकों को हर दिन इस समय ऑटोमैटिक रिमाइंडर भेजे जाएंगे:',
        reminderSuccessMsg2: '',
        waPreviewDear: 'प्रिय,',
        waPreviewCustomerName: '[ग्राहक का नाम]',
        waPreviewPaymentOf: 'आपका भुगतान',
        waPreviewPendingWith: 'यहां बकाया है:',
        waPreviewIgnore: 'यदि आपने पहले ही भुगतान कर दिया है, तो कृपया इस संदेश को अनदेखा करें।',
        waPreviewThankYou: 'धन्यवाद',
        personalWaTitle: 'व्यक्तिगत व्हाट्सएप कनेक्शन (PDF इनवॉइस और बॉट रिमाइंडर के लिए)',
        personalWaSub: 'अपने खुद के नंबर से सीधे PDF भेजने की अनुमति देने के लिए व्हाट्सएप "Linked Devices" से नीचे दिया QR कोड स्कैन करें।',
        waStarting: 'बॉट इंजन शुरू हो रहा है...',
        waConnectBtn: 'अपना व्हाट्सएप कनेक्ट करें',
        waGeneratingQr: '⏳ QR बन रहा है...',
        waScanHint: 'व्हाट्सएप Linked Devices से स्कैन करें',
        waConnectedActive: 'व्हाट्सएप कनेक्ट और सक्रिय है',
        waDisconnecting: 'डिस्कनेक्ट हो रहा है...',
        waDisconnectBtn: 'व्हाट्सएप डिस्कनेक्ट करें',
        waConnectedToast: 'व्हाट्सएप सफलतापूर्वक कनेक्ट हो गया! 🎉',
        waGeneratingQrToast: 'व्हाट्सएप QR बन रहा है... कृपया 5-10 सेकंड प्रतीक्षा करें ⏳',
        waStartFailedToast: 'व्हाट्सएप कनेक्शन शुरू करने में विफल',
        waDisconnectConfirm: 'क्या आप व्हाट्सएप डिस्कनेक्ट करना चाहते हैं?',
        waDisconnectedToast: 'व्हाट्सएप डिस्कनेक्ट हो गया',
        waDisconnectFailedToast: 'डिस्कनेक्ट करने में विफल',
        savingSettings: 'आपकी सेटिंग्स सेव हो रही हैं...',
        settingsSaved: 'सेटिंग्स सफलतापूर्वक सेव हो गईं! ✅',
        settingsSaveError: 'सेटिंग्स सेव नहीं हो सकीं',
        logoUploaded: 'लोगो अपलोड हो गया!',
        signatureUploaded: 'हस्ताक्षर अपलोड हो गया!',
        uploadFailed: 'अपलोड विफल!',
        registeredEntity: 'पंजीकृत इकाई',
        brandingSignatureTitle: 'ब्रांडिंग और हस्ताक्षर',
        brandingSignatureSub: 'इनवॉइस पर प्रिंट होने वाला आपका लोगो और अधिकृत हस्ताक्षर',
        businessLogo: 'बिज़नेस लोगो',
        uploadLogo: 'लोगो अपलोड करें',
        logoHint: 'चौकोर PNG/JPG अधिकतम 2MB',
        authorizedSignature: 'अधिकृत हस्ताक्षर',
        signatoryNamePlaceholder: 'हस्ताक्षरकर्ता का नाम (जैसे: राहुल शर्मा)',
        drawSignature: 'हस्ताक्षर बनाएं',
        draw: 'बनाएं',
        upload: 'अपलोड',
        defaultTermsTitle: 'डिफ़ॉल्ट नियम और शर्तें',
        defaultTermsSub: 'हर नए इनवॉइस पर अपने आप प्रिंट होंगी',
        termsLabel: 'शर्तें',
        termsOpt: 'हर नए इनवॉइस पर दिखाई देंगी',
        termsPlaceholderSample: '1. एक बार बेचा गया माल वापस नहीं लिया जाएगा।',
        termsHint: 'ये शर्तें सभी नए बिलों और कोटेशन पर अपने आप दिखाई देंगी',
        closeUp: 'बंद करें ▲',
        openDown: 'खोलें ▼',
        modulesSub: 'अपने बिज़नेस की ज़रूरत के अनुसार डैशबोर्ड मॉड्यूल चालू या बंद करें',
        modInvoicing: 'इनवॉइसिंग और बिक्री',
        modInvoicingDesc: 'टैक्स इनवॉइस, कोटेशन बनाएं और ग्राहक प्रबंधित करें',
        modAccounting: 'अकाउंटिंग और खर्च',
        modAccountingDesc: 'दैनिक खर्च और वित्तीय रिपोर्ट ट्रैक करें',
        modStaff: 'स्टाफ और उपस्थिति',
        modStaffDesc: 'कर्मचारियों को प्रबंधित करें और दैनिक हाज़िरी ट्रैक करें',
        modInventory: 'इन्वेंटरी और आइटम',
        modInventoryDesc: 'उत्पाद और लो स्टॉक अलर्ट ट्रैक करें',
        designInvoiceTitle: 'अपना इनवॉइस डिज़ाइन करें',
        designInvoiceSub: 'इनवॉइस का रंग थीम, टेबल लेआउट और लोगो की स्थिति बदलें',
        invoiceColorTheme: 'इनवॉइस रंग थीम',
        invoiceTableLayout: 'इनवॉइस टेबल लेआउट',
        logoAlignment: 'इनवॉइस पर लोगो की स्थिति',
        themeModernPurple: 'मॉडर्न पर्पल',
        themeRoyalBlue: 'रॉयल ब्लू',
        themeSlateGray: 'स्लेट ग्रे',
        themeEnergeticOrange: 'एनर्जेटिक ऑरेंज',
        themeClassicGreen: 'क्लासिक ग्रीन',
        themeRosePink: 'रोज़ पिंक',
        themeClassicBW: 'क्लासिक B&W',
        themeProfessionalBoxed: 'प्रोफेशनल बॉक्स्ड',
        layoutStandard: 'स्टैंडर्ड',
        layoutStandardDesc: 'डिफ़ॉल्ट लुक',
        layoutGridBox: 'ग्रिड बॉक्स',
        layoutGridBoxDesc: 'पूर्ण बॉर्डर',
        layoutMinimal: 'मिनिमल',
        layoutMinimalDesc: 'साफ़ रेखाएं',
        layoutModern: 'मॉडर्न',
        layoutModernDesc: 'धारीदार पंक्तियां',
        layoutCompact: 'कॉम्पैक्ट',
        layoutCompactDesc: 'अधिक आइटम',
        alignLeft: 'बायां हिस्सा',
        alignCenter: 'बीच में ऊपर',
        alignRight: 'दायां हिस्सा',
        liveDemoPreview: 'लाइव डेमो पूर्वावलोकन',
        sampleData: 'नमूना डेटा',
        previewTaxInvoice: 'टैक्स इनवॉइस',
        yourBusinessAddress: 'आपके बिज़नेस का पता',
        billTo: 'बिल प्राप्तकर्ता:',
        billedTo: 'बिल प्राप्तकर्ता',
        customerName: 'ग्राहक का नाम',
        invoiceDetails: 'इनवॉइस विवरण:',
        invoiceTotal: 'कुल इनवॉइस राशि',
        accountSecuritySub: 'अपने साइन-इन और खाते की सुरक्षा प्रबंधित करें',
        expensePinLabel: 'खर्च हटाने का PIN (4 अंक)',
        pinIsSetPlaceholder: '**** (PIN सेट है)',
        enter4DigitPin: '4 अंकों का PIN दर्ज करें',
        pinActiveHint: 'अभी एक PIN सक्रिय है। बदलने के लिए नया PIN दर्ज करें, या हटाने के लिए खाली छोड़कर सेव करें।',
        pinSetupHint: 'कौन खर्च हटा सकता है यह सीमित करने के लिए 4 अंकों का PIN सेट करें।',
    },
    gu: {
        settings: 'બિઝનેસ સેટિંગ્સ',
        manageProfile: 'તમારી બિઝનેસ પ્રોફાઇલ, ટેક્સ સેટિંગ્સ અને ઇન્વૉઇસ પસંદગીઓ મેનેજ કરો',
        businessProfile: 'બિઝનેસ પ્રોફાઇલ',
        taxSettings: 'ટેક્સ સેટિંગ્સ',
        ewayBillApi: 'ઈ-વે બિલ API',
        bankDetails: 'બેંક ખાતાની વિગતો',
        payments: 'ચુકવણી',
        whatsapp: 'વોટ્સએપ',
        branding: 'બ્રાન્ડિંગ',
        signatory: 'સહીકર્તા',
        termsAndConditions: 'નિયમો અને શરતો',
        featuresAndModules: 'ફીચર્સ અને મોડ્યુલ્સ',
        invoiceDesign: 'ઇન્વૉઇસ ડિઝાઇન',
        preferences: 'પસંદગીઓ',
        accountSecurity: 'એકાઉન્ટ સુરક્ષા',
        saveAllSettings: 'બધા સેટિંગ્સ સાચવો',
        selectDisplayLanguage: 'તમારા ડેશબોર્ડની ભાષા પસંદ કરો',
        language: 'ભાષા',
        optional: 'વૈકલ્પિક',
        gstin: 'GSTIN',
        bankName: 'બેંકનું નામ',
        accountHolder: 'એકાઉન્ટ ધારકનું નામ',
        accountNo: 'એકાઉન્ટ નંબર',
        ifscCode: 'IFSC કોડ',
        navProfile: 'પ્રોફાઇલ',
        navTax: 'ટેક્સ',
        navBank: 'બેંક',
        navPayments: 'ચુકવણી',
        navWhatsapp: 'વોટ્સએપ',
        navBranding: 'બ્રાન્ડિંગ',
        navSignatory: 'સહી',
        navTerms: 'શરતો',
        navModules: 'મોડ્યુલ્સ',
        navDesign: 'ડિઝાઇન',
        navPrefs: 'ભાષા',
        navSecurity: 'સુરક્ષા',
        profile80Complete: 'પ્રોફાઇલ 80% પૂર્ણ',
        profile100Complete: 'પ્રોફાઇલ 100% પૂર્ણ',
        profileIncompleteHint: 'તમારા ઇન્વૉઇસને 100% પ્રોફેશનલ બનાવવા માટે સહી અને લોગો ઉમેરો',
        profileCompleteHint: 'તમારી બિઝનેસ પ્રોફાઇલ સંપૂર્ણપણે તૈયાર છે!',
        businessProfileSub: 'તમારા બિઝનેસ વિશેની પ્રાથમિક વિગતો',
        businessName: 'બિઝનેસનું નામ',
        businessNamePlaceholder: 'દા.ત. Acme Enterprises',
        mobileNumber: 'મોબાઇલ નંબર',
        emailAddress: 'ઈમેલ સરનામું',
        emailPlaceholder: 'ઈમેલ આઈડી',
        businessAddress: 'બિઝનેસનું સરનામું',
        businessAddressPlaceholder: 'મકાન, શેરી, વિસ્તાર, લેન્ડમાર્ક',
        city: 'શહેર',
        state: 'રાજ્ય',
        selectState: 'રાજ્ય પસંદ કરો',
        stateRajasthan: 'રાજસ્થાન',
        stateMaharashtra: 'મહારાષ્ટ્ર',
        stateGujarat: 'ગુજરાત',
        stateMadhyaPradesh: 'મધ્ય પ્રદેશ',
        stateUttarPradesh: 'ઉત્તર પ્રદેશ',
        stateDelhi: 'દિલ્હી',
        stateKarnataka: 'કર્ણાટક',
        stateTamilNadu: 'તમિલનાડુ',
        statePunjab: 'પંજાબ',
        stateWestBengal: 'પશ્ચિમ બંગાળ',
        taxStateHint: '⚠ રાજ્યના આધારે ટેક્સ (CGST+SGST અથવા IGST) આપમેળે નક્કી થાય છે',
        taxSettingsSub: 'ઇન્વૉઇસ પર લાગુ GST ગોઠવણી',
        haveGstin: 'મારી પાસે GSTIN નંબર છે',
        haveGstinSub: 'બંધ હોય ત્યારે GST વગરના ઇન્વૉઇસ બનશે',
        checking: 'તપાસ ચાલુ...',
        invalidGst: 'અમાન્ય GST',
        verified: 'ચકાસાયેલ',
        gstinHint: '15 અંકનો GSTIN: રાજ્ય કોડ (2) + PAN (10) + એન્ટિટી (1) + Z + ચેકસમ (1)',
        ewayNicTitle: 'ઈ-વે બિલ NIC ઓળખપત્રો',
        ewayNicSub: 'એપમાંથી સીધા ઈ-વે બિલ ઓટો-જનરેટ કરવા માટે વપરાય છે',
        nicUsername: 'NIC ઈ-વે બિલ યુઝરનેમ',
        nicUsernamePlaceholder: 'દા.ત. AB123456',
        nicPassword: 'NIC ઈ-વે બિલ પાસવર્ડ',
        nicHint: 'આ સરકારી ઈ-વે બિલ પોર્ટલના તમારા GSP ઓળખપત્રો છે (તમારો નિયમિત લોગિન પાસવર્ડ નહીં). તે સુરક્ષિત રીતે સંગ્રહિત થાય છે અને માત્ર API માટે વપરાય છે.',
        bankDetailsSub: 'ઇન્વૉઇસની નીચે પ્રિન્ટ થતી ચુકવણીની માહિતી',
        bankNamePlaceholder: 'દા.ત. HDFC Bank, SBI',
        upiPaymentsTitle: 'UPI અને ઓનલાઇન ચુકવણી',
        upiPaymentsSub: 'ત્વરિત ચુકવણી માટે ઇન્વૉઇસ પર QR કોડ આપમેળે બને છે',
        upiIdLabel: 'UPI આઈડી (VPA)',
        upiIdHint: 'ગ્રાહકો તમારા બિલ પરનો ડાયનેમિક QR કોડ સ્કેન કરીને સીધા આ UPI આઈડી પર ચુકવણી કરી શકે છે',
        waAutomationTitle: 'વોટ્સએપ ઓટોમેશન અને રિમાઇન્ડર',
        autoReminderSub: 'ગ્રાહકોને આપમેળે પેમેન્ટ રિમાઇન્ડર મોકલો — 100% મફત!',
        autoReminderOn: '🔔 ઓટો પેમેન્ટ રિમાઇન્ડર ચાલુ કરો',
        autoReminderDesc: 'બાકી ગ્રાહકોને તમારા વતી BillGST સપોર્ટ બોટ (+7498571873) દ્વારા આપમેળે રિમાઇન્ડર મળશે.',
        autoReminderPreviewTitle: '📱 તમારા ગ્રાહકોને સંદેશ આવો દેખાશે',
        yourBusinessName: 'તમારા બિઝનેસનું નામ',
        sentAutoViaBillGST: '- BillGST એપ દ્વારા આપમેળે મોકલાયેલ',
        reminderDaysLabel: '📅 કેટલા દિવસ પછી રિમાઇન્ડર મોકલવું?',
        days1: '1 દિવસ પછી',
        days2: '2 દિવસ પછી',
        days3: '3 દિવસ પછી',
        days5: '5 દિવસ પછી',
        days7: '7 દિવસ પછી (1 અઠવાડિયું)',
        days14: '14 દિવસ પછી',
        days30: '30 દિવસ પછી',
        reminderDaysHint: 'ઇન્વૉઇસ બન્યા પછી આટલા દિવસ સુધી બાકી હોય તો રિમાઇન્ડર મોકલો',
        reminderTimeLabel: '⏰ કયા સમયે મોકલવું જોઈએ?',
        reminderTimeHint: 'રિમાઇન્ડર આ સમયે આપમેળે મોકલાશે',
        reminderSuccessMsg1: '✅ બધું તૈયાર છે! સેટિંગ્સ સાચવો — આવતીકાલથી તમારા વતી બાકી ગ્રાહકોને દરરોજ આ સમયે આપમેળે રિમાઇન્ડર મોકલાશે:',
        reminderSuccessMsg2: '',
        waPreviewDear: 'પ્રિય,',
        waPreviewCustomerName: '[ગ્રાહકનું નામ]',
        waPreviewPaymentOf: 'તમારી ચુકવણી',
        waPreviewPendingWith: 'બાકી છે આની પાસે:',
        waPreviewIgnore: 'જો તમે પહેલેથી ચુકવણી કરી દીધી હોય, તો કૃપા કરીને આ સંદેશને અવગણો.',
        waPreviewThankYou: 'આભાર',
        personalWaTitle: 'વ્યક્તિગત વોટ્સએપ કનેક્શન (PDF ઇન્વૉઇસ અને બોટ રિમાઇન્ડર માટે)',
        personalWaSub: 'તમારા પોતાના નંબર પરથી સીધી PDF મોકલવા માટે વોટ્સએપ "Linked Devices" વડે નીચેનો QR કોડ સ્કેન કરો.',
        waStarting: 'બોટ એન્જિન શરૂ થઈ રહ્યું છે...',
        waConnectBtn: 'તમારું વોટ્સએપ કનેક્ટ કરો',
        waGeneratingQr: '⏳ QR બની રહ્યો છે...',
        waScanHint: 'વોટ્સએપ Linked Devices વડે સ્કેન કરો',
        waConnectedActive: 'વોટ્સએપ કનેક્ટ અને સક્રિય છે',
        waDisconnecting: 'ડિસ્કનેક્ટ થઈ રહ્યું છે...',
        waDisconnectBtn: 'વોટ્સએપ ડિસ્કનેક્ટ કરો',
        waConnectedToast: 'વોટ્સએપ સફળતાપૂર્વક કનેક્ટ થઈ ગયું! 🎉',
        waGeneratingQrToast: 'વોટ્સએપ QR બની રહ્યો છે... કૃપા કરીને 5-10 સેકન્ડ રાહ જુઓ ⏳',
        waStartFailedToast: 'વોટ્સએપ કનેક્ટ શરૂ કરવામાં નિષ્ફળ',
        waDisconnectConfirm: 'શું તમે વોટ્સએપ ડિસ્કનેક્ટ કરવા માંગો છો?',
        waDisconnectedToast: 'વોટ્સએપ ડિસ્કનેક્ટ થયું',
        waDisconnectFailedToast: 'ડિસ્કનેક્ટ કરવામાં નિષ્ફળ',
        savingSettings: 'તમારા સેટિંગ્સ સાચવાઈ રહ્યા છે...',
        settingsSaved: 'સેટિંગ્સ સફળતાપૂર્વક સાચવાઈ ગયા! ✅',
        settingsSaveError: 'સેટિંગ્સ સાચવી શકાયા નહીં',
        logoUploaded: 'લોગો અપલોડ થયો!',
        signatureUploaded: 'સહી અપલોડ થઈ!',
        uploadFailed: 'અપલોડ નિષ્ફળ!',
        registeredEntity: 'નોંધાયેલ એકમ',
        brandingSignatureTitle: 'બ્રાન્ડિંગ અને સહી',
        brandingSignatureSub: 'ઇન્વૉઇસ પર પ્રિન્ટ થતો તમારો લોગો અને અધિકૃત સહી',
        businessLogo: 'બિઝનેસ લોગો',
        uploadLogo: 'લોગો અપલોડ કરો',
        logoHint: 'ચોરસ PNG/JPG મહત્તમ 2MB',
        authorizedSignature: 'અધિકૃત સહી',
        signatoryNamePlaceholder: 'સહીકર્તાનું નામ (દા.ત. રાજ પટેલ)',
        drawSignature: 'સહી દોરો',
        draw: 'દોરો',
        upload: 'અપલોડ',
        defaultTermsTitle: 'ડિફોલ્ટ નિયમો અને શરતો',
        defaultTermsSub: 'દરેક નવા ઇન્વૉઇસ પર આપમેળે પ્રિન્ટ થશે',
        termsLabel: 'શરતો',
        termsOpt: 'દરેક નવા ઇન્વૉઇસ પર દેખાશે',
        termsPlaceholderSample: '1. એકવાર વેચાયેલો માલ પાછો લેવામાં આવશે નહીં.',
        termsHint: 'આ શરતો બધા નવા બિલો અને ક્વોટેશન પર આપમેળે દેખાશે',
        closeUp: 'બંધ કરો ▲',
        openDown: 'ખોલો ▼',
        modulesSub: 'તમારા બિઝનેસની જરૂરિયાત મુજબ ડેશબોર્ડ મોડ્યુલ્સ ચાલુ કે બંધ કરો',
        modInvoicing: 'ઇન્વૉઇસિંગ અને વેચાણ',
        modInvoicingDesc: 'ટેક્સ ઇન્વૉઇસ, ક્વોટેશન બનાવો અને ગ્રાહકો મેનેજ કરો',
        modAccounting: 'એકાઉન્ટિંગ અને ખર્ચ',
        modAccountingDesc: 'દૈનિક ખર્ચ અને નાણાકીય અહેવાલો ટ્રેક કરો',
        modStaff: 'સ્ટાફ અને હાજરી',
        modStaffDesc: 'કર્મચારીઓને મેનેજ કરો અને દૈનિક હાજરી ટ્રેક કરો',
        modInventory: 'ઇન્વેન્ટરી અને આઇટમ્સ',
        modInventoryDesc: 'ઉત્પાદનો અને લો સ્ટોક એલર્ટ ટ્રેક કરો',
        designInvoiceTitle: 'તમારું ઇન્વૉઇસ ડિઝાઇન કરો',
        designInvoiceSub: 'ઇન્વૉઇસનો રંગ થીમ, ટેબલ લેઆઉટ અને લોગોની સ્થિતિ બદલો',
        invoiceColorTheme: 'ઇન્વૉઇસ રંગ થીમ',
        invoiceTableLayout: 'ઇન્વૉઇસ ટેબલ લેઆઉટ',
        logoAlignment: 'ઇન્વૉઇસ પર લોગોની ગોઠવણી',
        themeModernPurple: 'મોડર્ન પર્પલ',
        themeRoyalBlue: 'રોયલ બ્લુ',
        themeSlateGray: 'સ્લેટ ગ્રે',
        themeEnergeticOrange: 'એનર્જેટિક ઓરેન્જ',
        themeClassicGreen: 'ક્લાસિક ગ્રીન',
        themeRosePink: 'રોઝ પિંક',
        themeClassicBW: 'ક્લાસિક B&W',
        themeProfessionalBoxed: 'પ્રોફેશનલ બોક્સ્ડ',
        layoutStandard: 'સ્ટાન્ડર્ડ',
        layoutStandardDesc: 'ડિફોલ્ટ લુક',
        layoutGridBox: 'ગ્રીડ બોક્સ',
        layoutGridBoxDesc: 'સંપૂર્ણ બોર્ડર',
        layoutMinimal: 'મિનિમલ',
        layoutMinimalDesc: 'સ્વચ્છ રેખાઓ',
        layoutModern: 'મોડર્ન',
        layoutModernDesc: 'પટ્ટાવાળી પંક્તિઓ',
        layoutCompact: 'કોમ્પેક્ટ',
        layoutCompactDesc: 'વધુ આઇટમ્સ',
        alignLeft: 'ડાબી બાજુ',
        alignCenter: 'વચ્ચે ઉપર',
        alignRight: 'જમણી બાજુ',
        liveDemoPreview: 'લાઇવ ડેમો પૂર્વાવલોકન',
        sampleData: 'નમૂના ડેટા',
        previewTaxInvoice: 'ટેક્સ ઇન્વૉઇસ',
        yourBusinessAddress: 'તમારા બિઝનેસનું સરનામું',
        billTo: 'બિલ મેળવનાર:',
        billedTo: 'બિલ મેળવનાર',
        customerName: 'ગ્રાહકનું નામ',
        invoiceDetails: 'ઇન્વૉઇસ વિગતો:',
        invoiceTotal: 'કુલ ઇન્વૉઇસ રકમ',
        accountSecuritySub: 'તમારું સાઇન-ઇન અને એકાઉન્ટ સુરક્ષા મેનેજ કરો',
        expensePinLabel: 'ખર્ચ કાઢી નાખવાનો PIN (4 અંક)',
        pinIsSetPlaceholder: '**** (PIN સેટ છે)',
        enter4DigitPin: '4 અંકનો PIN દાખલ કરો',
        pinActiveHint: 'હાલમાં એક PIN સક્રિય છે. બદલવા માટે નવો PIN દાખલ કરો, અથવા દૂર કરવા માટે ખાલી રાખીને સાચવો.',
        pinSetupHint: 'કોણ ખર્ચ કાઢી શકે તે મર્યાદિત કરવા 4 અંકનો PIN સેટ કરો.',
    },
    mr: {
        settings: 'बिझनेस सेटिंग्ज',
        manageProfile: 'तुमचे बिझनेस प्रोफाईल, कर सेटिंग्ज आणि इनव्हॉइस प्राधान्ये व्यवस्थापित करा',
        businessProfile: 'बिझनेस प्रोफाईल',
        taxSettings: 'कर सेटिंग्ज',
        ewayBillApi: 'ई-वे बिल API',
        bankDetails: 'बँक खाते तपशील',
        payments: 'पेमेंट्स',
        whatsapp: 'व्हॉट्सअॅप',
        branding: 'ब्रँडिंग',
        signatory: 'स्वाक्षरीकर्ता',
        termsAndConditions: 'अटी व शर्ती',
        featuresAndModules: 'फीचर्स आणि मॉड्यूल्स',
        invoiceDesign: 'इनव्हॉइस डिझाइन',
        preferences: 'प्राधान्ये',
        accountSecurity: 'खाते सुरक्षा',
        saveAllSettings: 'सर्व सेटिंग्ज सेव्ह करा',
        selectDisplayLanguage: 'तुमच्या डॅशबोर्डची भाषा निवडा',
        language: 'भाषा',
        optional: 'ऐच्छिक',
        gstin: 'GSTIN',
        bankName: 'बँकेचे नाव',
        accountHolder: 'खातेधारकाचे नाव',
        accountNo: 'खाते क्रमांक',
        ifscCode: 'IFSC कोड',
        navProfile: 'प्रोफाईल',
        navTax: 'कर',
        navBank: 'बँक',
        navPayments: 'पेमेंट्स',
        navWhatsapp: 'व्हॉट्सअॅप',
        navBranding: 'ब्रँडिंग',
        navSignatory: 'स्वाक्षरी',
        navTerms: 'शर्ती',
        navModules: 'मॉड्यूल्स',
        navDesign: 'डिझाइन',
        navPrefs: 'भाषा',
        navSecurity: 'सुरक्षा',
        profile80Complete: 'प्रोफाईल 80% पूर्ण',
        profile100Complete: 'प्रोफाईल 100% पूर्ण',
        profileIncompleteHint: 'तुमचे इनव्हॉइस 100% व्यावसायिक दिसण्यासाठी स्वाक्षरी आणि लोगो जोडा',
        profileCompleteHint: 'तुमचे बिझनेस प्रोफाईल पूर्णपणे तयार आहे!',
        businessProfileSub: 'तुमच्या व्यवसायाबद्दलची मूलभूत माहिती',
        businessName: 'व्यवसायाचे नाव',
        businessNamePlaceholder: 'उदा. Acme Enterprises',
        mobileNumber: 'मोबाईल नंबर',
        emailAddress: 'ईमेल पत्ता',
        emailPlaceholder: 'ईमेल आयडी',
        businessAddress: 'व्यवसायाचा पत्ता',
        businessAddressPlaceholder: 'इमारत, रस्ता, परिसर, खूण',
        city: 'शहर',
        state: 'राज्य',
        selectState: 'राज्य निवडा',
        stateRajasthan: 'राजस्थान',
        stateMaharashtra: 'महाराष्ट्र',
        stateGujarat: 'गुजरात',
        stateMadhyaPradesh: 'मध्य प्रदेश',
        stateUttarPradesh: 'उत्तर प्रदेश',
        stateDelhi: 'दिल्ली',
        stateKarnataka: 'कर्नाटक',
        stateTamilNadu: 'तामिळनाडू',
        statePunjab: 'पंजाब',
        stateWestBengal: 'पश्चिम बंगाल',
        taxStateHint: '⚠ राज्यानुसार कर (CGST+SGST किंवा IGST) आपोआप ठरवला जातो',
        taxSettingsSub: 'इनव्हॉइसवर लागू होणारी GST रचना',
        haveGstin: 'माझ्याकडे GSTIN नंबर आहे',
        haveGstinSub: 'बंद केल्यास बिगर-GST इनव्हॉइस तयार होतील',
        checking: 'तपासत आहे...',
        invalidGst: 'अवैध GST',
        verified: 'सत्यापित',
        gstinHint: '15 अंकी GSTIN: राज्य कोड (2) + PAN (10) + घटक (1) + Z + चेकसम (1)',
        ewayNicTitle: 'ई-वे बिल NIC तपशील',
        ewayNicSub: 'अॅपमधून थेट ई-वे बिल ऑटो-जनरेट करण्यासाठी वापरले जाते',
        nicUsername: 'NIC ई-वे बिल युजरनेम',
        nicUsernamePlaceholder: 'उदा. AB123456',
        nicPassword: 'NIC ई-वे बिल पासवर्ड',
        nicHint: 'हे सरकारी ई-वे बिल पोर्टलवरील तुमचे GSP तपशील आहेत (तुमचा नेहमीचा लॉगिन पासवर्ड नाही). हे सुरक्षितपणे साठवले जातात आणि फक्त API साठी वापरले जातात.',
        bankDetailsSub: 'इनव्हॉइसच्या खाली छापली जाणारी पेमेंट माहिती',
        bankNamePlaceholder: 'उदा. HDFC Bank, SBI',
        upiPaymentsTitle: 'UPI आणि ऑनलाइन पेमेंट्स',
        upiPaymentsSub: 'त्वरित पेमेंटसाठी इनव्हॉइसवर QR कोड आपोआप तयार होतो',
        upiIdLabel: 'UPI आयडी (VPA)',
        upiIdHint: 'ग्राहक तुमच्या बिलावरील डायनॅमिक QR कोड स्कॅन करून थेट या UPI आयडीवर पेमेंट करू शकतात',
        waAutomationTitle: 'व्हॉट्सअॅप ऑटोमेशन आणि रिमाइंडर',
        autoReminderSub: 'ग्राहकांना आपोआप पेमेंट रिमाइंडर पाठवा — 100% मोफत!',
        autoReminderOn: '🔔 ऑटो पेमेंट रिमाइंडर चालू करा',
        autoReminderDesc: 'थकबाकीदार ग्राहकांना तुमच्या वतीने BillGST सपोर्ट बॉट (+7498571873) द्वारे आपोआप रिमाइंडर पाठवले जातील.',
        autoReminderPreviewTitle: '📱 तुमच्या ग्राहकांना संदेश असा दिसेल',
        yourBusinessName: 'तुमच्या व्यवसायाचे नाव',
        sentAutoViaBillGST: '- BillGST अॅपद्वारे आपोआप पाठवले',
        reminderDaysLabel: '📅 किती दिवसांनंतर रिमाइंडर पाठवायचे?',
        days1: '1 दिवसानंतर',
        days2: '2 दिवसांनंतर',
        days3: '3 दिवसांनंतर',
        days5: '5 दिवसांनंतर',
        days7: '7 दिवसांनंतर (1 आठवडा)',
        days14: '14 दिवसांनंतर',
        days30: '30 दिवसांनंतर',
        reminderDaysHint: 'इनव्हॉइस तयार केल्यानंतर इतके दिवस पेमेंट बाकी असल्यास रिमाइंडर पाठवा',
        reminderTimeLabel: '⏰ कोणत्या वेळी पाठवावे?',
        reminderTimeHint: 'रिमाइंडर या वेळी आपोआप पाठवले जातील',
        reminderSuccessMsg1: '✅ सर्व सेट झाले! सेटिंग्ज सेव्ह करा — उद्यापासून तुमच्या वतीने थकबाकीदार ग्राहकांना दररोज या वेळी आपोआप रिमाइंडर पाठवले जातील:',
        reminderSuccessMsg2: '',
        waPreviewDear: 'प्रिय,',
        waPreviewCustomerName: '[ग्राहकाचे नाव]',
        waPreviewPaymentOf: 'तुमचे पेमेंट',
        waPreviewPendingWith: 'येथे बाकी आहे:',
        waPreviewIgnore: 'तुम्ही आधीच पेमेंट केले असल्यास, कृपया या संदेशाकडे दुर्लक्ष करा.',
        waPreviewThankYou: 'धन्यवाद',
        personalWaTitle: 'वैयक्तिक व्हॉट्सअॅप कनेक्शन (PDF इनव्हॉइस आणि बॉट रिमाइंडरसाठी)',
        personalWaSub: 'तुमच्या स्वतःच्या नंबरवरून थेट PDF पाठवण्यासाठी व्हॉट्सअॅप "Linked Devices" द्वारे खालील QR कोड स्कॅन करा.',
        waStarting: 'बॉट इंजिन सुरू होत आहे...',
        waConnectBtn: 'तुमचे व्हॉट्सअॅप कनेक्ट करा',
        waGeneratingQr: '⏳ QR तयार होत आहे...',
        waScanHint: 'व्हॉट्सअॅप Linked Devices द्वारे स्कॅन करा',
        waConnectedActive: 'व्हॉट्सअॅप कनेक्ट आणि सक्रिय आहे',
        waDisconnecting: 'डिस्कनेक्ट होत आहे...',
        waDisconnectBtn: 'व्हॉट्सअॅप डिस्कनेक्ट करा',
        waConnectedToast: 'व्हॉट्सअॅप यशस्वीरित्या कनेक्ट झाले! 🎉',
        waGeneratingQrToast: 'व्हॉट्सअॅप QR तयार होत आहे... कृपया 5-10 सेकंद प्रतीक्षा करा ⏳',
        waStartFailedToast: 'व्हॉट्सअॅप कनेक्शन सुरू करण्यात अयशस्वी',
        waDisconnectConfirm: 'तुम्हाला व्हॉट्सअॅप डिस्कनेक्ट करायचे आहे का?',
        waDisconnectedToast: 'व्हॉट्सअॅप डिस्कनेक्ट झाले',
        waDisconnectFailedToast: 'डिस्कनेक्ट करण्यात अयशस्वी',
        savingSettings: 'तुमच्या सेटिंग्ज सेव्ह होत आहेत...',
        settingsSaved: 'सेटिंग्ज यशस्वीरित्या सेव्ह झाल्या! ✅',
        settingsSaveError: 'सेटिंग्ज सेव्ह करता आल्या नाहीत',
        logoUploaded: 'लोगो अपलोड झाला!',
        signatureUploaded: 'स्वाक्षरी अपलोड झाली!',
        uploadFailed: 'अपलोड अयशस्वी!',
        registeredEntity: 'नोंदणीकृत संस्था',
        brandingSignatureTitle: 'ब्रँडिंग आणि स्वाक्षरी',
        brandingSignatureSub: 'इनव्हॉइसवर छापला जाणारा तुमचा लोगो आणि अधिकृत स्वाक्षरी',
        businessLogo: 'व्यवसाय लोगो',
        uploadLogo: 'लोगो अपलोड करा',
        logoHint: 'चौरस PNG/JPG कमाल 2MB',
        authorizedSignature: 'अधिकृत स्वाक्षरी',
        signatoryNamePlaceholder: 'स्वाक्षरीकर्त्याचे नाव (उदा. अमित पाटील)',
        drawSignature: 'स्वाक्षरी काढा',
        draw: 'काढा',
        upload: 'अपलोड',
        defaultTermsTitle: 'डीफॉल्ट अटी व शर्ती',
        defaultTermsSub: 'प्रत्येक नवीन इनव्हॉइसवर आपोआप छापल्या जातील',
        termsLabel: 'अटी',
        termsOpt: 'प्रत्येक नवीन इनव्हॉइसवर दिसतील',
        termsPlaceholderSample: '1. एकदा विकलेला माल परत घेतला जाणार नाही.',
        termsHint: 'या अटी सर्व नवीन बिले आणि कोटेशनवर आपोआप दिसतील',
        closeUp: 'बंद करा ▲',
        openDown: 'उघडा ▼',
        modulesSub: 'तुमच्या व्यवसायाच्या गरजेनुसार डॅशबोर्ड मॉड्यूल्स चालू किंवा बंद करा',
        modInvoicing: 'इनव्हॉइसिंग आणि विक्री',
        modInvoicingDesc: 'कर इनव्हॉइस, कोटेशन तयार करा आणि ग्राहक व्यवस्थापित करा',
        modAccounting: 'अकाउंटिंग आणि खर्च',
        modAccountingDesc: 'दैनिक खर्च आणि आर्थिक अहवाल ट्रॅक करा',
        modStaff: 'स्टाफ आणि हजेरी',
        modStaffDesc: 'कर्मचारी व्यवस्थापित करा आणि दैनिक हजेरी ट्रॅक करा',
        modInventory: 'इन्व्हेंटरी आणि वस्तू',
        modInventoryDesc: 'उत्पादने आणि कमी स्टॉक अलर्ट ट्रॅक करा',
        designInvoiceTitle: 'तुमचा इनव्हॉइस डिझाइन करा',
        designInvoiceSub: 'इनव्हॉइस रंग थीम, टेबल मांडणी आणि लोगोची जागा निवडा',
        invoiceColorTheme: 'इनव्हॉइस रंग थीम',
        invoiceTableLayout: 'इनव्हॉइस टेबल मांडणी',
        logoAlignment: 'इनव्हॉइसवर लोगोची जागा',
        themeModernPurple: 'मॉडर्न पर्पल',
        themeRoyalBlue: 'रॉयल ब्लू',
        themeSlateGray: 'स्लेट ग्रे',
        themeEnergeticOrange: 'एनर्जेटिक ऑरेंज',
        themeClassicGreen: 'क्लासिक ग्रीन',
        themeRosePink: 'रोज़ पिंक',
        themeClassicBW: 'क्लासिक B&W',
        themeProfessionalBoxed: 'प्रोफेशनल बॉक्स्ड',
        layoutStandard: 'स्टँडर्ड',
        layoutStandardDesc: 'डीफॉल्ट लूक',
        layoutGridBox: 'ग्रिड बॉक्स',
        layoutGridBoxDesc: 'पूर्ण बॉर्डर',
        layoutMinimal: 'मिनिमल',
        layoutMinimalDesc: 'स्वच्छ रेषा',
        layoutModern: 'मॉडर्न',
        layoutModernDesc: 'पट्टेदार ओळी',
        layoutCompact: 'कॉम्पॅक्ट',
        layoutCompactDesc: 'अधिक वस्तू',
        alignLeft: 'डावी बाजू',
        alignCenter: 'मध्यभागी वर',
        alignRight: 'उजवी बाजू',
        liveDemoPreview: 'लाइव्ह डेमो पूर्वावलोकन',
        sampleData: 'नमुना डेटा',
        previewTaxInvoice: 'कर इनव्हॉइस',
        yourBusinessAddress: 'तुमच्या व्यवसायाचा पत्ता',
        billTo: 'बिल प्राप्तकर्ता:',
        billedTo: 'बिल प्राप्तकर्ता',
        customerName: 'ग्राहकाचे नाव',
        invoiceDetails: 'इनव्हॉइस तपशील:',
        invoiceTotal: 'एकूण इनव्हॉइस रक्कम',
        accountSecuritySub: 'तुमचे साइन-इन आणि खाते सुरक्षितता व्यवस्थापित करा',
        expensePinLabel: 'खर्च हटवण्याचा PIN (4 अंकी)',
        pinIsSetPlaceholder: '**** (PIN सेट आहे)',
        enter4DigitPin: '4 अंकी PIN टाका',
        pinActiveHint: 'सध्या एक PIN सक्रिय आहे. बदलण्यासाठी नवीन PIN टाका, किंवा काढण्यासाठी रिकामे सोडून सेव्ह करा.',
        pinSetupHint: 'खर्च कोण हटवू शकते हे मर्यादित करण्यासाठी 4 अंकी PIN सेट करा.',
    },
    ta: {
        settings: 'வணிக அமைப்புகள்',
        manageProfile: 'உங்கள் வணிக விவரம், வரி அமைப்புகள் மற்றும் இன்வாய்ஸ் விருப்பங்களை நிர்வகிக்கவும்',
        businessProfile: 'வணிக விவரம்',
        taxSettings: 'வரி அமைப்புகள்',
        ewayBillApi: 'இ-வே பில் API',
        bankDetails: 'வங்கி கணக்கு விவரங்கள்',
        payments: 'பணம் செலுத்துதல்',
        whatsapp: 'வாட்ஸ்அப்',
        branding: 'பிராண்டிங்',
        signatory: 'கையொப்பமிடுபவர்',
        termsAndConditions: 'விதிமுறைகள் மற்றும் நிபந்தனைகள்',
        featuresAndModules: 'அம்சங்கள் & தொகுதிகள்',
        invoiceDesign: 'இன்வாய்ஸ் வடிவமைப்பு',
        preferences: 'விருப்பங்கள்',
        accountSecurity: 'கணக்கு பாதுகாப்பு',
        saveAllSettings: 'அனைத்து அமைப்புகளையும் சேமி',
        selectDisplayLanguage: 'உங்கள் டாஷ்போர்டிற்கான மொழியைத் தேர்ந்தெடுக்கவும்',
        language: 'மொழி',
        optional: 'விருப்பமானது',
        gstin: 'GSTIN',
        bankName: 'வங்கி பெயர்',
        accountHolder: 'கணக்கு வைத்திருப்பவரின் பெயர்',
        accountNo: 'கணக்கு எண்',
        ifscCode: 'IFSC குறியீடு',
        navProfile: 'விவரம்',
        navTax: 'வரி',
        navBank: 'வங்கி',
        navPayments: 'பணம்',
        navWhatsapp: 'வாட்ஸ்அப்',
        navBranding: 'பிராண்டிங்',
        navSignatory: 'கையொப்பம்',
        navTerms: 'விதிகள்',
        navModules: 'தொகுதிகள்',
        navDesign: 'வடிவமைப்பு',
        navPrefs: 'மொழி',
        navSecurity: 'பாதுகாப்பு',
        profile80Complete: 'சுயவிவரம் 80% நிறைவடைந்துள்ளது',
        profile100Complete: 'சுயவிவரம் 100% நிறைவடைந்துள்ளது',
        profileIncompleteHint: 'உங்கள் இன்வாய்ஸ்கள் 100% தொழில்முறையாக இருக்க கையொப்பம் மற்றும் லோகோவைச் சேர்க்கவும்',
        profileCompleteHint: 'உங்கள் வணிக சுயவிவரம் முழுமையாக தயாராக உள்ளது!',
        businessProfileSub: 'உங்கள் வணிகத்தைப் பற்றிய அடிப்படை விவரங்கள்',
        businessName: 'வணிகத்தின் பெயர்',
        businessNamePlaceholder: 'எ.கா. Acme Enterprises',
        mobileNumber: 'மொபைல் எண்',
        emailAddress: 'மின்னஞ்சல் முகவரி',
        emailPlaceholder: 'மின்னஞ்சல் ஐடி',
        businessAddress: 'வணிக முகவரி',
        businessAddressPlaceholder: 'கட்டிடம், தெரு, பகுதி, அடையாளம்',
        city: 'நகரம்',
        state: 'மாநிலம்',
        selectState: 'மாநிலத்தைத் தேர்ந்தெடுக்கவும்',
        stateRajasthan: 'ராஜஸ்தான்',
        stateMaharashtra: 'மகாராஷ்டிரா',
        stateGujarat: 'குஜராத்',
        stateMadhyaPradesh: 'மத்தியப் பிரதேசம்',
        stateUttarPradesh: 'உத்தரப் பிரதேசம்',
        stateDelhi: 'டெல்லி',
        stateKarnataka: 'கர்நாடகா',
        stateTamilNadu: 'தமிழ்நாடு',
        statePunjab: 'பஞ்சாப்',
        stateWestBengal: 'மேற்கு வங்காளம்',
        taxStateHint: '⚠ மாநிலத்தின் அடிப்படையில் வரி (CGST+SGST அல்லது IGST) தானாகவே தீர்மானிக்கப்படும்',
        taxSettingsSub: 'இன்வாய்ஸ்களில் பயன்படுத்தப்படும் GST கட்டமைப்பு',
        haveGstin: 'என்னிடம் GSTIN எண் உள்ளது',
        haveGstinSub: 'முடக்கப்பட்டால், GST இல்லாத இன்வாய்ஸ்கள் உருவாக்கப்படும்',
        checking: 'சரிபார்க்கிறது...',
        invalidGst: 'தவறான GST',
        verified: 'சரிபார்க்கப்பட்டது',
        gstinHint: '15 இலக்க GSTIN: மாநிலக் குறியீடு (2) + PAN (10) + நிறுவனம் (1) + Z + செக்சம் (1)',
        ewayNicTitle: 'இ-வே பில் NIC சான்றுகள்',
        ewayNicSub: 'ஆப்பிலிருந்து நேரடியாக இ-வே பில்களை தானாக உருவாக்கப் பயன்படுகிறது',
        nicUsername: 'NIC இ-வே பில் பயனர்பெயர்',
        nicUsernamePlaceholder: 'எ.கா. AB123456',
        nicPassword: 'NIC இ-வே பில் கடவுச்சொல்',
        nicHint: 'இவை அரசு இ-வே பில் போர்ட்டலின் உங்கள் GSP சான்றுகள் (உங்கள் வழக்கமான உள்நுழைவு கடவுச்சொல் அல்ல). இவை பாதுகாப்பாக சேமிக்கப்பட்டு API-க்கு மட்டுமே பயன்படுத்தப்படும்.',
        bankDetailsSub: 'இன்வாய்ஸ் அடிக்குறிப்பில் அச்சிடப்படும் கட்டணத் தகவல்',
        bankNamePlaceholder: 'எ.கா. HDFC Bank, SBI',
        upiPaymentsTitle: 'UPI & ஆன்லைன் கட்டணங்கள்',
        upiPaymentsSub: 'உடனடி கட்டணத்திற்காக இன்வாய்ஸ்களில் QR குறியீடு தானாக உருவாக்கப்படும்',
        upiIdLabel: 'UPI ஐடி (VPA)',
        upiIdHint: 'வாடிக்கையாளர்கள் உங்கள் பில்களில் உள்ள டைனமிக் QR குறியீட்டை ஸ்கேன் செய்து இந்த UPI ஐடிக்கு நேரடியாக பணம் செலுத்தலாம்',
        waAutomationTitle: 'வாட்ஸ்அப் ஆட்டோமேஷன் & நினைவூட்டல்கள்',
        autoReminderSub: 'வாடிக்கையாளர்களுக்கு தானியங்கு கட்டண நினைவூட்டல்களை அனுப்பவும் — 100% இலவசம்!',
        autoReminderOn: '🔔 தானியங்கு கட்டண நினைவூட்டலை இயக்கவும்',
        autoReminderDesc: 'நிலுவையில் உள்ள வாடிக்கையாளர்கள் உங்கள் சார்பாக BillGST சப்போர்ட் பாட் (+7498571873) மூலம் தானாகவே நினைவூட்டல்களைப் பெறுவார்கள்.',
        autoReminderPreviewTitle: '📱 உங்கள் வாடிக்கையாளர்களுக்கு செய்தி இவ்வாறு தோன்றும்',
        yourBusinessName: 'உங்கள் வணிகப் பெயர்',
        sentAutoViaBillGST: '- BillGST ஆப் மூலம் தானாக அனுப்பப்பட்டது',
        reminderDaysLabel: '📅 எத்தனை நாட்களுக்குப் பிறகு நினைவூட்டல் அனுப்ப வேண்டும்?',
        days1: '1 நாளுக்குப் பிறகு',
        days2: '2 நாட்களுக்குப் பிறகு',
        days3: '3 நாட்களுக்குப் பிறகு',
        days5: '5 நாட்களுக்குப் பிறகு',
        days7: '7 நாட்களுக்குப் பிறகு (1 வாரம்)',
        days14: '14 நாட்களுக்குப் பிறகு',
        days30: '30 நாட்களுக்குப் பிறகு',
        reminderDaysHint: 'இன்வாய்ஸ் உருவாக்கப்பட்ட பிறகு இத்தனை நாட்கள் நிலுவையில் இருந்தால் நினைவூட்டல் அனுப்பவும்',
        reminderTimeLabel: '⏰ எந்த நேரத்தில் அனுப்ப வேண்டும்?',
        reminderTimeHint: 'இந்த நேரத்தில் நினைவூட்டல்கள் தானாகவே அனுப்பப்படும்',
        reminderSuccessMsg1: '✅ எல்லாம் தயார்! அமைப்புகளைச் சேமிக்கவும் — நாளை முதல் உங்கள் சார்பாக நிலுவையில் உள்ள வாடிக்கையாளர்களுக்கு தினமும் இந்த நேரத்தில் தானியங்கு நினைவூட்டல்கள் அனுப்பப்படும்:',
        reminderSuccessMsg2: '',
        waPreviewDear: 'அன்புள்ள,',
        waPreviewCustomerName: '[வாடிக்கையாளர் பெயர்]',
        waPreviewPaymentOf: 'உங்கள் கட்டணம்',
        waPreviewPendingWith: 'நிலுவையில் உள்ளது:',
        waPreviewIgnore: 'நீங்கள் ஏற்கனவே பணம் செலுத்தியிருந்தால், தயவுசெய்து இந்தச் செய்தியைப் புறக்கணிக்கவும்.',
        waPreviewThankYou: 'நன்றி',
        personalWaTitle: 'தனிப்பட்ட வாட்ஸ்அப் இணைப்பு (PDF இன்வாய்ஸ்கள் & பாட் நினைவூட்டல்களுக்கு)',
        personalWaSub: 'உங்கள் சொந்த எண்ணிலிருந்து நேரடியாக PDF அனுப்ப, வாட்ஸ்அப் "Linked Devices" மூலம் கீழே உள்ள QR குறியீட்டை ஸ்கேன் செய்யவும்.',
        waStarting: 'பாட் எஞ்சின் தொடங்குகிறது...',
        waConnectBtn: 'உங்கள் வாட்ஸ்அப்பை இணைக்கவும்',
        waGeneratingQr: '⏳ QR உருவாக்கப்படுகிறது...',
        waScanHint: 'வாட்ஸ்அப் Linked Devices மூலம் ஸ்கேன் செய்யவும்',
        waConnectedActive: 'வாட்ஸ்அப் இணைக்கப்பட்டு செயலில் உள்ளது',
        waDisconnecting: 'துண்டிக்கப்படுகிறது...',
        waDisconnectBtn: 'வாட்ஸ்அப்பைத் துண்டிக்கவும்',
        waConnectedToast: 'வாட்ஸ்அப் வெற்றிகரமாக இணைக்கப்பட்டது! 🎉',
        waGeneratingQrToast: 'வாட்ஸ்அப் QR உருவாக்கப்படுகிறது... 5-10 வினாடிகள் காத்திருக்கவும் ⏳',
        waStartFailedToast: 'வாட்ஸ்அப் இணைப்பைத் தொடங்க முடியவில்லை',
        waDisconnectConfirm: 'வாட்ஸ்அப்பைத் துண்டிக்க விரும்புகிறீர்களா?',
        waDisconnectedToast: 'வாட்ஸ்அப் துண்டிக்கப்பட்டது',
        waDisconnectFailedToast: 'துண்டிக்க முடியவில்லை',
        savingSettings: 'உங்கள் அமைப்புகள் சேமிக்கப்படுகின்றன...',
        settingsSaved: 'அமைப்புகள் வெற்றிகரமாக சேமிக்கப்பட்டன! ✅',
        settingsSaveError: 'அமைப்புகளைச் சேமிக்க முடியவில்லை',
        logoUploaded: 'லோகோ பதிவேற்றப்பட்டது!',
        signatureUploaded: 'கையொப்பம் பதிவேற்றப்பட்டது!',
        uploadFailed: 'பதிவேற்றம் தோல்வியடைந்தது!',
        registeredEntity: 'பதிவுசெய்யப்பட்ட நிறுவனம்',
        brandingSignatureTitle: 'பிராண்டிங் & கையொப்பம்',
        brandingSignatureSub: 'இன்வாய்ஸ்களில் அச்சிடப்படும் உங்கள் லோகோ மற்றும் அங்கீகரிக்கப்பட்ட கையொப்பம்',
        businessLogo: 'வணிக லோகோ',
        uploadLogo: 'லோகோ பதிவேற்று',
        logoHint: 'சதுர PNG/JPG அதிகபட்சம் 2MB',
        authorizedSignature: 'அங்கீகரிக்கப்பட்ட கையொப்பம்',
        signatoryNamePlaceholder: 'கையொப்பமிடுபவர் பெயர் (எ.கா. கார்த்திக்)',
        drawSignature: 'கையொப்பம் வரையவும்',
        draw: 'வரையவும்',
        upload: 'பதிவேற்று',
        defaultTermsTitle: 'இயல்புநிலை விதிமுறைகள் & நிபந்தனைகள்',
        defaultTermsSub: 'ஒவ்வொரு புதிய இன்வாய்ஸிலும் தானாகவே அச்சிடப்படும்',
        termsLabel: 'விதிமுறைகள்',
        termsOpt: 'ஒவ்வொரு புதிய இன்வாய்ஸிலும் தோன்றும்',
        termsPlaceholderSample: '1. ஒருமுறை விற்கப்பட்ட பொருட்கள் திரும்பப் பெறப்பட மாட்டாது.',
        termsHint: 'இந்த விதிமுறைகள் அனைத்து புதிய பில்கள் மற்றும் மேற்கோள்களில் தானாகவே தோன்றும்',
        closeUp: 'மூடு ▲',
        openDown: 'திற ▼',
        modulesSub: 'உங்கள் வணிகத் தேவைகளுக்கு ஏற்ப டாஷ்போர்டு தொகுதிகளை இயக்கவும் அல்லது முடக்கவும்',
        modInvoicing: 'இன்வாய்ஸிங் & விற்பனை',
        modInvoicingDesc: 'வரி இன்வாய்ஸ்கள், மேற்கோள்கள் உருவாக்கி வாடிக்கையாளர்களை நிர்வகிக்கவும்',
        modAccounting: 'கணக்கியல் & செலவுகள்',
        modAccountingDesc: 'தினசரி செலவுகள் மற்றும் நிதி அறிக்கைகளைக் கண்காணிக்கவும்',
        modStaff: 'பணியாளர்கள் & வருகை',
        modStaffDesc: 'பணியாளர்களை நிர்வகித்து தினசரி வருகையைக் கண்காணிக்கவும்',
        modInventory: 'சரக்கு & பொருட்கள்',
        modInventoryDesc: 'பொருட்கள் மற்றும் குறைந்த ஸ்டாக் எச்சரிக்கைகளைக் கண்காணிக்கவும்',
        designInvoiceTitle: 'உங்கள் இன்வாய்ஸை வடிவமைக்கவும்',
        designInvoiceSub: 'இன்வாய்ஸ் வண்ண தீம், அட்டவணை அமைப்பு மற்றும் லோகோ நிலையை மாற்றவும்',
        invoiceColorTheme: 'இன்வாய்ஸ் வண்ண தீம்',
        invoiceTableLayout: 'இன்வாய்ஸ் அட்டவணை அமைப்பு',
        logoAlignment: 'இன்வாய்ஸில் லோகோ நிலை',
        themeModernPurple: 'மாடர்ன் பர்பிள்',
        themeRoyalBlue: 'ராயல் ப்ளூ',
        themeSlateGray: 'ஸ்லேட் கிரே',
        themeEnergeticOrange: 'எனர்ஜெடிக் ஆரஞ்சு',
        themeClassicGreen: 'கிளாசிக் கிரீன்',
        themeRosePink: 'ரோஸ் பிங்க்',
        themeClassicBW: 'கிளாசிக் B&W',
        themeProfessionalBoxed: 'புரொபஷனல் பாக்ஸ்டு',
        layoutStandard: 'ஸ்டாண்டர்ட்',
        layoutStandardDesc: 'இயல்பு தோற்றம்',
        layoutGridBox: 'கிரிட் பாக்ஸ்',
        layoutGridBoxDesc: 'முழு எல்லைகள்',
        layoutMinimal: 'மினிமல்',
        layoutMinimalDesc: 'தெளிவான கோடுகள்',
        layoutModern: 'மாடர்ன்',
        layoutModernDesc: 'வரிக் கோடுகள்',
        layoutCompact: 'காம்பாக்ட்',
        layoutCompactDesc: 'அதிக பொருட்கள்',
        alignLeft: 'இடது பக்கம்',
        alignCenter: 'மையம் மேல்',
        alignRight: 'வலது பக்கம்',
        liveDemoPreview: 'நேரடி மாதிரி முன்னோட்டம்',
        sampleData: 'மாதிரி தரவு',
        previewTaxInvoice: 'வரி இன்வாய்ஸ்',
        yourBusinessAddress: 'உங்கள் வணிக முகவரி',
        billTo: 'பில் பெறுபவர்:',
        billedTo: 'பில் பெறுபவர்',
        customerName: 'வாடிக்கையாளர் பெயர்',
        invoiceDetails: 'இன்வாய்ஸ் விவரங்கள்:',
        invoiceTotal: 'மொத்த இன்வாய்ஸ் தொகை',
        accountSecuritySub: 'உங்கள் உள்நுழைவு மற்றும் கணக்கு பாதுகாப்பை நிர்வகிக்கவும்',
        expensePinLabel: 'செலவு நீக்கும் PIN (4 இலக்கங்கள்)',
        pinIsSetPlaceholder: '**** (PIN அமைக்கப்பட்டுள்ளது)',
        enter4DigitPin: '4 இலக்க PIN-ஐ உள்ளிடவும்',
        pinActiveHint: 'தற்போது ஒரு PIN செயலில் உள்ளது. மாற்ற புதிய PIN-ஐ உள்ளிடவும், அல்லது நீக்க காலியாக விட்டு சேமிக்கவும்.',
        pinSetupHint: 'யார் செலவுகளை நீக்கலாம் என்பதைக் கட்டுப்படுத்த 4 இலக்க PIN-ஐ அமைக்கவும்.',
    },
    te: {
        settings: 'వ్యాపార సెట్టింగ్‌లు',
        manageProfile: 'మీ వ్యాపార ప్రొఫైల్, పన్ను సెట్టింగ్‌లు మరియు ఇన్‌వాయిస్ ప్రాధాన్యతలను నిర్వహించండి',
        businessProfile: 'వ్యాపార ప్రొఫైల్',
        taxSettings: 'పన్ను సెట్టింగ్‌లు',
        ewayBillApi: 'ఇ-వే బిల్లు API',
        bankDetails: 'బ్యాంక్ ఖాతా వివరాలు',
        payments: 'చెల్లింపులు',
        whatsapp: 'వాట్సాప్',
        branding: 'బ్రాండింగ్',
        signatory: 'సంతకందారు',
        termsAndConditions: 'నిబంధనలు & షరతులు',
        featuresAndModules: 'ఫీచర్లు & మాడ్యూల్స్',
        invoiceDesign: 'ఇన్‌వాయిస్ డిజైన్',
        preferences: 'ప్రాధాన్యతలు',
        accountSecurity: 'ఖాతా భద్రత',
        saveAllSettings: 'అన్ని సెట్టింగ్‌లను సేవ్ చేయండి',
        selectDisplayLanguage: 'మీ డ్యాష్‌బోర్డ్ భాషను ఎంచుకోండి',
        language: 'భాష',
        optional: 'ఐచ్ఛికం',
        gstin: 'GSTIN',
        bankName: 'బ్యాంక్ పేరు',
        accountHolder: 'ఖాతాదారు పేరు',
        accountNo: 'ఖాతా సంఖ్య',
        ifscCode: 'IFSC కోడ్',
        navProfile: 'ప్రొఫైల్',
        navTax: 'పన్ను',
        navBank: 'బ్యాంక్',
        navPayments: 'చెల్లింపులు',
        navWhatsapp: 'వాట్సాప్',
        navBranding: 'బ్రాండింగ్',
        navSignatory: 'సంతకం',
        navTerms: 'నిబంధనలు',
        navModules: 'మాడ్యూల్స్',
        navDesign: 'డిజైన్',
        navPrefs: 'భాష',
        navSecurity: 'భద్రత',
        profile80Complete: 'ప్రొఫైల్ 80% పూర్తయింది',
        profile100Complete: 'ప్రొఫైల్ 100% పూర్తయింది',
        profileIncompleteHint: 'మీ ఇన్‌వాయిస్‌లను 100% ప్రొఫెషనల్‌గా మార్చడానికి సంతకం మరియు లోగోను జోడించండి',
        profileCompleteHint: 'మీ వ్యాపార ప్రొఫైల్ పూర్తిగా సిద్ధంగా ఉంది!',
        businessProfileSub: 'మీ వ్యాపారం గురించిన ప్రాథమిక వివరాలు',
        businessName: 'వ్యాపార పేరు',
        businessNamePlaceholder: 'ఉదా. Acme Enterprises',
        mobileNumber: 'మొబైల్ నంబర్',
        emailAddress: 'ఇమెయిల్ చిరునామా',
        emailPlaceholder: 'ఇమెయిల్ ఐడి',
        businessAddress: 'వ్యాపార చిరునామా',
        businessAddressPlaceholder: 'భవనం, వీధి, ప్రాంతం, గుర్తు',
        city: 'నగరం',
        state: 'రాష్ట్రం',
        selectState: 'రాష్ట్రాన్ని ఎంచుకోండి',
        stateRajasthan: 'రాజస్థాన్',
        stateMaharashtra: 'మహారాష్ట్ర',
        stateGujarat: 'గుజరాత్',
        stateMadhyaPradesh: 'మధ్యప్రదేశ్',
        stateUttarPradesh: 'ఉత్తరప్రదేశ్',
        stateDelhi: 'ఢిల్లీ',
        stateKarnataka: 'కర్ణాటక',
        stateTamilNadu: 'తమిళనాడు',
        statePunjab: 'పంజాబ్',
        stateWestBengal: 'పశ్చిమ బెంగాల్',
        taxStateHint: '⚠ రాష్ట్రం ఆధారంగా పన్ను (CGST+SGST లేదా IGST) స్వయంచాలకంగా నిర్ణయించబడుతుంది',
        taxSettingsSub: 'ఇన్‌వాయిస్‌లపై వర్తించే GST కాన్ఫిగరేషన్',
        haveGstin: 'నా వద్ద GSTIN నంబర్ ఉంది',
        haveGstinSub: 'ఆఫ్ చేసినప్పుడు, నాన్-GST ఇన్‌వాయిస్‌లు రూపొందించబడతాయి',
        checking: 'తనిఖీ చేస్తోంది...',
        invalidGst: 'చెల్లని GST',
        verified: 'ధృవీకరించబడింది',
        gstinHint: '15 అంకెల GSTIN: రాష్ట్ర కోడ్ (2) + PAN (10) + సంస్థ (1) + Z + చెక్‌సమ్ (1)',
        ewayNicTitle: 'ఇ-వే బిల్లు NIC వివరాలు',
        ewayNicSub: 'యాప్ నుండి నేరుగా ఇ-వే బిల్లులను ఆటో-జనరేట్ చేయడానికి ఉపయోగించబడుతుంది',
        nicUsername: 'NIC ఇ-వే బిల్లు యూజర్‌నేమ్',
        nicUsernamePlaceholder: 'ఉదా. AB123456',
        nicPassword: 'NIC ఇ-వే బిల్లు పాస్‌వర్డ్',
        nicHint: 'ఇవి ప్రభుత్వ ఇ-వే బిల్లు పోర్టల్ నుండి మీ GSP వివరాలు (మీ సాధారణ లాగిన్ పాస్‌వర్డ్ కాదు). ఇవి సురక్షితంగా భద్రపరచబడతాయి మరియు API కోసం మాత్రమే ఉపయోగించబడతాయి.',
        bankDetailsSub: 'ఇన్‌వాయిస్ దిగువన ముద్రించబడే చెల్లింపు సమాచారం',
        bankNamePlaceholder: 'ఉదా. HDFC Bank, SBI',
        upiPaymentsTitle: 'UPI & ఆన్‌లైన్ చెల్లింపులు',
        upiPaymentsSub: 'తక్షణ చెల్లింపు కోసం ఇన్‌వాయిస్‌లపై QR కోడ్ స్వయంచాలకంగా రూపొందించబడుతుంది',
        upiIdLabel: 'UPI ఐడి (VPA)',
        upiIdHint: 'కస్టమర్లు మీ బిల్లులపై ఉన్న డైనమిక్ QR కోడ్‌ను స్కాన్ చేసి నేరుగా ఈ UPI ఐడికి చెల్లించవచ్చు',
        waAutomationTitle: 'వాట్సాప్ ఆటోమేషన్ & రిమైండర్లు',
        autoReminderSub: 'కస్టమర్లకు ఆటోమేటిక్ పేమెంట్ రిమైండర్లను పంపండి — 100% ఉచితం!',
        autoReminderOn: '🔔 ఆటో పేమెంట్ రిమైండర్‌ని ఆన్ చేయండి',
        autoReminderDesc: 'పెండింగ్‌లో ఉన్న కస్టమర్లు మీ తరపున BillGST సపోర్ట్ బాట్ (+7498571873) ద్వారా స్వయంచాలకంగా రిమైండర్లను అందుకుంటారు.',
        autoReminderPreviewTitle: '📱 మీ కస్టమర్లకు సందేశం ఇలా కనిపిస్తుంది',
        yourBusinessName: 'మీ వ్యాపార పేరు',
        sentAutoViaBillGST: '- BillGST యాప్ ద్వారా స్వయంచాలకంగా పంపబడింది',
        reminderDaysLabel: '📅 ఎన్ని రోజుల తర్వాత రిమైండర్ పంపాలి?',
        days1: '1 రోజు తర్వాత',
        days2: '2 రోజుల తర్వాత',
        days3: '3 రోజుల తర్వాత',
        days5: '5 రోజుల తర్వాత',
        days7: '7 రోజుల తర్వాత (1 వారం)',
        days14: '14 రోజుల తర్వాత',
        days30: '30 రోజుల తర్వాత',
        reminderDaysHint: 'ఇన్‌వాయిస్ సృష్టించిన తర్వాత ఇన్ని రోజులు పెండింగ్‌లో ఉంటే రిమైండర్ పంపండి',
        reminderTimeLabel: '⏰ ఏ సమయంలో పంపాలి?',
        reminderTimeHint: 'ఈ సమయంలో రిమైండర్లు స్వయంచాలకంగా పంపబడతాయి',
        reminderSuccessMsg1: '✅ అంతా సిద్ధమైంది! సెట్టింగ్‌లను సేవ్ చేయండి — రేపటి నుండి మీ తరపున పెండింగ్ కస్టమర్లకు ప్రతిరోజూ ఈ సమయంలో ఆటోమేటిక్ రిమైండర్లు పంపబడతాయి:',
        reminderSuccessMsg2: '',
        waPreviewDear: 'ప్రియమైన,',
        waPreviewCustomerName: '[కస్టమర్ పేరు]',
        waPreviewPaymentOf: 'మీ చెల్లింపు',
        waPreviewPendingWith: 'ఇక్కడ పెండింగ్‌లో ఉంది:',
        waPreviewIgnore: 'మీరు ఇప్పటికే చెల్లింపు చేసి ఉంటే, దయచేసి ఈ సందేశాన్ని విస్మరించండి.',
        waPreviewThankYou: 'ధన్యవాదాలు',
        personalWaTitle: 'వ్యక్తిగత వాట్సాప్ కనెక్షన్ (PDF ఇన్‌వాయిస్‌లు & బాట్ రిమైండర్ల కోసం)',
        personalWaSub: 'మీ స్వంత నంబర్ నుండి నేరుగా PDFలను పంపడానికి వాట్సాప్ "Linked Devices" ద్వారా దిగువ QR కోడ్‌ను స్కాన్ చేయండి.',
        waStarting: 'బాట్ ఇంజిన్ ప్రారంభమవుతోంది...',
        waConnectBtn: 'మీ వాట్సాప్‌ను కనెక్ట్ చేయండి',
        waGeneratingQr: '⏳ QR రూపొందుతోంది...',
        waScanHint: 'వాట్సాప్ Linked Devices ద్వారా స్కాన్ చేయండి',
        waConnectedActive: 'వాట్సాప్ కనెక్ట్ చేయబడింది & యాక్టివ్‌గా ఉంది',
        waDisconnecting: 'డిస్‌కనెక్ట్ అవుతోంది...',
        waDisconnectBtn: 'వాట్సాప్‌ను డిస్‌కనెక్ట్ చేయండి',
        waConnectedToast: 'వాట్సాప్ విజయవంతంగా కనెక్ట్ అయింది! 🎉',
        waGeneratingQrToast: 'వాట్సాప్ QR రూపొందుతోంది... దయచేసి 5-10 సెకన్లు వేచి ఉండండి ⏳',
        waStartFailedToast: 'వాట్సాప్ కనెక్షన్ ప్రారంభించడంలో విఫలమైంది',
        waDisconnectConfirm: 'మీరు వాట్సాప్‌ను డిస్‌కనెక్ట్ చేయాలనుకుంటున్నారా?',
        waDisconnectedToast: 'వాట్సాప్ డిస్‌కనెక్ట్ చేయబడింది',
        waDisconnectFailedToast: 'డిస్‌కనెక్ట్ చేయడంలో విఫలమైంది',
        savingSettings: 'మీ సెట్టింగ్‌లు సేవ్ అవుతున్నాయి...',
        settingsSaved: 'సెట్టింగ్‌లు విజయవంతంగా సేవ్ చేయబడ్డాయి! ✅',
        settingsSaveError: 'సెట్టింగ్‌లను సేవ్ చేయలేకపోయాము',
        logoUploaded: 'లోగో అప్‌లోడ్ అయింది!',
        signatureUploaded: 'సంతకం అప్‌లోడ్ అయింది!',
        uploadFailed: 'అప్‌లోడ్ విఫలమైంది!',
        registeredEntity: 'నమోదిత సంస్థ',
        brandingSignatureTitle: 'బ్రాండింగ్ & సంతకం',
        brandingSignatureSub: 'ఇన్‌వాయిస్‌లపై ముద్రించబడే మీ లోగో మరియు అధికారిక సంతకం',
        businessLogo: 'వ్యాపార లోగో',
        uploadLogo: 'లోగో అప్‌లోడ్ చేయండి',
        logoHint: 'చతురస్రాకార PNG/JPG గరిష్టంగా 2MB',
        authorizedSignature: 'అధికారిక సంతకం',
        signatoryNamePlaceholder: 'సంతకందారు పేరు (ఉదా. రమేష్)',
        drawSignature: 'సంతకం గీయండి',
        draw: 'గీయండి',
        upload: 'అప్‌లోడ్',
        defaultTermsTitle: 'డిఫాల్ట్ నిబంధనలు & షరతులు',
        defaultTermsSub: 'ప్రతి కొత్త ఇన్‌వాయిస్‌పై స్వయంచాలకంగా ముద్రించబడతాయి',
        termsLabel: 'నిబంధనలు',
        termsOpt: 'ప్రతి కొత్త ఇన్‌వాయిస్‌పై కనిపిస్తాయి',
        termsPlaceholderSample: '1. ఒకసారి అమ్మిన వస్తువులు వెనక్కి తీసుకోబడవు.',
        termsHint: 'ఈ నిబంధనలు అన్ని కొత్త బిల్లులు మరియు కొటేషన్లపై స్వయంచాలకంగా కనిపిస్తాయి',
        closeUp: 'మూసివేయి ▲',
        openDown: 'తెరువు ▼',
        modulesSub: 'మీ వ్యాపార అవసరాలకు అనుగుణంగా డ్యాష్‌బోర్డ్ మాడ్యూల్స్‌ను ఆన్ లేదా ఆఫ్ చేయండి',
        modInvoicing: 'ఇన్‌వాయిసింగ్ & అమ్మకాలు',
        modInvoicingDesc: 'పన్ను ఇన్‌వాయిస్‌లు, కొటేషన్లు రూపొందించి కస్టమర్లను నిర్వహించండి',
        modAccounting: 'అకౌంటింగ్ & ఖర్చులు',
        modAccountingDesc: 'రోజువారీ ఖర్చులు మరియు ఆర్థిక నివేదికలను ట్రాక్ చేయండి',
        modStaff: 'సిబ్బంది & హాజరు',
        modStaffDesc: 'ఉద్యోగులను నిర్వహించండి మరియు రోజువారీ హాజరును ట్రాక్ చేయండి',
        modInventory: 'ఇన్వెంటరీ & వస్తువులు',
        modInventoryDesc: 'ఉత్పత్తులు మరియు తక్కువ స్టాక్ అలర్ట్‌లను ట్రాక్ చేయండి',
        designInvoiceTitle: 'మీ ఇన్‌వాయిస్‌ను డిజైన్ చేయండి',
        designInvoiceSub: 'ఇన్‌వాయిస్ రంగు థీమ్, టేబుల్ లేఅవుట్ మరియు లోగో స్థానాన్ని మార్చండి',
        invoiceColorTheme: 'ఇన్‌వాయిస్ రంగు థీమ్',
        invoiceTableLayout: 'ఇన్‌వాయిస్ టేబుల్ లేఅవుట్',
        logoAlignment: 'ఇన్‌వాయిస్‌పై లోగో స్థానం',
        themeModernPurple: 'మోడర్న్ పర్పుల్',
        themeRoyalBlue: 'రాయల్ బ్లూ',
        themeSlateGray: 'స్లేట్ గ్రే',
        themeEnergeticOrange: 'ఎనర్జెటిక్ ఆరెంజ్',
        themeClassicGreen: 'క్లాసిక్ గ్రీన్',
        themeRosePink: 'రోజ్ పింక్',
        themeClassicBW: 'క్లాసిక్ B&W',
        themeProfessionalBoxed: 'ప్రొఫెషనల్ బాక్స్డ్',
        layoutStandard: 'స్టాండర్డ్',
        layoutStandardDesc: 'డిఫాల్ట్ లుక్',
        layoutGridBox: 'గ్రిడ్ బాక్స్',
        layoutGridBoxDesc: 'పూర్తి అంచులు',
        layoutMinimal: 'మినిమల్',
        layoutMinimalDesc: 'శుభ్రమైన గీతలు',
        layoutModern: 'మోడర్న్',
        layoutModernDesc: 'చారల వరుసలు',
        layoutCompact: 'కాంపాక్ట్',
        layoutCompactDesc: 'ఎక్కువ వస్తువులు',
        alignLeft: 'ఎడమ వైపు',
        alignCenter: 'మధ్యలో పైన',
        alignRight: 'కుడి వైపు',
        liveDemoPreview: 'లైవ్ డెమో ప్రివ్యూ',
        sampleData: 'నమూనా డేటా',
        previewTaxInvoice: 'ట్యాక్స్ ఇన్‌వాయిస్',
        yourBusinessAddress: 'మీ వ్యాపార చిరునామా',
        billTo: 'బిల్ గ్రహీత:',
        billedTo: 'బిల్ గ్రహీత',
        customerName: 'కస్టమర్ పేరు',
        invoiceDetails: 'ఇన్‌వాయిస్ వివరాలు:',
        invoiceTotal: 'మొత్తం ఇన్‌వాయిస్ విలువ',
        accountSecuritySub: 'మీ సైన్-ఇన్ మరియు ఖాతా భద్రతను నిర్వహించండి',
        expensePinLabel: 'ఖర్చు తొలగింపు PIN (4 అంకెలు)',
        pinIsSetPlaceholder: '**** (PIN సెట్ చేయబడింది)',
        enter4DigitPin: '4 అంకెల PIN నమోదు చేయండి',
        pinActiveHint: 'ప్రస్తుతం ఒక PIN యాక్టివ్‌గా ఉంది. మార్చడానికి కొత్త PIN నమోదు చేయండి, లేదా తొలగించడానికి ఖాళీగా ఉంచి సేవ్ చేయండి.',
        pinSetupHint: 'ఎవరు ఖర్చులను తొలగించవచ్చో పరిమితం చేయడానికి 4 అంకెల PIN సెట్ చేయండి.',
    },
    bn: {
        settings: 'ব্যবসার সেটিংস',
        manageProfile: 'আপনার ব্যবসার প্রোফাইল, ট্যাক্স সেটিংস এবং ইনভয়েস পছন্দসমূহ পরিচালনা করুন',
        businessProfile: 'ব্যবসার প্রোফাইল',
        taxSettings: 'ট্যাক্স সেটিংস',
        ewayBillApi: 'ই-ওয়ে বিল API',
        bankDetails: 'ব্যাঙ্ক অ্যাকাউন্টের বিবরণ',
        payments: 'পেমেন্ট',
        whatsapp: 'হোয়াটসঅ্যাপ',
        branding: 'ব্র্যান্ডিং',
        signatory: 'স্বাক্ষরকারী',
        termsAndConditions: 'শর্তাবলী',
        featuresAndModules: 'ফিচার ও মডিউল',
        invoiceDesign: 'ইনভয়েস ডিজাইন',
        preferences: 'পছন্দসমূহ',
        accountSecurity: 'অ্যাকাউন্ট নিরাপত্তা',
        saveAllSettings: 'সমস্ত সেটিংস সংরক্ষণ করুন',
        selectDisplayLanguage: 'আপনার ড্যাশবোর্ডের ভাষা নির্বাচন করুন',
        language: 'ভাষা',
        optional: 'ঐচ্ছিক',
        gstin: 'GSTIN',
        bankName: 'ব্যাঙ্কের নাম',
        accountHolder: 'অ্যাকাউন্ট হোল্ডারের নাম',
        accountNo: 'অ্যাকাউন্ট নম্বর',
        ifscCode: 'IFSC কোড',
        navProfile: 'প্রোফাইল',
        navTax: 'ট্যাক্স',
        navBank: 'ব্যাঙ্ক',
        navPayments: 'পেমেন্ট',
        navWhatsapp: 'হোয়াটসঅ্যাপ',
        navBranding: 'ব্র্যান্ডিং',
        navSignatory: 'স্বাক্ষর',
        navTerms: 'শর্তাবলী',
        navModules: 'মডিউল',
        navDesign: 'ডিজাইন',
        navPrefs: 'ভাষা',
        navSecurity: 'নিরাপত্তা',
        profile80Complete: 'প্রোফাইল ৮০% সম্পূর্ণ',
        profile100Complete: 'প্রোফাইল ১০০% সম্পূর্ণ',
        profileIncompleteHint: 'আপনার ইনভয়েস ১০০% পেশাদার করতে স্বাক্ষর এবং লোগো যোগ করুন',
        profileCompleteHint: 'আপনার ব্যবসার প্রোফাইল সম্পূর্ণ প্রস্তুত!',
        businessProfileSub: 'আপনার ব্যবসা সম্পর্কে প্রাথমিক তথ্য',
        businessName: 'ব্যবসার নাম',
        businessNamePlaceholder: 'যেমন: Acme Enterprises',
        mobileNumber: 'মোবাইল নম্বর',
        emailAddress: 'ইমেল ঠিকানা',
        emailPlaceholder: 'ইমেল আইডি',
        businessAddress: 'ব্যবসার ঠিকানা',
        businessAddressPlaceholder: 'ভবন, রাস্তা, এলাকা, ল্যান্ডমার্ক',
        city: 'শহর',
        state: 'রাজ্য',
        selectState: 'রাজ্য নির্বাচন করুন',
        stateRajasthan: 'রাজস্থান',
        stateMaharashtra: 'মহারাষ্ট্র',
        stateGujarat: 'গুজরাট',
        stateMadhyaPradesh: 'মধ্যপ্রদেশ',
        stateUttarPradesh: 'উত্তরপ্রদেশ',
        stateDelhi: 'দিল্লি',
        stateKarnataka: 'কর্ণাটক',
        stateTamilNadu: 'তামিলনাড়ু',
        statePunjab: 'পাঞ্জাব',
        stateWestBengal: 'পশ্চিমবঙ্গ',
        taxStateHint: '⚠ রাজ্যের উপর ভিত্তি করে ট্যাক্স (CGST+SGST বা IGST) স্বয়ংক্রিয়ভাবে নির্ধারিত হয়',
        taxSettingsSub: 'ইনভয়েসে প্রযোজ্য GST কনফিগারেশন',
        haveGstin: 'আমার কাছে GSTIN নম্বর আছে',
        haveGstinSub: 'বন্ধ থাকলে নন-GST ইনভয়েস তৈরি হবে',
        checking: 'যাচাই চলছে...',
        invalidGst: 'অবৈধ GST',
        verified: 'যাচাইকৃত',
        gstinHint: '১৫ সংখ্যার GSTIN: রাজ্য কোড (২) + PAN (১০) + সত্তা (১) + Z + চেকসাম (১)',
        ewayNicTitle: 'ই-ওয়ে বিল NIC তথ্য',
        ewayNicSub: 'অ্যাপ থেকে সরাসরি ই-ওয়ে বিল অটো-জেনারেট করতে ব্যবহৃত হয়',
        nicUsername: 'NIC ই-ওয়ে বিল ইউজারনেম',
        nicUsernamePlaceholder: 'যেমন: AB123456',
        nicPassword: 'NIC ই-ওয়ে বিল পাসওয়ার্ড',
        nicHint: 'এগুলি সরকারি ই-ওয়ে বিল পোর্টাল থেকে আপনার GSP তথ্য (আপনার সাধারণ লগইন পাসওয়ার্ড নয়)। এগুলি সুরক্ষিতভাবে সংরক্ষিত থাকে এবং শুধুমাত্র API-র জন্য ব্যবহৃত হয়।',
        bankDetailsSub: 'ইনভয়েসের নিচে মুদ্রিত পেমেন্ট সংক্রান্ত তথ্য',
        bankNamePlaceholder: 'যেমন: HDFC Bank, SBI',
        upiPaymentsTitle: 'UPI এবং অনলাইন পেমেন্ট',
        upiPaymentsSub: 'তাৎক্ষণিক পেমেন্টের জন্য ইনভয়েসে স্বয়ংক্রিয়ভাবে QR কোড তৈরি হয়',
        upiIdLabel: 'UPI আইডি (VPA)',
        upiIdHint: 'গ্রাহকরা আপনার বিলের ডায়নামিক QR কোড স্ক্যান করে সরাসরি এই UPI আইডিতে পেমেন্ট করতে পারবেন',
        waAutomationTitle: 'হোয়াটসঅ্যাপ অটোমেশন ও রিমাইন্ডার',
        autoReminderSub: 'গ্রাহকদের স্বয়ংক্রিয় পেমেন্ট রিমাইন্ডার পাঠান — ১০০% ফ্রি!',
        autoReminderOn: '🔔 অটো পেমেন্ট রিমাইন্ডার চালু করুন',
        autoReminderDesc: 'বকেয়া গ্রাহকরা আপনার পক্ষ থেকে BillGST সাপোর্ট বট (+7498571873) এর মাধ্যমে স্বয়ংক্রিয়ভাবে রিমাইন্ডার পাবেন।',
        autoReminderPreviewTitle: '📱 আপনার গ্রাহকদের কাছে বার্তাটি এমন দেখাবে',
        yourBusinessName: 'আপনার ব্যবসার নাম',
        sentAutoViaBillGST: '- BillGST অ্যাপের মাধ্যমে স্বয়ংক্রিয়ভাবে পাঠানো হয়েছে',
        reminderDaysLabel: '📅 কত দিন পর রিমাইন্ডার পাঠাবেন?',
        days1: '১ দিন পর',
        days2: '২ দিন পর',
        days3: '৩ দিন পর',
        days5: '৫ দিন পর',
        days7: '৭ দিন পর (১ সপ্তাহ)',
        days14: '১৪ দিন পর',
        days30: '৩০ দিন পর',
        reminderDaysHint: 'ইনভয়েস তৈরির পর এত দিন বকেয়া থাকলে রিমাইন্ডার পাঠান',
        reminderTimeLabel: '⏰ কোন সময়ে পাঠানো হবে?',
        reminderTimeHint: 'এই সময়ে স্বয়ংক্রিয়ভাবে রিমাইন্ডার পাঠানো হবে',
        reminderSuccessMsg1: '✅ সব প্রস্তুত! সেটিংস সংরক্ষণ করুন — আগামীকাল থেকে আপনার পক্ষ থেকে বকেয়া গ্রাহকদের প্রতিদিন এই সময়ে স্বয়ংক্রিয় রিমাইন্ডার পাঠানো হবে:',
        reminderSuccessMsg2: '',
        waPreviewDear: 'প্রিয়,',
        waPreviewCustomerName: '[গ্রাহকের নাম]',
        waPreviewPaymentOf: 'আপনার পেমেন্ট',
        waPreviewPendingWith: 'বকেয়া রয়েছে এখানে:',
        waPreviewIgnore: 'আপনি ইতিমধ্যেই পেমেন্ট করে থাকলে, অনুগ্রহ করে এই বার্তাটি উপেক্ষা করুন।',
        waPreviewThankYou: 'ধন্যবাদ',
        personalWaTitle: 'ব্যক্তিগত হোয়াটসঅ্যাপ সংযোগ (PDF ইনভয়েস ও বট রিমাইন্ডারের জন্য)',
        personalWaSub: 'আপনার নিজের নম্বর থেকে সরাসরি PDF পাঠাতে হোয়াটসঅ্যাপ "Linked Devices" দিয়ে নিচের QR কোডটি স্ক্যান করুন।',
        waStarting: 'বট ইঞ্জিন চালু হচ্ছে...',
        waConnectBtn: 'আপনার হোয়াটসঅ্যাপ সংযুক্ত করুন',
        waGeneratingQr: '⏳ QR তৈরি হচ্ছে...',
        waScanHint: 'হোয়াটসঅ্যাপ Linked Devices দিয়ে স্ক্যান করুন',
        waConnectedActive: 'হোয়াটসঅ্যাপ সংযুক্ত ও সক্রিয় আছে',
        waDisconnecting: 'সংযোগ বিচ্ছিন্ন হচ্ছে...',
        waDisconnectBtn: 'হোয়াটসঅ্যাপ বিচ্ছিন্ন করুন',
        waConnectedToast: 'হোয়াটসঅ্যাপ সফলভাবে সংযুক্ত হয়েছে! 🎉',
        waGeneratingQrToast: 'হোয়াটসঅ্যাপ QR তৈরি হচ্ছে... অনুগ্রহ করে ৫-১০ সেকেন্ড অপেক্ষা করুন ⏳',
        waStartFailedToast: 'হোয়াটসঅ্যাপ সংযোগ শুরু করতে ব্যর্থ হয়েছে',
        waDisconnectConfirm: 'আপনি কি হোয়াটসঅ্যাপ বিচ্ছিন্ন করতে চান?',
        waDisconnectedToast: 'হোয়াটসঅ্যাপ বিচ্ছিন্ন হয়েছে',
        waDisconnectFailedToast: 'বিচ্ছিন্ন করতে ব্যর্থ হয়েছে',
        savingSettings: 'আপনার সেটিংস সংরক্ষণ করা হচ্ছে...',
        settingsSaved: 'সেটিংস সফলভাবে সংরক্ষিত হয়েছে! ✅',
        settingsSaveError: 'সেটিংস সংরক্ষণ করা যায়নি',
        logoUploaded: 'লোগো আপলোড হয়েছে!',
        signatureUploaded: 'স্বাক্ষর আপলোড হয়েছে!',
        uploadFailed: 'আপলোড ব্যর্থ হয়েছে!',
        registeredEntity: 'নিবন্ধিত সংস্থা',
        brandingSignatureTitle: 'ব্র্যান্ডিং ও স্বাক্ষর',
        brandingSignatureSub: 'ইনভয়েসে মুদ্রিত আপনার লোগো এবং অনুমোদিত স্বাক্ষর',
        businessLogo: 'ব্যবসার লোগো',
        uploadLogo: 'লোগো আপলোড করুন',
        logoHint: 'বর্গাকার PNG/JPG সর্বোচ্চ ২MB',
        authorizedSignature: 'অনুমোদিত স্বাক্ষর',
        signatoryNamePlaceholder: 'স্বাক্ষরকারীর নাম (যেমন: অমিত রায়)',
        drawSignature: 'স্বাক্ষর আঁকুন',
        draw: 'আঁকুন',
        upload: 'আপলোড',
        defaultTermsTitle: 'ডিফল্ট শর্তাবলী',
        defaultTermsSub: 'প্রতিটি নতুন ইনভয়েসে স্বয়ংক্রিয়ভাবে মুদ্রিত হবে',
        termsLabel: 'শর্তাবলী',
        termsOpt: 'প্রতিটি নতুন ইনভয়েসে দেখাবে',
        termsPlaceholderSample: '১. একবার বিক্রি হওয়া পণ্য ফেরত নেওয়া হবে না।',
        termsHint: 'এই শর্তাবলী সমস্ত নতুন বিল এবং কোটেশনে স্বয়ংক্রিয়ভাবে প্রদর্শিত হবে',
        closeUp: 'বন্ধ করুন ▲',
        openDown: 'খুলুন ▼',
        modulesSub: 'আপনার ব্যবসার প্রয়োজন অনুযায়ী ড্যাশবোর্ড মডিউল চালু বা বন্ধ করুন',
        modInvoicing: 'ইনভয়েসিং ও বিক্রয়',
        modInvoicingDesc: 'ট্যাক্স ইনভয়েস, কোটেশন তৈরি করুন এবং গ্রাহক পরিচালনা করুন',
        modAccounting: 'অ্যাকাউন্টিং ও খরচ',
        modAccountingDesc: 'দৈনিক খরচ এবং আর্থিক প্রতিবেদন ট্র্যাক করুন',
        modStaff: 'স্টাফ ও উপস্থিতি',
        modStaffDesc: 'কর্মচারীদের পরিচালনা করুন এবং দৈনিক উপস্থিতি ট্র্যাক করুন',
        modInventory: 'ইনভেন্টরি ও আইটেম',
        modInventoryDesc: 'পণ্য এবং লো স্টক সতর্কতা ট্র্যাক করুন',
        designInvoiceTitle: 'আপনার ইনভয়েস ডিজাইন করুন',
        designInvoiceSub: 'ইনভয়েসের রঙের থিম, টেবিল লেআউট এবং লোগোর অবস্থান কাস্টমাইজ করুন',
        invoiceColorTheme: 'ইনভয়েস রঙের থিম',
        invoiceTableLayout: 'ইনভয়েস টেবিল লেআউট',
        logoAlignment: 'ইনভয়েসে লোগোর অবস্থান',
        themeModernPurple: 'মডার্ন পার্পল',
        themeRoyalBlue: 'রয়্যাল ব্লু',
        themeSlateGray: 'স্লেট গ্রে',
        themeEnergeticOrange: 'এনার্জেটিক অরেঞ্জ',
        themeClassicGreen: 'ক্লাসিক গ্রিন',
        themeRosePink: 'রোজ পিংক',
        themeClassicBW: 'ক্লাসিক B&W',
        themeProfessionalBoxed: 'প্রফেশনাল বক্সড',
        layoutStandard: 'স্ট্যান্ডার্ড',
        layoutStandardDesc: 'ডিফল্ট লুক',
        layoutGridBox: 'গ্রিড বক্স',
        layoutGridBoxDesc: 'সম্পূর্ণ বর্ডার',
        layoutMinimal: 'মিনিমাল',
        layoutMinimalDesc: 'পরিচ্ছন্ন রেখা',
        layoutModern: 'মডার্ন',
        layoutModernDesc: 'ডোরাকাটা সারি',
        layoutCompact: 'কম্প্যাক্ট',
        layoutCompactDesc: 'আরও আইটেম',
        alignLeft: 'বাম দিক',
        alignCenter: 'মাঝে উপরে',
        alignRight: 'ডান দিক',
        liveDemoPreview: 'লাইভ ডেমো প্রিভিউ',
        sampleData: 'নমুনা ডেটা',
        previewTaxInvoice: 'ট্যাক্স ইনভয়েস',
        yourBusinessAddress: 'আপনার ব্যবসার ঠিকানা',
        billTo: 'বিল প্রাপক:',
        billedTo: 'বিল প্রাপক',
        customerName: 'গ্রাহকের নাম',
        invoiceDetails: 'ইনভয়েস বিবরণ:',
        invoiceTotal: 'মোট ইনভয়েস মূল্য',
        accountSecuritySub: 'আপনার সাইন-ইন এবং অ্যাকাউন্ট নিরাপত্তা পরিচালনা করুন',
        expensePinLabel: 'খরচ মুছে ফেলার PIN (৪ সংখ্যা)',
        pinIsSetPlaceholder: '**** (PIN সেট করা আছে)',
        enter4DigitPin: '৪ সংখ্যার PIN লিখুন',
        pinActiveHint: 'বর্তমানে একটি PIN সক্রিয় আছে। পরিবর্তন করতে নতুন PIN লিখুন, অথবা সরাতে খালি রেখে সংরক্ষণ করুন।',
        pinSetupHint: 'কে খরচ মুছতে পারবে তা সীমিত করতে ৪ সংখ্যার PIN সেট করুন।',
    },
    kn: {
        settings: 'ವ್ಯಾಪಾರ ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
        manageProfile: 'ನಿಮ್ಮ ವ್ಯಾಪಾರ ಪ್ರೊಫೈಲ್, ತೆರಿಗೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳು ಮತ್ತು ಇನ್‌ವಾಯ್ಸ್ ಆದ್ಯತೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ',
        businessProfile: 'ವ್ಯಾಪಾರ ಪ್ರೊಫೈಲ್',
        taxSettings: 'ತೆರಿಗೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
        ewayBillApi: 'ಇ-ವೇ ಬಿಲ್ API',
        bankDetails: 'ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರಗಳು',
        payments: 'ಪಾವತಿಗಳು',
        whatsapp: 'ವಾಟ್ಸಾಪ್',
        branding: 'ಬ್ರ್ಯಾಂಡಿಂಗ್',
        signatory: 'ಸಹಿದಾರರು',
        termsAndConditions: 'ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು',
        featuresAndModules: 'ವೈಶಿಷ್ಟ್ಯಗಳು ಮತ್ತು ಮಾಡ್ಯೂಲ್‌ಗಳು',
        invoiceDesign: 'ಇನ್‌ವಾಯ್ಸ್ ವಿನ್ಯಾಸ',
        preferences: 'ಆದ್ಯತೆಗಳು',
        accountSecurity: 'ಖಾತೆ ಭದ್ರತೆ',
        saveAllSettings: 'ಎಲ್ಲಾ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಉಳಿಸಿ',
        selectDisplayLanguage: 'ನಿಮ್ಮ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಪ್ರದರ್ಶನ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        language: 'ಭಾಷೆ',
        optional: 'ಐಚ್ಛಿಕ',
        gstin: 'GSTIN',
        bankName: 'ಬ್ಯಾಂಕ್ ಹೆಸರು',
        accountHolder: 'ಖಾತೆದಾರರ ಹೆಸರು',
        accountNo: 'ಖಾತೆ ಸಂಖ್ಯೆ',
        ifscCode: 'IFSC ಕೋಡ್',
        navProfile: 'ಪ್ರೊಫೈಲ್',
        navTax: 'ತೆರಿಗೆ',
        navBank: 'ಬ್ಯಾಂಕ್',
        navPayments: 'ಪಾವತಿ',
        navWhatsapp: 'ವಾಟ್ಸಾಪ್',
        navBranding: 'ಬ್ರ್ಯಾಂಡಿಂಗ್',
        navSignatory: 'ಸಹಿ',
        navTerms: 'ನಿಯಮಗಳು',
        navModules: 'ಮಾಡ್ಯೂಲ್',
        navDesign: 'ವಿನ್ಯಾಸ',
        navPrefs: 'ಭಾಷೆ',
        navSecurity: 'ಭದ್ರತೆ',
        profile80Complete: 'ಪ್ರೊಫೈಲ್ 80% ಪೂರ್ಣಗೊಂಡಿದೆ',
        profile100Complete: 'ಪ್ರೊಫೈಲ್ 100% ಪೂರ್ಣಗೊಂಡಿದೆ',
        profileIncompleteHint: 'ನಿಮ್ಮ ಇನ್‌ವಾಯ್ಸ್‌ಗಳನ್ನು 100% ವೃತ್ತಿಪರಗೊಳಿಸಲು ಸಹಿ ಮತ್ತು ಲೋಗೋ ಸೇರಿಸಿ',
        profileCompleteHint: 'ನಿಮ್ಮ ವ್ಯಾಪಾರ ಪ್ರೊಫೈಲ್ ಸಂಪೂರ್ಣವಾಗಿ ಸಿದ್ಧವಾಗಿದೆ!',
        businessProfileSub: 'ನಿಮ್ಮ ವ್ಯಾಪಾರದ ಕುರಿತು ಮೂಲ ವಿವರಗಳು',
        businessName: 'ವ್ಯಾಪಾರದ ಹೆಸರು',
        businessNamePlaceholder: 'ಉದಾ. Acme Enterprises',
        mobileNumber: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
        emailAddress: 'ಇಮೇಲ್ ವಿಳಾಸ',
        emailPlaceholder: 'ಇಮೇಲ್ ಐಡಿ',
        businessAddress: 'ವ್ಯಾಪಾರದ ವಿಳಾಸ',
        businessAddressPlaceholder: 'ಕಟ್ಟಡ, ಬೀದಿ, ಪ್ರದೇಶ, ಗುರುತು',
        city: 'ನಗರ',
        state: 'ರಾಜ್ಯ',
        selectState: 'ರಾಜ್ಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        stateRajasthan: 'ರಾಜಸ್ಥಾನ',
        stateMaharashtra: 'ಮಹಾರಾಷ್ಟ್ರ',
        stateGujarat: 'ಗುಜರಾತ್',
        stateMadhyaPradesh: 'ಮಧ್ಯಪ್ರದೇಶ',
        stateUttarPradesh: 'ಉತ್ತರ ಪ್ರದೇಶ',
        stateDelhi: 'ದೆಹಲಿ',
        stateKarnataka: 'ಕರ್ನಾಟಕ',
        stateTamilNadu: 'ತಮಿಳುನಾಡು',
        statePunjab: 'ಪಂಜಾಬ್',
        stateWestBengal: 'ಪಶ್ಚಿಮ ಬಂಗಾಳ',
        taxStateHint: '⚠ ರಾಜ್ಯದ ಆಧಾರದ ಮೇಲೆ ತೆರಿಗೆ (CGST+SGST ಅಥವಾ IGST) ಸ್ವಯಂಚಾಲಿತವಾಗಿ ನಿರ್ಧರಿಸಲ್ಪಡುತ್ತದೆ',
        taxSettingsSub: 'ಇನ್‌ವಾಯ್ಸ್‌ಗಳಿಗೆ ಅನ್ವಯವಾಗುವ GST ಸಂರಚನೆ',
        haveGstin: 'ನನ್ನ ಬಳಿ GSTIN ಸಂಖ್ಯೆ ಇದೆ',
        haveGstinSub: 'ಆಫ್ ಮಾಡಿದಾಗ, GST ರಹಿತ ಇನ್‌ವಾಯ್ಸ್‌ಗಳು ರಚಿಸಲ್ಪಡುತ್ತವೆ',
        checking: 'ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
        invalidGst: 'ಅಮಾನ್ಯ GST',
        verified: 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
        gstinHint: '15 ಅಂಕಿಯ GSTIN: ರಾಜ್ಯ ಕೋಡ್ (2) + PAN (10) + ಘಟಕ (1) + Z + ಚೆಕ್‌ಸಮ್ (1)',
        ewayNicTitle: 'ಇ-ವೇ ಬಿಲ್ NIC ರುಜುವಾತುಗಳು',
        ewayNicSub: 'ಆ್ಯಪ್‌ನಿಂದ ನೇರವಾಗಿ ಇ-ವೇ ಬಿಲ್‌ಗಳನ್ನು ಸ್ವಯಂ-ರಚಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ',
        nicUsername: 'NIC ಇ-ವೇ ಬಿಲ್ ಬಳಕೆದಾರ ಹೆಸರು',
        nicUsernamePlaceholder: 'ಉದಾ. AB123456',
        nicPassword: 'NIC ಇ-ವೇ ಬಿಲ್ ಪಾಸ್‌ವರ್ಡ್',
        nicHint: 'ಇವು ಸರ್ಕಾರಿ ಇ-ವೇ ಬಿಲ್ ಪೋರ್ಟಲ್‌ನ ನಿಮ್ಮ GSP ರುಜುವಾತುಗಳು (ನಿಮ್ಮ ಸಾಮಾನ್ಯ ಲಾಗಿನ್ ಪಾಸ್‌ವರ್ಡ್ ಅಲ್ಲ). ಇವುಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗುತ್ತದೆ ಮತ್ತು API ಗಾಗಿ ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ.',
        bankDetailsSub: 'ಇನ್‌ವಾಯ್ಸ್ ಕೆಳಭಾಗದಲ್ಲಿ ಮುದ್ರಿಸಲಾಗುವ ಪಾವತಿ ಮಾಹಿತಿ',
        bankNamePlaceholder: 'ಉದಾ. HDFC Bank, SBI',
        upiPaymentsTitle: 'UPI ಮತ್ತು ಆನ್‌ಲೈನ್ ಪಾವತಿಗಳು',
        upiPaymentsSub: 'ತ್ವರಿತ ಪಾವತಿಗಾಗಿ ಇನ್‌ವಾಯ್ಸ್‌ಗಳಲ್ಲಿ QR ಕೋಡ್ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ರಚಿಸಲ್ಪಡುತ್ತದೆ',
        upiIdLabel: 'UPI ಐಡಿ (VPA)',
        upiIdHint: 'ಗ್ರಾಹಕರು ನಿಮ್ಮ ಬಿಲ್‌ಗಳಲ್ಲಿರುವ ಡೈನಾಮಿಕ್ QR ಕೋಡ್ ಅನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ನೇರವಾಗಿ ಈ UPI ಐಡಿಗೆ ಪಾವತಿಸಬಹುದು',
        waAutomationTitle: 'ವಾಟ್ಸಾಪ್ ಆಟೋಮೇಷನ್ ಮತ್ತು ಜ್ಞಾಪನೆಗಳು',
        autoReminderSub: 'ಗ್ರಾಹಕರಿಗೆ ಸ್ವಯಂಚಾಲಿತ ಪಾವತಿ ಜ್ಞಾಪನೆಗಳನ್ನು ಕಳುಹಿಸಿ — 100% ಉಚಿತ!',
        autoReminderOn: '🔔 ಸ್ವಯಂ ಪಾವತಿ ಜ್ಞಾಪನೆಯನ್ನು ಆನ್ ಮಾಡಿ',
        autoReminderDesc: 'ಬಾಕಿ ಇರುವ ಗ್ರಾಹಕರು ನಿಮ್ಮ ಪರವಾಗಿ BillGST ಸಪೋರ್ಟ್ ಬಾಟ್ (+7498571873) ಮೂಲಕ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಜ್ಞಾಪನೆಗಳನ್ನು ಪಡೆಯುತ್ತಾರೆ.',
        autoReminderPreviewTitle: '📱 ನಿಮ್ಮ ಗ್ರಾಹಕರಿಗೆ ಸಂದೇಶವು ಹೀಗೆ ಕಾಣುತ್ತದೆ',
        yourBusinessName: 'ನಿಮ್ಮ ವ್ಯಾಪಾರದ ಹೆಸರು',
        sentAutoViaBillGST: '- BillGST ಆ್ಯಪ್ ಮೂಲಕ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಕಳುಹಿಸಲಾಗಿದೆ',
        reminderDaysLabel: '📅 ಎಷ್ಟು ದಿನಗಳ ನಂತರ ಜ್ಞಾಪನೆ ಕಳುಹಿಸಬೇಕು?',
        days1: '1 ದಿನದ ನಂತರ',
        days2: '2 ದಿನಗಳ ನಂತರ',
        days3: '3 ದಿನಗಳ ನಂತರ',
        days5: '5 ದಿನಗಳ ನಂತರ',
        days7: '7 ದಿನಗಳ ನಂತರ (1 ವಾರ)',
        days14: '14 ದಿನಗಳ ನಂತರ',
        days30: '30 ದಿನಗಳ ನಂತರ',
        reminderDaysHint: 'ಇನ್‌ವಾಯ್ಸ್ ರಚಿಸಿದ ನಂತರ ಇಷ್ಟು ದಿನಗಳು ಬಾಕಿ ಇದ್ದರೆ ಜ್ಞಾಪನೆ ಕಳುಹಿಸಿ',
        reminderTimeLabel: '⏰ ಯಾವ ಸಮಯದಲ್ಲಿ ಕಳುಹಿಸಬೇಕು?',
        reminderTimeHint: 'ಈ ಸಮಯದಲ್ಲಿ ಜ್ಞಾಪನೆಗಳನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಕಳುಹಿಸಲಾಗುತ್ತದೆ',
        reminderSuccessMsg1: '✅ ಎಲ್ಲವೂ ಸಿದ್ಧವಾಗಿದೆ! ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಉಳಿಸಿ — ನಾಳೆಯಿಂದ ನಿಮ್ಮ ಪರವಾಗಿ ಬಾಕಿ ಗ್ರಾಹಕರಿಗೆ ಪ್ರತಿದಿನ ಈ ಸಮಯದಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತ ಜ್ಞಾಪನೆಗಳನ್ನು ಕಳುಹಿಸಲಾಗುತ್ತದೆ:',
        reminderSuccessMsg2: '',
        waPreviewDear: 'ಆತ್ಮೀಯ,',
        waPreviewCustomerName: '[ಗ್ರಾಹಕರ ಹೆಸರು]',
        waPreviewPaymentOf: 'ನಿಮ್ಮ ಪಾವತಿ',
        waPreviewPendingWith: 'ಇಲ್ಲಿ ಬಾಕಿ ಇದೆ:',
        waPreviewIgnore: 'ನೀವು ಈಗಾಗಲೇ ಪಾವತಿ ಮಾಡಿದ್ದರೆ, ದಯವಿಟ್ಟು ಈ ಸಂದೇಶವನ್ನು ನಿರ್ಲಕ್ಷಿಸಿ.',
        waPreviewThankYou: 'ಧನ್ಯವಾದಗಳು',
        personalWaTitle: 'ವೈಯಕ್ತಿಕ ವಾಟ್ಸಾಪ್ ಸಂಪರ್ಕ (PDF ಇನ್‌ವಾಯ್ಸ್‌ಗಳು ಮತ್ತು ಬಾಟ್ ಜ್ಞಾಪನೆಗಳಿಗಾಗಿ)',
        personalWaSub: 'ನಿಮ್ಮ ಸ್ವಂತ ಸಂಖ್ಯೆಯಿಂದ ನೇರವಾಗಿ PDFಗಳನ್ನು ಕಳುಹಿಸಲು ವಾಟ್ಸಾಪ್ "Linked Devices" ಮೂಲಕ ಕೆಳಗಿನ QR ಕೋಡ್ ಅನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.',
        waStarting: 'ಬಾಟ್ ಎಂಜಿನ್ ಪ್ರಾರಂಭವಾಗುತ್ತಿದೆ...',
        waConnectBtn: 'ನಿಮ್ಮ ವಾಟ್ಸಾಪ್ ಸಂಪರ್ಕಿಸಿ',
        waGeneratingQr: '⏳ QR ರಚಿಸಲಾಗುತ್ತಿದೆ...',
        waScanHint: 'ವಾಟ್ಸಾಪ್ Linked Devices ಮೂಲಕ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ',
        waConnectedActive: 'ವಾಟ್ಸಾಪ್ ಸಂಪರ್ಕಗೊಂಡಿದೆ ಮತ್ತು ಸಕ್ರಿಯವಾಗಿದೆ',
        waDisconnecting: 'ಸಂಪರ್ಕ ಕಡಿತಗೊಳಿಸಲಾಗುತ್ತಿದೆ...',
        waDisconnectBtn: 'ವಾಟ್ಸಾಪ್ ಸಂಪರ್ಕ ಕಡಿತಗೊಳಿಸಿ',
        waConnectedToast: 'ವಾಟ್ಸಾಪ್ ಯಶಸ್ವಿಯಾಗಿ ಸಂಪರ್ಕಗೊಂಡಿದೆ! 🎉',
        waGeneratingQrToast: 'ವಾಟ್ಸಾಪ್ QR ರಚಿಸಲಾಗುತ್ತಿದೆ... ದಯವಿಟ್ಟು 5-10 ಸೆಕೆಂಡುಗಳು ಕಾಯಿರಿ ⏳',
        waStartFailedToast: 'ವಾಟ್ಸಾಪ್ ಸಂಪರ್ಕ ಪ್ರಾರಂಭಿಸಲು ವಿಫಲವಾಗಿದೆ',
        waDisconnectConfirm: 'ನೀವು ವಾಟ್ಸಾಪ್ ಸಂಪರ್ಕ ಕಡಿತಗೊಳಿಸಲು ಬಯಸುವಿರಾ?',
        waDisconnectedToast: 'ವಾಟ್ಸಾಪ್ ಸಂಪರ್ಕ ಕಡಿತಗೊಂಡಿದೆ',
        waDisconnectFailedToast: 'ಸಂಪರ್ಕ ಕಡಿತಗೊಳಿಸಲು ವಿಫಲವಾಗಿದೆ',
        savingSettings: 'ನಿಮ್ಮ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಉಳಿಸಲಾಗುತ್ತಿದೆ...',
        settingsSaved: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ! ✅',
        settingsSaveError: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ',
        logoUploaded: 'ಲೋಗೋ ಅಪ್‌ಲೋಡ್ ಆಗಿದೆ!',
        signatureUploaded: 'ಸಹಿ ಅಪ್‌ಲೋಡ್ ಆಗಿದೆ!',
        uploadFailed: 'ಅಪ್‌ಲೋಡ್ ವಿಫಲವಾಗಿದೆ!',
        registeredEntity: 'ನೋಂದಾಯಿತ ಸಂಸ್ಥೆ',
        brandingSignatureTitle: 'ಬ್ರ್ಯಾಂಡಿಂಗ್ ಮತ್ತು ಸಹಿ',
        brandingSignatureSub: 'ಇನ್‌ವಾಯ್ಸ್‌ಗಳಲ್ಲಿ ಮುದ್ರಿಸಲಾಗುವ ನಿಮ್ಮ ಲೋಗೋ ಮತ್ತು ಅಧಿಕೃತ ಸಹಿ',
        businessLogo: 'ವ್ಯಾಪಾರ ಲೋಗೋ',
        uploadLogo: 'ಲೋಗೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
        logoHint: 'ಚೌಕಾಕಾರದ PNG/JPG ಗರಿಷ್ಠ 2MB',
        authorizedSignature: 'ಅಧಿಕೃತ ಸಹಿ',
        signatoryNamePlaceholder: 'ಸಹಿದಾರರ ಹೆಸರು (ಉದಾ. ಸುರೇಶ್)',
        drawSignature: 'ಸಹಿ ಬರೆಯಿರಿ',
        draw: 'ಬರೆಯಿರಿ',
        upload: 'ಅಪ್‌ಲೋಡ್',
        defaultTermsTitle: 'ಡೀಫಾಲ್ಟ್ ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು',
        defaultTermsSub: 'ಪ್ರತಿ ಹೊಸ ಇನ್‌ವಾಯ್ಸ್‌ನಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಮುದ್ರಿಸಲಾಗುತ್ತದೆ',
        termsLabel: 'ನಿಯಮಗಳು',
        termsOpt: 'ಪ್ರತಿ ಹೊಸ ಇನ್‌ವಾಯ್ಸ್‌ನಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ',
        termsPlaceholderSample: '1. ಒಮ್ಮೆ ಮಾರಾಟವಾದ ಸರಕುಗಳನ್ನು ಹಿಂಪಡೆಯಲಾಗುವುದಿಲ್ಲ.',
        termsHint: 'ಈ ನಿಯಮಗಳು ಎಲ್ಲಾ ಹೊಸ ಬಿಲ್‌ಗಳು ಮತ್ತು ಕೊಟೇಶನ್‌ಗಳಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಕಾಣಿಸುತ್ತವೆ',
        closeUp: 'ಮುಚ್ಚಿ ▲',
        openDown: 'ತೆರೆಯಿರಿ ▼',
        modulesSub: 'ನಿಮ್ಮ ವ್ಯಾಪಾರದ ಅಗತ್ಯಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಮಾಡ್ಯೂಲ್‌ಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ ಅಥವಾ ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಿ',
        modInvoicing: 'ಇನ್‌ವಾಯ್ಸಿಂಗ್ ಮತ್ತು ಮಾರಾಟ',
        modInvoicingDesc: 'ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್‌ಗಳು, ಕೊಟೇಶನ್‌ಗಳನ್ನು ರಚಿಸಿ ಮತ್ತು ಗ್ರಾಹಕರನ್ನು ನಿರ್ವಹಿಸಿ',
        modAccounting: 'ಲೆಕ್ಕಪತ್ರ ಮತ್ತು ವೆಚ್ಚಗಳು',
        modAccountingDesc: 'ದೈನಂದಿನ ವೆಚ್ಚಗಳು ಮತ್ತು ಹಣಕಾಸು ವರದಿಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ',
        modStaff: 'ಸಿಬ್ಬಂದಿ ಮತ್ತು ಹಾಜರಾತಿ',
        modStaffDesc: 'ಉದ್ಯೋಗಿಗಳನ್ನು ನಿರ್ವಹಿಸಿ ಮತ್ತು ದೈನಂದಿನ ಹಾಜರಾತಿಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ',
        modInventory: 'ದಾಸ್ತಾನು ಮತ್ತು ವಸ್ತುಗಳು',
        modInventoryDesc: 'ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಕಡಿಮೆ ಸ್ಟಾಕ್ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ',
        designInvoiceTitle: 'ನಿಮ್ಮ ಇನ್‌ವಾಯ್ಸ್ ವಿನ್ಯಾಸಗೊಳಿಸಿ',
        designInvoiceSub: 'ಇನ್‌ವಾಯ್ಸ್ ಬಣ್ಣದ ಥೀಮ್, ಟೇಬಲ್ ವಿನ್ಯಾಸ ಮತ್ತು ಲೋಗೋ ಸ್ಥಾನವನ್ನು ಕಸ್ಟಮೈಸ್ ಮಾಡಿ',
        invoiceColorTheme: 'ಇನ್‌ವಾಯ್ಸ್ ಬಣ್ಣದ ಥೀಮ್',
        invoiceTableLayout: 'ಇನ್‌ವಾಯ್ಸ್ ಟೇಬಲ್ ವಿನ್ಯಾಸ',
        logoAlignment: 'ಇನ್‌ವಾಯ್ಸ್‌ನಲ್ಲಿ ಲೋಗೋ ಜೋಡಣೆ',
        themeModernPurple: 'ಮಾಡರ್ನ್ ಪರ್ಪಲ್',
        themeRoyalBlue: 'ರಾಯಲ್ ಬ್ಲೂ',
        themeSlateGray: 'ಸ್ಲೇಟ್ ಗ್ರೇ',
        themeEnergeticOrange: 'ಎನರ್ಜೆಟಿಕ್ ಆರೆಂಜ್',
        themeClassicGreen: 'ಕ್ಲಾಸಿಕ್ ಗ್ರೀನ್',
        themeRosePink: 'ರೋಸ್ ಪಿಂಕ್',
        themeClassicBW: 'ಕ್ಲಾಸಿಕ್ B&W',
        themeProfessionalBoxed: 'ಪ್ರೊಫೆಷನಲ್ ಬಾಕ್ಸ್ಡ್',
        layoutStandard: 'ಸ್ಟ್ಯಾಂಡರ್ಡ್',
        layoutStandardDesc: 'ಡೀಫಾಲ್ಟ್ ನೋಟ',
        layoutGridBox: 'ಗ್ರಿಡ್ ಬಾಕ್ಸ್',
        layoutGridBoxDesc: 'ಪೂರ್ಣ ಬಾರ್ಡರ್‌ಗಳು',
        layoutMinimal: 'ಮಿನಿಮಲ್',
        layoutMinimalDesc: 'ಸ್ವಚ್ಛ ಗೆರೆಗಳು',
        layoutModern: 'ಮಾಡರ್ನ್',
        layoutModernDesc: 'ಪಟ್ಟೆ ಸಾಲುಗಳು',
        layoutCompact: 'ಕಾಂಪ್ಯಾಕ್ಟ್',
        layoutCompactDesc: 'ಹೆಚ್ಚು ವಸ್ತುಗಳು',
        alignLeft: 'ಎಡ ಬದಿ',
        alignCenter: 'ಮಧ್ಯ ಮೇಲ್ಭಾಗ',
        alignRight: 'ಬಲ ಬದಿ',
        liveDemoPreview: 'ಲೈವ್ ಡೆಮೋ ಪೂರ್ವವೀಕ್ಷಣೆ',
        sampleData: 'ಮಾದರಿ ಡೇಟಾ',
        previewTaxInvoice: 'ತೆರಿಗೆ ಇನ್‌ವಾಯ್ಸ್',
        yourBusinessAddress: 'ನಿಮ್ಮ ವ್ಯಾಪಾರದ ವಿಳಾಸ',
        billTo: 'ಬಿಲ್ ಸ್ವೀಕರಿಸುವವರು:',
        billedTo: 'ಬಿಲ್ ಸ್ವೀಕರಿಸುವವರು',
        customerName: 'ಗ್ರಾಹಕರ ಹೆಸರು',
        invoiceDetails: 'ಇನ್‌ವಾಯ್ಸ್ ವಿವರಗಳು:',
        invoiceTotal: 'ಒಟ್ಟು ಇನ್‌ವಾಯ್ಸ್ ಮೊತ್ತ',
        accountSecuritySub: 'ನಿಮ್ಮ ಸೈನ್-ಇನ್ ಮತ್ತು ಖಾತೆ ಭದ್ರತೆಯನ್ನು ನಿರ್ವಹಿಸಿ',
        expensePinLabel: 'ವೆಚ್ಚ ಅಳಿಸುವ PIN (4 ಅಂಕೆಗಳು)',
        pinIsSetPlaceholder: '**** (PIN ಹೊಂದಿಸಲಾಗಿದೆ)',
        enter4DigitPin: '4 ಅಂಕಿಯ PIN ನಮೂದಿಸಿ',
        pinActiveHint: 'ಪ್ರಸ್ತುತ PIN ಸಕ್ರಿಯವಾಗಿದೆ. ಬದಲಾಯಿಸಲು ಹೊಸ PIN ನಮೂದಿಸಿ, ಅಥವಾ ತೆಗೆದುಹಾಕಲು ಖಾಲಿ ಬಿಟ್ಟು ಉಳಿಸಿ.',
        pinSetupHint: 'ವೆಚ್ಚಗಳನ್ನು ಯಾರು ಅಳಿಸಬಹುದು ಎಂಬುದನ್ನು ನಿರ್ಬಂಧಿಸಲು 4 ಅಂಕಿಯ PIN ಹೊಂದಿಸಿ.',
    },
    ml: {
        settings: 'ബിസിനസ്സ് ക്രമീകരണങ്ങൾ',
        manageProfile: 'നിങ്ങളുടെ ബിസിനസ്സ് പ്രൊഫൈൽ, നികുതി ക്രമീകരണങ്ങൾ, ഇൻവോയ്സ് മുൻഗണനകൾ എന്നിവ നിയന്ത്രിക്കുക',
        businessProfile: 'ബിസിനസ്സ് പ്രൊഫൈൽ',
        taxSettings: 'നികുതി ക്രമീകരണങ്ങൾ',
        ewayBillApi: 'ഇ-വേ ബിൽ API',
        bankDetails: 'ബാങ്ക് അക്കൗണ്ട് വിവരങ്ങൾ',
        payments: 'പേയ്‌മെന്റുകൾ',
        whatsapp: 'വാട്ട്‌സ്ആപ്പ്',
        branding: 'ബ്രാൻഡിംഗ്',
        signatory: 'ഒപ്പിടുന്നയാൾ',
        termsAndConditions: 'നിബന്ധനകളും വ്യവസ്ഥകളും',
        featuresAndModules: 'ഫീച്ചറുകളും മൊഡ്യൂളുകളും',
        invoiceDesign: 'ഇൻവോയ്സ് ഡിസൈൻ',
        preferences: 'മുൻഗണനകൾ',
        accountSecurity: 'അക്കൗണ്ട് സുരക്ഷ',
        saveAllSettings: 'എല്ലാ ക്രമീകരണങ്ങളും സംരക്ഷിക്കുക',
        selectDisplayLanguage: 'നിങ്ങളുടെ ഡാഷ്‌ബോർഡിന്റെ ഭാഷ തിരഞ്ഞെടുക്കുക',
        language: 'ഭാഷ',
        optional: 'ഓപ്ഷണൽ',
        gstin: 'GSTIN',
        bankName: 'ബാങ്ക് പേര്',
        accountHolder: 'അക്കൗണ്ട് ഉടമയുടെ പേര്',
        accountNo: 'അക്കൗണ്ട് നമ്പർ',
        ifscCode: 'IFSC കോഡ്',
        navProfile: 'പ്രൊഫൈൽ',
        navTax: 'നികുതി',
        navBank: 'ബാങ്ക്',
        navPayments: 'പേയ്‌മെന്റ്',
        navWhatsapp: 'വാട്ട്‌സ്ആപ്പ്',
        navBranding: 'ബ്രാൻഡിംഗ്',
        navSignatory: 'ഒപ്പ്',
        navTerms: 'നിബന്ധനകൾ',
        navModules: 'മൊഡ്യൂളുകൾ',
        navDesign: 'ഡിസൈൻ',
        navPrefs: 'ഭാഷ',
        navSecurity: 'സുരക്ഷ',
        profile80Complete: 'പ്രൊഫൈൽ 80% പൂർത്തിയായി',
        profile100Complete: 'പ്രൊഫൈൽ 100% പൂർത്തിയായി',
        profileIncompleteHint: 'നിങ്ങളുടെ ഇൻവോയ്സുകൾ 100% പ്രൊഫഷണലാക്കാൻ ഒപ്പും ലോഗോയും ചേർക്കുക',
        profileCompleteHint: 'നിങ്ങളുടെ ബിസിനസ്സ് പ്രൊഫൈൽ പൂർണ്ണമായും തയ്യാറാണ്!',
        businessProfileSub: 'നിങ്ങളുടെ ബിസിനസ്സിനെക്കുറിച്ചുള്ള അടിസ്ഥാന വിവരങ്ങൾ',
        businessName: 'ബിസിനസ്സിന്റെ പേര്',
        businessNamePlaceholder: 'ഉദാ. Acme Enterprises',
        mobileNumber: 'മൊബൈൽ നമ്പർ',
        emailAddress: 'ഇമെയിൽ വിലാസം',
        emailPlaceholder: 'ഇമെയിൽ ഐഡി',
        businessAddress: 'ബിസിനസ്സ് വിലാസം',
        businessAddressPlaceholder: 'കെട്ടിടം, തെരുവ്, പ്രദേശം, അടയാളം',
        city: 'നഗരം',
        state: 'സംസ്ഥാനം',
        selectState: 'സംസ്ഥാനം തിരഞ്ഞെടുക്കുക',
        stateRajasthan: 'രാജസ്ഥാൻ',
        stateMaharashtra: 'മഹാരാഷ്ട്ര',
        stateGujarat: 'ഗുജറാത്ത്',
        stateMadhyaPradesh: 'മധ്യപ്രദേശ്',
        stateUttarPradesh: 'ഉത്തർപ്രദേശ്',
        stateDelhi: 'ഡൽഹി',
        stateKarnataka: 'കർണാടക',
        stateTamilNadu: 'തമിഴ്‌നാട്',
        statePunjab: 'പഞ്ചാബ്',
        stateWestBengal: 'പശ്ചിമ ബംഗാൾ',
        taxStateHint: '⚠ സംസ്ഥാനത്തിന്റെ അടിസ്ഥാനത്തിൽ നികുതി (CGST+SGST അല്ലെങ്കിൽ IGST) സ്വയമേവ നിർണ്ണയിക്കപ്പെടുന്നു',
        taxSettingsSub: 'ഇൻവോയ്സുകളിൽ ബാധകമായ GST ക്രമീകരണം',
        haveGstin: 'എനിക്ക് GSTIN നമ്പർ ഉണ്ട്',
        haveGstinSub: 'ഓഫ് ചെയ്യുമ്പോൾ, GST ഇല്ലാത്ത ഇൻവോയ്സുകൾ നിർമ്മിക്കപ്പെടും',
        checking: 'പരിശോധിക്കുന്നു...',
        invalidGst: 'അസാധുവായ GST',
        verified: 'പരിശോധിച്ചുറപ്പിച്ചു',
        gstinHint: '15 അക്ക GSTIN: സംസ്ഥാന കോഡ് (2) + PAN (10) + സ്ഥാപനം (1) + Z + ചെക്ക്സം (1)',
        ewayNicTitle: 'ഇ-വേ ബിൽ NIC വിവരങ്ങൾ',
        ewayNicSub: 'ആപ്പിൽ നിന്ന് നേരിട്ട് ഇ-വേ ബില്ലുകൾ ഓട്ടോ-ജനറേറ്റ് ചെയ്യാൻ ഉപയോഗിക്കുന്നു',
        nicUsername: 'NIC ഇ-വേ ബിൽ യൂസർനെയിം',
        nicUsernamePlaceholder: 'ഉദാ. AB123456',
        nicPassword: 'NIC ഇ-വേ ബിൽ പാസ്‌വേഡ്',
        nicHint: 'ഇവ സർക്കാർ ഇ-വേ ബിൽ പോർട്ടലിൽ നിന്നുള്ള നിങ്ങളുടെ GSP വിവരങ്ങളാണ് (നിങ്ങളുടെ സാധാരണ ലോഗിൻ പാസ്‌വേഡ് അല്ല). ഇവ സുരക്ഷിതമായി സൂക്ഷിക്കുകയും API-യ്ക്കായി മാത്രം ഉപയോഗിക്കുകയും ചെയ്യുന്നു.',
        bankDetailsSub: 'ഇൻവോയ്സിന്റെ ചുവടെ പ്രിന്റ് ചെയ്യുന്ന പേയ്‌മെന്റ് വിവരങ്ങൾ',
        bankNamePlaceholder: 'ഉദാ. HDFC Bank, SBI',
        upiPaymentsTitle: 'UPI & ഓൺലൈൻ പേയ്‌മെന്റുകൾ',
        upiPaymentsSub: 'വേഗത്തിലുള്ള പേയ്‌മെന്റിനായി ഇൻവോയ്സുകളിൽ QR കോഡ് സ്വയമേവ നിർമ്മിക്കപ്പെടുന്നു',
        upiIdLabel: 'UPI ഐഡി (VPA)',
        upiIdHint: 'ഉപഭോക്താക്കൾക്ക് നിങ്ങളുടെ ബില്ലുകളിലെ ഡൈനാമിക് QR കോഡ് സ്കാൻ ചെയ്ത് നേരിട്ട് ഈ UPI ഐഡിയിലേക്ക് പണമടയ്ക്കാം',
        waAutomationTitle: 'വാട്ട്‌സ്ആപ്പ് ഓട്ടോമേഷൻ & റിമൈൻഡറുകൾ',
        autoReminderSub: 'ഉപഭോക്താക്കൾക്ക് ഓട്ടോമാറ്റിക് പേയ്‌മെന്റ് റിമൈൻഡറുകൾ അയയ്ക്കുക — 100% സൗജന്യം!',
        autoReminderOn: '🔔 ഓട്ടോ പേയ്‌മെന്റ് റിമൈൻഡർ ഓണാക്കുക',
        autoReminderDesc: 'ബാക്കിയുള്ള ഉപഭോക്താക്കൾക്ക് നിങ്ങളുടെ പേരിൽ BillGST സപ്പോർട്ട് ബോട്ട് (+7498571873) വഴി സ്വയമേവ റിമൈൻഡറുകൾ ലഭിക്കും.',
        autoReminderPreviewTitle: '📱 നിങ്ങളുടെ ഉപഭോക്താക്കൾക്ക് സന്ദേശം ഇങ്ങനെ കാണപ്പെടും',
        yourBusinessName: 'നിങ്ങളുടെ ബിസിനസ്സിന്റെ പേര്',
        sentAutoViaBillGST: '- BillGST ആപ്പ് വഴി സ്വയമേവ അയച്ചത്',
        reminderDaysLabel: '📅 എത്ര ദിവസത്തിന് ശേഷം റിമൈൻഡർ അയയ്ക്കണം?',
        days1: '1 ദിവസത്തിന് ശേഷം',
        days2: '2 ദിവസത്തിന് ശേഷം',
        days3: '3 ദിവസത്തിന് ശേഷം',
        days5: '5 ദിവസത്തിന് ശേഷം',
        days7: '7 ദിവസത്തിന് ശേഷം (1 ആഴ്ച)',
        days14: '14 ദിവസത്തിന് ശേഷം',
        days30: '30 ദിവസത്തിന് ശേഷം',
        reminderDaysHint: 'ഇൻവോയ്സ് ഉണ്ടാക്കിയതിന് ശേഷം ഇത്രയും ദിവസം ബാക്കിയുണ്ടെങ്കിൽ റിമൈൻഡർ അയയ്ക്കുക',
        reminderTimeLabel: '⏰ ഏത് സമയത്ത് അയയ്ക്കണം?',
        reminderTimeHint: 'ഈ സമയത്ത് റിമൈൻഡറുകൾ സ്വയമേവ അയയ്ക്കും',
        reminderSuccessMsg1: '✅ എല്ലാം സജ്ജമായി! ക്രമീകരണങ്ങൾ സംരക്ഷിക്കുക — നാളെ മുതൽ നിങ്ങളുടെ പേരിൽ ബാക്കിയുള്ള ഉപഭോക്താക്കൾക്ക് ദിവസവും ഈ സമയത്ത് ഓട്ടോമാറ്റിക് റിമൈൻഡറുകൾ അയയ്ക്കും:',
        reminderSuccessMsg2: '',
        waPreviewDear: 'പ്രിയ,',
        waPreviewCustomerName: '[ഉപഭോക്താവിന്റെ പേര്]',
        waPreviewPaymentOf: 'നിങ്ങളുടെ പേയ്‌മെന്റ്',
        waPreviewPendingWith: 'ഇവിടെ ബാക്കിയുണ്ട്:',
        waPreviewIgnore: 'നിങ്ങൾ ഇതിനകം പണമടച്ചിട്ടുണ്ടെങ്കിൽ, ദയവായി ഈ സന്ദേശം അവഗണിക്കുക.',
        waPreviewThankYou: 'നന്ദി',
        personalWaTitle: 'വ്യക്തിഗത വാട്ട്‌സ്ആപ്പ് കണക്ഷൻ (PDF ഇൻവോയ്സുകൾക്കും ബോട്ട് റിമൈൻഡറുകൾക്കും)',
        personalWaSub: 'നിങ്ങളുടെ സ്വന്തം നമ്പറിൽ നിന്ന് നേരിട്ട് PDF-കൾ അയയ്ക്കാൻ വാട്ട്‌സ്ആപ്പ് "Linked Devices" വഴി താഴെയുള്ള QR കോഡ് സ്കാൻ ചെയ്യുക.',
        waStarting: 'ബോട്ട് എഞ്ചിൻ ആരംഭിക്കുന്നു...',
        waConnectBtn: 'നിങ്ങളുടെ വാട്ട്‌സ്ആപ്പ് കണക്ട് ചെയ്യുക',
        waGeneratingQr: '⏳ QR നിർമ്മിക്കുന്നു...',
        waScanHint: 'വാട്ട്‌സ്ആപ്പ് Linked Devices വഴി സ്കാൻ ചെയ്യുക',
        waConnectedActive: 'വാട്ട്‌സ്ആപ്പ് കണക്ട് ചെയ്ത് സജീവമാണ്',
        waDisconnecting: 'വിച്ഛേദിക്കുന്നു...',
        waDisconnectBtn: 'വാട്ട്‌സ്ആപ്പ് വിച്ഛേദിക്കുക',
        waConnectedToast: 'വാട്ട്‌സ്ആപ്പ് വിജയകരമായി കണക്ട് ചെയ്തു! 🎉',
        waGeneratingQrToast: 'വാട്ട്‌സ്ആപ്പ് QR നിർമ്മിക്കുന്നു... ദയവായി 5-10 സെക്കൻഡ് കാത്തിരിക്കുക ⏳',
        waStartFailedToast: 'വാട്ട്‌സ്ആപ്പ് കണക്ഷൻ ആരംഭിക്കാനായില്ല',
        waDisconnectConfirm: 'നിങ്ങൾക്ക് വാട്ട്‌സ്ആപ്പ് വിച്ഛേദിക്കണോ?',
        waDisconnectedToast: 'വാട്ട്‌സ്ആപ്പ് വിച്ഛേദിച്ചു',
        waDisconnectFailedToast: 'വിച്ഛേദിക്കാനായില്ല',
        savingSettings: 'നിങ്ങളുടെ ക്രമീകരണങ്ങൾ സംരക്ഷിക്കുന്നു...',
        settingsSaved: 'ക്രമീകരണങ്ങൾ വിജയകരമായി സംരക്ഷിച്ചു! ✅',
        settingsSaveError: 'ക്രമീകരണങ്ങൾ സംരക്ഷിക്കാനായില്ല',
        logoUploaded: 'ലോഗോ അപ്‌ലോഡ് ചെയ്തു!',
        signatureUploaded: 'ഒപ്പ് അപ്‌ലോഡ് ചെയ്തു!',
        uploadFailed: 'അപ്‌ലോഡ് പരാജയപ്പെട്ടു!',
        registeredEntity: 'രജിസ്റ്റർ ചെയ്ത സ്ഥാപനം',
        brandingSignatureTitle: 'ബ്രാൻഡിംഗ് & ഒപ്പ്',
        brandingSignatureSub: 'ഇൻവോയ്സുകളിൽ പ്രിന്റ് ചെയ്യുന്ന നിങ്ങളുടെ ലോഗോയും അംഗീകൃത ഒപ്പും',
        businessLogo: 'ബിസിനസ്സ് ലോഗോ',
        uploadLogo: 'ലോഗോ അപ്‌ലോഡ് ചെയ്യുക',
        logoHint: 'ചതുരാകൃതിയിലുള്ള PNG/JPG പരമാവധി 2MB',
        authorizedSignature: 'അംഗീകൃത ഒപ്പ്',
        signatoryNamePlaceholder: 'ഒപ്പിടുന്നയാളുടെ പേര് (ഉദാ. അരുൺ)',
        drawSignature: 'ഒപ്പ് വരയ്ക്കുക',
        draw: 'വരയ്ക്കുക',
        upload: 'അപ്‌ലോഡ്',
        defaultTermsTitle: 'സ്ഥിര നിബന്ധനകളും വ്യവസ്ഥകളും',
        defaultTermsSub: 'എല്ലാ പുതിയ ഇൻവോയ്സിലും സ്വയമേവ പ്രിന്റ് ചെയ്യും',
        termsLabel: 'നിബന്ധനകൾ',
        termsOpt: 'എല്ലാ പുതിയ ഇൻവോയ്സിലും ദൃശ്യമാകും',
        termsPlaceholderSample: '1. ഒരിക്കൽ വിറ്റ സാധനങ്ങൾ തിരിച്ചെടുക്കുന്നതല്ല.',
        termsHint: 'ഈ നിബന്ധനകൾ എല്ലാ പുതിയ ബില്ലുകളിലും കൊട്ടേഷനുകളിലും സ്വയമേവ ദൃശ്യമാകും',
        closeUp: 'അടയ്ക്കുക ▲',
        openDown: 'തുറക്കുക ▼',
        modulesSub: 'നിങ്ങളുടെ ബിസിനസ്സ് ആവശ്യങ്ങൾക്കനുസരിച്ച് ഡാഷ്‌ബോർഡ് മൊഡ്യൂളുകൾ ഓൺ അല്ലെങ്കിൽ ഓഫ് ചെയ്യുക',
        modInvoicing: 'ഇൻവോയ്സിംഗും വിൽപ്പനയും',
        modInvoicingDesc: 'ടാക്സ് ഇൻവോയ്സുകൾ, കൊട്ടേഷനുകൾ തയ്യാറാക്കി ഉപഭോക്താക്കളെ നിയന്ത്രിക്കുക',
        modAccounting: 'അക്കൗണ്ടിംഗും ചെലവുകളും',
        modAccountingDesc: 'ദൈനംദിന ചെലവുകളും സാമ്പത്തിക റിപ്പോർട്ടുകളും ട്രാക്ക് ചെയ്യുക',
        modStaff: 'സ്റ്റാഫും ഹാജരും',
        modStaffDesc: 'ജീവനക്കാരെ നിയന്ത്രിക്കുകയും ദൈനംദിന ഹാജർ ട്രാക്ക് ചെയ്യുകയും ചെയ്യുക',
        modInventory: 'ഇൻവെന്ററിയും ഇനങ്ങളും',
        modInventoryDesc: 'ഉൽപ്പന്നങ്ങളും ലോ സ്റ്റോക്ക് അലേർട്ടുകളും ട്രാക്ക് ചെയ്യുക',
        designInvoiceTitle: 'നിങ്ങളുടെ ഇൻവോയ്സ് ഡിസൈൻ ചെയ്യുക',
        designInvoiceSub: 'ഇൻവോയ്സ് കളർ തീം, ടേബിൾ ലേഔട്ട്, ലോഗോ സ്ഥാനം എന്നിവ ഇഷ്ടാനുസൃതമാക്കുക',
        invoiceColorTheme: 'ഇൻവോയ്സ് കളർ തീം',
        invoiceTableLayout: 'ഇൻവോയ്സ് ടേബിൾ ലേഔട്ട്',
        logoAlignment: 'ഇൻവോയ്സിലെ ലോഗോ സ്ഥാനം',
        themeModernPurple: 'മോഡേൺ പർപ്പിൾ',
        themeRoyalBlue: 'റോയൽ ബ്ലൂ',
        themeSlateGray: 'സ്ലേറ്റ് ഗ്രേ',
        themeEnergeticOrange: 'എനർജറ്റിക് ഓറഞ്ച്',
        themeClassicGreen: 'ക്ലാസിക് ഗ്രീൻ',
        themeRosePink: 'റോസ് പിങ്ക്',
        themeClassicBW: 'ക്ലാസിക് B&W',
        themeProfessionalBoxed: 'പ്രൊഫഷണൽ ബോക്സ്ഡ്',
        layoutStandard: 'സ്റ്റാൻഡേർഡ്',
        layoutStandardDesc: 'സാധാരണ രൂപം',
        layoutGridBox: 'ഗ്രിഡ് ബോക്സ്',
        layoutGridBoxDesc: 'പൂർണ്ണ ബോർഡറുകൾ',
        layoutMinimal: 'മിനിമൽ',
        layoutMinimalDesc: 'വൃത്തിയുള്ള വരകൾ',
        layoutModern: 'മോഡേൺ',
        layoutModernDesc: 'വരകളുള്ള വരികൾ',
        layoutCompact: 'കോംപാക്റ്റ്',
        layoutCompactDesc: 'കൂടുതൽ ഇനങ്ങൾ',
        alignLeft: 'ഇടത് വശം',
        alignCenter: 'മധ്യത്തിൽ മുകളിൽ',
        alignRight: 'വലത് വശം',
        liveDemoPreview: 'ലൈവ് ഡെമോ പ്രിവ്യൂ',
        sampleData: 'മാതൃകാ ഡാറ്റ',
        previewTaxInvoice: 'ടാക്സ് ഇൻവോയ്സ്',
        yourBusinessAddress: 'നിങ്ങളുടെ ബിസിനസ്സ് വിലാസം',
        billTo: 'ബിൽ സ്വീകരിക്കുന്നയാൾ:',
        billedTo: 'ബിൽ സ്വീകരിക്കുന്നയാൾ',
        customerName: 'ഉപഭോക്താവിന്റെ പേര്',
        invoiceDetails: 'ഇൻവോയ്സ് വിവരങ്ങൾ:',
        invoiceTotal: 'ആകെ ഇൻവോയ്സ് തുക',
        accountSecuritySub: 'നിങ്ങളുടെ സൈൻ-ഇന്നും അക്കൗണ്ട് സുരക്ഷയും നിയന്ത്രിക്കുക',
        expensePinLabel: 'ചെലവ് നീക്കം ചെയ്യാനുള്ള PIN (4 അക്കങ്ങൾ)',
        pinIsSetPlaceholder: '**** (PIN സെറ്റ് ചെയ്തിട്ടുണ്ട്)',
        enter4DigitPin: '4 അക്ക PIN നൽകുക',
        pinActiveHint: 'നിലവിൽ ഒരു PIN സജീവമാണ്. മാറ്റാൻ പുതിയ PIN നൽകുക, അല്ലെങ്കിൽ നീക്കം ചെയ്യാൻ ഒഴിച്ചിട്ട് സംരക്ഷിക്കുക.',
        pinSetupHint: 'ചെലവുകൾ ആർക്കൊക്കെ നീക്കം ചെയ്യാമെന്ന് നിയന്ത്രിക്കാൻ 4 അക്ക PIN സജ്ജമാക്കുക.',
    },
    pa: {
        settings: 'ਕਾਰੋਬਾਰੀ ਸੈਟਿੰਗਾਂ',
        manageProfile: 'ਆਪਣੇ ਕਾਰੋਬਾਰ ਦੀ ਪ੍ਰੋਫਾਈਲ, ਟੈਕਸ ਸੈਟਿੰਗਾਂ ਅਤੇ ਇਨਵੌਇਸ ਤਰਜੀਹਾਂ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰੋ',
        businessProfile: 'ਕਾਰੋਬਾਰੀ ਪ੍ਰੋਫਾਈਲ',
        taxSettings: 'ਟੈਕਸ ਸੈਟਿੰਗਾਂ',
        ewayBillApi: 'ਈ-ਵੇਅ ਬਿੱਲ API',
        bankDetails: 'ਬੈਂਕ ਖਾਤੇ ਦੇ ਵੇਰਵੇ',
        payments: 'ਭੁਗਤਾਨ',
        whatsapp: 'ਵਟਸਐਪ',
        branding: 'ਬ੍ਰਾਂਡਿੰਗ',
        signatory: 'ਦਸਤਖਤਕਰਤਾ',
        termsAndConditions: 'ਨਿਯਮ ਅਤੇ ਸ਼ਰਤਾਂ',
        featuresAndModules: 'ਫੀਚਰ ਅਤੇ ਮੋਡੀਊਲ',
        invoiceDesign: 'ਇਨਵੌਇਸ ਡਿਜ਼ਾਈਨ',
        preferences: 'ਤਰਜੀਹਾਂ',
        accountSecurity: 'ਖਾਤਾ ਸੁਰੱਖਿਆ',
        saveAllSettings: 'ਸਾਰੀਆਂ ਸੈਟਿੰਗਾਂ ਸੇਵ ਕਰੋ',
        selectDisplayLanguage: 'ਆਪਣੇ ਡੈਸ਼ਬੋਰਡ ਲਈ ਭਾਸ਼ਾ ਚੁਣੋ',
        language: 'ਭਾਸ਼ਾ',
        optional: 'ਵਿਕਲਪਿਕ',
        gstin: 'GSTIN',
        bankName: 'ਬੈਂਕ ਦਾ ਨਾਮ',
        accountHolder: 'ਖਾਤਾ ਧਾਰਕ ਦਾ ਨਾਮ',
        accountNo: 'ਖਾਤਾ ਨੰਬਰ',
        ifscCode: 'IFSC ਕੋਡ',
        navProfile: 'ਪ੍ਰੋਫਾਈਲ',
        navTax: 'ਟੈਕਸ',
        navBank: 'ਬੈਂਕ',
        navPayments: 'ਭੁਗਤਾਨ',
        navWhatsapp: 'ਵਟਸਐਪ',
        navBranding: 'ਬ੍ਰਾਂਡਿੰਗ',
        navSignatory: 'ਦਸਤਖਤ',
        navTerms: 'ਸ਼ਰਤਾਂ',
        navModules: 'ਮੋਡੀਊਲ',
        navDesign: 'ਡਿਜ਼ਾਈਨ',
        navPrefs: 'ਭਾਸ਼ਾ',
        navSecurity: 'ਸੁਰੱਖਿਆ',
        profile80Complete: 'ਪ੍ਰੋਫਾਈਲ 80% ਪੂਰੀ',
        profile100Complete: 'ਪ੍ਰੋਫਾਈਲ 100% ਪੂਰੀ',
        profileIncompleteHint: 'ਆਪਣੇ ਇਨਵੌਇਸ ਨੂੰ 100% ਪੇਸ਼ੇਵਰ ਬਣਾਉਣ ਲਈ ਦਸਤਖਤ ਅਤੇ ਲੋਗੋ ਸ਼ਾਮਲ ਕਰੋ',
        profileCompleteHint: 'ਤੁਹਾਡੀ ਕਾਰੋਬਾਰੀ ਪ੍ਰੋਫਾਈਲ ਪੂਰੀ ਤਰ੍ਹਾਂ ਤਿਆਰ ਹੈ!',
        businessProfileSub: 'ਤੁਹਾਡੇ ਕਾਰੋਬਾਰ ਬਾਰੇ ਮੁੱਢਲੇ ਵੇਰਵੇ',
        businessName: 'ਕਾਰੋਬਾਰ ਦਾ ਨਾਮ',
        businessNamePlaceholder: 'ਜਿਵੇਂ: Acme Enterprises',
        mobileNumber: 'ਮੋਬਾਈਲ ਨੰਬਰ',
        emailAddress: 'ਈਮੇਲ ਪਤਾ',
        emailPlaceholder: 'ਈਮੇਲ ਆਈਡੀ',
        businessAddress: 'ਕਾਰੋਬਾਰ ਦਾ ਪਤਾ',
        businessAddressPlaceholder: 'ਇਮਾਰਤ, ਗਲੀ, ਇਲਾਕਾ, ਲੈਂਡਮਾਰਕ',
        city: 'ਸ਼ਹਿਰ',
        state: 'ਰਾਜ',
        selectState: 'ਰਾਜ ਚੁਣੋ',
        stateRajasthan: 'ਰਾਜਸਥਾਨ',
        stateMaharashtra: 'ਮਹਾਰਾਸ਼ਟਰ',
        stateGujarat: 'ਗੁਜਰਾਤ',
        stateMadhyaPradesh: 'ਮੱਧ ਪ੍ਰਦੇਸ਼',
        stateUttarPradesh: 'ਉੱਤਰ ਪ੍ਰਦੇਸ਼',
        stateDelhi: 'ਦਿੱਲੀ',
        stateKarnataka: 'ਕਰਨਾਟਕ',
        stateTamilNadu: 'ਤਾਮਿਲਨਾਡੂ',
        statePunjab: 'ਪੰਜਾਬ',
        stateWestBengal: 'ਪੱਛਮੀ ਬੰਗਾਲ',
        taxStateHint: '⚠ ਰਾਜ ਦੇ ਆਧਾਰ \'ਤੇ ਟੈਕਸ (CGST+SGST ਜਾਂ IGST) ਆਪਣੇ ਆਪ ਤੈਅ ਹੁੰਦਾ ਹੈ',
        taxSettingsSub: 'ਇਨਵੌਇਸਾਂ \'ਤੇ ਲਾਗੂ GST ਸੰਰਚਨਾ',
        haveGstin: 'ਮੇਰੇ ਕੋਲ GSTIN ਨੰਬਰ ਹੈ',
        haveGstinSub: 'ਬੰਦ ਹੋਣ \'ਤੇ ਬਿਨਾਂ GST ਵਾਲੇ ਇਨਵੌਇਸ ਬਣਨਗੇ',
        checking: 'ਜਾਂਚ ਜਾਰੀ...',
        invalidGst: 'ਅਵੈਧ GST',
        verified: 'ਪ੍ਰਮਾਣਿਤ',
        gstinHint: '15 ਅੰਕਾਂ ਦਾ GSTIN: ਰਾਜ ਕੋਡ (2) + PAN (10) + ਇਕਾਈ (1) + Z + ਚੈਕਸਮ (1)',
        ewayNicTitle: 'ਈ-ਵੇਅ ਬਿੱਲ NIC ਵੇਰਵੇ',
        ewayNicSub: 'ਐਪ ਤੋਂ ਸਿੱਧਾ ਈ-ਵੇਅ ਬਿੱਲ ਆਟੋ-ਜਨਰੇਟ ਕਰਨ ਲਈ ਵਰਤਿਆ ਜਾਂਦਾ ਹੈ',
        nicUsername: 'NIC ਈ-ਵੇਅ ਬਿੱਲ ਯੂਜ਼ਰਨੇਮ',
        nicUsernamePlaceholder: 'ਜਿਵੇਂ: AB123456',
        nicPassword: 'NIC ਈ-ਵੇਅ ਬਿੱਲ ਪਾਸਵਰਡ',
        nicHint: 'ਇਹ ਸਰਕਾਰੀ ਈ-ਵੇਅ ਬਿੱਲ ਪੋਰਟਲ ਤੋਂ ਤੁਹਾਡੇ GSP ਵੇਰਵੇ ਹਨ (ਤੁਹਾਡਾ ਆਮ ਲੌਗਇਨ ਪਾਸਵਰਡ ਨਹੀਂ)। ਇਹ ਸੁਰੱਖਿਅਤ ਰੱਖੇ ਜਾਂਦੇ ਹਨ ਅਤੇ ਸਿਰਫ਼ API ਲਈ ਵਰਤੇ ਜਾਂਦੇ ਹਨ।',
        bankDetailsSub: 'ਇਨਵੌਇਸ ਦੇ ਹੇਠਾਂ ਪ੍ਰਿੰਟ ਹੋਣ ਵਾਲੀ ਭੁਗਤਾਨ ਜਾਣਕਾਰੀ',
        bankNamePlaceholder: 'ਜਿਵੇਂ: HDFC Bank, SBI',
        upiPaymentsTitle: 'UPI ਅਤੇ ਆਨਲਾਈਨ ਭੁਗਤਾਨ',
        upiPaymentsSub: 'ਤੁਰੰਤ ਭੁਗਤਾਨ ਲਈ ਇਨਵੌਇਸਾਂ \'ਤੇ QR ਕੋਡ ਆਪਣੇ ਆਪ ਬਣਦਾ ਹੈ',
        upiIdLabel: 'UPI ਆਈਡੀ (VPA)',
        upiIdHint: 'ਗਾਹਕ ਤੁਹਾਡੇ ਬਿੱਲਾਂ \'ਤੇ ਡਾਇਨੈਮਿਕ QR ਕੋਡ ਸਕੈਨ ਕਰਕੇ ਸਿੱਧਾ ਇਸ UPI ਆਈਡੀ \'ਤੇ ਭੁਗਤਾਨ ਕਰ ਸਕਦੇ ਹਨ',
        waAutomationTitle: 'ਵਟਸਐਪ ਆਟੋਮੇਸ਼ਨ ਅਤੇ ਰਿਮਾਈਂਡਰ',
        autoReminderSub: 'ਗਾਹਕਾਂ ਨੂੰ ਆਪਣੇ ਆਪ ਭੁਗਤਾਨ ਰਿਮਾਈਂਡਰ ਭੇਜੋ — 100% ਮੁਫ਼ਤ!',
        autoReminderOn: '🔔 ਆਟੋ ਭੁਗਤਾਨ ਰਿਮਾਈਂਡਰ ਚਾਲੂ ਕਰੋ',
        autoReminderDesc: 'ਬਕਾਇਆ ਗਾਹਕਾਂ ਨੂੰ ਤੁਹਾਡੀ ਤਰਫ਼ੋਂ BillGST ਸਪੋਰਟ ਬੋਟ (+7498571873) ਰਾਹੀਂ ਆਪਣੇ ਆਪ ਰਿਮਾਈਂਡਰ ਮਿਲਣਗੇ।',
        autoReminderPreviewTitle: '📱 ਤੁਹਾਡੇ ਗਾਹਕਾਂ ਨੂੰ ਸੁਨੇਹਾ ਇਸ ਤਰ੍ਹਾਂ ਦਿਖੇਗਾ',
        yourBusinessName: 'ਤੁਹਾਡੇ ਕਾਰੋਬਾਰ ਦਾ ਨਾਮ',
        sentAutoViaBillGST: '- BillGST ਐਪ ਰਾਹੀਂ ਆਪਣੇ ਆਪ ਭੇਜਿਆ ਗਿਆ',
        reminderDaysLabel: '📅 ਕਿੰਨੇ ਦਿਨਾਂ ਬਾਅਦ ਰਿਮਾਈਂਡਰ ਭੇਜਣਾ ਹੈ?',
        days1: '1 ਦਿਨ ਬਾਅਦ',
        days2: '2 ਦਿਨਾਂ ਬਾਅਦ',
        days3: '3 ਦਿਨਾਂ ਬਾਅਦ',
        days5: '5 ਦਿਨਾਂ ਬਾਅਦ',
        days7: '7 ਦਿਨਾਂ ਬਾਅਦ (1 ਹਫ਼ਤਾ)',
        days14: '14 ਦਿਨਾਂ ਬਾਅਦ',
        days30: '30 ਦਿਨਾਂ ਬਾਅਦ',
        reminderDaysHint: 'ਜੇ ਇਨਵੌਇਸ ਬਣਨ ਤੋਂ ਇੰਨੇ ਦਿਨਾਂ ਬਾਅਦ ਵੀ ਬਕਾਇਆ ਹੈ ਤਾਂ ਰਿਮਾਈਂਡਰ ਭੇਜੋ',
        reminderTimeLabel: '⏰ ਕਿਸ ਸਮੇਂ ਭੇਜਣਾ ਚਾਹੀਦਾ ਹੈ?',
        reminderTimeHint: 'ਇਸ ਸਮੇਂ ਰਿਮਾਈਂਡਰ ਆਪਣੇ ਆਪ ਭੇਜੇ ਜਾਣਗੇ',
        reminderSuccessMsg1: '✅ ਸਭ ਸੈੱਟ ਹੈ! ਸੈਟਿੰਗਾਂ ਸੇਵ ਕਰੋ — ਕੱਲ੍ਹ ਤੋਂ ਤੁਹਾਡੀ ਤਰਫ਼ੋਂ ਬਕਾਇਆ ਗਾਹਕਾਂ ਨੂੰ ਰੋਜ਼ਾਨਾ ਇਸ ਸਮੇਂ ਆਪਣੇ ਆਪ ਰਿਮਾਈਂਡਰ ਭੇਜੇ ਜਾਣਗੇ:',
        reminderSuccessMsg2: '',
        waPreviewDear: 'ਪਿਆਰੇ,',
        waPreviewCustomerName: '[ਗਾਹਕ ਦਾ ਨਾਮ]',
        waPreviewPaymentOf: 'ਤੁਹਾਡਾ ਭੁਗਤਾਨ',
        waPreviewPendingWith: 'ਇੱਥੇ ਬਕਾਇਆ ਹੈ:',
        waPreviewIgnore: 'ਜੇ ਤੁਸੀਂ ਪਹਿਲਾਂ ਹੀ ਭੁਗਤਾਨ ਕਰ ਦਿੱਤਾ ਹੈ, ਤਾਂ ਕਿਰਪਾ ਕਰਕੇ ਇਸ ਸੁਨੇਹੇ ਨੂੰ ਨਜ਼ਰਅੰਦਾਜ਼ ਕਰੋ।',
        waPreviewThankYou: 'ਧੰਨਵਾਦ',
        personalWaTitle: 'ਨਿੱਜੀ ਵਟਸਐਪ ਕਨੈਕਸ਼ਨ (PDF ਇਨਵੌਇਸ ਅਤੇ ਬੋਟ ਰਿਮਾਈਂਡਰ ਲਈ)',
        personalWaSub: 'ਆਪਣੇ ਖੁਦ ਦੇ ਨੰਬਰ ਤੋਂ ਸਿੱਧਾ PDF ਭੇਜਣ ਲਈ ਵਟਸਐਪ "Linked Devices" ਰਾਹੀਂ ਹੇਠਾਂ ਦਿੱਤਾ QR ਕੋਡ ਸਕੈਨ ਕਰੋ।',
        waStarting: 'ਬੋਟ ਇੰਜਣ ਸ਼ੁਰੂ ਹੋ ਰਿਹਾ ਹੈ...',
        waConnectBtn: 'ਆਪਣਾ ਵਟਸਐਪ ਕਨੈਕਟ ਕਰੋ',
        waGeneratingQr: '⏳ QR ਬਣ ਰਿਹਾ ਹੈ...',
        waScanHint: 'ਵਟਸਐਪ Linked Devices ਰਾਹੀਂ ਸਕੈਨ ਕਰੋ',
        waConnectedActive: 'ਵਟਸਐਪ ਕਨੈਕਟ ਅਤੇ ਸਰਗਰਮ ਹੈ',
        waDisconnecting: 'ਡਿਸਕਨੈਕਟ ਹੋ ਰਿਹਾ ਹੈ...',
        waDisconnectBtn: 'ਵਟਸਐਪ ਡਿਸਕਨੈਕਟ ਕਰੋ',
        waConnectedToast: 'ਵਟਸਐਪ ਸਫਲਤਾਪੂਰਵਕ ਕਨੈਕਟ ਹੋ ਗਿਆ! 🎉',
        waGeneratingQrToast: 'ਵਟਸਐਪ QR ਬਣ ਰਿਹਾ ਹੈ... ਕਿਰਪਾ ਕਰਕੇ 5-10 ਸਕਿੰਟ ਉਡੀਕ ਕਰੋ ⏳',
        waStartFailedToast: 'ਵਟਸਐਪ ਕਨੈਕਸ਼ਨ ਸ਼ੁਰੂ ਕਰਨ ਵਿੱਚ ਅਸਫਲ',
        waDisconnectConfirm: 'ਕੀ ਤੁਸੀਂ ਵਟਸਐਪ ਡਿਸਕਨੈਕਟ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋ?',
        waDisconnectedToast: 'ਵਟਸਐਪ ਡਿਸਕਨੈਕਟ ਹੋ ਗਿਆ',
        waDisconnectFailedToast: 'ਡਿਸਕਨੈਕਟ ਕਰਨ ਵਿੱਚ ਅਸਫਲ',
        savingSettings: 'ਤੁਹਾਡੀਆਂ ਸੈਟਿੰਗਾਂ ਸੇਵ ਹੋ ਰਹੀਆਂ ਹਨ...',
        settingsSaved: 'ਸੈਟਿੰਗਾਂ ਸਫਲਤਾਪੂਰਵਕ ਸੇਵ ਹੋ ਗਈਆਂ! ✅',
        settingsSaveError: 'ਸੈਟਿੰਗਾਂ ਸੇਵ ਨਹੀਂ ਹੋ ਸਕੀਆਂ',
        logoUploaded: 'ਲੋਗੋ ਅੱਪਲੋਡ ਹੋ ਗਿਆ!',
        signatureUploaded: 'ਦਸਤਖਤ ਅੱਪਲੋਡ ਹੋ ਗਏ!',
        uploadFailed: 'ਅੱਪਲੋਡ ਅਸਫਲ!',
        registeredEntity: 'ਰਜਿਸਟਰਡ ਇਕਾਈ',
        brandingSignatureTitle: 'ਬ੍ਰਾਂਡਿੰਗ ਅਤੇ ਦਸਤਖਤ',
        brandingSignatureSub: 'ਇਨਵੌਇਸਾਂ \'ਤੇ ਪ੍ਰਿੰਟ ਹੋਣ ਵਾਲਾ ਤੁਹਾਡਾ ਲੋਗੋ ਅਤੇ ਅਧਿਕਾਰਤ ਦਸਤਖਤ',
        businessLogo: 'ਕਾਰੋਬਾਰੀ ਲੋਗੋ',
        uploadLogo: 'ਲੋਗੋ ਅੱਪਲੋਡ ਕਰੋ',
        logoHint: 'ਚੌਰਸ PNG/JPG ਵੱਧ ਤੋਂ ਵੱਧ 2MB',
        authorizedSignature: 'ਅਧਿਕਾਰਤ ਦਸਤਖਤ',
        signatoryNamePlaceholder: 'ਦਸਤਖਤਕਰਤਾ ਦਾ ਨਾਮ (ਜਿਵੇਂ: ਗੁਰਪ੍ਰੀਤ ਸਿੰਘ)',
        drawSignature: 'ਦਸਤਖਤ ਬਣਾਓ',
        draw: 'ਬਣਾਓ',
        upload: 'ਅੱਪਲੋਡ',
        defaultTermsTitle: 'ਡਿਫੌਲਟ ਨਿਯਮ ਅਤੇ ਸ਼ਰਤਾਂ',
        defaultTermsSub: 'ਹਰ ਨਵੇਂ ਇਨਵੌਇਸ \'ਤੇ ਆਪਣੇ ਆਪ ਪ੍ਰਿੰਟ ਹੋਣਗੀਆਂ',
        termsLabel: 'ਸ਼ਰਤਾਂ',
        termsOpt: 'ਹਰ ਨਵੇਂ ਇਨਵੌਇਸ \'ਤੇ ਦਿਖਣਗੀਆਂ',
        termsPlaceholderSample: '1. ਇੱਕ ਵਾਰ ਵੇਚਿਆ ਗਿਆ ਮਾਲ ਵਾਪਸ ਨਹੀਂ ਲਿਆ ਜਾਵੇਗਾ।',
        termsHint: 'ਇਹ ਸ਼ਰਤਾਂ ਸਾਰੇ ਨਵੇਂ ਬਿੱਲਾਂ ਅਤੇ ਕੋਟੇਸ਼ਨਾਂ \'ਤੇ ਆਪਣੇ ਆਪ ਦਿਖਣਗੀਆਂ',
        closeUp: 'ਬੰਦ ਕਰੋ ▲',
        openDown: 'ਖੋਲ੍ਹੋ ▼',
        modulesSub: 'ਆਪਣੇ ਕਾਰੋਬਾਰ ਦੀਆਂ ਲੋੜਾਂ ਅਨੁਸਾਰ ਡੈਸ਼ਬੋਰਡ ਮੋਡੀਊਲ ਚਾਲੂ ਜਾਂ ਬੰਦ ਕਰੋ',
        modInvoicing: 'ਇਨਵੌਇਸਿੰਗ ਅਤੇ ਵਿਕਰੀ',
        modInvoicingDesc: 'ਟੈਕਸ ਇਨਵੌਇਸ, ਕੋਟੇਸ਼ਨ ਬਣਾਓ ਅਤੇ ਗਾਹਕਾਂ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰੋ',
        modAccounting: 'ਅਕਾਊਂਟਿੰਗ ਅਤੇ ਖਰਚੇ',
        modAccountingDesc: 'ਰੋਜ਼ਾਨਾ ਖਰਚੇ ਅਤੇ ਵਿੱਤੀ ਰਿਪੋਰਟਾਂ ਟ੍ਰੈਕ ਕਰੋ',
        modStaff: 'ਸਟਾਫ ਅਤੇ ਹਾਜ਼ਰੀ',
        modStaffDesc: 'ਕਰਮਚਾਰੀਆਂ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰੋ ਅਤੇ ਰੋਜ਼ਾਨਾ ਹਾਜ਼ਰੀ ਟ੍ਰੈਕ ਕਰੋ',
        modInventory: 'ਇਨਵੈਂਟਰੀ ਅਤੇ ਆਈਟਮਾਂ',
        modInventoryDesc: 'ਉਤਪਾਦ ਅਤੇ ਘੱਟ ਸਟਾਕ ਅਲਰਟ ਟ੍ਰੈਕ ਕਰੋ',
        designInvoiceTitle: 'ਆਪਣਾ ਇਨਵੌਇਸ ਡਿਜ਼ਾਈਨ ਕਰੋ',
        designInvoiceSub: 'ਇਨਵੌਇਸ ਦਾ ਰੰਗ ਥੀਮ, ਟੇਬਲ ਲੇਆਉਟ ਅਤੇ ਲੋਗੋ ਦੀ ਸਥਿਤੀ ਬਦਲੋ',
        invoiceColorTheme: 'ਇਨਵੌਇਸ ਰੰਗ ਥੀਮ',
        invoiceTableLayout: 'ਇਨਵੌਇਸ ਟੇਬਲ ਲੇਆਉਟ',
        logoAlignment: 'ਇਨਵੌਇਸ \'ਤੇ ਲੋਗੋ ਦੀ ਸਥਿਤੀ',
        themeModernPurple: 'ਮਾਡਰਨ ਪਰਪਲ',
        themeRoyalBlue: 'ਰਾਇਲ ਬਲੂ',
        themeSlateGray: 'ਸਲੇਟ ਗ੍ਰੇ',
        themeEnergeticOrange: 'ਐਨਰਜੈਟਿਕ ਔਰੇਂਜ',
        themeClassicGreen: 'ਕਲਾਸਿਕ ਗ੍ਰੀਨ',
        themeRosePink: 'ਰੋਜ਼ ਪਿੰਕ',
        themeClassicBW: 'ਕਲਾਸਿਕ B&W',
        themeProfessionalBoxed: 'ਪ੍ਰੋਫੈਸ਼ਨਲ ਬਾਕਸਡ',
        layoutStandard: 'ਸਟੈਂਡਰਡ',
        layoutStandardDesc: 'ਡਿਫੌਲਟ ਦਿੱਖ',
        layoutGridBox: 'ਗ੍ਰਿਡ ਬਾਕਸ',
        layoutGridBoxDesc: 'ਪੂਰੇ ਬਾਰਡਰ',
        layoutMinimal: 'ਮਿਨੀਮਲ',
        layoutMinimalDesc: 'ਸਾਫ਼ ਲਾਈਨਾਂ',
        layoutModern: 'ਮਾਡਰਨ',
        layoutModernDesc: 'ਧਾਰੀਦਾਰ ਕਤਾਰਾਂ',
        layoutCompact: 'ਕੰਪੈਕਟ',
        layoutCompactDesc: 'ਹੋਰ ਆਈਟਮਾਂ',
        alignLeft: 'ਖੱਬਾ ਪਾਸਾ',
        alignCenter: 'ਵਿਚਕਾਰ ਉੱਪਰ',
        alignRight: 'ਸੱਜਾ ਪਾਸਾ',
        liveDemoPreview: 'ਲਾਈਵ ਡੈਮੋ ਝਲਕ',
        sampleData: 'ਨਮੂਨਾ ਡੇਟਾ',
        previewTaxInvoice: 'ਟੈਕਸ ਇਨਵੌਇਸ',
        yourBusinessAddress: 'ਤੁਹਾਡੇ ਕਾਰੋਬਾਰ ਦਾ ਪਤਾ',
        billTo: 'ਬਿੱਲ ਪ੍ਰਾਪਤਕਰਤਾ:',
        billedTo: 'ਬਿੱਲ ਪ੍ਰਾਪਤਕਰਤਾ',
        customerName: 'ਗਾਹਕ ਦਾ ਨਾਮ',
        invoiceDetails: 'ਇਨਵੌਇਸ ਵੇਰਵੇ:',
        invoiceTotal: 'ਕੁੱਲ ਇਨਵੌਇਸ ਰਕਮ',
        accountSecuritySub: 'ਆਪਣੇ ਸਾਈਨ-ਇਨ ਅਤੇ ਖਾਤਾ ਸੁਰੱਖਿਆ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰੋ',
        expensePinLabel: 'ਖਰਚਾ ਹਟਾਉਣ ਦਾ PIN (4 ਅੰਕ)',
        pinIsSetPlaceholder: '**** (PIN ਸੈੱਟ ਹੈ)',
        enter4DigitPin: '4 ਅੰਕਾਂ ਦਾ PIN ਦਰਜ ਕਰੋ',
        pinActiveHint: 'ਇਸ ਵੇਲੇ ਇੱਕ PIN ਸਰਗਰਮ ਹੈ। ਬਦਲਣ ਲਈ ਨਵਾਂ PIN ਦਰਜ ਕਰੋ, ਜਾਂ ਹਟਾਉਣ ਲਈ ਖਾਲੀ ਛੱਡ ਕੇ ਸੇਵ ਕਰੋ।',
        pinSetupHint: 'ਕੌਣ ਖਰਚੇ ਹਟਾ ਸਕਦਾ ਹੈ ਇਹ ਸੀਮਤ ਕਰਨ ਲਈ 4 ਅੰਕਾਂ ਦਾ PIN ਸੈੱਟ ਕਰੋ।',
    },
};

export default function SettingsPage() {
    const businessProfile = useStore((state) => state.businessProfile);
    const updateProfile = useStore((state) => state.updateProfile);
    const saveBusinessProfile = useStore((state) => state.saveBusinessProfile);
    const settings = useStore((state) => state.settings);
    const updateSettings = useStore((state) => state.updateSettings);
    const [formData, setFormData] = useState<any>({});
    const [localSettings, setLocalSettings] = useState<any>({});
    const lang = settings?.language || 'en';
    const t: any = translations[lang as keyof typeof translations] || translations.en;
    const L = SETTINGS_I18N[lang] || SETTINGS_I18N.en;
    const [isClient, setIsClient] = useState(false);

    const [isSignatureModalOpen, setIsSignatureModalOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('profile');
    const [featuresOpen, setFeaturesOpen] = useState(false);
    const [designOpen, setDesignOpen] = useState(false);

    // GST Verification State
    const [gstStatus, setGstStatus] = useState<'idle' | 'loading' | 'valid' | 'invalid'>('idle');
    const [gstName, setGstName] = useState('');

    // WhatsApp Bot Connection State
    const [waStatus, setWaStatus] = useState<'DISCONNECTED' | 'STARTING_SERVICE' | 'STARTING' | 'READY' | 'CONNECTED' | 'ERROR'>('DISCONNECTED');
    const [waQr, setWaQr] = useState<string | null>(null);
    const [waLoading, setWaLoading] = useState(false);
    const [waPolling, setWaPolling] = useState(false);

    const fetchWaStatus = async () => {
        try {
            const res = await fetch('/api/public/whatsapp/bot-status');
            const data = await res.json();
            if (data.success) {
                setWaStatus(data.status);
                setWaQr(data.qr);
                return data;
            }
        } catch (e) {
            console.error('Failed to fetch WhatsApp bot status', e);
        }
        return null;
    };

    useEffect(() => {
        fetchWaStatus();
    }, []);

    useEffect(() => {
        let interval: any = null;
        if (waPolling || waStatus === 'STARTING_SERVICE' || waStatus === 'STARTING') {
            interval = setInterval(async () => {
                const data = await fetchWaStatus();
                if (data && (data.connected || data.status === 'READY' || data.status === 'CONNECTED')) {
                    setWaPolling(false);
                    toast.success(L.waConnectedToast);
                }
            }, 3000);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [waPolling, waStatus]);

    const handleConnectWhatsApp = async () => {
        setWaLoading(true);
        setWaPolling(true);
        try {
            const res = await fetch('/api/public/whatsapp/bot-status', { method: 'POST' });
            const data = await res.json();
            if (data.success) {
                setWaStatus('STARTING_SERVICE');
                toast.success(L.waGeneratingQrToast);
            }
        } catch (e) {
            toast.error(L.waStartFailedToast);
        } finally {
            setWaLoading(false);
        }
    };

    const handleDisconnectWhatsApp = async () => {
        if (!confirm(L.waDisconnectConfirm)) return;
        setWaLoading(true);
        try {
            const res = await fetch('/api/public/whatsapp/bot-status', { method: 'DELETE' });
            const data = await res.json();
            if (data.success) {
                setWaStatus('DISCONNECTED');
                setWaQr(null);
                setWaPolling(false);
                toast.success(L.waDisconnectedToast);
            }
        } catch (e) {
            toast.error(L.waDisconnectFailedToast);
        } finally {
            setWaLoading(false);
        }
    };

    useEffect(() => {
        setIsClient(true);
        if (businessProfile && Object.keys(formData).length === 0) {
            setFormData(businessProfile);
            const gstVal = businessProfile.gst || businessProfile.gstin || businessProfile.business_gstin || '';
            if (gstVal) {
                verifyGst(gstVal);
            }
        }
        if (settings && Object.keys(localSettings).length === 0) setLocalSettings(settings);
    }, [businessProfile, settings]);

    // Scrollspy effect
    useEffect(() => {
        if (!isClient) return;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        }, { rootMargin: '-15% 0px -70% 0px' });

        const sections = document.querySelectorAll('.card[id]');
        sections.forEach(s => observer.observe(s));
        return () => observer.disconnect();
    }, [isClient]);

    const handleSubmit = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        const gstinVal = (formData.gst || formData.gstin || formData.business_gstin || '').trim().toUpperCase();
        const payloadProfile = {
            ...formData,
            gst: gstinVal,
            gstin: gstinVal,
            business_gstin: gstinVal
        };
        updateProfile(payloadProfile);
        updateSettings(localSettings);

        const toastId = toast.loading(L.savingSettings);
        try {
            await saveBusinessProfile({ ...payloadProfile, ...localSettings });
            toast.success(L.settingsSaved, { id: toastId });
        } catch (error) {
            toast.error(L.settingsSaveError, { id: toastId });
        }
    };

    const handleLogoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            try {
                const optimizedLogo = await optimizeImage(file, 400, 400, 0.8);
                setFormData({ ...formData, logo: optimizedLogo });
                toast.success(L.logoUploaded);
            } catch (error: any) {
                toast.error(error.message || L.uploadFailed);
            }
        }
    };

    const handleSignatureChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            try {
                const optimizedSig = await optimizeImage(file, 400, 200, 0.8);
                setFormData({ ...formData, signature: optimizedSig });
                toast.success(L.signatureUploaded);
            } catch (error: any) {
                toast.error(error.message || L.uploadFailed);
            }
        }
    };

    const verifyGst = async (gstin: string) => {
        const pattern = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
        if (!gstin) {
            setGstStatus('idle');
            return;
        }
        if (!pattern.test(gstin)) {
            setGstStatus('invalid');
            return;
        }

        setGstStatus('loading');

        setTimeout(() => {
            setGstStatus('valid');
            const pan = gstin.substring(2, 12);
            setGstName(`${L.registeredEntity} (${pan})`);
        }, 1000);
    };

    const handleGstInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.toUpperCase();
        setFormData({ ...formData, gst: val, gstin: val, business_gstin: val });
        verifyGst(val);
    };

    const handleScrollTo = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    if (!isClient) return null;

    return (
        <div className="bs-wrapper">
            <style jsx global>{`
                :root{
                    --bg: #0A0D18;
                    --card: #131829;
                    --card-border: #232A45;
                    --card-border-hover: #363F63;
                    --field: #171D31;
                    --field-border: #2A3252;
                    --text: #E8EAF6;
                    --text-muted: #8B93B8;
                    --text-faint: #545D80;
                    --violet: #7C3AED;
                    --indigo: #4F46E5;
                    --gold: #F5B942;
                    --green: #34D399;
                    --red: #F87171;
                    --grad: #0f172a;
                }
                .bs-wrapper {
                    background: radial-gradient(ellipse 700px 500px at 100% 15%, rgba(79,70,229,0.10), transparent 55%), var(--bg);
                    color: var(--text);
                    font-family: 'Inter', sans-serif;
                    min-height: 100vh;
                    padding-bottom: calc(140px + env(safe-area-inset-bottom, 0px));
                }
                .bs-wrapper h1,.bs-wrapper h2,.bs-wrapper h3 { font-family:'Baloo 2', sans-serif; }

                .shell{ max-width: 1080px; margin: 0 auto; padding: 32px 16px 20px; display:grid; grid-template-columns: 220px 1fr; gap: 32px; align-items:start; box-sizing: border-box; }
                @media (max-width: 880px){ .shell{ grid-template-columns: 1fr; padding: 20px 12px 16px; gap: 16px; } }
                @media (max-width: 480px){ .shell{ padding: 16px 10px 12px; gap: 12px; } }

                .page-head{ grid-column: 1 / -1; text-align:center; margin-bottom: 8px; }
                .page-head h1{ font-size: 30px; font-weight: 800; letter-spacing: -0.02em; color: #0f172a; /* removed gradient text */ -webkit-background-clip: text; background-clip: text; color: transparent; margin-bottom: 6px; }
                .page-head p{ color: var(--text-muted); font-size: 14.5px; }

                .side-nav{ position: sticky; top: 24px; display:flex; flex-direction:column; gap: 2px; background: var(--card); border:1px solid var(--card-border); border-radius:16px; padding: 10px; height: fit-content; }
                .side-nav a{ display:flex; align-items:center; gap:10px; padding: 9px 12px; border-radius:10px; color: var(--text-muted); text-decoration:none; font-size:13px; font-weight:600; transition: background 0.15s, color 0.15s; cursor:pointer; }
                .side-nav a .dot{ width:6px; height:6px; border-radius:50%; background: var(--field-border); flex-shrink:0; transition: background 0.15s; }
                .side-nav a:hover{ background: var(--field); color: var(--text); }
                .side-nav a.active{ background: rgba(124,58,237,0.14); color: #C4B5FD; }
                .side-nav a.active .dot{ background: var(--violet); }
                @media (max-width: 880px){ .side-nav{ display:none; } }

                .mobile-nav{ display:none; grid-column: 1/-1; overflow-x:auto; white-space:nowrap; gap:8px; padding: 4px 2px 10px; margin-bottom: 4px; -ms-overflow-style: none; scrollbar-width: none; }
                .mobile-nav::-webkit-scrollbar{ display:none; }
                .mobile-nav a{ display:inline-block; padding: 8px 14px; margin-right:8px; background: var(--card); border:1px solid var(--card-border); border-radius:999px; color: var(--text-muted); text-decoration:none; font-size:12.5px; font-weight:600; cursor:pointer; }
                .mobile-nav a.active{ background: var(--grad); color:#fff; border-color:transparent; }
                @media (max-width: 880px){ .mobile-nav{ display:flex; } }

                .main-col{ display:flex; flex-direction:column; gap:18px; min-width:0; }

                .completeness{ background: var(--card); border: 1px solid var(--card-border); border-radius: 16px; padding: 16px 18px; display:flex; align-items:center; gap:14px; }
                .completeness .ring{ width:46px; height:46px; border-radius:50%; background: conic-gradient(#0f172a 0deg, #334155 var(--ring-deg,270deg), #232A45 var(--ring-deg,270deg)); display:flex; align-items:center; justify-content:center; flex-shrink:0; }
                .completeness .ring::after{ content: attr(data-pct); width:36px; height:36px; border-radius:50%; background: var(--card); display:flex; align-items:center; justify-content:center; font-size:11.5px; font-weight:700; color: var(--text); }
                .completeness .info b{ font-size:14.5px; display:block; margin-bottom:2px; }
                .completeness .info span{ font-size:12.5px; color: var(--text-muted); }

                .card{ box-sizing: border-box; background: var(--card); border: 1px solid var(--card-border); border-radius: 18px; padding: 22px; scroll-margin-top: 24px; transition: border-color 0.2s; overflow: hidden; }
                @media (max-width: 480px){ .card{ padding: 16px; border-radius: 14px; } }
                .card:hover{ border-color: var(--card-border-hover); }
                .card-head{ display:flex; align-items:flex-start; gap:12px; margin-bottom: 20px; flex-wrap: wrap; justify-content: space-between; }
                .card-head.with-toggle{ justify-content:space-between; }
                .card-head-left{ display:flex; align-items:flex-start; gap:12px; flex: 1; min-width: 0; }
                .card-head-left > div { flex: 1; min-width: 0; overflow: hidden; }
                .card-icon{ width: 40px; height:40px; border-radius: 11px; background: rgba(15,23,42,0.08); border: 1px solid rgba(139,92,246,0.3); display:flex; align-items:center; justify-content:center; flex-shrink:0; }
                .card-icon svg{ width:20px; height:20px; stroke: #C4B5FD; }
                .card-head h2{ font-size:16.5px; font-weight:700; margin-bottom:2px; word-break: break-word; }
                .card-head p{ font-size:12.5px; color: var(--text-muted); line-height: 1.4; word-break: break-word; }

                .field{ margin-bottom:16px; }
                .field:last-child{ margin-bottom:0; }
                .field label{ display:block; font-size:12.5px; font-weight:600; color: #A8B0D6; margin-bottom:7px; }
                .field label .opt{ color: var(--text-faint); font-weight:500; }

                .row2{ display:grid; grid-template-columns: 1fr 1fr; gap:14px; }
                .row3{ display:grid; grid-template-columns: 1.3fr 1fr; gap:14px; }
                @media (max-width: 560px){ .row2, .row3{ grid-template-columns: 1fr; } }

                .field input[type=text], .field input[type=email], .field input[type=tel], .field textarea, .field select{ box-sizing: border-box; width:100%; max-width:100%; background: var(--field) !important; border: 1.5px solid var(--field-border); border-radius: 11px; padding: 11px 13px; color: #E8EAF6 !important; -webkit-text-fill-color: #E8EAF6 !important; font-size: 16px; font-family: inherit; outline: none; transition: border-color 0.15s, background 0.15s; -webkit-appearance: none; appearance: none; }
                .field input::placeholder, .field textarea::placeholder{ color: var(--text-faint) !important; -webkit-text-fill-color: var(--text-faint) !important; }
                .field input:focus, .field textarea:focus, .field select:focus{ border-color: var(--violet); background: #1A2036 !important; box-shadow: 0 0 0 3px rgba(124,58,237,0.15); color: #E8EAF6 !important; -webkit-text-fill-color: #E8EAF6 !important; }
                .field input:-webkit-autofill, .field input:-webkit-autofill:hover, .field input:-webkit-autofill:focus, .field textarea:-webkit-autofill, .field select:-webkit-autofill { -webkit-box-shadow: 0 0 0px 1000px #171D31 inset !important; -webkit-text-fill-color: #E8EAF6 !important; color: #E8EAF6 !important; caret-color: #E8EAF6 !important; transition: background-color 5000s ease-in-out 0s; }
                .field textarea{ resize: vertical; min-height: 64px; }
                .field select{ background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%238B93B8'/%3E%3C/svg%3E"); background-repeat:no-repeat; background-position: right 14px center; padding-right: 34px; cursor:pointer; }
                .field select option{ background: #171D31; color: #E8EAF6; }
                @media (max-width: 480px){ .field input[type=text], .field input[type=email], .field input[type=tel], .field textarea, .field select{ font-size: 16px; padding: 10px 12px; } }
                
                .hint{ font-size:11.5px; color: var(--text-faint); margin-top:6px; }
                .hint.tax-hint{ color: var(--gold); }
                .char-count{ text-align:right; font-size:11px; color: var(--text-faint); margin-top:5px; }

                .gst-input-wrap{ position:relative; }
                .gst-input-wrap input{ padding-right: 100px; }
                .gst-input-wrap input.valid{ border-color: var(--green); background:#131E1A; }
                .gst-input-wrap input.invalid{ border-color: var(--red); }
                .verify-badge{ position:absolute; right:8px; top:50%; transform:translateY(-50%); display:flex; align-items:center; gap:5px; font-size:11.5px; font-weight:700; padding:5px 10px; border-radius:8px; }
                .verify-badge.pending{ background:#1E2542; color: var(--text-muted); }
                .verify-badge.valid{ background: rgba(52,211,153,0.15); color: var(--green); }
                .verify-badge.loading{ background: rgba(139,92,246,0.15); color: var(--violet); }
                .verify-badge svg{ width:12px; height:12px; }
                
                .verified-name{ margin-top:8px; font-size:12.5px; color: var(--green); display:flex; align-items:center; gap:6px; animation: fadein 0.4s ease forwards; }
                @keyframes fadein{ from{opacity:0} to{opacity:1} }

                .toggle-row{ display:flex; align-items:center; justify-content:space-between; gap: 12px; flex-wrap: nowrap; }
                .toggle-row > div { flex: 1; min-width: 0; overflow: hidden; }
                .toggle-row b{ font-size:14px; font-weight:600; display:block; margin-bottom:3px; word-break: break-word; }
                .toggle-row span{ font-size:12px; color: var(--text-muted); display: block; word-break: break-word; }
                .switch{ position:relative; width:46px; height:26px; flex-shrink:0; }
                .switch input{ opacity:0; width:0; height:0; }
                .slider{ position:absolute; inset:0; background:#2A3252; border-radius:999px; cursor:pointer; transition:0.25s; }
                .slider::before{ content:''; position:absolute; width:20px; height:20px; left:3px; top:3px; background:#fff; border-radius:50%; transition:0.25s; box-shadow: 0 1px 3px rgba(0,0,0,0.3); }
                .switch input:checked + .slider{ background: var(--grad); }
                .switch input:checked + .slider::before{ transform: translateX(20px); }

                .divider{ height:1px; background: var(--card-border); margin: 18px 0; }

                .segmented-wrap{ text-align:center; }
                .segmented-label{ font-size:12.5px; font-weight:600; color:#A8B0D6; margin-bottom:12px; }
                .segmented{ display:inline-flex; background: var(--field); border:1px solid var(--field-border); border-radius:12px; padding:4px; }
                .segmented button{ border:none; background:transparent; color: var(--text-muted); font-family:inherit; font-size:13.5px; font-weight:700; padding:9px 22px; border-radius:9px; cursor:pointer; transition:0.15s; }
                .segmented button.active{ background: var(--grad); color:#fff; }
                .segmented-hint{ font-size:11.5px; color: var(--text-faint); margin-top:10px; }

                .upload-row{ display:flex; gap:16px; align-items:center; flex-wrap:wrap; margin-top: 8px; }
                .upload-box{ width:64px; height:64px; border-radius:50%; background: var(--field); border: 1.5px dashed var(--field-border); display:flex; align-items:center; justify-content:center; flex-shrink:0; overflow:hidden; position:relative; cursor:pointer; transition: 0.2s; }
                .upload-box:hover { border-color: var(--violet); background: #1A2036; }
                .upload-box svg{ width:20px; height:20px; stroke: var(--text-faint); }
                .upload-box img{ width:100%; height:100%; object-fit:contain; display:block; padding: 4px; background: #fff; }
                .upload-box .verified-tick{ position:absolute; bottom:2px; right:2px; width:16px; height:16px; border-radius:50%; background: var(--green); display:flex; align-items:center; justify-content:center; border: 2px solid var(--card); }
                .upload-box .verified-tick svg{ width:10px; height:10px; stroke:#fff; stroke-width:3.5; }
                .upload-btn{ background: var(--field); border:1.5px solid var(--field-border); color: var(--text); font-family:inherit; font-size:13px; font-weight:600; padding:9px 14px; border-radius:10px; cursor:pointer; display:flex; align-items:center; gap:7px; }
                .upload-btn:hover{ border-color: var(--card-border-hover); }
                .upload-btn svg{ width:14px; height:14px; }

                .signature-pad{ width: 100%; max-width: 260px; height: 96px; background:#fff; border-radius:12px; display:flex; align-items:center; justify-content:center; margin-bottom:12px; position:relative; overflow:hidden; }
                .signature-pad span{ font-family:'Caveat', cursive; font-size:32px; color:#1a1a2e; transform: rotate(-3deg); }
                .signature-pad img { max-width: 100%; max-height: 100%; object-fit: contain; }

                .link-row{ display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap: wrap; }
                .pill-btn{ background: var(--field); border:1.5px solid var(--field-border); color: var(--text); font-family:inherit; font-size:13px; font-weight:700; padding:9px 16px; border-radius:999px; cursor:pointer; display:flex; align-items:center; gap:7px; white-space:nowrap; flex-shrink:0; transition: border-color 0.15s; }
                .pill-btn:hover{ border-color: var(--violet); }
                .pill-btn svg{ width:13px; height:13px; }
                @media (max-width: 480px){
                    .link-row { flex-direction: column; align-items: stretch; gap: 12px; }
                }

                .terms-box{ background: var(--field); border:1.5px solid var(--field-border); border-radius:11px; padding:14px; }
                .save-bar{ position: fixed; bottom:0; left:0; right:0; background: linear-gradient(180deg, transparent, #fff 35%); padding: 16px 20px calc(22px + env(safe-area-inset-bottom, 0px)); display:flex; justify-content:center; z-index:50; pointer-events:none; }
                .save-btn{ pointer-events:auto; width:100%; max-width: 680px; background: var(--grad); color:#fff; border:none; border-radius:14px; padding:15px; font-size:15px; font-weight:700; font-family:'Inter',sans-serif; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:9px; box-shadow: 0 8px 24px rgba(124,58,237,0.35); transition: transform 0.12s, box-shadow 0.12s; }
                .save-btn:hover{ transform: translateY(-1px); box-shadow: 0 10px 28px rgba(124,58,237,0.45); }
                .save-btn svg{ width:18px; height:18px; }
                @media (max-width: 600px){
                    .save-bar {
                        padding: 12px 16px calc(38px + env(safe-area-inset-bottom, 0px));
                        background: linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.95) 45%, #fff 100%);
                    }
                }

                .collapse { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.3s ease; }
                .collapse.open { grid-template-rows: 1fr; margin-top: 16px; }
                .collapse > div { overflow: hidden; }

                /* Collapsible */
                .bs-collapse { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .3s ease; }
                .bs-collapse.open { grid-template-rows: 1fr; }
                .bs-collapse > div { overflow: hidden; }

                /* Chevron btn */
                .bs-chevron-btn { display: flex; align-items: center; justify-content: center; gap: 7px; background: var(--field); border: 1px solid var(--field-border); color: var(--text-muted); padding: 8px 14px; border-radius: 999px; font-size: 12px; font-weight: 700; flex-shrink: 0; transition: border-color .15s, color .15s; cursor: pointer; }
                .bs-chevron-btn:hover { border-color: var(--violet); color: var(--text); }
                .bs-chevron-btn svg { width: 13px; height: 13px; transition: transform .25s; }
                .bs-chevron-btn.open svg { transform: rotate(180deg); }
                @media (max-width: 480px){
                    .bs-chevron-btn { width: 100%; padding: 12px 14px; }
                }

                /* Feature items */
                .bs-feature-grid { display: grid; grid-template-columns: 1fr; gap: 10px; }
                @media (min-width: 768px) { .bs-feature-grid { grid-template-columns: 1fr 1fr; gap: 14px; } }
                .bs-feature-item { display: flex; align-items: center; gap: 12px; padding: 12px; border: 1px solid var(--card-border); border-radius: 12px; background: var(--card); }
                @media (min-width: 640px) { .bs-feature-item { padding: 16px; gap: 16px; } }
                .bs-f-icon { width: 34px; height: 34px; border-radius: 9px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
                @media (min-width: 640px) { .bs-f-icon { width: 40px; height: 40px; border-radius: 12px; } .bs-f-icon svg { width: 18px; height: 18px; } }
                .bs-f-icon svg { width: 16px; height: 16px; }
                .bs-f-text { flex: 1; min-width: 0; }
                .bs-f-text strong { font-size: 13px; font-weight: 600; display: block; color: var(--text); }
                @media (min-width: 640px) { .bs-f-text strong { font-size: 14.5px; } }
                .bs-f-text p { margin: 2px 0 0; font-size: 11.5px; color: var(--text-faint); }
                @media (min-width: 640px) { .bs-f-text p { font-size: 12.5px; line-height: 1.4; } }

                /* Switch */
                .bs-switch { position: relative; display: inline-block; width: 44px; height: 26px; flex-shrink: 0; }
                .bs-switch input { opacity: 0; width: 0; height: 0; }
                .bs-slider { position: absolute; inset: 0; background: var(--card-border-hover); border-radius: 999px; transition: background .2s; border: 1px solid var(--field-border); cursor: pointer; }
                .bs-slider::before { content: ""; position: absolute; width: 18px; height: 18px; left: 3px; top: 3px; border-radius: 50%; background: #7b84a8; transition: transform .2s, background .2s; }
                .bs-switch input:checked + .bs-slider { background: var(--grad); border-color: transparent; }
                .bs-switch input:checked + .bs-slider::before { transform: translateX(18px); background: #fff; }

                /* Theme cards */
                .bs-theme-grid { display: flex; overflow-x: auto; gap: 10px; padding-bottom: 8px; -webkit-overflow-scrolling: touch; margin: 0 -16px; padding: 0 16px 8px; }
                @media (min-width: 480px) { .bs-theme-grid { display: grid; grid-template-columns: repeat(3, 1fr); padding-bottom: 0; margin: 0; padding: 0; } }
                @media (min-width: 768px) { .bs-theme-grid { grid-template-columns: repeat(4, 1fr); gap: 14px; } }
                .bs-theme-card { flex: 0 0 140px; border: 1.5px solid var(--field-border); border-radius: 12px; overflow: hidden; background: var(--card); text-align: left; cursor: pointer; transition: border-color .15s, transform .15s; width: 100%; padding: 0; }
                @media (min-width: 480px) { .bs-theme-card { flex: auto; } }
                .bs-theme-card:hover { border-color: var(--card-border); transform: translateY(-2px); }
                .bs-theme-card.active { border-color: var(--violet); box-shadow: 0 0 0 3px rgba(124,58,237,0.15); transform: none; }
                .bs-theme-bar { height: 34px; width: 100%; }
                .bs-theme-label { padding: 8px 10px; font-size: 11.5px; font-weight: 600; color: var(--text-muted); display: flex; align-items: center; justify-content: space-between; }
                @media (min-width: 640px) { .bs-theme-label { font-size: 12.5px; padding: 10px 12px; } }

                /* Layout grid */
                .bs-layout-grid { display: flex; overflow-x: auto; gap: 10px; padding-bottom: 8px; -webkit-overflow-scrolling: touch; margin: 0 -16px; padding: 0 16px 8px; }
                @media (min-width: 480px) { .bs-layout-grid { display: grid; grid-template-columns: repeat(3, 1fr); padding-bottom: 0; margin: 0; padding: 0; } }
                @media (min-width: 768px) { .bs-layout-grid { grid-template-columns: repeat(4, 1fr); gap: 14px; } }
                .bs-layout-card { flex: 0 0 130px; border: 1.5px solid var(--field-border); border-radius: 12px; padding: 13px 10px; background: var(--card); display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center; cursor: pointer; transition: border-color .15s, transform .15s; width: 100%; }
                @media (min-width: 480px) { .bs-layout-card { flex: auto; } }
                .bs-layout-card:hover { transform: translateY(-2px); }
                .bs-layout-card.active { border-color: var(--violet); box-shadow: 0 0 0 3px rgba(124,58,237,0.15); transform: none; }
                .bs-layout-card span { font-size: 12px; font-weight: 600; color: var(--text); }
                @media (min-width: 640px) { .bs-layout-card span { font-size: 13px; } }
                .bs-layout-card small { font-size: 10.5px; color: var(--text-faint); }
                
                /* Mini layout preview bars */
                .bs-mini { width: 100%; height: 30px; display: flex; flex-direction: column; gap: 3px; justify-content: center; }
                .bs-mini i { display: block; height: 4px; background: var(--text-faint); border-radius: 2px; }

                /* Align grid */
                .bs-align-grid { display: flex; overflow-x: auto; gap: 10px; padding-bottom: 8px; -webkit-overflow-scrolling: touch; margin: 0 -16px; padding: 0 16px 8px; }
                @media (min-width: 480px) { .bs-align-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; padding-bottom: 0; margin: 0; padding: 0; } }
                .bs-align-card { flex: 0 0 110px; border: 1.5px solid var(--field-border); border-radius: 12px; padding: 13px 8px; background: var(--card); display: flex; flex-direction: column; align-items: center; gap: 7px; cursor: pointer; transition: border-color .15s, transform .15s; width: 100%; }
                @media (min-width: 480px) { .bs-align-card { flex: auto; } }
                .bs-align-card:hover { transform: translateY(-2px); }
                .bs-align-card.active { border-color: var(--violet); box-shadow: 0 0 0 3px rgba(124,58,237,0.15); transform: none; }
                .bs-align-card svg { width: 18px; height: 18px; color: var(--text-muted); }
                @media (min-width: 640px) { .bs-align-card svg { width: 22px; height: 22px; } }
                .bs-align-card span { font-size: 10.5px; font-weight: 700; letter-spacing: .3px; text-transform: uppercase; color: var(--text-muted); }

                /* Section label */
                .bs-sec-label { font-size: 13px; font-weight: 700; color: var(--text-muted); margin: 20px 0 12px; text-transform: uppercase; letter-spacing: 0.5px; }
                @media (min-width: 640px) { .bs-sec-label { font-size: 14px; margin: 24px 0 14px; } }
                .bs-sec-label:first-child { margin-top: 4px; }

                /* Preview */
                .bs-preview-wrap { margin-top: 24px; border: 1px solid var(--card-border); border-radius: 12px; background: #0d0f17; padding: 12px; }
                @media (min-width: 640px) { .bs-preview-wrap { padding: 20px; border-radius: 18px; } }
                .bs-preview-label { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
                .bs-preview-dot { width: 8px; height: 8px; border-radius: 50%; background: #22c55e; display: inline-block; margin-right: 6px; box-shadow: 0 0 0 3px rgba(34,197,94,0.14); }
                .bs-badge { font-size: 10.5px; background: var(--field); color: var(--text-faint); padding: 4px 10px; border-radius: 6px; font-weight: 600; }
                /* New Settings Section Layout */
                .settings-section{ background: var(--card); border: 1px solid var(--card-border); border-radius: 16px; margin-bottom: 16px; overflow: hidden; }
                .section-header{ padding: 16px; display: flex; flex-direction: column; gap: 10px; }
                .section-header-top{ display: flex; align-items: center; justify-content: space-between; gap: 10px; }
                .section-title-group{ display: flex; align-items: center; gap: 10px; min-width: 0; }
                .section-icon{ width: 38px; height: 38px; flex-shrink: 0; border-radius: 10px; background: #0f172a; display: flex; align-items: center; justify-content: center; color: white; font-size: 18px; }
                .section-icon svg { width: 18px; height: 18px; stroke: white; }
                .section-title{ font-size: 15px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: var(--text); }
                .close-btn{ flex-shrink: 0; background: var(--field); border: 1px solid var(--field-border); color: var(--text); padding: 7px 14px; border-radius: 20px; font-size: 13px; display: flex; align-items: center; gap: 5px; cursor: pointer; transition: 0.2s; }
                .close-btn:hover{ border-color: var(--violet); }
                .section-desc{ font-size: 13px; color: var(--text-faint); line-height: 1.5; padding-left: 48px; }
                
                .module-row{ display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 16px; border-top: 1px solid var(--card-border); cursor: pointer; transition: background 0.2s; }
                .module-row:hover{ background: rgba(255,255,255,0.02); }
                .module-left{ display:flex; align-items:center; gap:12px; min-width:0; }
                .module-icon{ width: 36px; height:36px; border-radius: 10px; display:flex; align-items:center; justify-content:center; flex-shrink:0; font-size: 16px; }
                .module-text{ min-width:0; }
                .module-text h4{ font-size:14px; font-weight:600; margin-bottom:2px; color: var(--text); }
                .module-text p{ font-size:12px; color: var(--text-faint); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
                
                .toggle-box{ width: 42px; height: 24px; border-radius: 20px; background: var(--field); position: relative; flex-shrink:0; border: 1px solid var(--field-border); transition: 0.2s; pointer-events: none; }
                .toggle-box::after{ content:''; position:absolute; top:2px; left:2px; width:18px; height:18px; border-radius:50%; background:#7b84a8; transition: 0.2s; box-shadow: 0 1px 3px rgba(0,0,0,0.3); }
                .toggle-box.active{ background: #0f172a; border-color: transparent; }
                .toggle-box.active::after{ transform: translateX(18px); background: #fff; }
            `}</style>

            <div className="shell">
                <div className="page-head">
                    <h1>{t.settings || L.settings}</h1>
                    <p>{t.manageProfile || L.manageProfile}</p>
                </div>

                <nav className="mobile-nav">
                    {[
                        { id: 'profile', label: L.navProfile },
                        { id: 'tax', label: L.navTax },
                        { id: 'bank', label: L.navBank },
                        { id: 'payments', label: L.navPayments },
                        { id: 'whatsapp-automation', label: L.navWhatsapp },
                        { id: 'branding', label: L.navBranding },
                        { id: 'signatory', label: L.navSignatory },
                        { id: 'terms', label: L.navTerms },
                        { id: 'modules', label: L.navModules },
                        { id: 'design', label: L.navDesign },
                        { id: 'prefs', label: L.navPrefs },
                        { id: 'security', label: L.navSecurity },
                    ].map(item => (
                        <a key={item.id} onClick={() => handleScrollTo(item.id)} className={activeSection === item.id ? 'active' : ''}>
                            {item.label}
                        </a>
                    ))}
                </nav>

                <nav className="side-nav">
                    {[
                        { id: 'profile', label: t.businessProfile || L.businessProfile },
                        { id: 'tax', label: t.taxSettings || L.taxSettings },
                        { id: 'ewaybill', label: L.ewayBillApi },
                        { id: 'bank', label: t.bankDetails || L.bankDetails },
                        { id: 'payments', label: t.payments || L.payments },
                        { id: 'whatsapp-automation', label: t.whatsapp || L.whatsapp },
                        { id: 'branding', label: t.branding || L.branding },
                        { id: 'signatory', label: t.signatory || L.signatory },
                        { id: 'terms', label: t.termsAndConditions || L.termsAndConditions },
                        { id: 'modules', label: t.featuresAndModules || L.featuresAndModules },
                        { id: 'design', label: t.invoiceDesign || L.invoiceDesign },
                        { id: 'prefs', label: t.preferences || L.preferences },
                        { id: 'security', label: t.accountSecurity || L.accountSecurity },
                    ].map(item => (
                        <a key={item.id} onClick={() => handleScrollTo(item.id)} className={activeSection === item.id ? 'active' : ''}>
                            <span className="dot"></span>{item.label}
                        </a>
                    ))}
                </nav>

                <div className="main-col">

                    {/* Completeness logic based on missing fields */}
                    <div className="completeness" style={{ '--ring-deg': (!formData.signature || !formData.logo) ? '288deg' : '360deg' } as any}>
                        <div className="ring" data-pct={(!formData.signature || !formData.logo) ? "80%" : "100%"}></div>
                        <div className="info">
                            <b>{(!formData.signature || !formData.logo) ? L.profile80Complete : L.profile100Complete}</b>
                            <span>{(!formData.signature || !formData.logo) ? L.profileIncompleteHint : L.profileCompleteHint}</span>
                        </div>
                    </div>

                    {/* Profile */}
                    <div className="card" id="profile">
                        <div className="card-head">
                            <div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><path d="M9 22V12h6v10" /></svg></div>
                            <div><h2>{t.businessProfile || L.businessProfile}</h2><p>{L.businessProfileSub}</p></div>
                        </div>
                        <div className="field">
                            <label>{L.businessName}</label>
                            <input type="text" value={formData.name || ''} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder={L.businessNamePlaceholder} />
                        </div>
                        <div className="row2">
                            <div className="field">
                                <label>{L.mobileNumber}</label>
                                <input type="tel" value={formData.phone || ''} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder={L.mobileNumber} />
                            </div>
                            <div className="field">
                                <label>{L.emailAddress} <span className="opt">({t.optional || L.optional})</span></label>
                                <input type="email" value={formData.email || ''} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder={L.emailPlaceholder} />
                            </div>
                        </div>
                        <div className="field">
                            <label>{L.businessAddress}</label>
                            <textarea value={formData.address || ''} onChange={(e) => setFormData({ ...formData, address: e.target.value })} placeholder={L.businessAddressPlaceholder}></textarea>
                        </div>
                        <div className="row3">
                            <div className="field">
                                <label>{L.city}</label>
                                <input type="text" value={formData.city || ''} onChange={(e) => setFormData({ ...formData, city: e.target.value })} placeholder={L.city} />
                            </div>
                            <div className="field">
                                <label>{t.stateLabel || L.state}</label>
                                <select value={formData.state || ''} onChange={(e) => setFormData({ ...formData, state: e.target.value })}>
                                    <option value="">{L.selectState}</option>
                                    <option value="Rajasthan">{L.stateRajasthan}</option>
                                    <option value="Maharashtra">{L.stateMaharashtra}</option>
                                    <option value="Gujarat">{L.stateGujarat}</option>
                                    <option value="Madhya Pradesh">{L.stateMadhyaPradesh}</option>
                                    <option value="Uttar Pradesh">{L.stateUttarPradesh}</option>
                                    <option value="Delhi">{L.stateDelhi}</option>
                                    <option value="Karnataka">{L.stateKarnataka}</option>
                                    <option value="Tamil Nadu">{L.stateTamilNadu}</option>
                                    <option value="Punjab">{L.statePunjab}</option>
                                    <option value="West Bengal">{L.stateWestBengal}</option>
                                </select>
                            </div>
                        </div>
                        <div className="hint tax-hint">{L.taxStateHint}</div>
                    </div>

                    {/* Tax Settings */}
                    <div className="card" id="tax">
                        <div className="card-head with-toggle">
                            <div className="card-head-left">
                                <div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" /></svg></div>
                                <div><h2>{t.taxSettings || L.taxSettings}</h2><p>{L.taxSettingsSub}</p></div>
                            </div>
                        </div>
                        <div className="toggle-row">
                            <div><b>{L.haveGstin}</b><span>{L.haveGstinSub}</span></div>
                            <label className="switch">
                                <input type="checkbox" checked={!localSettings.nonGstMode} onChange={(e) => setLocalSettings({ ...localSettings, nonGstMode: !e.target.checked })} />
                                <span className="slider"></span>
                            </label>
                        </div>

                        {!localSettings.nonGstMode && (
                            <div id="gstSection">
                                <div className="divider"></div>
                                <div className="field">
                                    <label>{t.gstin || L.gstin}</label>
                                    <div className="gst-input-wrap">
                                        <input type="text"
                                            className={gstStatus === 'valid' ? 'valid' : gstStatus === 'invalid' ? 'invalid' : ''}
                                            value={formData.gst || ''}
                                            maxLength={15}
                                            onChange={handleGstInput}
                                            placeholder="22AAAAA0000A1Z5"
                                        />

                                        {gstStatus !== 'idle' && (
                                            <div className={`verify-badge ${gstStatus === 'valid' ? 'valid' : gstStatus === 'loading' ? 'loading' : 'pending'}`}>
                                                {gstStatus === 'valid' && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5" /></svg>}
                                                {gstStatus === 'loading' ? L.checking : gstStatus === 'invalid' ? L.invalidGst : L.verified}
                                            </div>
                                        )}
                                    </div>
                                    <div className="hint">{L.gstinHint}</div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* E-Way Bill API Settings */}
                    <div className="card" id="ewaybill">
                        <div className="card-head">
                            <div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg></div>
                            <div><h2>{L.ewayNicTitle}</h2><p>{L.ewayNicSub}</p></div>
                        </div>
                        <div className="row2">
                            <div className="field">
                                <label>{L.nicUsername}</label>
                                <input type="text" value={formData.nic_username || ''} onChange={(e) => setFormData({ ...formData, nic_username: e.target.value })} placeholder={L.nicUsernamePlaceholder} />
                            </div>
                            <div className="field">
                                <label>{L.nicPassword}</label>
                                <input type="password" value={formData.nic_password || ''} onChange={(e) => setFormData({ ...formData, nic_password: e.target.value })} placeholder="••••••••" />
                            </div>
                        </div>
                        <div className="hint">{L.nicHint}</div>
                    </div>

                    {/* Bank Details */}
                    <div className="card" id="bank">
                        <div className="card-head">
                            <div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></svg></div>
                            <div><h2>{t.bankDetails || L.bankDetails}</h2><p>{L.bankDetailsSub}</p></div>
                        </div>
                        <div className="row2">
                            <div className="field">
                                <label>{t.bankName || L.bankName}</label>
                                <input type="text" value={formData.bank_name || ''} onChange={(e) => setFormData({ ...formData, bank_name: e.target.value })} placeholder={L.bankNamePlaceholder} />
                            </div>
                            <div className="field">
                                <label>{t.accountHolder || L.accountHolder}</label>
                                <input type="text" value={formData.account_holder || ''} onChange={(e) => setFormData({ ...formData, account_holder: e.target.value })} placeholder={t.accountHolder || L.accountHolder} />
                            </div>
                        </div>
                        <div className="row2">
                            <div className="field">
                                <label>{t.accountNo || L.accountNo}</label>
                                <input type="text" value={formData.account_no || ''} onChange={(e) => setFormData({ ...formData, account_no: e.target.value })} placeholder="00000000000000" />
                            </div>
                            <div className="field">
                                <label>{t.ifscCode || L.ifscCode}</label>
                                <input type="text" value={formData.ifsc_code || ''} onChange={(e) => setFormData({ ...formData, ifsc_code: e.target.value.toUpperCase() })} placeholder="HDFC0001234" maxLength={11} />
                            </div>
                        </div>
                    </div>

                    {/* Payments */}
                    <div className="card" id="payments">
                        <div className="card-head">
                            <div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg></div>
                            <div><h2>{L.upiPaymentsTitle}</h2><p>{L.upiPaymentsSub}</p></div>
                        </div>
                        <div className="field">
                            <label>{L.upiIdLabel}</label>
                            <input type="text" value={formData.upi_id || ''} onChange={(e) => setFormData({ ...formData, upi_id: e.target.value })} placeholder="businessname@okhdfcbank" />
                            <div className="hint">{L.upiIdHint}</div>
                        </div>
                    </div>
                    {/* WhatsApp Automation */}
                    <div className="card" id="whatsapp-automation">
                        <div className="card-head">
                            <div className="card-icon" style={{ background: 'rgba(34, 197, 94, 0.15)', color: '#22c55e' }}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>
                            </div>
                            <div>
                                <h2>{L.waAutomationTitle}</h2>
                                <p>{t.autoReminderSub || L.autoReminderSub}</p>
                            </div>
                        </div>

                        {/* Auto Reminder Settings */}
                        <div style={{ border: '2px solid rgba(99,102,241,0.3)', borderRadius: '14px', padding: '20px', background: 'rgba(99,102,241,0.04)' }}>
                            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '16px' }}>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: '14px', fontWeight: 700, color: '#f8fafc', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <span style={{ background: formData.autoRemindersEnabled ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.08)', width: '26px', height: '26px', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: 800, color: formData.autoRemindersEnabled ? '#a5b4fc' : '#94a3b8', flexShrink: 0 }}>1</span>
                                        {t.autoReminderOn || L.autoReminderOn}
                                    </div>
                                    <p style={{ fontSize: '12.5px', color: '#94a3b8', margin: '0 0 0 34px', lineHeight: 1.5 }}>
                                        {t.autoReminderDesc || L.autoReminderDesc}
                                    </p>
                                </div>
                                <label className="bs-switch" style={{ flexShrink: 0, marginTop: '2px' }}>
                                    <input
                                        type="checkbox"
                                        checked={!!formData.autoRemindersEnabled}
                                        onChange={e => setFormData({ ...formData, autoRemindersEnabled: e.target.checked })}
                                    />
                                    <span className="bs-slider"></span>
                                </label>
                            </div>

                            {/* Message Preview */}
                            <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '14px', marginBottom: formData.autoRemindersEnabled ? '16px' : '0', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ fontSize: '11px', color: '#475569', marginBottom: '8px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{t.autoReminderPreviewTitle || L.autoReminderPreviewTitle}</div>
                                <div style={{ fontSize: '13px', color: '#e2e8f0', lineHeight: 1.7 }}>
                                    {L.waPreviewDear} <strong style={{ color: '#4ade80' }}>{L.waPreviewCustomerName}</strong><br />
                                    {L.waPreviewPaymentOf} <strong style={{ color: '#fbbf24' }}>*₹15,938*</strong> {L.waPreviewPendingWith} <strong style={{ color: '#60a5fa' }}>*{formData.name || t.yourBusinessName || L.yourBusinessName}*</strong><br /><br />
                                    {L.waPreviewIgnore}<br /><br />
                                    {L.waPreviewThankYou}<br />
                                    <strong style={{ color: '#60a5fa' }}>{formData.name || t.yourBusinessName || L.yourBusinessName}</strong><br />
                                    <span style={{ fontSize: '11px', color: '#94a3b8' }}>{t.sentAutoViaBillGST || L.sentAutoViaBillGST}</span>
                                </div>
                            </div>

                            {/* Reminder Settings — only show when ON */}
                            {formData.autoRemindersEnabled && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                        <div className="field" style={{ margin: 0 }}>
                                            <label>{t.reminderDaysLabel || L.reminderDaysLabel}</label>
                                            <select
                                                value={formData.reminderFrequency ?? 3}
                                                onChange={e => setFormData({ ...formData, reminderFrequency: parseInt(e.target.value) })}
                                                style={{ width: '100%', background: 'var(--field)', border: '1px solid var(--field-border)', borderRadius: '10px', padding: '10px 12px', color: 'var(--text)', fontSize: '13px' }}
                                            >
                                                <option value={1}>{t.days1 || L.days1}</option>
                                                <option value={2}>{t.days2 || L.days2}</option>
                                                <option value={3}>{t.days3 || L.days3}</option>
                                                <option value={5}>{t.days5 || L.days5}</option>
                                                <option value={7}>{t.days7 || L.days7}</option>
                                                <option value={14}>{t.days14 || L.days14}</option>
                                                <option value={30}>{t.days30 || L.days30}</option>
                                            </select>
                                            <div className="hint">{t.reminderDaysHint || L.reminderDaysHint}</div>
                                        </div>
                                        <div className="field" style={{ margin: 0 }}>
                                            <label>{t.reminderTimeLabel || L.reminderTimeLabel}</label>
                                            <input
                                                type="time"
                                                value={formData.reminderTime || '10:00'}
                                                onChange={e => setFormData({ ...formData, reminderTime: e.target.value })}
                                                style={{ width: '100%', background: 'var(--field)', border: '1px solid var(--field-border)', borderRadius: '10px', padding: '10px 12px', color: 'var(--text)', fontSize: '13px' }}
                                            />
                                            <div className="hint">{t.reminderTimeHint || L.reminderTimeHint}</div>
                                        </div>
                                    </div>
                                    <div style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.25)', borderRadius: '10px', padding: '12px', fontSize: '12.5px', color: '#86efac', lineHeight: 1.5 }}>
                                        {t.reminderSuccessMsg1 || L.reminderSuccessMsg1} <strong>{formData.reminderTime || '10:00'}</strong> {t.reminderSuccessMsg2 ?? L.reminderSuccessMsg2}
                                    </div>
                                </div>
                            )}
                                                        {/* WhatsApp Scanner */}
                            <div style={{ marginTop: '20px', borderTop: '1px solid var(--card-border)', paddingTop: '20px' }}>
                                <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text)', marginBottom: '6px' }}>{L.personalWaTitle}</div>
                                <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginBottom: '16px' }}>{L.personalWaSub}</p>

                                {waStatus === 'DISCONNECTED' || waStatus === 'ERROR' ? (
                                    <button onClick={handleConnectWhatsApp} disabled={waLoading} className="upload-btn" style={{ background: 'var(--grad)', color: '#fff', border: 'none', padding: '10px 16px' }}>
                                        {waLoading ? L.waStarting : L.waConnectBtn}
                                    </button>
                                ) : waStatus === 'STARTING_SERVICE' || waStatus === 'STARTING' ? (
                                    <div style={{ background: '#fff', padding: '16px', borderRadius: '12px', display: 'inline-block' }}>
                                        {waQr ? <QRCodeSVG value={waQr} size={200} /> : <div style={{ width: 200, height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ color: '#000' }}>{L.waGeneratingQr}</span></div>}
                                        <p style={{ color: '#000', fontSize: '12px', fontWeight: 600, marginTop: '12px', textAlign: 'center' }}>{L.waScanHint}</p>
                                    </div>
                                ) : (
                                    <div style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid var(--green)', padding: '16px', borderRadius: '12px', display: 'inline-block' }}>
                                        <div style={{ color: 'var(--green)', fontWeight: 700, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                                            {L.waConnectedActive}
                                        </div>
                                        <button onClick={handleDisconnectWhatsApp} disabled={waLoading} className="upload-btn" style={{ marginTop: '12px', color: 'var(--red)', borderColor: 'rgba(248,113,113,0.3)', background: 'rgba(248,113,113,0.1)' }}>
                                            {waLoading ? L.waDisconnecting : L.waDisconnectBtn}
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    
                    {/* Branding & Signatory */}
                    <div className="card" id="branding">
                        <div className="card-head">
                            <div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="3" /></svg></div>
                            <div><h2>{L.brandingSignatureTitle}</h2><p>{L.brandingSignatureSub}</p></div>
                        </div>
                        <div className="row2" style={{ alignItems: 'flex-start' }}>
                            {/* Logo Left */}
                            <div>
                                <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: '#A8B0D6', marginBottom: '12px' }}>{L.businessLogo}</label>
                                <div className="upload-row" style={{ marginTop: 0 }}>
                                    <label className="upload-box">
                                        {formData.logo ? (
                                            <>
                                                <img src={formData.logo} alt="Logo" />
                                                <div className="verified-tick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20 6L9 17l-5-5" /></svg></div>
                                            </>
                                        ) : (
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="3" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" /></svg>
                                        )}
                                        <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleLogoChange} />
                                    </label>
                                    <div>
                                        <label className="upload-btn" style={{ marginBottom: '6px', padding: '7px 12px', fontSize: '12px' }}>
                                            {L.uploadLogo}
                                            <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleLogoChange} />
                                        </label>
                                        <div className="hint" style={{ margin: 0 }}>{L.logoHint}</div>
                                    </div>
                                </div>
                            </div>

                            {/* Signature Right */}
                            <div>
                                <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: '#A8B0D6', marginBottom: '12px' }}>{L.authorizedSignature}</label>
                                <div className="field" style={{ marginBottom: '8px' }}>
                                    <input type="text" value={formData.owner_name || ''} onChange={e => setFormData({ ...formData, owner_name: e.target.value })} placeholder={L.signatoryNamePlaceholder} style={{ padding: '8px 12px', fontSize: '13px' }} />
                                </div>
                                <div className="signature-pad" onClick={() => setIsSignatureModalOpen(true)} style={{ cursor: 'pointer', height: '60px', maxWidth: '100%', marginBottom: '8px', border: '1px solid var(--field-border)' }}>
                                    {formData.signature ? (
                                        <img src={formData.signature} alt="Signature" />
                                    ) : (
                                        <span style={{ fontSize: '20px', color: 'var(--text-faint)' }}>{formData.owner_name || L.drawSignature}</span>
                                    )}
                                </div>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <button type="button" className="upload-btn" onClick={() => setIsSignatureModalOpen(true)} style={{ padding: '6px 10px', fontSize: '12px', flex: 1, justifyContent: 'center' }}>
                                        {L.draw}
                                    </button>
                                    <label className="upload-btn" style={{ padding: '6px 10px', fontSize: '12px', flex: 1, justifyContent: 'center' }}>
                                        {L.upload}
                                        <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleSignatureChange} />
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Terms */}
                    <div className="card" id="terms">
                        <div className="card-head">
                            <div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" /></svg></div>
                            <div><h2>{L.defaultTermsTitle}</h2><p>{L.defaultTermsSub}</p></div>
                        </div>
                        <div className="field">
                            <label>{L.termsLabel} <span className="opt">({L.termsOpt})</span></label>
                            <div className="terms-box">
                                <textarea
                                    maxLength={500}
                                    value={formData.terms_and_conditions || ''}
                                    onChange={e => setFormData({ ...formData, terms_and_conditions: e.target.value })}
                                    placeholder={L.termsPlaceholderSample}
                                />
                            </div>
                            <div className="char-count">{(formData.terms_and_conditions || '').length}/500</div>
                            <div className="hint">{L.termsHint}</div>
                        </div>
                    </div>

                    {/* Features & Modules */}
                    <div className="settings-section" id="modules">
                        <div className="section-header">
                            <div className="section-header-top">
                                <div className="section-title-group">
                                    <div className="section-icon">▦</div>
                                    <div className="section-title">{t.featuresAndModules || L.featuresAndModules}</div>
                                </div>
                                <button type="button" className="close-btn" onClick={() => setFeaturesOpen(!featuresOpen)}>
                                    {featuresOpen ? L.closeUp : L.openDown}
                                </button>
                            </div>
                            <div className="section-desc">{L.modulesSub}</div>
                        </div>
                        <div className={`bs-collapse ${featuresOpen ? 'open' : ''}`}><div>
                            {MODULES.map(mod => (
                                <div key={mod.id} className="module-row" onClick={() => {
                                    const current = formData?.modules?.[mod.id] ?? true;
                                    setFormData({ ...formData, modules: { ...formData.modules, [mod.id]: !current } });
                                }}>
                                    <div className="module-left">
                                        <div className="module-icon" style={{ background: mod.color, color: mod.iconColor }}>▦</div>
                                        <div className="module-text">
                                            <h4>{L[mod.labelKey]}</h4>
                                            <p>{L[mod.descKey]}</p>
                                        </div>
                                    </div>
                                    <div className={`toggle-box ${(formData?.modules?.[mod.id] ?? true) ? 'active' : ''}`}></div>
                                </div>
                            ))}
                        </div></div>
                    </div>

                    {/* Invoice Design */}
                    <div className="settings-section" id="design">
                        <div className="section-header">
                            <div className="section-header-top">
                                <div className="section-title-group">
                                    <div className="section-icon">🏷</div>
                                    <div className="section-title">{L.designInvoiceTitle}</div>
                                </div>
                            </div>
                            <div className="section-desc">{L.designInvoiceSub}</div>
                        </div>
                        <div className="bs-collapse open"><div>
                            <div style={{ padding: '0 16px 16px' }}>
                                <p className="bs-sec-label">{L.invoiceColorTheme}</p>
                                <div className="bs-theme-grid">
                                    {Object.entries(THEMES).map(([id, theme]) => (
                                        <button key={id} type="button" className={`bs-theme-card ${formData.invoice_template === id ? 'active' : ''}`} onClick={() => setFormData({ ...formData, invoice_template: id })}>
                                            {id === 'TEMPLATE_7'
                                                ? <div className="bs-theme-bar" style={{ background: 'repeating-linear-gradient(45deg,#1a1a1a,#1a1a1a 6px,#2a2a2a 6px,#2a2a2a 12px)', borderBottom: '1px solid #272d42' }} />
                                                : <div className="bs-theme-bar" style={{ background: theme.accent }} />
                                            }
                                            <div className="bs-theme-label">
                                                {L[theme.nameKey]}
                                                {formData.invoice_template === id && (
                                                    <svg viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="3" width="14" height="14"><polyline points="20 6 9 17 4 12" /></svg>
                                                )}
                                            </div>
                                        </button>
                                    ))}
                                </div>
                                <p className="bs-sec-label">{L.invoiceTableLayout}</p>
                                <div className="bs-layout-grid">
                                    {LAYOUTS.map(l => (
                                        <button key={l.id} type="button" className={`bs-layout-card ${formData.invoice_layout === l.id ? 'active' : ''}`} onClick={() => setFormData({ ...formData, invoice_layout: l.id })}>
                                            <div className="bs-mini">
                                                <i style={{ width: '100%' }}></i>
                                                <i style={{ width: '70%' }}></i>
                                                <i style={{ width: '85%' }}></i>
                                            </div>
                                            <span>{L[l.nameKey]}</span>
                                            <small>{L[l.descKey]}</small>
                                        </button>
                                    ))}
                                </div>
                                <p className="bs-sec-label">{L.logoAlignment}</p>
                                <div className="bs-align-grid">
                                    {[
                                        { id: 'LEFT', name: L.alignLeft },
                                        { id: 'CENTER', name: L.alignCenter },
                                        { id: 'RIGHT', name: L.alignRight },
                                    ].map(a => (
                                        <button key={a.id} type="button" className={`bs-align-card ${formData.logo_position === a.id ? 'active' : ''}`} onClick={() => setFormData({ ...formData, logo_position: a.id })}>
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                {a.id === 'LEFT' && <><line x1="3" y1="12" x2="21" y2="12" /><polyline points="3 6 9 12 3 18" /></>}
                                                {a.id === 'CENTER' && <><polyline points="6 9 12 3 18 9" /><line x1="12" y1="3" x2="12" y2="21" /></>}
                                                {a.id === 'RIGHT' && <><line x1="3" y1="12" x2="21" y2="12" /><polyline points="15 6 21 12 15 18" /></>}
                                            </svg>
                                            <span>{a.name}</span>
                                        </button>
                                    ))}
                                </div>
                                <div className="bs-preview-wrap">
                                    <div className="bs-preview-label">
                                        <span style={{ fontSize: '11.5px', color: 'var(--text-faint)', fontWeight: 600 }}>
                                            <span className="bs-preview-dot" />{L.liveDemoPreview}
                                        </span>
                                        <span className="bs-badge">{L.sampleData}</span>
                                    </div>
                                    {formData.invoice_template === 'TEMPLATE_8' ? (
                                        <div style={{ padding: '20px', background: '#fff', borderRadius: '10px', color: '#1a1a2e', display: 'flex', flexDirection: 'column', border: '1px solid #1a1a2e' }}>
                                            <div style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '12px', paddingBottom: '10px' }}>{L.previewTaxInvoice}</div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                                    {formData.logo ? <img src={formData.logo} alt="Logo" style={{ height: '30px' }} /> : <div style={{ width: '30px', height: '30px', background: '#e2e8f0', borderRadius: '4px' }}></div>}
                                                    <div>
                                                        <div style={{ fontWeight: 'bold', fontSize: '13px' }}>{(formData.business_name || formData.name || t.yourBusinessName || L.yourBusinessName).toUpperCase()}</div>
                                                        <div style={{ fontSize: '9px', color: '#64748b' }}>{formData.address || L.businessAddress}</div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div style={{ display: 'flex', borderTop: '1px solid #1a1a2e', borderBottom: '1px solid #1a1a2e', marginTop: '12px' }}>
                                                <div style={{ flex: 1, padding: '8px', borderRight: '1px solid #1a1a2e' }}>
                                                    <div style={{ fontWeight: 'bold', fontSize: '9px' }}>{L.billTo}</div>
                                                    <div style={{ fontSize: '11px', marginTop: '4px' }}>{L.customerName}</div>
                                                </div>
                                                <div style={{ flex: 1, padding: '8px' }}>
                                                    <div style={{ fontWeight: 'bold', fontSize: '9px' }}>{L.invoiceDetails}</div>
                                                    <div style={{ fontSize: '11px', marginTop: '4px' }}>{L.invoiceTotal}: ₹ 24,500</div>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div style={{ padding: '20px', background: '#fff', borderRadius: '10px', color: '#1a1a2e', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                            <div style={{ display: 'flex', flexDirection: formData.logo_position === 'CENTER' ? 'column' : (formData.logo_position === 'RIGHT' ? 'row-reverse' : 'row'), justifyContent: 'space-between', alignItems: formData.logo_position === 'CENTER' ? 'center' : 'flex-start', textAlign: formData.logo_position === 'CENTER' ? 'center' : (formData.logo_position === 'RIGHT' ? 'right' : 'left'), gap: '16px' }}>
                                                {formData.logo ? (
                                                    <img src={formData.logo} alt="Logo" style={{ height: '36px', objectFit: 'contain' }} />
                                                ) : (
                                                    <div style={{ width: '80px', height: '36px', background: '#e2e8f0', borderRadius: '4px' }}></div>
                                                )}
                                                <div style={{ flex: 1 }}>
                                                    <h3 style={{ margin: 0, fontSize: '16px', color: THEMES[formData.invoice_template as keyof typeof THEMES]?.accent || THEMES.TEMPLATE_1.accent, fontWeight: 700 }}>{formData.name || t.yourBusinessName || L.yourBusinessName}</h3>
                                                    <p style={{ margin: '2px 0 0', fontSize: '10px', color: '#64748b' }}>{formData.address || L.yourBusinessAddress}</p>
                                                </div>
                                            </div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '2px solid #f1f5f9', borderBottom: '2px solid #f1f5f9', padding: '10px 0' }}>
                                                <div>
                                                    <p style={{ fontSize: '9px', color: '#94a3b8', margin: 0 }}>{L.billedTo}</p>
                                                    <p style={{ fontSize: '11px', fontWeight: 600, margin: '1px 0 0' }}>{L.customerName}</p>
                                                </div>
                                                <div style={{ textAlign: 'right' }}>
                                                    <p style={{ fontSize: '9px', color: '#94a3b8', margin: 0 }}>{L.invoiceTotal}</p>
                                                    <p style={{ fontSize: '14px', fontWeight: 800, margin: '1px 0 0', color: THEMES[formData.invoice_template as keyof typeof THEMES]?.accent || THEMES.TEMPLATE_1.accent }}>₹ 24,500</p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div></div>
                    </div>

                    {/* Preferences */}
                    <div className="card" id="prefs">
                        <div className="card-head">
                            <div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 010 20 15 15 0 010-20z" /></svg></div>
                            <div><h2>{t.preferences || L.preferences}</h2><p>{t.selectDisplayLanguage || L.selectDisplayLanguage}</p></div>
                        </div>
                        <div className="field">
                            <label>{t.language || L.language}</label>
                            <select value={localSettings.language || 'en'} onChange={e => setLocalSettings({ ...localSettings, language: e.target.value })}>
                                {languages.map(lang => (
                                    <option key={lang.code} value={lang.code}>
                                        {lang.nativeName} ({lang.name})
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Account Security */}
                    <div className="card" id="security">
                        <div className="card-head">
                            <div className="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg></div>
                            <div><h2>{t.accountSecurity || L.accountSecurity}</h2><p>{L.accountSecuritySub}</p></div>
                        </div>
                        <div className="field">
                            <label>{L.expensePinLabel}</label>
                            <input
                                type="text"
                                inputMode="numeric"
                                maxLength={4}
                                placeholder={formData.has_expense_pin ? L.pinIsSetPlaceholder : L.enter4DigitPin}
                                value={formData.expense_delete_pin || ''}
                                onChange={e => {
                                    const val = e.target.value.replace(/D/g, '');
                                    setFormData({ ...formData, expense_delete_pin: val });
                                }}
                            />
                            <div className="hint">
                                {formData.has_expense_pin
                                    ? L.pinActiveHint
                                    : L.pinSetupHint}
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <div className="save-bar">
                <button className="save-btn" onClick={handleSubmit}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3"><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" /><path d="M17 21v-8H7v8M7 3v5h8" /></svg>
                    {t.saveAllSettings || L.saveAllSettings}
                </button>
            </div>

            <SignatureModal
                isOpen={isSignatureModalOpen}
                onClose={() => setIsSignatureModalOpen(false)}
                onSave={(signatureData) => {
                    setFormData({ ...formData, signature: signatureData });
                    setIsSignatureModalOpen(false);
                }}
            />
        </div>
    );
}
