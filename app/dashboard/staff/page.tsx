'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { useStore } from '@/lib/store';
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { normalizeRole, isOwnerRole } from '@/lib/role-utils';
// jsPDF and autoTable dynamically imported below
import { downloadAndShareFile } from '@/lib/utils';
import { translations } from '@/lib/translations';

const DATE_LOCALES: Record<string, string> = {
    en: 'en-GB',
    hi: 'hi-IN',
    gu: 'gu-IN',
    mr: 'mr-IN',
    ta: 'ta-IN',
    te: 'te-IN',
    bn: 'bn-IN',
    kn: 'kn-IN',
    ml: 'ml-IN',
    pa: 'pa-IN',
};

const STAFF_I18N: Record<string, any> = {
    en: {
        staffTitle: 'BillGST Staff',
        attendanceManager: 'Attendance Manager',
        monthlyPdfTitle: 'Monthly Attendance PDF Report (Download / Print / Share)',
        pdfReport: 'PDF Report',
        searchNamePlaceholder: 'Search name...',
        addStaffMember: 'Add Staff Member',
        editStaffMember: 'Edit Staff Member',
        addBtn: 'Add',
        allPresent: 'All Present',
        present: 'Present',
        absent: 'Absent',
        halfDay: 'Half Day',
        halfShort: 'Half',
        leave: 'Leave',
        all: 'All',
        noStaffFound: 'No staff found',
        addNewStaff: 'Add New Staff',
        deletedBadge: 'Deleted',
        editStaffDetails: 'Edit Staff Details',
        confirmDeleteStaff: 'Delete {name}?',
        staffRemoved: 'Staff removed',
        details: 'Details',
        uploadStaffPhoto: 'Upload staff photo',
        photo: 'Photo',
        fullName: 'Full Name',
        namePlaceholder: 'e.g. Dilip Kumar',
        phoneNumber: 'Phone Number (Mobile)',
        phonePlaceholder: 'e.g. 9876543210',
        roleDesignation: 'Role / Designation',
        salaryCalcType: 'Salary Calculation Type',
        dailyWage: 'Daily Wage',
        monthlySalary: 'Monthly Salary',
        dailyWageRate: 'Daily Wage Rate (₹ / Day)',
        dailyWagePlaceholder: 'e.g. 500',
        monthlySalaryLabel: 'Monthly Salary (₹ / Month)',
        monthlySalaryPlaceholder: 'e.g. 15000',
        advanceBalance: 'Advance Balance (₹)',
        advancePlaceholder: 'e.g. 0',
        saving: 'Saving...',
        updateStaff: 'Update Staff',
        saveStaff: 'Save Staff',
        shiftTimings: 'Shift Timings',
        inTime: 'IN TIME',
        inTimeTitle: 'Enter Staff In Time',
        outTime: 'OUT TIME',
        outTimeTitle: 'Enter Staff Out Time',
        noteRemark: 'Note / Remark',
        notePlaceholder: 'e.g. 1 hour late / overtime...',
        salaryType: 'Salary Type',
        daily: 'Daily',
        monthly: 'Monthly',
        advance: 'Advance',
        editStaff: 'Edit Staff',
        salarySlip: 'Salary Slip',
        masterPdfOptions: 'Master PDF Options',
        salarySlipOptions: 'Salary Slip Options',
        selectMonthForPdf: 'Select Month for PDF',
        print: 'Print',
        printFromViewer: 'Please print from the PDF viewer',
        markedAllPresent: 'Marked all as present ✓',
        compressingPhoto: 'Compressing photo...',
        photoReady: 'Photo ready!',
        photoCompressFailed: 'Failed to compress photo',
        compressingAndSaving: 'Compressing and saving...',
        photoUpdated: 'Photo updated!',
        photoUpdateFailed: 'Failed to update photo',
        staffNameRequired: 'Staff name is required',
        masterReportReady: 'Master Report Ready!',
        salarySlipReady: 'Salary Slip Ready!',
        pdfSaveFailed: 'Failed to save PDF',
        edit: 'Edit',
        delete: 'Delete',
        cancel: 'Cancel',
        close: 'Close',
        view: 'View',
        share: 'Share',
        download: 'Download',
        phone: 'Phone',
        roles: {
            Worker: 'Worker',
            Manager: 'Manager',
            Accountant: 'Accountant',
            Sales: 'Sales',
            Cook: 'Cook',
            Driver: 'Driver',
            Housekeeping: 'Housekeeping',
            Security: 'Security',
            Gardener: 'Gardener',
            Helper: 'Helper',
            Other: 'Other',
        },
    },
    hi: {
        staffTitle: 'BillGST स्टाफ',
        attendanceManager: 'हाजिरी मैनेजर',
        monthlyPdfTitle: 'मासिक हाजिरी PDF रिपोर्ट (डाउनलोड / प्रिंट / शेयर करें)',
        pdfReport: 'PDF रिपोर्ट',
        searchNamePlaceholder: 'नाम खोजें...',
        addStaffMember: 'नया स्टाफ जोड़ें',
        editStaffMember: 'स्टाफ विवरण बदलें',
        addBtn: 'जोड़ें',
        allPresent: 'सभी उपस्थित',
        present: 'उपस्थित',
        absent: 'अनुपस्थित',
        halfDay: 'हाफ डे',
        halfShort: 'हाफ',
        leave: 'छुट्टी',
        all: 'सभी',
        noStaffFound: 'कोई स्टाफ नहीं मिला',
        addNewStaff: 'नया स्टाफ जोड़ें',
        deletedBadge: 'हटाया गया',
        editStaffDetails: 'स्टाफ विवरण संपादित करें',
        confirmDeleteStaff: '{name} को हटाएं?',
        staffRemoved: 'स्टाफ हटाया गया',
        details: 'विवरण',
        uploadStaffPhoto: 'स्टाफ फोटो अपलोड करें',
        photo: 'फोटो',
        fullName: 'पूरा नाम',
        namePlaceholder: 'जैसे दिलीप कुमार',
        phoneNumber: 'फ़ोन नंबर (मोबाइल)',
        phonePlaceholder: 'जैसे 9876543210',
        roleDesignation: 'पद / भूमिका',
        salaryCalcType: 'वेतन गणना का प्रकार',
        dailyWage: 'दैनिक वेतन',
        monthlySalary: 'मासिक वेतन',
        dailyWageRate: 'दैनिक मजदूरी दर (₹ / दिन)',
        dailyWagePlaceholder: 'जैसे 500',
        monthlySalaryLabel: 'मासिक वेतन (₹ / माह)',
        monthlySalaryPlaceholder: 'जैसे 15000',
        advanceBalance: 'एडवांस बकाया (₹)',
        advancePlaceholder: 'जैसे 0',
        saving: 'सहेजा जा रहा है...',
        updateStaff: 'स्टाफ अपडेट करें',
        saveStaff: 'स्टाफ सहेजें',
        shiftTimings: 'उपस्थिति समय (शिफ्ट)',
        inTime: 'आने का समय',
        inTimeTitle: 'आने का समय दर्ज करें',
        outTime: 'जाने का समय',
        outTimeTitle: 'जाने का समय दर्ज करें',
        noteRemark: 'टिप्पणी या कारण',
        notePlaceholder: 'जैसे 1 घंटा लेट / ओवरटाइम...',
        salaryType: 'वेतन प्रकार',
        daily: 'दैनिक',
        monthly: 'मासिक',
        advance: 'एडवांस',
        editStaff: 'स्टाफ संपादित करें',
        salarySlip: 'सैलरी स्लिप',
        masterPdfOptions: 'मास्टर PDF विकल्प',
        salarySlipOptions: 'सैलरी स्लिप विकल्प',
        selectMonthForPdf: 'PDF के लिए महीना चुनें',
        print: 'प्रिंट',
        printFromViewer: 'कृपया PDF व्यूअर से प्रिंट करें',
        markedAllPresent: 'सभी को उपस्थित मार्क किया गया ✓',
        compressingPhoto: 'फोटो कंप्रेस हो रहा है...',
        photoReady: 'फोटो तैयार है!',
        photoCompressFailed: 'फोटो कंप्रेस करने में विफल',
        compressingAndSaving: 'कंप्रेस और सेव हो रहा है...',
        photoUpdated: 'फोटो अपडेट हो गई!',
        photoUpdateFailed: 'फोटो अपडेट करने में विफल',
        staffNameRequired: 'स्टाफ का नाम डालना ज़रूरी है',
        masterReportReady: 'मास्टर रिपोर्ट तैयार है!',
        salarySlipReady: 'सैलरी स्लिप तैयार है!',
        pdfSaveFailed: 'PDF सहेजने में विफल',
        edit: 'संपादित करें',
        delete: 'हटाएं',
        cancel: 'रद्द करें',
        close: 'बंद करें',
        view: 'देखें',
        share: 'साझा करें',
        download: 'डाउनलोड',
        phone: 'फ़ोन',
        roles: {
            Worker: 'कर्मचारी',
            Manager: 'मैनेजर',
            Accountant: 'अकाउंटेंट',
            Sales: 'सेल्स',
            Cook: 'रसोइया',
            Driver: 'ड्राइवर',
            Housekeeping: 'सफाईकर्मी',
            Security: 'सुरक्षा गार्ड',
            Gardener: 'माली',
            Helper: 'हेल्पर',
            Other: 'अन्य',
        },
    },
    gu: {
        staffTitle: 'BillGST સ્ટાફ',
        attendanceManager: 'હાજરી મેનેજર',
        monthlyPdfTitle: 'માસિક હાજરી PDF રિપોર્ટ (ડાઉનલોડ / પ્રિન્ટ / શેર કરો)',
        pdfReport: 'PDF રિપોર્ટ',
        searchNamePlaceholder: 'નામ શોધો...',
        addStaffMember: 'નવો સ્ટાફ ઉમેરો',
        editStaffMember: 'સ્ટાફ વિગત બદલો',
        addBtn: 'ઉમેરો',
        allPresent: 'બધા હાજર',
        present: 'હાજર',
        absent: 'ગેરહાજર',
        halfDay: 'અડધો દિવસ',
        halfShort: 'અડધો',
        leave: 'રજા',
        all: 'બધા',
        noStaffFound: 'કોઈ સ્ટાફ મળ્યો નથી',
        addNewStaff: 'નવો સ્ટાફ ઉમેરો',
        deletedBadge: 'કાઢી નાખેલ',
        editStaffDetails: 'સ્ટાફ વિગત સંપાદિત કરો',
        confirmDeleteStaff: '{name} ને કાઢી નાખવું?',
        staffRemoved: 'સ્ટાફ દૂર કરવામાં આવ્યો',
        details: 'વિગતો',
        uploadStaffPhoto: 'સ્ટાફ ફોટો અપલોડ કરો',
        photo: 'ફોટો',
        fullName: 'પૂરું નામ',
        namePlaceholder: 'દા.ત. દિલીપ કુમાર',
        phoneNumber: 'ફોન નંબર (મોબાઇલ)',
        phonePlaceholder: 'દા.ત. 9876543210',
        roleDesignation: 'હોદ્દો / ભૂમિકા',
        salaryCalcType: 'પગાર ગણતરીનો પ્રકાર',
        dailyWage: 'દૈનિક વેતન',
        monthlySalary: 'માસિક પગાર',
        dailyWageRate: 'દૈનિક મજૂરી દર (₹ / દિવસ)',
        dailyWagePlaceholder: 'દા.ત. 500',
        monthlySalaryLabel: 'માસિક પગાર (₹ / મહિનો)',
        monthlySalaryPlaceholder: 'દા.ત. 15000',
        advanceBalance: 'એડવાન્સ બાકી (₹)',
        advancePlaceholder: 'દા.ત. 0',
        saving: 'સાચવી રહ્યું છે...',
        updateStaff: 'સ્ટાફ અપડેટ કરો',
        saveStaff: 'સ્ટાફ સાચવો',
        shiftTimings: 'શિફ્ટ સમય',
        inTime: 'આવવાનો સમય',
        inTimeTitle: 'આવવાનો સમય દાખલ કરો',
        outTime: 'જવાનો સમય',
        outTimeTitle: 'જવાનો સમય દાખલ કરો',
        noteRemark: 'નોંધ / કારણ',
        notePlaceholder: 'દા.ત. 1 કલાક મોડું / ઓવરટાઇમ...',
        salaryType: 'પગાર પ્રકાર',
        daily: 'દૈનિક',
        monthly: 'માસિક',
        advance: 'એડવાન્સ',
        editStaff: 'સ્ટાફ સંપાદિત કરો',
        salarySlip: 'પગાર સ્લિપ',
        masterPdfOptions: 'માસ્ટર PDF વિકલ્પો',
        salarySlipOptions: 'પગાર સ્લિપ વિકલ્પો',
        selectMonthForPdf: 'PDF માટે મહિનો પસંદ કરો',
        print: 'પ્રિન્ટ',
        printFromViewer: 'કૃપા કરીને PDF વ્યૂઅરમાંથી પ્રિન્ટ કરો',
        markedAllPresent: 'બધાને હાજર માર્ક કર્યા ✓',
        compressingPhoto: 'ફોટો કોમ્પ્રેસ થઈ રહ્યો છે...',
        photoReady: 'ફોટો તૈયાર છે!',
        photoCompressFailed: 'ફોટો કોમ્પ્રેસ કરવામાં નિષ્ફળ',
        compressingAndSaving: 'કોમ્પ્રેસ અને સેવ થઈ રહ્યું છે...',
        photoUpdated: 'ફોટો અપડેટ થયો!',
        photoUpdateFailed: 'ફોટો અપડેટ કરવામાં નિષ્ફળ',
        staffNameRequired: 'સ્ટાફનું નામ દાખલ કરવું જરૂરી છે',
        masterReportReady: 'માસ્ટર રિપોર્ટ તૈયાર છે!',
        salarySlipReady: 'પગાર સ્લિપ તૈયાર છે!',
        pdfSaveFailed: 'PDF સાચવવામાં નિષ્ફળ',
        edit: 'સંપાદિત કરો',
        delete: 'કાઢી નાખો',
        cancel: 'રદ કરો',
        close: 'બંધ કરો',
        view: 'જુઓ',
        share: 'શેર કરો',
        download: 'ડાઉનલોડ',
        phone: 'ફોન',
        roles: {
            Worker: 'કામદાર',
            Manager: 'મેનેજર',
            Accountant: 'એકાઉન્ટન્ટ',
            Sales: 'સેલ્સ',
            Cook: 'રસોઇયો',
            Driver: 'ડ્રાઇવર',
            Housekeeping: 'હાઉસકીપિંગ',
            Security: 'સિક્યુરિટી',
            Gardener: 'માળી',
            Helper: 'હેલ્પર',
            Other: 'અન્ય',
        },
    },
    mr: {
        staffTitle: 'BillGST कर्मचारी',
        attendanceManager: 'हजेरी व्यवस्थापक',
        monthlyPdfTitle: 'मासिक हजेरी PDF अहवाल (डाउनलोड / प्रिंट / शेअर करा)',
        pdfReport: 'PDF अहवाल',
        searchNamePlaceholder: 'नाव शोधा...',
        addStaffMember: 'नवीन कर्मचारी जोडा',
        editStaffMember: 'कर्मचारी तपशील बदला',
        addBtn: 'जोडा',
        allPresent: 'सर्व हजर',
        present: 'हजर',
        absent: 'गैरहजर',
        halfDay: 'अर्धा दिवस',
        halfShort: 'अर्धा',
        leave: 'रजा',
        all: 'सर्व',
        noStaffFound: 'कोणताही कर्मचारी सापडला नाही',
        addNewStaff: 'नवीन कर्मचारी जोडा',
        deletedBadge: 'हटवले',
        editStaffDetails: 'कर्मचारी तपशील संपादित करा',
        confirmDeleteStaff: '{name} ला हटवायचे का?',
        staffRemoved: 'कर्मचारी काढला',
        details: 'तपशील',
        uploadStaffPhoto: 'कर्मचारी फोटो अपलोड करा',
        photo: 'फोटो',
        fullName: 'पूर्ण नाव',
        namePlaceholder: 'उदा. दिलीप कुमार',
        phoneNumber: 'फोन नंबर (मोबाईल)',
        phonePlaceholder: 'उदा. 9876543210',
        roleDesignation: 'पद / भूमिका',
        salaryCalcType: 'पगार मोजणी प्रकार',
        dailyWage: 'दैनिक मजुरी',
        monthlySalary: 'मासिक पगार',
        dailyWageRate: 'दैनिक मजुरी दर (₹ / दिवस)',
        dailyWagePlaceholder: 'उदा. 500',
        monthlySalaryLabel: 'मासिक पगार (₹ / महिना)',
        monthlySalaryPlaceholder: 'उदा. 15000',
        advanceBalance: 'अॅडव्हान्स शिल्लक (₹)',
        advancePlaceholder: 'उदा. 0',
        saving: 'जतन होत आहे...',
        updateStaff: 'कर्मचारी अपडेट करा',
        saveStaff: 'कर्मचारी जतन करा',
        shiftTimings: 'शिफ्ट वेळा',
        inTime: 'येण्याची वेळ',
        inTimeTitle: 'येण्याची वेळ नोंदवा',
        outTime: 'जाण्याची वेळ',
        outTimeTitle: 'जाण्याची वेळ नोंदवा',
        noteRemark: 'टीप / कारण',
        notePlaceholder: 'उदा. 1 तास उशीर / ओव्हरटाईम...',
        salaryType: 'पगार प्रकार',
        daily: 'दैनिक',
        monthly: 'मासिक',
        advance: 'अॅडव्हान्स',
        editStaff: 'कर्मचारी संपादित करा',
        salarySlip: 'पगार स्लिप',
        masterPdfOptions: 'मास्टर PDF पर्याय',
        salarySlipOptions: 'पगार स्लिप पर्याय',
        selectMonthForPdf: 'PDF साठी महिना निवडा',
        print: 'प्रिंट',
        printFromViewer: 'कृपया PDF व्ह्यूअरमधून प्रिंट करा',
        markedAllPresent: 'सर्व हजर म्हणून नोंदवले ✓',
        compressingPhoto: 'फोटो कॉम्प्रेस होत आहे...',
        photoReady: 'फोटो तयार आहे!',
        photoCompressFailed: 'फोटो कॉम्प्रेस करण्यात अयशस्वी',
        compressingAndSaving: 'कॉम्प्रेस आणि जतन होत आहे...',
        photoUpdated: 'फोटो अपडेट झाला!',
        photoUpdateFailed: 'फोटो अपडेट करण्यात अयशस्वी',
        staffNameRequired: 'कर्मचाऱ्याचे नाव आवश्यक आहे',
        masterReportReady: 'मास्टर अहवाल तयार आहे!',
        salarySlipReady: 'पगार स्लिप तयार आहे!',
        pdfSaveFailed: 'PDF जतन करण्यात अयशस्वी',
        edit: 'संपादित करा',
        delete: 'हटवा',
        cancel: 'रद्द करा',
        close: 'बंद करा',
        view: 'पहा',
        share: 'शेअर करा',
        download: 'डाउनलोड',
        phone: 'फोन',
        roles: {
            Worker: 'कामगार',
            Manager: 'व्यवस्थापक',
            Accountant: 'अकाउंटंट',
            Sales: 'विक्री',
            Cook: 'स्वयंपाकी',
            Driver: 'ड्रायव्हर',
            Housekeeping: 'हाऊसकीपिंग',
            Security: 'सुरक्षा रक्षक',
            Gardener: 'माळी',
            Helper: 'मदतनीस',
            Other: 'इतर',
        },
    },
    ta: {
        staffTitle: 'BillGST ஊழியர்கள்',
        attendanceManager: 'வருகை மேலாளர்',
        monthlyPdfTitle: 'மாதாந்திர வருகை PDF அறிக்கை (பதிவிறக்க / அச்சிட / பகிர)',
        pdfReport: 'PDF அறிக்கை',
        searchNamePlaceholder: 'பெயரைத் தேடு...',
        addStaffMember: 'ஊழியரைச் சேர்',
        editStaffMember: 'ஊழியர் விவரம் திருத்து',
        addBtn: 'சேர்',
        allPresent: 'அனைவரும் வருகை',
        present: 'வருகை',
        absent: 'விடுப்பு',
        halfDay: 'அரை நாள்',
        halfShort: 'அரை',
        leave: 'விடுமுறை',
        all: 'அனைத்தும்',
        noStaffFound: 'ஊழியர்கள் இல்லை',
        addNewStaff: 'புதிய ஊழியரைச் சேர்',
        deletedBadge: 'நீக்கப்பட்டது',
        editStaffDetails: 'ஊழியர் விவரங்களைத் திருத்து',
        confirmDeleteStaff: '{name} ஐ நீக்கவா?',
        staffRemoved: 'ஊழியர் நீக்கப்பட்டார்',
        details: 'விவரங்கள்',
        uploadStaffPhoto: 'ஊழியர் புகைப்படம் பதிவேற்று',
        photo: 'புகைப்படம்',
        fullName: 'முழுப் பெயர்',
        namePlaceholder: 'எ.கா. திலீப் குமார்',
        phoneNumber: 'தொலைபேசி எண் (மொபைல்)',
        phonePlaceholder: 'எ.கா. 9876543210',
        roleDesignation: 'பதவி / பொறுப்பு',
        salaryCalcType: 'சம்பள கணக்கீட்டு வகை',
        dailyWage: 'தினசரி கூலி',
        monthlySalary: 'மாதாந்திர சம்பளம்',
        dailyWageRate: 'தினசரி கூலி விகிதம் (₹ / நாள்)',
        dailyWagePlaceholder: 'எ.கா. 500',
        monthlySalaryLabel: 'மாதாந்திர சம்பளம் (₹ / மாதம்)',
        monthlySalaryPlaceholder: 'எ.கா. 15000',
        advanceBalance: 'முன்பணம் நிலுவை (₹)',
        advancePlaceholder: 'எ.கா. 0',
        saving: 'சேமிக்கிறது...',
        updateStaff: 'ஊழியரைப் புதுப்பி',
        saveStaff: 'ஊழியரைச் சேமி',
        shiftTimings: 'பணி நேரம்',
        inTime: 'வந்த நேரம்',
        inTimeTitle: 'வந்த நேரத்தை உள்ளிடவும்',
        outTime: 'சென்ற நேரம்',
        outTimeTitle: 'சென்ற நேரத்தை உள்ளிடவும்',
        noteRemark: 'குறிப்பு / காரணம்',
        notePlaceholder: 'எ.கா. 1 மணி நேரம் தாமதம் / ஓவர்டைம்...',
        salaryType: 'சம்பள வகை',
        daily: 'தினசரி',
        monthly: 'மாதாந்திர',
        advance: 'முன்பணம்',
        editStaff: 'ஊழியரைத் திருத்து',
        salarySlip: 'சம்பள சீட்டு',
        masterPdfOptions: 'மாஸ்டர் PDF விருப்பங்கள்',
        salarySlipOptions: 'சம்பள சீட்டு விருப்பங்கள்',
        selectMonthForPdf: 'PDF க்கு மாதத்தைத் தேர்ந்தெடுக்கவும்',
        print: 'அச்சிடு',
        printFromViewer: 'PDF பார்வையாளரிலிருந்து அச்சிடவும்',
        markedAllPresent: 'அனைவரும் வருகையாக குறிக்கப்பட்டது ✓',
        compressingPhoto: 'புகைப்படம் சுருக்கப்படுகிறது...',
        photoReady: 'புகைப்படம் தயார்!',
        photoCompressFailed: 'புகைப்படம் சுருக்க முடியவில்லை',
        compressingAndSaving: 'சுருக்கி சேமிக்கிறது...',
        photoUpdated: 'புகைப்படம் புதுப்பிக்கப்பட்டது!',
        photoUpdateFailed: 'புகைப்படம் புதுப்பிக்க முடியவில்லை',
        staffNameRequired: 'ஊழியர் பெயர் அவசியம்',
        masterReportReady: 'மாஸ்டர் அறிக்கை தயார்!',
        salarySlipReady: 'சம்பள சீட்டு தயார்!',
        pdfSaveFailed: 'PDF சேமிக்க முடியவில்லை',
        edit: 'திருத்து',
        delete: 'நீக்கு',
        cancel: 'ரத்து',
        close: 'மூடு',
        view: 'பார்',
        share: 'பகிர்',
        download: 'பதிவிறக்கு',
        phone: 'தொலைபேசி',
        roles: {
            Worker: 'தொழிலாளி',
            Manager: 'மேலாளர்',
            Accountant: 'கணக்காளர்',
            Sales: 'விற்பனை',
            Cook: 'சமையல்காரர்',
            Driver: 'ஓட்டுநர்',
            Housekeeping: 'சுத்தம் செய்பவர்',
            Security: 'காவலாளி',
            Gardener: 'தோட்டக்காரர்',
            Helper: 'உதவியாளர்',
            Other: 'மற்றவை',
        },
    },
    te: {
        staffTitle: 'BillGST సిబ్బంది',
        attendanceManager: 'హాజరు మేనేజర్',
        monthlyPdfTitle: 'నెలవారీ హాజరు PDF నివేదిక (డౌన్‌లోడ్ / ప్రింట్ / షేర్)',
        pdfReport: 'PDF నివేదిక',
        searchNamePlaceholder: 'పేరు శోధించండి...',
        addStaffMember: 'సిబ్బందిని జోడించండి',
        editStaffMember: 'సిబ్బంది వివరాలను మార్చండి',
        addBtn: 'జోడించు',
        allPresent: 'అందరూ హాజరు',
        present: 'హాజరు',
        absent: 'గైర్హాజరు',
        halfDay: 'సగం రోజు',
        halfShort: 'సగం',
        leave: 'సెలవు',
        all: 'అన్నీ',
        noStaffFound: 'సిబ్బంది కనుగొనబడలేదు',
        addNewStaff: 'కొత్త సిబ్బందిని జోడించండి',
        deletedBadge: 'తొలగించబడింది',
        editStaffDetails: 'సిబ్బంది వివరాలను సవరించండి',
        confirmDeleteStaff: '{name} ని తొలగించాలా?',
        staffRemoved: 'సిబ్బంది తొలగించబడ్డారు',
        details: 'వివరాలు',
        uploadStaffPhoto: 'సిబ్బంది ఫోటో అప్‌లోడ్ చేయండి',
        photo: 'ఫోటో',
        fullName: 'పూర్తి పేరు',
        namePlaceholder: 'ఉదా. దిలీప్ కుమార్',
        phoneNumber: 'ఫోన్ నంబర్ (మొబైల్)',
        phonePlaceholder: 'ఉదా. 9876543210',
        roleDesignation: 'హోదా / పాత్ర',
        salaryCalcType: 'జీతం లెక్కింపు రకం',
        dailyWage: 'రోజువారీ వేతనం',
        monthlySalary: 'నెలవారీ జీతం',
        dailyWageRate: 'రోజువారీ వేతనం రేటు (₹ / రోజు)',
        dailyWagePlaceholder: 'ఉదా. 500',
        monthlySalaryLabel: 'నెలవారీ జీతం (₹ / నెల)',
        monthlySalaryPlaceholder: 'ఉదా. 15000',
        advanceBalance: 'అడ్వాన్స్ బ్యాలెన్స్ (₹)',
        advancePlaceholder: 'ఉదా. 0',
        saving: 'సేవ్ అవుతోంది...',
        updateStaff: 'సిబ్బందిని అప్‌డేట్ చేయండి',
        saveStaff: 'సిబ్బందిని సేవ్ చేయండి',
        shiftTimings: 'షిఫ్ట్ సమయాలు',
        inTime: 'వచ్చిన సమయం',
        inTimeTitle: 'వచ్చిన సమయాన్ని నమోదు చేయండి',
        outTime: 'వెళ్ళిన సమయం',
        outTimeTitle: 'వెళ్ళిన సమయాన్ని నమోదు చేయండి',
        noteRemark: 'గమనిక / కారణం',
        notePlaceholder: 'ఉదా. 1 గంట ఆలస్యం / ఓవర్‌టైమ్...',
        salaryType: 'జీతం రకం',
        daily: 'రోజువారీ',
        monthly: 'నెలవారీ',
        advance: 'అడ్వాన్స్',
        editStaff: 'సిబ్బందిని సవరించండి',
        salarySlip: 'జీతం స్లిప్',
        masterPdfOptions: 'మాస్టర్ PDF ఎంపికలు',
        salarySlipOptions: 'జీతం స్లిప్ ఎంపికలు',
        selectMonthForPdf: 'PDF కోసం నెలను ఎంచుకోండి',
        print: 'ప్రింట్',
        printFromViewer: 'దయచేసి PDF వ్యూయర్ నుండి ప్రింట్ చేయండి',
        markedAllPresent: 'అందరినీ హాజరుగా గుర్తించారు ✓',
        compressingPhoto: 'ఫోటో కంప్రెస్ అవుతోంది...',
        photoReady: 'ఫోటో సిద్ధంగా ఉంది!',
        photoCompressFailed: 'ఫోటో కంప్రెస్ చేయడంలో విఫలమైంది',
        compressingAndSaving: 'కంప్రెస్ చేసి సేవ్ చేస్తోంది...',
        photoUpdated: 'ఫోటో అప్‌డేట్ చేయబడింది!',
        photoUpdateFailed: 'ఫోటో అప్‌డేట్ చేయడంలో విఫలమైంది',
        staffNameRequired: 'సిబ్బంది పేరు అవసరం',
        masterReportReady: 'మాస్టర్ నివేదిక సిద్ధంగా ఉంది!',
        salarySlipReady: 'జీతం స్లిప్ సిద్ధంగా ఉంది!',
        pdfSaveFailed: 'PDF సేవ్ చేయడంలో విఫలమైంది',
        edit: 'సవరించు',
        delete: 'తొలగించు',
        cancel: 'రద్దు',
        close: 'మూసివేయి',
        view: 'చూడు',
        share: 'షేర్',
        download: 'డౌన్‌లోడ్',
        phone: 'ఫోన్',
        roles: {
            Worker: 'కార్మికుడు',
            Manager: 'మేనేజర్',
            Accountant: 'అకౌంటెంట్',
            Sales: 'సేల్స్',
            Cook: 'వంటవాడు',
            Driver: 'డ్రైవర్',
            Housekeeping: 'హౌస్‌కీపింగ్',
            Security: 'సెక్యూరిటీ',
            Gardener: 'తోటమాలి',
            Helper: 'సహాయకుడు',
            Other: 'ఇతరులు',
        },
    },
    bn: {
        staffTitle: 'BillGST স্টাফ',
        attendanceManager: 'হাজিরা ম্যানেজার',
        monthlyPdfTitle: 'মাসিক হাজিরা PDF রিপোর্ট (ডাউনলোড / প্রিন্ট / শেয়ার)',
        pdfReport: 'PDF রিপোর্ট',
        searchNamePlaceholder: 'নাম খুঁজুন...',
        addStaffMember: 'নতুন স্টাফ যোগ করুন',
        editStaffMember: 'স্টাফ তথ্য পরিবর্তন করুন',
        addBtn: 'যোগ',
        allPresent: 'সবাই উপস্থিত',
        present: 'উপস্থিত',
        absent: 'অনুপস্থিত',
        halfDay: 'অর্ধেক দিন',
        halfShort: 'অর্ধেক',
        leave: 'ছুটি',
        all: 'সব',
        noStaffFound: 'কোনো স্টাফ পাওয়া যায়নি',
        addNewStaff: 'নতুন স্টাফ যোগ করুন',
        deletedBadge: 'মুছে ফেলা',
        editStaffDetails: 'স্টাফ তথ্য সম্পাদনা করুন',
        confirmDeleteStaff: '{name} কে মুছে ফেলবেন?',
        staffRemoved: 'স্টাফ সরানো হয়েছে',
        details: 'বিবরণ',
        uploadStaffPhoto: 'স্টাফের ছবি আপলোড করুন',
        photo: 'ছবি',
        fullName: 'পুরো নাম',
        namePlaceholder: 'যেমন দিলীপ কুমার',
        phoneNumber: 'ফোন নম্বর (মোবাইল)',
        phonePlaceholder: 'যেমন 9876543210',
        roleDesignation: 'পদবী / ভূমিকা',
        salaryCalcType: 'বেতন গণনার ধরন',
        dailyWage: 'দৈনিক মজুরি',
        monthlySalary: 'মাসিক বেতন',
        dailyWageRate: 'দৈনিক মজুরি হার (₹ / দিন)',
        dailyWagePlaceholder: 'যেমন 500',
        monthlySalaryLabel: 'মাসিক বেতন (₹ / মাস)',
        monthlySalaryPlaceholder: 'যেমন 15000',
        advanceBalance: 'অগ্রিম বকেয়া (₹)',
        advancePlaceholder: 'যেমন 0',
        saving: 'সংরক্ষণ হচ্ছে...',
        updateStaff: 'স্টাফ আপডেট করুন',
        saveStaff: 'স্টাফ সংরক্ষণ করুন',
        shiftTimings: 'শিফট সময়',
        inTime: 'আসার সময়',
        inTimeTitle: 'আসার সময় লিখুন',
        outTime: 'যাওয়ার সময়',
        outTimeTitle: 'যাওয়ার সময় লিখুন',
        noteRemark: 'নোট / মন্তব্য',
        notePlaceholder: 'যেমন ১ ঘণ্টা দেরি / ওভারটাইম...',
        salaryType: 'বেতনের ধরন',
        daily: 'দৈনিক',
        monthly: 'মাসিক',
        advance: 'অগ্রিম',
        editStaff: 'স্টাফ সম্পাদনা করুন',
        salarySlip: 'বেতন স্লিপ',
        masterPdfOptions: 'মাস্টার PDF বিকল্প',
        salarySlipOptions: 'বেতন স্লিপ বিকল্প',
        selectMonthForPdf: 'PDF এর জন্য মাস নির্বাচন করুন',
        print: 'প্রিন্ট',
        printFromViewer: 'অনুগ্রহ করে PDF ভিউয়ার থেকে প্রিন্ট করুন',
        markedAllPresent: 'সবাইকে উপস্থিত চিহ্নিত করা হয়েছে ✓',
        compressingPhoto: 'ছবি কম্প্রেস হচ্ছে...',
        photoReady: 'ছবি প্রস্তুত!',
        photoCompressFailed: 'ছবি কম্প্রেস করতে ব্যর্থ',
        compressingAndSaving: 'কম্প্রেস এবং সেভ হচ্ছে...',
        photoUpdated: 'ছবি আপডেট হয়েছে!',
        photoUpdateFailed: 'ছবি আপডেট করতে ব্যর্থ',
        staffNameRequired: 'স্টাফের নাম আবশ্যক',
        masterReportReady: 'মাস্টার রিপোর্ট প্রস্তুত!',
        salarySlipReady: 'বেতন স্লিপ প্রস্তুত!',
        pdfSaveFailed: 'PDF সংরক্ষণ করতে ব্যর্থ',
        edit: 'সম্পাদনা',
        delete: 'মুছুন',
        cancel: 'বাতিল',
        close: 'বন্ধ',
        view: 'দেখুন',
        share: 'শেয়ার',
        download: 'ডাউনলোড',
        phone: 'ফোন',
        roles: {
            Worker: 'কর্মী',
            Manager: 'ম্যানেজার',
            Accountant: 'হিসাবরক্ষক',
            Sales: 'সেলস',
            Cook: 'বাবুর্চি',
            Driver: 'ড্রাইভার',
            Housekeeping: 'হাউসকিপিং',
            Security: 'নিরাপত্তা',
            Gardener: 'মালি',
            Helper: 'সহকারী',
            Other: 'অন্যান্য',
        },
    },
    kn: {
        staffTitle: 'BillGST ಸಿಬ್ಬಂದಿ',
        attendanceManager: 'ಹಾಜರಾತಿ ವ್ಯವಸ್ಥಾಪಕ',
        monthlyPdfTitle: 'ಮಾಸಿಕ ಹಾಜರಾತಿ PDF ವರದಿ (ಡೌನ್‌ಲೋಡ್ / ಪ್ರಿಂಟ್ / ಹಂಚಿ)',
        pdfReport: 'PDF ವರದಿ',
        searchNamePlaceholder: 'ಹೆಸರು ಹುಡುಕಿ...',
        addStaffMember: 'ಸಿಬ್ಬಂದಿ ಸೇರಿಸಿ',
        editStaffMember: 'ಸಿಬ್ಬಂದಿ ವಿವರ ಬದಲಿಸಿ',
        addBtn: 'ಸೇರಿಸಿ',
        allPresent: 'ಎಲ್ಲರೂ ಹಾಜರು',
        present: 'ಹಾಜರು',
        absent: 'ಗೈರು',
        halfDay: 'ಅರ್ಧ ದಿನ',
        halfShort: 'ಅರ್ಧ',
        leave: 'ರಜೆ',
        all: 'ಎಲ್ಲಾ',
        noStaffFound: 'ಯಾವುದೇ ಸಿಬ್ಬಂದಿ ಕಂಡುಬಂದಿಲ್ಲ',
        addNewStaff: 'ಹೊಸ ಸಿಬ್ಬಂದಿ ಸೇರಿಸಿ',
        deletedBadge: 'ಅಳಿಸಲಾಗಿದೆ',
        editStaffDetails: 'ಸಿಬ್ಬಂದಿ ವಿವರಗಳನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಿ',
        confirmDeleteStaff: '{name} ಅವರನ್ನು ಅಳಿಸಬೇಕೇ?',
        staffRemoved: 'ಸಿಬ್ಬಂದಿಯನ್ನು ತೆಗೆದುಹಾಕಲಾಗಿದೆ',
        details: 'ವಿವರಗಳು',
        uploadStaffPhoto: 'ಸಿಬ್ಬಂದಿ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
        photo: 'ಫೋಟೋ',
        fullName: 'ಪೂರ್ಣ ಹೆಸರು',
        namePlaceholder: 'ಉದಾ. ದಿಲೀಪ್ ಕುಮಾರ್',
        phoneNumber: 'ಫೋನ್ ಸಂಖ್ಯೆ (ಮೊಬೈಲ್)',
        phonePlaceholder: 'ಉದಾ. 9876543210',
        roleDesignation: 'ಹುದ್ದೆ / ಪಾತ್ರ',
        salaryCalcType: 'ವೇತನ ಲೆಕ್ಕಾಚಾರ ವಿಧಾನ',
        dailyWage: 'ದಿನಗೂಲಿ',
        monthlySalary: 'ಮಾಸಿಕ ವೇತನ',
        dailyWageRate: 'ದಿನಗೂಲಿ ದರ (₹ / ದಿನ)',
        dailyWagePlaceholder: 'ಉದಾ. 500',
        monthlySalaryLabel: 'ಮಾಸಿಕ ವೇತನ (₹ / ತಿಂಗಳು)',
        monthlySalaryPlaceholder: 'ಉದಾ. 15000',
        advanceBalance: 'ಮುಂಗಡ ಬಾಕಿ (₹)',
        advancePlaceholder: 'ಉದಾ. 0',
        saving: 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...',
        updateStaff: 'ಸಿಬ್ಬಂದಿ ಅಪ್‌ಡೇಟ್ ಮಾಡಿ',
        saveStaff: 'ಸಿಬ್ಬಂದಿ ಉಳಿಸಿ',
        shiftTimings: 'ಶಿಫ್ಟ್ ಸಮಯ',
        inTime: 'ಬಂದ ಸಮಯ',
        inTimeTitle: 'ಬಂದ ಸಮಯವನ್ನು ನಮೂದಿಸಿ',
        outTime: 'ಹೋದ ಸಮಯ',
        outTimeTitle: 'ಹೋದ ಸಮಯವನ್ನು ನಮೂದಿಸಿ',
        noteRemark: 'ಟಿಪ್ಪಣಿ / ಕಾರಣ',
        notePlaceholder: 'ಉದಾ. 1 ಗಂಟೆ ತಡ / ಓವರ್‌ಟೈಮ್...',
        salaryType: 'ವೇತನ ಪ್ರಕಾರ',
        daily: 'ದೈನಂದಿನ',
        monthly: 'ಮಾಸಿಕ',
        advance: 'ಮುಂಗಡ',
        editStaff: 'ಸಿಬ್ಬಂದಿ ತಿದ್ದುಪಡಿ',
        salarySlip: 'ವೇತನ ಚೀಟಿ',
        masterPdfOptions: 'ಮಾಸ್ಟರ್ PDF ಆಯ್ಕೆಗಳು',
        salarySlipOptions: 'ವೇತನ ಚೀಟಿ ಆಯ್ಕೆಗಳು',
        selectMonthForPdf: 'PDF ಗಾಗಿ ತಿಂಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        print: 'ಪ್ರಿಂಟ್',
        printFromViewer: 'ದಯವಿಟ್ಟು PDF ವೀಕ್ಷಕದಿಂದ ಪ್ರಿಂಟ್ ಮಾಡಿ',
        markedAllPresent: 'ಎಲ್ಲರನ್ನೂ ಹಾಜರು ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ ✓',
        compressingPhoto: 'ಫೋಟೋ ಕಂಪ್ರೆಸ್ ಆಗುತ್ತಿದೆ...',
        photoReady: 'ಫೋಟೋ ಸಿದ್ಧವಾಗಿದೆ!',
        photoCompressFailed: 'ಫೋಟೋ ಕಂಪ್ರೆಸ್ ವಿಫಲವಾಗಿದೆ',
        compressingAndSaving: 'ಕಂಪ್ರೆಸ್ ಮಾಡಿ ಉಳಿಸಲಾಗುತ್ತಿದೆ...',
        photoUpdated: 'ಫೋಟೋ ಅಪ್‌ಡೇಟ್ ಆಗಿದೆ!',
        photoUpdateFailed: 'ಫೋಟೋ ಅಪ್‌ಡೇಟ್ ವಿಫಲವಾಗಿದೆ',
        staffNameRequired: 'ಸಿಬ್ಬಂದಿ ಹೆಸರು ಅಗತ್ಯವಿದೆ',
        masterReportReady: 'ಮಾಸ್ಟರ್ ವರದಿ ಸಿದ್ಧವಾಗಿದೆ!',
        salarySlipReady: 'ವೇತನ ಚೀಟಿ ಸಿದ್ಧವಾಗಿದೆ!',
        pdfSaveFailed: 'PDF ಉಳಿಸಲು ವಿಫಲವಾಗಿದೆ',
        edit: 'ತಿದ್ದುಪಡಿ',
        delete: 'ಅಳಿಸಿ',
        cancel: 'ರದ್ದು',
        close: 'ಮುಚ್ಚಿ',
        view: 'ನೋಡಿ',
        share: 'ಹಂಚಿ',
        download: 'ಡೌನ್‌ಲೋಡ್',
        phone: 'ಫೋನ್',
        roles: {
            Worker: 'ಕಾರ್ಮಿಕ',
            Manager: 'ವ್ಯವಸ್ಥಾಪಕ',
            Accountant: 'ಲೆಕ್ಕಪರಿಶೋಧಕ',
            Sales: 'ಮಾರಾಟ',
            Cook: 'ಅಡುಗೆಯವರು',
            Driver: 'ಚಾಲಕ',
            Housekeeping: 'ಹೌಸ್‌ಕೀಪಿಂಗ್',
            Security: 'ಭದ್ರತಾ ಸಿಬ್ಬಂದಿ',
            Gardener: 'ತೋಟಗಾರ',
            Helper: 'ಸಹಾಯಕ',
            Other: 'ಇತರೆ',
        },
    },
    ml: {
        staffTitle: 'BillGST സ്റ്റാഫ്',
        attendanceManager: 'ഹാജർ മാനേജർ',
        monthlyPdfTitle: 'മാസാന്ത ഹാജർ PDF റിപ്പോർട്ട് (ഡൗൺലോഡ് / പ്രിന്റ് / ഷെയർ)',
        pdfReport: 'PDF റിപ്പോർട്ട്',
        searchNamePlaceholder: 'പേര് തിരയുക...',
        addStaffMember: 'സ്റ്റാഫിനെ ചേർക്കുക',
        editStaffMember: 'സ്റ്റാഫ് വിവരങ്ങൾ തിരുത്തുക',
        addBtn: 'ചേർക്കുക',
        allPresent: 'എല്ലാവരും ഹാജർ',
        present: 'ഹാജർ',
        absent: 'ആബ്‌സന്റ്',
        halfDay: 'അര ദിവസം',
        halfShort: 'അര',
        leave: 'അവധി',
        all: 'എല്ലാം',
        noStaffFound: 'സ്റ്റാഫിനെ കണ്ടെത്തിയില്ല',
        addNewStaff: 'പുതിയ സ്റ്റാഫിനെ ചേർക്കുക',
        deletedBadge: 'നീക്കം ചെയ്തു',
        editStaffDetails: 'സ്റ്റാഫ് വിവരങ്ങൾ എഡിറ്റ് ചെയ്യുക',
        confirmDeleteStaff: '{name} നെ നീക്കം ചെയ്യണോ?',
        staffRemoved: 'സ്റ്റാഫിനെ നീക്കം ചെയ്തു',
        details: 'വിവരങ്ങൾ',
        uploadStaffPhoto: 'സ്റ്റാഫ് ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക',
        photo: 'ഫോട്ടോ',
        fullName: 'പൂർണ്ണ നാമം',
        namePlaceholder: 'ഉദാ. ദിലീപ് കുമാർ',
        phoneNumber: 'ഫോൺ നമ്പർ (മൊബൈൽ)',
        phonePlaceholder: 'ഉദാ. 9876543210',
        roleDesignation: 'തസ്തിക / റോൾ',
        salaryCalcType: 'ശമ്പള കണക്കുകൂട്ടൽ രീതി',
        dailyWage: 'ദിവസക്കൂലി',
        monthlySalary: 'മാസ ശമ്പളം',
        dailyWageRate: 'ദിവസക്കൂലി നിരക്ക് (₹ / ദിവസം)',
        dailyWagePlaceholder: 'ഉദാ. 500',
        monthlySalaryLabel: 'മാസ ശമ്പളം (₹ / മാസം)',
        monthlySalaryPlaceholder: 'ഉദാ. 15000',
        advanceBalance: 'അഡ്വാൻസ് ബാക്കി (₹)',
        advancePlaceholder: 'ഉദാ. 0',
        saving: 'സേവ് ചെയ്യുന്നു...',
        updateStaff: 'സ്റ്റാഫ് അപ്‌ഡേറ്റ് ചെയ്യുക',
        saveStaff: 'സ്റ്റാഫ് സേവ് ചെയ്യുക',
        shiftTimings: 'ഷിഫ്റ്റ് സമയം',
        inTime: 'വന്ന സമയം',
        inTimeTitle: 'വന്ന സമയം നൽകുക',
        outTime: 'പോയ സമയം',
        outTimeTitle: 'പോയ സമയം നൽകുക',
        noteRemark: 'കുറിപ്പ് / കാരണം',
        notePlaceholder: 'ഉദാ. 1 മണിക്കൂർ വൈകി / ഓവർടൈം...',
        salaryType: 'ശമ്പള തരം',
        daily: 'ദിവസേന',
        monthly: 'മാസാന്തം',
        advance: 'അഡ്വാൻസ്',
        editStaff: 'സ്റ്റാഫ് എഡിറ്റ് ചെയ്യുക',
        salarySlip: 'സാലറി സ്ലിപ്പ്',
        masterPdfOptions: 'മാസ്റ്റർ PDF ഓപ്ഷനുകൾ',
        salarySlipOptions: 'സാലറി സ്ലിപ്പ് ഓപ്ഷനുകൾ',
        selectMonthForPdf: 'PDF നായി മാസം തിരഞ്ഞെടുക്കുക',
        print: 'പ്രിന്റ്',
        printFromViewer: 'ദയവായി PDF വ്യൂവറിൽ നിന്ന് പ്രിന്റ് ചെയ്യുക',
        markedAllPresent: 'എല്ലാവരെയും ഹാജരായി രേഖപ്പെടുത്തി ✓',
        compressingPhoto: 'ഫോട്ടോ കംപ്രസ് ചെയ്യുന്നു...',
        photoReady: 'ഫോട്ടോ തയ്യാർ!',
        photoCompressFailed: 'ഫോട്ടോ കംപ്രസ് ചെയ്യുന്നതിൽ പരാജയപ്പെട്ടു',
        compressingAndSaving: 'കംപ്രസ് ചെയ്ത് സേവ് ചെയ്യുന്നു...',
        photoUpdated: 'ഫോട്ടോ അപ്‌ഡേറ്റ് ചെയ്തു!',
        photoUpdateFailed: 'ഫോട്ടോ അപ്‌ഡേറ്റ് ചെയ്യുന്നതിൽ പരാജയപ്പെട്ടു',
        staffNameRequired: 'സ്റ്റാഫിന്റെ പേര് ആവശ്യമാണ്',
        masterReportReady: 'മാസ്റ്റർ റിപ്പോർട്ട് തയ്യാർ!',
        salarySlipReady: 'സാലറി സ്ലിപ്പ് തയ്യാർ!',
        pdfSaveFailed: 'PDF സേവ് ചെയ്യുന്നതിൽ പരാജയപ്പെട്ടു',
        edit: 'എഡിറ്റ്',
        delete: 'നീക്കം ചെയ്യുക',
        cancel: 'റദ്ദാക്കുക',
        close: 'അടയ്ക്കുക',
        view: 'കാണുക',
        share: 'ഷെയർ',
        download: 'ഡൗൺലോഡ്',
        phone: 'ഫോൺ',
        roles: {
            Worker: 'തൊഴിലാളി',
            Manager: 'മാനേജർ',
            Accountant: 'അക്കൗണ്ടന്റ്',
            Sales: 'സെയിൽസ്',
            Cook: 'പാചകക്കാരൻ',
            Driver: 'ഡ്രൈവർ',
            Housekeeping: 'ഹൗസ് കീപ്പിംഗ്',
            Security: 'സെക്യൂരിറ്റി',
            Gardener: 'തോട്ടക്കാരൻ',
            Helper: 'സഹായി',
            Other: 'മറ്റുള്ളവ',
        },
    },
    pa: {
        staffTitle: 'BillGST ਸਟਾਫ਼',
        attendanceManager: 'ਹਾਜ਼ਰੀ ਮੈਨੇਜਰ',
        monthlyPdfTitle: 'ਮਾਸਿਕ ਹਾਜ਼ਰੀ PDF ਰਿਪੋਰਟ (ਡਾਊਨਲੋਡ / ਪ੍ਰਿੰਟ / ਸ਼ੇਅਰ)',
        pdfReport: 'PDF ਰਿਪੋਰਟ',
        searchNamePlaceholder: 'ਨਾਮ ਖੋਜੋ...',
        addStaffMember: 'ਨਵਾਂ ਸਟਾਫ਼ ਜੋੜੋ',
        editStaffMember: 'ਸਟਾਫ਼ ਵੇਰਵਾ ਬਦਲੋ',
        addBtn: 'ਜੋੜੋ',
        allPresent: 'ਸਾਰੇ ਹਾਜ਼ਰ',
        present: 'ਹਾਜ਼ਰ',
        absent: 'ਗੈਰ-ਹਾਜ਼ਰ',
        halfDay: 'ਅੱਧਾ ਦਿਨ',
        halfShort: 'ਅੱਧਾ',
        leave: 'ਛੁੱਟੀ',
        all: 'ਸਾਰੇ',
        noStaffFound: 'ਕੋਈ ਸਟਾਫ਼ ਨਹੀਂ ਮਿਲਿਆ',
        addNewStaff: 'ਨਵਾਂ ਸਟਾਫ਼ ਜੋੜੋ',
        deletedBadge: 'ਹਟਾਇਆ ਗਿਆ',
        editStaffDetails: 'ਸਟਾਫ਼ ਵੇਰਵਾ ਸੋਧੋ',
        confirmDeleteStaff: '{name} ਨੂੰ ਮਿਟਾਉਣਾ ਹੈ?',
        staffRemoved: 'ਸਟਾਫ਼ ਹਟਾ ਦਿੱਤਾ ਗਿਆ',
        details: 'ਵੇਰਵੇ',
        uploadStaffPhoto: 'ਸਟਾਫ਼ ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ',
        photo: 'ਫੋਟੋ',
        fullName: 'ਪੂਰਾ ਨਾਮ',
        namePlaceholder: 'ਜਿਵੇਂ ਦਿਲੀਪ ਕੁਮਾਰ',
        phoneNumber: 'ਫ਼ੋਨ ਨੰਬਰ (ਮੋਬਾਈਲ)',
        phonePlaceholder: 'ਜਿਵੇਂ 9876543210',
        roleDesignation: 'ਅਹੁਦਾ / ਭੂਮਿਕਾ',
        salaryCalcType: 'ਤਨਖਾਹ ਗਣਨਾ ਕਿਸਮ',
        dailyWage: 'ਦਿਹਾੜੀ',
        monthlySalary: 'ਮਾਸਿਕ ਤਨਖਾਹ',
        dailyWageRate: 'ਦਿਹਾੜੀ ਦਰ (₹ / ਦਿਨ)',
        dailyWagePlaceholder: 'ਜਿਵੇਂ 500',
        monthlySalaryLabel: 'ਮਾਸਿਕ ਤਨਖਾਹ (₹ / ਮਹੀਨਾ)',
        monthlySalaryPlaceholder: 'ਜਿਵੇਂ 15000',
        advanceBalance: 'ਐਡਵਾਂਸ ਬਕਾਇਆ (₹)',
        advancePlaceholder: 'ਜਿਵੇਂ 0',
        saving: 'ਸੇਵ ਹੋ ਰਿਹਾ ਹੈ...',
        updateStaff: 'ਸਟਾਫ਼ ਅੱਪਡੇਟ ਕਰੋ',
        saveStaff: 'ਸਟਾਫ਼ ਸੇਵ ਕਰੋ',
        shiftTimings: 'ਸ਼ਿਫਟ ਸਮਾਂ',
        inTime: 'ਆਉਣ ਦਾ ਸਮਾਂ',
        inTimeTitle: 'ਆਉਣ ਦਾ ਸਮਾਂ ਦਰਜ ਕਰੋ',
        outTime: 'ਜਾਣ ਦਾ ਸਮਾਂ',
        outTimeTitle: 'ਜਾਣ ਦਾ ਸਮਾਂ ਦਰਜ ਕਰੋ',
        noteRemark: 'ਨੋਟ / ਕਾਰਨ',
        notePlaceholder: 'ਜਿਵੇਂ 1 ਘੰਟਾ ਲੇਟ / ਓਵਰਟਾਈਮ...',
        salaryType: 'ਤਨਖਾਹ ਕਿਸਮ',
        daily: 'ਰੋਜ਼ਾਨਾ',
        monthly: 'ਮਾਸਿਕ',
        advance: 'ਐਡਵਾਂਸ',
        editStaff: 'ਸਟਾਫ਼ ਸੋਧੋ',
        salarySlip: 'ਤਨਖਾਹ ਸਲਿੱਪ',
        masterPdfOptions: 'ਮਾਸਟਰ PDF ਵਿਕਲਪ',
        salarySlipOptions: 'ਤਨਖਾਹ ਸਲਿੱਪ ਵਿਕਲਪ',
        selectMonthForPdf: 'PDF ਲਈ ਮਹੀਨਾ ਚੁਣੋ',
        print: 'ਪ੍ਰਿੰਟ',
        printFromViewer: 'ਕਿਰਪਾ ਕਰਕੇ PDF ਵਿਊਅਰ ਤੋਂ ਪ੍ਰਿੰਟ ਕਰੋ',
        markedAllPresent: 'ਸਾਰਿਆਂ ਨੂੰ ਹਾਜ਼ਰ ਮਾਰਕ ਕੀਤਾ ਗਿਆ ✓',
        compressingPhoto: 'ਫੋਟੋ ਕੰਪ੍ਰੈਸ ਹੋ ਰਹੀ ਹੈ...',
        photoReady: 'ਫੋਟੋ ਤਿਆਰ ਹੈ!',
        photoCompressFailed: 'ਫੋਟੋ ਕੰਪ੍ਰੈਸ ਕਰਨ ਵਿੱਚ ਅਸਫਲ',
        compressingAndSaving: 'ਕੰਪ੍ਰੈਸ ਅਤੇ ਸੇਵ ਹੋ ਰਿਹਾ ਹੈ...',
        photoUpdated: 'ਫੋਟੋ ਅੱਪਡੇਟ ਹੋ ਗਈ!',
        photoUpdateFailed: 'ਫੋਟੋ ਅੱਪਡੇਟ ਕਰਨ ਵਿੱਚ ਅਸਫਲ',
        staffNameRequired: 'ਸਟਾਫ਼ ਦਾ ਨਾਮ ਲੋੜੀਂਦਾ ਹੈ',
        masterReportReady: 'ਮਾਸਟਰ ਰਿਪੋਰਟ ਤਿਆਰ ਹੈ!',
        salarySlipReady: 'ਤਨਖਾਹ ਸਲਿੱਪ ਤਿਆਰ ਹੈ!',
        pdfSaveFailed: 'PDF ਸੇਵ ਕਰਨ ਵਿੱਚ ਅਸਫਲ',
        edit: 'ਸੋਧੋ',
        delete: 'ਮਿਟਾਓ',
        cancel: 'ਰੱਦ ਕਰੋ',
        close: 'ਬੰਦ ਕਰੋ',
        view: 'ਦੇਖੋ',
        share: 'ਸ਼ੇਅਰ ਕਰੋ',
        download: 'ਡਾਊਨਲੋਡ',
        phone: 'ਫ਼ੋਨ',
        roles: {
            Worker: 'ਵਰਕਰ',
            Manager: 'ਮੈਨੇਜਰ',
            Accountant: 'ਅਕਾਊਂਟੈਂਟ',
            Sales: 'ਸੇਲਜ਼',
            Cook: 'ਰਸੋਈਆ',
            Driver: 'ਡਰਾਈਵਰ',
            Housekeeping: 'ਹਾਊਸਕੀਪਿੰਗ',
            Security: 'ਸੁਰੱਖਿਆ',
            Gardener: 'ਮਾਲੀ',
            Helper: 'ਮਦਦਗਾਰ',
            Other: 'ਹੋਰ',
        },
    },
};

export default function SmartAttendance() {
    const router = useRouter();
    const { data: session } = useSession();
    const userRole = (session?.user as any)?.role || 'USER';
    const isAshishAccount = (session?.user?.email || '').trim().toLowerCase() === 'ashishkumar161094@gmail.com';
    const isOwnerOrAccountant = userRole === 'USER' || userRole === 'OWNER' || userRole === 'ADMIN' || userRole === 'ACCOUNTANT';
    const settings = useStore((state) => state.settings);
    const lang = settings?.language || 'en';
    const t: any = translations[lang as keyof typeof translations] || translations.en;
    const L = STAFF_I18N[lang] || STAFF_I18N.en;
    const translateRole = (role: string) => {
        if (role === 'All') return L.all;
        return L.roles?.[role] || role;
    };
    const staff = useStore((state) => state.staff);
    const attendance = useStore((state) => state.attendance);
    const businessProfile = useStore((state) => state.businessProfile);
    const fetchStaff = useStore((state) => state.fetchStaff);
    const fetchAttendance = useStore((state) => state.fetchAttendance);
    const addStaff = useStore((state) => state.addStaff);
    const updateStaff = useStore((state) => state.updateStaff);
    const markAttendance = useStore((state) => state.markAttendance);
    const deleteStaff = useStore((state) => state.deleteStaff);
    const aiDraftData = useStore((state) => state.aiDraftData);
    const setAiDraftData = useStore((state) => state.setAiDraftData);
    const updateAiCopilotStep = useStore((state) => state.updateAiCopilotStep);
    const completeAiCopilotAction = useStore((state) => state.completeAiCopilotAction);
    const [isClient, setIsClient] = useState(false);
    const [aiHighlightedStaffId, setAiHighlightedStaffId] = useState<string | null>(null);

    const getLocalISODate = (d: Date = new Date()) => {
        const offset = d.getTimezoneOffset() * 60000;
        return new Date(d.getTime() - offset).toISOString().split('T')[0];
    };

    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(getLocalISODate());
    const [isSaving, setIsSaving] = useState(false);
    
    // UI State
    const [searchQuery, setSearchQuery] = useState('');
    const [currentFilter, setCurrentFilter] = useState('All');
    const [statusFilter, setStatusFilter] = useState<'ALL' | 'PRESENT' | 'ABSENT' | 'HALF_DAY' | 'LEAVE' | 'PRESENT_1_5'>('ALL');
    const [quickAdvanceMap, setQuickAdvanceMap] = useState<Record<string, string>>({});
    const [savingAdvanceId, setSavingAdvanceId] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingStaffId, setEditingStaffId] = useState<string | null>(null);
    const [pdfActionSheet, setPdfActionSheet] = useState<{show: boolean, type: 'master' | 'salary'}>({show: false, type: 'master'});
    const [selectedStaff, setSelectedStaff] = useState<any>(null);

    // Form state (Add / Edit)
    const [newName, setNewName] = useState('');
    const [newPhone, setNewPhone] = useState('');
    const [newRole, setNewRole] = useState('Worker');
    const [newSalaryType, setNewSalaryType] = useState<'daily' | 'monthly'>('daily');
    const [newDailyWage, setNewDailyWage] = useState('');
    const [newMonthlySalary, setNewMonthlySalary] = useState('');
    const [newAdvance, setNewAdvance] = useState('');
    const [pendingPhoto, setPendingPhoto] = useState<string | null>(null);

    // Detail Sheet
    const [isDetailOpen, setIsDetailOpen] = useState(false);

    useEffect(() => {
        setIsClient(true);
        if (fetchStaff) fetchStaff(false, 1);
        fetchAttendance();
    }, [fetchStaff, fetchAttendance]);

    // AI Draft Data with Live Step-by-Step Execution
    useEffect(() => {
        if (!isClient) return;
        if (aiDraftData && aiDraftData.type === 'ATTENDANCE') {
            const { staffName, status } = aiDraftData;
            if (staffName && staff && staff.length > 0) {
                const normalizedStaffName = staffName.toLowerCase().replace(/\s+/g, '');
                const foundStaff = staff.find((s: any) => {
                    const sName = s.name.toLowerCase().replace(/\s+/g, '');
                    return sName.includes(normalizedStaffName) || normalizedStaffName.includes(sName);
                });
                if (foundStaff) {
                    const attendanceStatus = status === 'ABSENT' ? 'ABSENT' : status === 'HALF_DAY' ? 'HALF_DAY' : status === 'LEAVE' ? 'LEAVE' : 'PRESENT';
                    
                    setAiHighlightedStaffId(foundStaff.id);
                    const cardEl = document.getElementById(`staff-card-${foundStaff.id}`);
                    if (cardEl) {
                        cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                    updateAiCopilotStep(0, 'done', `Staff "${foundStaff.name}" select ho gaya!`);

                    markAttendance(foundStaff.id, selectedDate, attendanceStatus).then(() => {
                        updateAiCopilotStep(1, 'done', `Status "${attendanceStatus}" mark ho gaya!`);
                        updateAiCopilotStep(2, 'done', 'Record verify ho gaya!');
                        completeAiCopilotAction(`✅ ${foundStaff.name} ki attendance (${attendanceStatus}) successfully mark ho gayi!`);
                        setAiDraftData(null);
                        setTimeout(() => setAiHighlightedStaffId(null), 2000);
                    }).catch(console.error);
                } else {
                    updateAiCopilotStep(0, 'done', `Staff "${staffName}" search kiya`);
                    completeAiCopilotAction(`⚠️ Staff "${staffName}" staff list me nahi mila.`);
                    setAiDraftData(null);
                }
            } else if (staff && staff.length > 0) {
                completeAiCopilotAction('Staff list loaded');
                setAiDraftData(null);
            }
        }
    }, [aiDraftData, staff, selectedDate, markAttendance, setAiDraftData, isClient, updateAiCopilotStep, completeAiCopilotAction]);

    // Data filtering
    const getStatus = (staffId: string, dStr: string) => {
        const rec = attendance?.find((a: any) => a.staff_id === staffId && a.date === dStr);
        return rec ? rec.status : null;
    };

    const roles = useMemo(() => ["All", ...Array.from(new Set((staff || []).map((s: any) => s.role || 'Worker'))).filter(Boolean)] as string[], [staff]);

    const { filteredStaff, todayStats } = useMemo(() => {
        const validStaff = (staff || []).filter((s: any) => {
            const isCurrentlyActive = !s.is_deleted;
            const viewingMonthPrefix = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth()+1).padStart(2,'0')}`;
            const hasAttendanceThisMonth = attendance?.some((a: any) => 
                a.staff_id === s.id && 
                a.date.startsWith(viewingMonthPrefix) &&
                a.status !== 'UNMARKED'
            );
            return isCurrentlyActive || hasAttendanceThisMonth;
        });

        const filtered = validStaff.filter((s: any) => {
            const matchRole = currentFilter === 'All' || s.role === currentFilter;
            const matchName = s.name.toLowerCase().includes(searchQuery.toLowerCase());
            const matchStatus = statusFilter === 'ALL' || getStatus(s.id, selectedDate) === statusFilter;
            return matchRole && matchName && matchStatus;
        }).sort((a: any, b: any) => a.name.localeCompare(b.name));

        const stats = { P: 0, A: 0, H: 0, H15: 0, L: 0 };
        validStaff.forEach((s: any) => {
            const st = getStatus(s.id, selectedDate);
            if (st === 'PRESENT') stats.P++;
            else if (st === 'ABSENT') stats.A++;
            else if (st === 'HALF_DAY') stats.H++;
            else if (st === 'PRESENT_1_5') stats.H15++;
            else if (st === 'LEAVE') stats.L++;
        });

        return { filteredStaff: filtered, todayStats: stats };
    }, [staff, currentFilter, searchQuery, statusFilter, selectedDate, attendance, currentMonth]);

    // Date nav
    const shiftDay = (delta: number) => {
        const d = new Date(selectedDate);
        d.setDate(d.getDate() + delta);
        setSelectedDate(getLocalISODate(d));
        setCurrentMonth(new Date(d.getFullYear(), d.getMonth(), 1));
    };

    // Actions
    const handleSetAtt = async (id: string, status: string, in_time?: string | null, out_time?: string | null, note?: string | null) => {
        try {
            if (staff?.find((s: any) => s.id === id)?.is_deleted) return;
            const currentStatus = getStatus(id, selectedDate);
            const isJustStatusClick = in_time === undefined && out_time === undefined && note === undefined;
            const newStatus = (isJustStatusClick && currentStatus === status) ? 'UNMARKED' : status; 
            
            const existing = attendance?.find((a: any) => a.staff_id === id && a.date === selectedDate);
            await markAttendance(
                id, 
                selectedDate, 
                newStatus,
                in_time !== undefined ? in_time : existing?.in_time,
                out_time !== undefined ? out_time : existing?.out_time,
                note !== undefined ? note : existing?.note
            );
        } catch (e) { console.error(e); }
    };

    const getStaffAdvanceHistory = (s: any): Array<{ id: string; date: string; amount: number; note?: string; created_at?: string }> => {
        if (!s) return [];
        let raw = s.advance_history;
        if (typeof raw === 'string') {
            try { raw = JSON.parse(raw); } catch { raw = []; }
        }
        const list = Array.isArray(raw)
            ? raw.filter((item: any) => item && Number(item.amount) > 0)
            : [];
        if (list.length > 0) {
            return [...list].sort((a, b) => new Date(b.date || b.created_at || 0).getTime() - new Date(a.date || a.created_at || 0).getTime());
        }
        const legacyAdv = Number(s.advance) || 0;
        if (legacyAdv > 0) {
            const fallbackDate = s.created_at ? String(s.created_at).split('T')[0] : selectedDate;
            return [{ id: 'opening', date: fallbackDate, amount: legacyAdv, note: 'Advance' }];
        }
        return [];
    };

    const getStaffTotalAdvance = (s: any) => {
        if (!s) return 0;
        const history = getStaffAdvanceHistory(s);
        if (history.length > 0) {
            return history.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
        }
        return Number(s.advance) || 0;
    };

    const buildStaffBasePayload = (s: any) => ({
        name: s.name,
        phone: s.phone || '',
        role: s.role || 'Worker',
        salary_type: s.salary_type || 'daily',
        daily_wage: Number(s.daily_wage) || 0,
        monthly_salary: Number(s.monthly_salary) || 0,
        photo: s.photo || null,
    });

    const handleQuickAdvanceAdd = async (staffMember: any) => {
        const rawVal = quickAdvanceMap[staffMember.id] ?? '';
        const addAmt = parseFloat(rawVal);
        if (!Number.isFinite(addAmt) || addAmt <= 0) {
            toast.error('Advance amount enter karein');
            return;
        }
        if (savingAdvanceId === staffMember.id) return;
        setSavingAdvanceId(staffMember.id);
        try {
            const existingHistory = getStaffAdvanceHistory(staffMember);
            const newEntry = {
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                date: selectedDate,
                amount: addAmt,
                note: 'Advance Diya',
                created_at: new Date().toISOString(),
            };
            const nextHistory = [newEntry, ...existingHistory];
            const nextAdvance = nextHistory.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
            const res = await updateStaff(staffMember.id, {
                ...buildStaffBasePayload(staffMember),
                advance: nextAdvance,
                advance_history: nextHistory,
            });
            if (res && res.success !== false) {
                setQuickAdvanceMap(prev => ({ ...prev, [staffMember.id]: '' }));
                toast.success(`₹${addAmt} Advance add ho gaya (Total: ₹${nextAdvance})`);
            }
        } finally {
            setSavingAdvanceId(null);
        }
    };

    const handleDeleteAdvanceEntry = async (staffMember: any, entryId: string) => {
        if (savingAdvanceId === staffMember.id) return;
        setSavingAdvanceId(staffMember.id);
        try {
            const existingHistory = getStaffAdvanceHistory(staffMember);
            const nextHistory = existingHistory.filter(item => item.id !== entryId);
            const nextAdvance = nextHistory.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
            const res = await updateStaff(staffMember.id, {
                ...buildStaffBasePayload(staffMember),
                advance: nextAdvance,
                advance_history: nextHistory,
            });
            if (res && res.success !== false) {
                toast.success(`Advance entry removed (Total: ₹${nextAdvance})`);
            }
        } finally {
            setSavingAdvanceId(null);
        }
    };

    const markAllPresent = async () => {
        if (isSaving) return;
        setIsSaving(true);
        try {
            const promises = [];
            for (const s of filteredStaff) {
                if (s.is_deleted) continue;
                if (!getStatus(s.id, selectedDate) || getStatus(s.id, selectedDate) === 'UNMARKED') {
                    promises.push(markAttendance(s.id, selectedDate, 'PRESENT'));
                }
            }
            await Promise.all(promises);
            toast.success(L.markedAllPresent);
        } finally { setIsSaving(false); }
    };

    const compressImage = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = (event) => {
                const img = new Image();
                img.src = event.target?.result as string;
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const MAX_WIDTH = 400;
                    const MAX_HEIGHT = 400;
                    let width = img.width;
                    let height = img.height;

                    if (width > height) {
                        if (width > MAX_WIDTH) {
                            height *= MAX_WIDTH / width;
                            width = MAX_WIDTH;
                        }
                    } else {
                        if (height > MAX_HEIGHT) {
                            width *= MAX_HEIGHT / height;
                            height = MAX_HEIGHT;
                        }
                    }
                    canvas.width = Math.round(width);
                    canvas.height = Math.round(height);
                    const ctx = canvas.getContext('2d');
                    ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
                    resolve(canvas.toDataURL('image/jpeg', 0.7)); // Compress to 70% JPEG
                };
                img.onerror = (err) => reject(err);
            };
            reader.onerror = (err) => reject(err);
        });
    };

    const handlePhotoUpload = async (e: any) => {
        const file = e.target.files[0];
        if (!file) return;
        
        const tid = toast.loading(L.compressingPhoto);
        try {
            const compressedBase64 = await compressImage(file);
            toast.success(L.photoReady, { id: tid });
            setPendingPhoto(compressedBase64);
        } catch (err) {
            toast.error(L.photoCompressFailed, { id: tid });
        }
    };

    const handleStaffPhotoUpload = (id: string) => {
        const inp = document.createElement('input');
        inp.type = 'file'; inp.accept = 'image/*';
        inp.onchange = async (e: any) => {
            const file = e.target.files[0];
            if (!file) return;
            
            const tid = toast.loading(L.compressingAndSaving);
            try {
                const compressedBase64 = await compressImage(file);
                const s = staff.find((x: any) => x.id === id);
                if (s) {
                    await updateStaff(id, { ...s, photo: compressedBase64 });
                    toast.success(L.photoUpdated, { id: tid });
                } else {
                    toast.dismiss(tid);
                }
            } catch (err) {
                toast.error(L.photoUpdateFailed, { id: tid });
            }
        };
        inp.click();
    };

    const openAddModal = () => {
        setEditingStaffId(null);
        setNewName('');
        setNewPhone('');
        setNewRole('Worker');
        setNewSalaryType('daily');
        setNewDailyWage('');
        setNewMonthlySalary('');
        setNewAdvance('');
        setPendingPhoto(null);
        setIsModalOpen(true);
    };

    const openEditModal = (s: any) => {
        setEditingStaffId(s.id);
        setNewName(s.name || '');
        setNewPhone(s.phone || '');
        setNewRole(s.role || 'Worker');
        setNewSalaryType(s.salary_type || 'daily');
        setNewDailyWage(s.daily_wage !== undefined && s.daily_wage !== null ? String(s.daily_wage) : '');
        setNewMonthlySalary(s.monthly_salary !== undefined && s.monthly_salary !== null ? String(s.monthly_salary) : '');
        const totAdv = getStaffTotalAdvance(s);
        setNewAdvance(totAdv > 0 ? String(totAdv) : (s.advance !== undefined && s.advance !== null ? String(s.advance) : ''));
        setPendingPhoto(s.photo || null);
        setIsModalOpen(true);
    };

    const handleSaveStaff = async () => {
        if (!newName.trim()) return toast.error(L.staffNameRequired);
        if (isSaving) return;
        setIsSaving(true);
        try {
            const editedAdvance = Math.max(0, parseFloat(newAdvance) || 0);
            const existingMember = editingStaffId ? staff?.find((x: any) => x.id === editingStaffId) : null;
            const existingHistory = existingMember ? getStaffAdvanceHistory(existingMember) : [];
            const currentSum = existingHistory.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
            let nextHistory = existingHistory;
            if (editedAdvance === 0) {
                nextHistory = [];
            } else if (editedAdvance > currentSum) {
                nextHistory = [
                    {
                        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                        date: selectedDate,
                        amount: editedAdvance - currentSum,
                        note: 'Advance',
                        created_at: new Date().toISOString(),
                    },
                    ...existingHistory,
                ];
            } else if (editedAdvance < currentSum) {
                nextHistory = [
                    {
                        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                        date: selectedDate,
                        amount: editedAdvance,
                        note: 'Adjusted Advance',
                        created_at: new Date().toISOString(),
                    },
                ];
            }

            const staffPayload = {
                name: newName.trim(),
                phone: newPhone.trim(),
                role: newRole || 'Worker',
                salary_type: newSalaryType,
                daily_wage: newSalaryType === 'daily' ? (parseFloat(newDailyWage) || 0) : 0,
                monthly_salary: newSalaryType === 'monthly' ? (parseFloat(newMonthlySalary) || 0) : 0,
                advance: editedAdvance,
                advance_history: nextHistory,
                photo: pendingPhoto
            };

            if (editingStaffId) {
                const res = await updateStaff(editingStaffId, staffPayload);
                if (res && res.success !== false) {
                    if (selectedStaff && selectedStaff.id === editingStaffId) {
                        setSelectedStaff({ ...selectedStaff, ...staffPayload });
                    }
                    setIsModalOpen(false);
                }
            } else {
                const res = await addStaff(staffPayload);
                if (res && res.success !== false) {
                    setIsModalOpen(false);
                }
            }
        } finally { 
            setIsSaving(false); 
        }
    };

    const initials = (name: string) => {
        return name.trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
    };

    const statusMeta = {
        PRESENT: { color: "var(--present)", bg: "var(--present-bg)", label: L.present },
        PRESENT_1_5: { color: "#7C3AED", bg: "#F3E8FF", label: "1.5 Hajri" },
        ABSENT: { color: "var(--absent)", bg: "var(--absent-bg)", label: L.absent },
        HALF_DAY: { color: "var(--half)", bg: "var(--half-bg)", label: L.halfDay },
        LEAVE: { color: "var(--leave)", bg: "var(--leave-bg)", label: L.leave }
    };

    const dObj = new Date(selectedDate);
    const dateLocale = DATE_LOCALES[lang] || 'en-GB';
    const dayName = dObj.toLocaleDateString(dateLocale, { weekday: 'long' });
    const dateLabel = dObj.toLocaleDateString(dateLocale, { day: '2-digit', month: 'short', year: 'numeric' });

    // PDF Logics
    const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
    // Simplified ds logic for PDF
    const getStats = (staffId: string) => {
        const s = staff.find((x: any) => x.id === staffId);
        const rate = s?.salary_type === 'monthly' ? (Number(s.monthly_salary) / daysInMonth) : (Number(s.daily_wage) || 0);
        const currentMonthRecords = attendance?.filter((a: any) => 
            a.staff_id === staffId && 
            a.date.startsWith(`${currentMonth.getFullYear()}-${String(currentMonth.getMonth()+1).padStart(2,'0')}`)
        ) || [];
        let p = 0, a = 0, h = 0, h15 = 0, l = 0;
        currentMonthRecords.forEach((r: any) => {
            if (r.status === 'PRESENT') p++;
            if (r.status === 'ABSENT') a++;
            if (r.status === 'HALF_DAY') h++;
            if (r.status === 'PRESENT_1_5') h15++;
            if (r.status === 'LEAVE') l++;
        });
        const gross = Math.round((p * rate) + (h15 * rate * 1.5) + (h * rate * 0.5) + (l * rate));
        const advance = getStaffTotalAdvance(s);
        return { p, a, h, h15, l, rate, gross, net: gross - advance, advance };
    };

    const generateMasterReportPDF = async (action: 'view' | 'share' | 'download' = 'view') => {
        const { default: jsPDF } = await import('jspdf');
        const { default: autoTable } = await import('jspdf-autotable');
        const { drawFreeBranding } = await import('../../../lib/pdf-generator');
        const doc = new jsPDF();
        // PDF Gen logic same as original...
        const margin = 8;
        const pageWidth = doc.internal.pageSize.width;
        const pageHeight = doc.internal.pageSize.height;
        doc.setDrawColor(200, 200, 200);
        doc.setLineWidth(0.1);
        doc.rect(margin, margin, pageWidth - (margin * 2), pageHeight - (margin * 2));

        if (businessProfile?.logo) {
            try { 
                const logoFormat = businessProfile.logo.includes('image/png') ? 'PNG' : 'JPEG';
                doc.addImage(businessProfile.logo, logoFormat, 170, 10, 24, 24); 
            } catch (e) { }
        }

        doc.setFontSize(22); doc.setTextColor(91, 61, 245);
        doc.text('Monthly Attendance & Salary Report', 14, 22);
        
        doc.setFontSize(10); doc.setTextColor(100, 100, 100);
        doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 30);
        doc.text(`Month: ${currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}`, 14, 35);

        const tableBody: any[] = [];
        let grandTotalNet = 0; let grandTotalPresent = 0;

        filteredStaff.forEach((member: any) => {
            const ds = getStats(member.id);
            grandTotalNet += ds.net;
            grandTotalPresent += ds.p + (ds.h15 * 1.5) + (ds.h * 0.5) + ds.l;
            if (isAshishAccount) {
                tableBody.push([
                    member.name,
                    member.role || 'Worker',
                    `${ds.p}`,
                    `${ds.h15}`,
                    `${ds.a}`,
                    `${ds.p + (ds.h15 * 1.5) + (ds.h * 0.5) + ds.l}`,
                    member.salary_type === 'monthly' ? `Rs.${member.monthly_salary}/mo` : `Rs.${ds.rate}/d`,
                    `Rs.${ds.gross}`,
                    `Rs.${ds.advance}`,
                    `Rs.${ds.net}`
                ]);
            } else {
                tableBody.push([
                    member.name,
                    member.role || 'Worker',
                    `${ds.p}`,
                    `${ds.a}`,
                    `${ds.h}`,
                    `${ds.l}`,
                    `${ds.p + (ds.h*0.5) + ds.l}`,
                    member.salary_type === 'monthly' ? `Rs.${member.monthly_salary}/mo` : `Rs.${ds.rate}/d`,
                    `Rs.${ds.gross}`,
                    `Rs.${ds.advance}`,
                    `Rs.${ds.net}`
                ]);
            }
        });

        autoTable(doc, {
            startY: 45,
            head: isAshishAccount
                ? [['Name', 'Role', 'P', '1.5 Hajri', 'A', 'Total', 'Wage', 'Gross', 'Adv', 'Net']]
                : [['Name', 'Role', 'P', 'A', 'H', 'L', 'Total', 'Wage', 'Gross', 'Adv', 'Net']],
            body: tableBody,
            theme: 'grid',
            headStyles: { fillColor: [91, 61, 245], fontSize: 9 },
            styles: { fontSize: 8, cellPadding: 2 }
        });

        const finalY = (doc as any).lastAutoTable.finalY || 150;
        doc.setFontSize(16);
        doc.setTextColor(0, 0, 0);
        
        autoTable(doc, {
            startY: finalY + 20,
            theme: 'plain',
            body: [
                ['Total Payable Days (All Staff):', `${grandTotalPresent} days`],
                ['Total Payout Amount:', `Rs. ${grandTotalNet}`]
            ],
            styles: { fontSize: 13, fontStyle: 'bold', textColor: [16, 185, 129] }
        });

        const isPremium = businessProfile?.subscription_plan === 'PREMIUM' || businessProfile?.subscription_plan === 'ENTERPRISE' || ['BASIC_30', 'PREMIUM_99', 'YEARLY_299', 'LIFETIME'].includes(businessProfile?.plan_type);
        if (!isPremium) {
            await drawFreeBranding(doc, false, pageWidth, pageHeight, pageHeight - 20);
        }
        const filename = `Master_Report_${currentMonth.toLocaleString('default', { month: 'short', year: 'numeric' })}_${Date.now()}.pdf`;
        try {
            const base64Data = doc.output('datauristring').split(',')[1];
            
            await downloadAndShareFile(base64Data, filename, 'application/pdf', action);
            if (action !== 'view') toast.success(L.masterReportReady);
        } catch (err) { toast.error(L.pdfSaveFailed); }
    };

    const generateSalarySlipPDF = async (action: 'view' | 'share' | 'download' = 'view') => {
        if (!selectedStaff) return;
        const targetStaff = staff?.find((x: any) => x.id === selectedStaff.id) || selectedStaff;
        const { default: jsPDF } = await import('jspdf');
        const { default: autoTable } = await import('jspdf-autotable');
        const { drawFreeBranding } = await import('../../../lib/pdf-generator');
        const doc = new jsPDF();
        const margin = 8;
        const pageWidth = doc.internal.pageSize.width;
        const pageHeight = doc.internal.pageSize.height;
        doc.setDrawColor(200, 200, 200);
        doc.setLineWidth(0.1);
        doc.rect(margin, margin, pageWidth - (margin * 2), pageHeight - (margin * 2));

        if (businessProfile?.logo) {
            try { 
                const logoFormat = businessProfile.logo.includes('image/png') ? 'PNG' : 'JPEG';
                doc.addImage(businessProfile.logo, logoFormat, 170, 10, 24, 24); 
            } catch (e) {}
        }
        
        doc.setFontSize(22); doc.setTextColor(91, 61, 245);
        doc.text('Salary Slip', 14, 22);
        
        doc.setFontSize(10); doc.setTextColor(100, 100, 100);
        doc.text(`Date: ${new Date().toLocaleDateString()}`, 14, 30);
        doc.text(`Report Month: ${currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}`, 14, 35);
        
        doc.setFontSize(14); doc.setTextColor(0, 0, 0);
        doc.text('Staff Details', 14, 50);
        
        const ds = getStats(targetStaff.id);
        const advHistory = getStaffAdvanceHistory(targetStaff);
        autoTable(doc, {
            startY: 55,
            theme: 'plain',
            body: [
                ['Name', targetStaff.name],
                ['Role', targetStaff.role || 'Worker'],
                ['Phone', targetStaff.phone || '-'],
                ['Salary Type', targetStaff.salary_type === 'monthly' ? 'Monthly' : 'Daily'],
                [targetStaff.salary_type === 'monthly' ? 'Monthly Salary' : 'Daily Wage', targetStaff.salary_type === 'monthly' ? `Rs. ${targetStaff.monthly_salary}` : `Rs. ${ds.rate}`],
            ],
            styles: { fontSize: 11, cellPadding: 2 }
        });

        const finalY = (doc as any).lastAutoTable.finalY || 85;
        doc.setFontSize(14);
        doc.text('Attendance Summary', 14, finalY + 15);
        
        autoTable(doc, {
            startY: finalY + 20,
            head: isAshishAccount
                ? [['Present', '1.5 Hajri', 'Absent', 'Total Presence']]
                : [['Present', 'Absent', 'Half Day', 'Leave', 'Total Presence']],
            body: isAshishAccount
                ? [[`${ds.p} days`, `${ds.h15} days`, `${ds.a} days`, `${ds.p + (ds.h15 * 1.5) + (ds.h * 0.5) + ds.l} days`]]
                : [[`${ds.p} days`, `${ds.a} days`, `${ds.h} days`, `${ds.l} days`, `${ds.p + (ds.h * 0.5) + ds.l} days`]],
            theme: 'grid',
            headStyles: { fillColor: [91, 61, 245] }
        });

        const finalY2 = (doc as any).lastAutoTable.finalY || 130;
        doc.setFontSize(14);
        doc.text('Salary Calculation', 14, finalY2 + 15);
        
        autoTable(doc, {
            startY: finalY2 + 20,
            head: [['Description', 'Amount']],
            body: [
                ['Gross Salary (Based on presence)', `Rs. ${ds.gross}`],
                ['Advance / Deductions', `Rs. ${ds.advance}`],
            ],
            foot: [['Net Payable', `Rs. ${ds.net}`]],
            theme: 'grid',
            headStyles: { fillColor: [91, 61, 245] },
            footStyles: { fillColor: [240, 240, 240], textColor: [0, 0, 0], fontStyle: 'bold' }
        });

        if (advHistory.length > 0) {
            const advY = (doc as any).lastAutoTable.finalY || 170;
            doc.setFontSize(14);
            doc.setTextColor(0, 0, 0);
            doc.text('Advance Payment History (Date-wise)', 14, advY + 14);
            const advRows = [...advHistory]
                .sort((a, b) => new Date(a.date || 0).getTime() - new Date(b.date || 0).getTime())
                .map((item) => {
                    const dt = item.date ? new Date(item.date) : null;
                    const dtLabel = dt && !Number.isNaN(dt.getTime())
                        ? `${dt.getDate()} ${dt.toLocaleString('default', { month: 'short', year: 'numeric' })}`
                        : (item.date || '-');
                    return [dtLabel, item.note || 'Advance Diya', `Rs. ${Number(item.amount) || 0}`];
                });
            autoTable(doc, {
                startY: advY + 19,
                head: [['Date', 'Note', 'Amount']],
                body: advRows,
                foot: [['Total Advance', '', `Rs. ${ds.advance}`]],
                theme: 'grid',
                headStyles: { fillColor: [217, 119, 6] },
                footStyles: { fillColor: [254, 243, 199], textColor: [146, 64, 14], fontStyle: 'bold' }
            });
        }

        // Add daily breakdown
        const dailyY = (doc as any).lastAutoTable.finalY || 195;
        doc.setFontSize(14);
        doc.setTextColor(0, 0, 0);
        doc.text('Daily Attendance Breakdown', 14, dailyY + 15);

        const currentMonthRecords = attendance?.filter((a: any) => 
            a.staff_id === targetStaff.id && 
            a.date.startsWith(`${currentMonth.getFullYear()}-${String(currentMonth.getMonth()+1).padStart(2,'0')}`)
        ) || [];

        const breakdownBody: any[] = [];
        
        const sortedRecords = [...currentMonthRecords].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        
        sortedRecords.forEach((rec: any) => {
            if (rec.status === 'UNMARKED') return;
            const dateObj = new Date(rec.date);
            const dateDisplay = `${dateObj.getDate()} ${dateObj.toLocaleString('default', { month: 'short', year: 'numeric' })}`;
            let statusText = rec.status === 'PRESENT_1_5' ? '1.5 HAJRI' : rec.status.replace('_', ' ');
            if (rec.in_time || rec.out_time) {
                statusText += ` (${rec.in_time || '-'} to ${rec.out_time || '-'})`;
            }
            if (rec.note) statusText += ` | Note: ${rec.note}`;
            breakdownBody.push([dateDisplay, statusText]);
        });

        if (breakdownBody.length === 0) {
            breakdownBody.push(['-', 'No attendance marked this month']);
        }

        autoTable(doc, {
            startY: dailyY + 20,
            head: [['Date', 'Status / Time']],
            body: breakdownBody,
            theme: 'grid',
            headStyles: { fillColor: [50, 50, 50] },
            didParseCell: function(data) {
                if (data.section === 'body' && data.column.index === 1) {
                    const st = data.cell.raw as string;
                    if (st.includes('1.5 HAJRI')) data.cell.styles.textColor = [124, 58, 237];
                    else if (st.includes('PRESENT')) data.cell.styles.textColor = [16, 185, 129];
                    else if (st.includes('ABSENT')) data.cell.styles.textColor = [239, 68, 68];
                    else if (st.includes('HALF DAY')) data.cell.styles.textColor = [245, 158, 11];
                    else if (st.includes('LEAVE')) data.cell.styles.textColor = [59, 130, 246];
                }
            }
        });

        const isPremium = businessProfile?.subscription_plan === 'PREMIUM' || businessProfile?.subscription_plan === 'ENTERPRISE' || ['BASIC_30', 'PREMIUM_99', 'YEARLY_299', 'LIFETIME'].includes(businessProfile?.plan_type);
        if (!isPremium) {
            await drawFreeBranding(doc, false, pageWidth, pageHeight, pageHeight - 20);
        }
        
        const filename = `Salary_Slip_${selectedStaff.name.replace(/\s+/g, '_')}_${currentMonth.toLocaleString('default', { month: 'short', year: 'numeric' })}.pdf`;
        try {
            const base64Data = doc.output('datauristring').split(',')[1];
            
            await downloadAndShareFile(base64Data, filename, 'application/pdf', action);
            if (action !== 'view') toast.success(L.salarySlipReady);
        } catch (err) { toast.error(L.pdfSaveFailed); }
    };

    if (!isClient) return (
        <div className="w-full h-full p-4 md:p-6 animate-pulse flex flex-col gap-4">
            <div className="h-20 bg-white rounded-2xl border border-slate-100"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="h-28 bg-white rounded-2xl border border-slate-100"></div>
                <div className="h-28 bg-white rounded-2xl border border-slate-100"></div>
            </div>
        </div>
    );

    return (
        <>
            <style dangerouslySetInnerHTML={{ __html: `
                :root{
                  --ink:#1E1B3A; --ink-soft:#6B6785; --bg:#F3F1FA; --card:#FFFFFF;
                  --primary:#5B3DF5; --primary-dark:#4527D6; --primary-light:#EFEBFF;
                  --present:#12B76A; --present-bg:#E7F9F0;
                  --absent:#F04438; --absent-bg:#FDEEEC;
                  --half:#F79009; --half-bg:#FEF3E2;
                  --leave:#2E90FA; --leave-bg:#EAF3FF;
                  --line:#EAE7F7;
                  --radius-lg:22px; --radius-md:16px; --radius-sm:12px;
                  --shadow-soft: 0 4px 18px rgba(91,61,245,0.08);
                  --shadow-card: 0 2px 10px rgba(30,27,58,0.05);
                }
                .att-wrapper *{box-sizing:border-box; -webkit-tap-highlight-color:transparent;}
                .att-wrapper {
                  font-family:'Inter',sans-serif;
                  background: #f1f5f9;
                  color:var(--ink);
                  display:flex; justify-content:center;
                  padding: 20px 0; min-height:100vh;
                }
                .phone{
                  width:500px; max-width:100%;
                  background:var(--bg); border-radius:36px;
                  box-shadow: 0 30px 60px rgba(45,30,110,0.18), 0 0 0 10px #1c1830;
                  overflow:hidden; position:relative;
                }
                @media(min-width:768px){
                  .att-wrapper { padding: 24px 32px; }
                  .phone {
                    width: 100%;
                    max-width: 1160px;
                    border-radius: 20px;
                    box-shadow: 0 4px 24px rgba(15, 23, 42, 0.06);
                    border: 1px solid var(--border);
                  }
                  .scroll {
                    height: auto;
                    min-height: calc(100vh - 100px);
                    overflow-y: visible;
                    padding-bottom: 90px;
                  }
                  .list {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 16px;
                  }
                }
                @media(min-width:1150px){
                  .list {
                    grid-template-columns: repeat(3, 1fr);
                  }
                }
                @media(max-width:600px){ 
                  .phone { width: 100%; border-radius: 0; box-shadow: none; min-height: 100vh; } 
                  .att-wrapper{padding:0;} 
                }
                .scroll{ height:820px; overflow-y:auto; padding-bottom:110px; scrollbar-width:none; }
                .scroll::-webkit-scrollbar{display:none;}
                
                .header{
                  background: #ffffff;
                  padding:14px 16px 20px; border-radius:0 0 28px 28px;
                  color:#0f172a; border-bottom:1.5px solid var(--border); box-shadow:0 1px 3px rgba(0,0,0,0.04); position:relative; overflow:hidden;
                }
                .header::after{
                  display: none;
                }
                .brand-row{display:flex; align-items:center; justify-content:space-between; margin-bottom:18px;}
                .brand{display:flex; align-items:center; gap:10px;}
                .brand-mark{
                  width:38px; height:38px; border-radius:11px;
                  background:#f1f5f9; border:1px solid var(--border);
                  display:flex; align-items:center; justify-content:center;
                  font-weight:700; font-size:16px; color:#0f172a;
                }
                .brand-text .t1{font-weight:700; font-size:16px; line-height:1.1; color:#0f172a;}
                 .brand-text .t2{font-size:11px; color:#64748b; letter-spacing:0.03em;}
                 .header-report-btn{
                   background: #ffffff;
                   border: 1.5px solid #cbd5e1;
                   backdrop-filter: blur(8px);
                   color: #0f172a;
                   border-radius: 12px;
                   padding: 8px 14px;
                   font-size: 12px;
                   font-weight: 700;
                   display: flex;
                   align-items: center;
                   gap: 6px;
                   cursor: pointer;
                   box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
                   transition: all 0.2s ease;
                   white-space: nowrap;
                 }
                 .header-report-btn:hover{
                   background: rgba(255, 255, 255, 0.3);
                   transform: translateY(-1px);
                   box-shadow: 0 6px 16px rgba(0, 0, 0, 0.18);
                 }
                 .header-report-btn:active{transform: scale(0.96);}
                 .date-nav{
                   display:flex; align-items:center; gap:10px;
                   background:#f8fafc; border:1.5px solid #e2e8f0; border-radius:16px; padding:8px 10px;
                 }
                 .date-nav button{
                   width:32px; height:32px; border-radius:10px; border:none;
                   background:#ffffff; color:#0f172a; font-size:16px; cursor:pointer; font-weight:700; border:1px solid #cbd5e1;
                   display:flex; align-items:center; justify-content:center;
                 }
                 .date-center{flex:1; text-align:center; font-weight:700; font-size:15px; cursor:pointer; color:#0f172a;}
                 .date-sub{font-size:10.5px; opacity:0.8; font-weight:500; margin-top:1px; color:#475569;}
                 
                 .body-pad{padding:12px 16px 0;}
                 .sticky-search-wrapper{
                   position: sticky;
                   top: 0;
                   z-index: 95;
                   background: var(--bg);
                   padding: 8px 0;
                   margin-bottom: 8px;
                 }
                 .search-row{display:flex; gap:8px;}
                 .search-box{
                   flex:1; display:flex; align-items:center; gap:8px;
                   background:var(--card); border-radius:16px; padding:11px 14px;
                   box-shadow:var(--shadow-card); border:1px solid var(--line);
                 }
                 .search-box input{border:none; outline:none; font-size:13.5px; width:100%; background:transparent; color:var(--ink);}
                 .all-present-btn{
                   background: linear-gradient(135deg,var(--present) 0%, #17CC7A 100%);
                   color:#fff; border:none; border-radius:16px; padding:0 14px;
                   font-weight:600; font-size:12.5px;
                   display:flex; align-items:center; gap:6px; cursor:pointer;
                   box-shadow:0 6px 14px rgba(18,183,106,0.28); white-space:nowrap;
                 }
                 .add-staff-quick-btn{
                   background: var(--card);
                   color: var(--primary);
                   border: 1.5px solid var(--primary-light);
                   border-radius: 16px;
                   padding: 0 14px;
                   font-weight: 700;
                   font-size: 12.5px;
                   display: flex;
                   align-items: center;
                   gap: 4px;
                   cursor: pointer;
                   box-shadow: var(--shadow-card);
                   white-space: nowrap;
                   transition: all 0.2s ease;
                 }
                 .add-staff-quick-btn:hover{
                   background: var(--primary-light);
                   transform: scale(1.02);
                 }
                
                .stats-row{display:grid; grid-template-columns:repeat(4,1fr); gap:8px; margin-bottom:12px;}
                .stat{border-radius:16px; padding:10px 4px; text-align:center; border:2px solid transparent; cursor:pointer; transition:transform 0.1s, border 0.1s;}
                .stat.active{border-color:var(--primary); transform:scale(1.02);}
                .stat .num{font-weight:700; font-size:18px; line-height:1;}
                .stat .lbl{font-size:9.5px; font-weight:600; letter-spacing:0.04em; margin-top:2px; text-transform:uppercase; opacity:0.85;}
                .stat.present{background:var(--present-bg); color:var(--present);}
                .stat.absent{background:var(--absent-bg); color:var(--absent);}
                .stat.half{background:var(--half-bg); color:var(--half);}
                .stat.leave{background:var(--leave-bg); color:var(--leave);}
                
                .filters{display:flex; gap:8px; overflow-x:auto; padding-bottom:16px; scrollbar-width:none;}
                .filters::-webkit-scrollbar{display:none;}
                .chip{
                  flex:0 0 auto; padding:8px 16px; border-radius:20px; font-size:12.5px; font-weight:600;
                  background:var(--card); color:var(--ink-soft); border:1px solid var(--line); cursor:pointer;
                }
                .chip.active{background:var(--ink); color:#fff; border-color:var(--ink);}
                
                .list{display:flex; flex-direction:column; gap:14px; padding-bottom:30px;}
                .staff-card{
                  background:var(--card); border-radius:var(--radius-lg);
                  padding:16px; box-shadow:var(--shadow-card); border:1px solid var(--line);
                }
                .staff-top{display:flex; align-items:center; gap:12px; margin-bottom:14px;}
                .avatar-wrap{position:relative; width:52px; height:52px; flex:0 0 auto;}
                .avatar-ring{
                  width:52px; height:52px; border-radius:50%; padding:2.5px;
                  display:flex; align-items:center; justify-content:center;
                  background: conic-gradient(var(--ring-color, var(--line)) var(--ring-pct,0%), var(--line) 0);
                }
                .avatar-inner{
                  width:100%; height:100%; border-radius:50%; overflow:hidden;
                  background:var(--primary-light); display:flex; align-items:center; justify-content:center;
                  font-weight:700; color:var(--primary); font-size:17px;
                }
                .avatar-inner img{width:100%; height:100%; object-fit:cover;}
                .cam-badge{
                  position:absolute; bottom:-2px; right:-2px; width:20px; height:20px; border-radius:50%;
                  background:var(--primary); border:2px solid var(--card); display:flex; align-items:center; justify-content:center;
                  cursor:pointer;
                }
                .staff-info{flex:1; min-width:0;}
                .staff-name{font-weight:600; font-size:15px; color:var(--ink);}
                .staff-role{font-size:11px; color:var(--ink-soft); margin-top:1px;}
                .status-badge{font-size:10.5px; font-weight:700; padding:4px 10px; border-radius:10px;}
                
                .action-grid{display:grid; grid-template-columns:repeat(4,1fr); gap:7px; margin-bottom:10px;}
                .act-btn{
                  border-radius:12px; padding:9px 4px; font-size:10.5px; font-weight:600;
                  border:1.5px solid var(--line); background:#FBFAFF; color:var(--ink-soft);
                  display:flex; flex-direction:column; align-items:center; gap:3px; cursor:pointer;
                  transition:transform .12s ease;
                }
                .act-btn:active{transform:scale(0.94);}
                .act-btn.present.on{background:var(--present); color:#fff; border-color:var(--present);}
                .act-btn.absent.on{background:var(--absent); color:#fff; border-color:var(--absent);}
                .act-btn.half.on{background:var(--half); color:#fff; border-color:var(--half);}
                .act-btn.leave.on{background:var(--leave); color:#fff; border-color:var(--leave);}
                
                .bottom-row{display:flex; gap:6px;}
                .edit-btn{
                  flex:1; background:#F0EBFF; color:var(--primary); border:1px solid #D6C7FF; border-radius:12px;
                  padding:9px; font-size:12px; font-weight:600; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:4px;
                }
                .edit-btn:hover{background:#E5DCFF;}
                .del-btn{
                  flex:1; background:var(--absent-bg); color:var(--absent); border:none; border-radius:12px;
                  padding:9px; font-size:12px; font-weight:600; cursor:pointer;
                }
                .details-btn{
                  flex:1.2; background:#F5F3FE; color:var(--primary); border:none; border-radius:12px;
                  padding:9px; font-size:12px; font-weight:600; cursor:pointer;
                }
                
                .fab{
                  position: fixed; right: 24px; bottom: 85px; width: 56px; height: 56px; border-radius: 50%;
                  background: #0f172a;
                  display: flex; align-items: center; justify-content: center; color: #fff; border: 2px solid rgba(255,255,255,0.4);
                  box-shadow: 0 10px 25px rgba(91,61,245,0.45), 0 0 20px rgba(91,61,245,0.25);
                  cursor: pointer; font-size: 32px; font-weight: 300; line-height: 1; z-index: 999;
                  transition: all 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                }
                .fab:hover{
                  transform: scale(1.1) translateY(-2px);
                  box-shadow: 0 14px 30px rgba(91,61,245,0.6), 0 0 25px rgba(91,61,245,0.35);
                }
                .fab:active{
                  transform: scale(0.95);
                }
                @media(max-width:600px){
                  .fab{ bottom: 85px; right: 18px; width: 54px; height: 54px; font-size: 28px; }
                }
                
                .modal-overlay{
                  position: fixed; inset: 0; background: rgba(20,15,45,0.65);
                  backdrop-filter: blur(4px); display: none;
                  align-items: flex-end; justify-content: center; z-index: 10000;
                }
                .modal-overlay.show{display:flex;}
                .modal{
                  background: var(--bg); width: 100%; max-width: 500px;
                  border-radius: 26px 26px 0 0; 
                  padding: 22px 20px 52px;
                  padding-bottom: max(52px, calc(36px + env(safe-area-inset-bottom, 24px)));
                  animation: slideUp .25s ease; max-height: 88vh; overflow-y: auto;
                  box-shadow: 0 -10px 40px rgba(0,0,0,0.25); margin: 0 auto;
                }
                @media(max-width:600px){
                  .modal {
                    padding: 20px 18px 60px;
                    padding-bottom: max(60px, calc(40px + env(safe-area-inset-bottom, 28px)));
                  }
                }
                @media(min-width: 601px){
                  .modal-overlay { align-items: center; padding: 20px; }
                  .modal { border-radius: 24px; max-height: 85vh; padding: 24px 24px 32px; }
                }
                @keyframes slideUp{from{transform:translateY(30px); opacity:0;} to{transform:translateY(0); opacity:1;}}
                .modal-handle{width:40px; height:4px; background:var(--line); border-radius:4px; margin:0 auto 16px;}
                .modal h3{font-size:16px; margin:0 0 16px;}
                .photo-upload-zone{
                  width:96px; height:96px; border-radius:50%; margin:0 auto 16px; position:relative;
                  background:var(--primary-light); border:2px dashed #C9BBFF;
                  display:flex; align-items:center; justify-content:center; cursor:pointer; overflow:hidden;
                }
                .photo-upload-zone img{width:100%; height:100%; object-fit:cover;}
                .photo-upload-zone .plus-icon{color:var(--primary);}
                .field{margin-bottom:12px;}
                .field label{font-size:11.5px; font-weight:600; color:var(--ink-soft); margin-bottom:5px; display:block;}
                .field input, .field select{
                  width:100%; padding:11px 13px; border-radius:12px; border:1.5px solid var(--line);
                  background:var(--card); font-size:13.5px; outline:none; color:var(--ink);
                }
                .modal-actions{display:flex; gap:10px; margin-top:20px; margin-bottom:8px;}
                .btn-secondary{flex:1; background:var(--card); border:1.5px solid var(--line); border-radius:14px; padding:12px; font-weight:600; font-size:13px; color:var(--ink-soft); cursor:pointer;}
                .btn-primary{flex:1.4; background:#0f172a; border:none; border-radius:14px; padding:12px; font-weight:600; font-size:13px; color:#fff; cursor:pointer;}
                
                /* Custom Time Boxes Styling */
                .time-card-box {
                  background: #f8fafc;
                  border: 1.5px solid #C7D2FE;
                  border-radius: 16px;
                  padding: 14px 14px 16px;
                  margin-bottom: 16px;
                  box-shadow: 0 4px 16px rgba(99, 102, 241, 0.08);
                }
                .time-grid-row {
                  display: grid;
                  grid-template-columns: 1fr 1fr;
                  gap: 10px;
                  margin-top: 4px;
                }
                .time-box-in {
                  background: #F0FDF4;
                  border: 2px solid #22C55E;
                  border-radius: 14px;
                  padding: 10px 10px 12px;
                  box-shadow: 0 2px 8px rgba(34, 197, 94, 0.12);
                  display: flex;
                  flex-direction: column;
                  gap: 6px;
                }
                .time-box-out {
                  background: #FEF2F2;
                  border: 2px solid #EF4444;
                  border-radius: 14px;
                  padding: 10px 10px 12px;
                  box-shadow: 0 2px 8px rgba(239, 68, 68, 0.12);
                  display: flex;
                  flex-direction: column;
                  gap: 6px;
                }
                .time-input-field {
                  width: 100%;
                  padding: 9px 8px;
                  border-radius: 10px;
                  font-size: 15px;
                  font-weight: 700;
                  color: #0F172A;
                  background: #FFFFFF;
                  outline: none;
                  cursor: pointer;
                  text-align: center;
                  transition: all 0.2s ease;
                }
                .time-box-in .time-input-field {
                  border: 1.5px solid #86EFAC;
                }
                .time-box-in .time-input-field:focus {
                  border-color: #16A34A;
                  box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.25);
                }
                .time-box-out .time-input-field {
                  border: 1.5px solid #FCA5A5;
                }
                .time-box-out .time-input-field:focus {
                  border-color: #DC2626;
                  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.25);
                }
                .note-box-field {
                  background: #FFFFFF;
                  border: 1.5px solid #CBD5E1;
                  border-radius: 12px;
                  padding: 8px 12px;
                  margin-top: 10px;
                  display: flex;
                  flex-direction: column;
                  gap: 4px;
                }
                .note-input {
                  width: 100%;
                  padding: 8px 10px;
                  border-radius: 8px;
                  border: 1px solid #E2E8F0;
                  font-size: 13px;
                  background: #F8FAFC;
                  color: var(--ink);
                  outline: none;
                }
                .note-input:focus {
                  border-color: var(--primary);
                  background: #FFFFFF;
                }
            `}} />
            
            <div className="att-wrapper">
                <div className="phone">
                    <div className="scroll">
                        <div className="header">
                            <div className="brand-row">
                                <div className="brand">
                                    <div className="brand-mark">BG</div>
                                    <div className="brand-text">
                                        <div className="t1">{L.staffTitle}</div>
                                        <div className="t2">{L.attendanceManager}</div>
                                    </div>
                                </div>
                                <button 
                                    className="header-report-btn" 
                                    title={L.monthlyPdfTitle} 
                                    onClick={() => setPdfActionSheet({show: true, type: 'master'})}
                                >
                                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                        <polyline points="14 2 14 8 20 8"></polyline>
                                        <line x1="16" y1="13" x2="8" y2="13"></line>
                                        <line x1="16" y1="17" x2="8" y2="17"></line>
                                    </svg>
                                    <span>📄 {L.pdfReport}</span>
                                </button>
                            </div>
                            <div className="date-nav">
                                <button onClick={() => shiftDay(-1)}>‹</button>
                                <div className="date-center">
                                    <input 
                                        type="date"
                                        value={selectedDate}
                                        onChange={(e) => {
                                            if(e.target.value) {
                                                setSelectedDate(e.target.value);
                                                setCurrentMonth(new Date(e.target.value));
                                            }
                                        }}
                                        style={{position:'absolute', opacity:0, left:0, top:0, width:1, height:1}}
                                        id="hiddenDatePicker"
                                    />
                                    <label htmlFor="hiddenDatePicker" style={{cursor:'pointer', display:'block'}}>
                                        {dateLabel}
                                        <div className="date-sub">{dayName}</div>
                                    </label>
                                </div>
                                <button onClick={() => shiftDay(1)}>›</button>
                            </div>
                        </div>

                        <div className="body-pad">
                            <div className="sticky-search-wrapper">
                                <div className="search-row">
                                    <div className="search-box">
                                        <svg viewBox="0 0 24 24" width="16" height="16" stroke="var(--ink-soft)" strokeWidth="2.5" fill="none"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                                        <input type="text" placeholder={L.searchNamePlaceholder} value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
                                    </div>
                                    <button className="add-staff-quick-btn" onClick={openAddModal} title={L.addStaffMember}>
                                        <span style={{ fontSize: '15px', fontWeight: 800 }}>+</span> {L.addBtn}
                                    </button>
                                    <button className="all-present-btn" onClick={markAllPresent}>
                                        ✓ {L.allPresent}
                                    </button>
                                </div>
                            </div>

                            <div className="stats-row" style={isAshishAccount ? { gridTemplateColumns: 'repeat(3, 1fr)' } : undefined}>
                                <div className={`stat present ${statusFilter === 'PRESENT' ? 'active' : ''}`} onClick={() => setStatusFilter(f => f === 'PRESENT' ? 'ALL' : 'PRESENT')}>
                                    <div className="num">{todayStats.P}</div><div className="lbl">{L.present}</div>
                                </div>
                                {isAshishAccount ? (
                                    <div
                                        className={`stat ${statusFilter === 'PRESENT_1_5' ? 'active' : ''}`}
                                        style={{ background: '#F3E8FF', color: '#7C3AED' }}
                                        onClick={() => setStatusFilter(f => f === 'PRESENT_1_5' ? 'ALL' : 'PRESENT_1_5')}
                                    >
                                        <div className="num">{todayStats.H15}</div><div className="lbl">1.5 Hajri</div>
                                    </div>
                                ) : null}
                                <div className={`stat absent ${statusFilter === 'ABSENT' ? 'active' : ''}`} onClick={() => setStatusFilter(f => f === 'ABSENT' ? 'ALL' : 'ABSENT')}>
                                    <div className="num">{todayStats.A}</div><div className="lbl">{L.absent}</div>
                                </div>
                                {!isAshishAccount && (
                                    <>
                                        <div className={`stat half ${statusFilter === 'HALF_DAY' ? 'active' : ''}`} onClick={() => setStatusFilter(f => f === 'HALF_DAY' ? 'ALL' : 'HALF_DAY')}>
                                            <div className="num">{todayStats.H}</div><div className="lbl">{L.halfDay}</div>
                                        </div>
                                        <div className={`stat leave ${statusFilter === 'LEAVE' ? 'active' : ''}`} onClick={() => setStatusFilter(f => f === 'LEAVE' ? 'ALL' : 'LEAVE')}>
                                            <div className="num">{todayStats.L}</div><div className="lbl">{L.leave}</div>
                                        </div>
                                    </>
                                )}
                            </div>

                            <div className="filters">
                                {roles.map(r => (
                                    <div key={r} className={`chip ${r === currentFilter ? 'active' : ''}`} onClick={() => setCurrentFilter(r)}>
                                        {translateRole(r)}
                                    </div>
                                ))}
                            </div>

                            <div className="list">
                                {filteredStaff.length === 0 && (
                                    <div style={{textAlign:'center', color:'var(--ink-soft)', padding:'30px 0', fontSize:'13px', display:'flex', flexDirection:'column', alignItems:'center', gap:'12px'}}>
                                        <div>{L.noStaffFound}</div>
                                        <button 
                                            onClick={openAddModal}
                                            style={{
                                                background: '#0f172a',
                                                color: '#fff',
                                                border: 'none',
                                                borderRadius: '12px',
                                                padding: '8px 18px',
                                                fontSize: '13px',
                                                fontWeight: 600,
                                                cursor: 'pointer',
                                                boxShadow: '0 4px 12px rgba(91,61,245,0.25)'
                                            }}
                                        >
                                            + {L.addNewStaff}
                                        </button>
                                    </div>
                                )}
                                {filteredStaff.map((s: any) => {
                                    const status = getStatus(s.id, selectedDate) as keyof typeof statusMeta | null;
                                    const meta = status ? statusMeta[status] : null;
                                    const ringColor = meta ? meta.color : 'var(--line)';
                                    const ringPct = meta ? '100%' : '0%';

                                    return (
                                        <div 
                                            className={`staff-card transition-all duration-500 ${aiHighlightedStaffId === s.id ? 'ring-4 ring-emerald-500 shadow-[0_0_35px_rgba(16,185,129,0.7)] scale-[1.03] bg-emerald-50/40' : ''}`} 
                                            key={s.id}
                                            id={`staff-card-${s.id}`}
                                        >
                                            <div className="staff-top">
                                                <div className="avatar-wrap">
                                                    <div className="avatar-ring" style={{ '--ring-color': ringColor, '--ring-pct': ringPct } as any}>
                                                        <div className="avatar-inner">
                                                            {s.photo ? <img src={s.photo} alt={s.name} /> : initials(s.name)}
                                                        </div>
                                                    </div>
                                                    <div className="cam-badge" onClick={() => handleStaffPhotoUpload(s.id)}>
                                                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none"><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" stroke="white" strokeWidth="2"/><circle cx="12" cy="14" r="3" stroke="white" strokeWidth="2"/></svg>
                                                    </div>
                                                </div>
                                                <div className="staff-info">
                                                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start'}}>
                                                        <div>
                                                            <div className="staff-name">
                                                                {s.name}
                                                                {s.is_deleted && <span style={{fontSize:'11px', color:'var(--absent)', marginLeft:'6px', fontWeight:'bold'}}>({L.deletedBadge})</span>}
                                                            </div>
                                                            <div className="staff-role">{translateRole(s.role || 'Worker')} {s.phone ? `• 📞 ${s.phone}` : ''}</div>
                                                        </div>
                                                        {meta && (
                                                            <div className="status-badge" style={{background: meta.bg, color: meta.color}}>
                                                                {meta.label}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <div
                                                className="action-grid"
                                                style={{
                                                    ...(isAshishAccount ? { gridTemplateColumns: 'repeat(3, 1fr)' } : {}),
                                                    ...(s.is_deleted ? { opacity: 0.5, pointerEvents: 'none' } : {})
                                                }}
                                            >
                                                <button className={`act-btn present ${status === 'PRESENT' ? 'on' : ''}`} onClick={() => handleSetAtt(s.id, 'PRESENT')}>
                                                    <span style={{ fontSize: '13px' }}>✓</span><span>{L.present}</span>
                                                </button>
                                                {isAshishAccount ? (
                                                    <>
                                                        <button
                                                            className="act-btn"
                                                            style={status === 'PRESENT_1_5' ? { background: '#7C3AED', color: '#fff', borderColor: '#7C3AED' } : undefined}
                                                            onClick={() => handleSetAtt(s.id, 'PRESENT_1_5')}
                                                        >
                                                            <span style={{ fontSize: '13px', fontWeight: 800 }}>1.5</span><span>1.5 Hajri</span>
                                                        </button>
                                                        <button className={`act-btn absent ${status === 'ABSENT' ? 'on' : ''}`} onClick={() => handleSetAtt(s.id, 'ABSENT')}>
                                                            <span style={{ fontSize: '13px' }}>✕</span><span>{L.absent}</span>
                                                        </button>
                                                    </>
                                                ) : (
                                                    <>
                                                        <button className={`act-btn absent ${status === 'ABSENT' ? 'on' : ''}`} onClick={() => handleSetAtt(s.id, 'ABSENT')}>
                                                            <span style={{ fontSize: '13px' }}>✕</span><span>{L.absent}</span>
                                                        </button>
                                                        <button className={`act-btn half ${status === 'HALF_DAY' ? 'on' : ''}`} onClick={() => handleSetAtt(s.id, 'HALF_DAY')}>
                                                            <span style={{ fontSize: '13px' }}>½</span><span>{L.halfShort}</span>
                                                        </button>
                                                        <button className={`act-btn leave ${status === 'LEAVE' ? 'on' : ''}`} onClick={() => handleSetAtt(s.id, 'LEAVE')}>
                                                            <span style={{ fontSize: '13px' }}>☂</span><span>{L.leave}</span>
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                            {isAshishAccount && (() => {
                                                const totalAdv = getStaffTotalAdvance(s);
                                                const advHist = getStaffAdvanceHistory(s);
                                                const lastAdv = advHist[0];
                                                return (
                                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: '12px', padding: '8px 10px', marginBottom: '10px' }}>
                                                        <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                                                            <span style={{ fontSize: '10px', fontWeight: 700, color: '#B45309', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                                                                {L.advance} Diya
                                                            </span>
                                                            <span style={{ fontSize: '14px', fontWeight: 800, color: '#92400E' }}>
                                                                ₹{totalAdv}
                                                            </span>
                                                            {lastAdv && (
                                                                <span style={{ fontSize: '10px', color: '#B45309', fontWeight: 600 }}>
                                                                    {new Date(lastAdv.date).toLocaleDateString(dateLocale, { day: '2-digit', month: 'short' })}: ₹{lastAdv.amount}
                                                                </span>
                                                            )}
                                                        </div>
                                                        {!s.is_deleted && (
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                                <input
                                                                    type="number"
                                                                    min="0"
                                                                    inputMode="numeric"
                                                                    placeholder="₹ Add"
                                                                    value={quickAdvanceMap[s.id] ?? ''}
                                                                    onChange={(e) => setQuickAdvanceMap(prev => ({ ...prev, [s.id]: e.target.value }))}
                                                                    onKeyDown={(e) => { if (e.key === 'Enter') handleQuickAdvanceAdd(s); }}
                                                                    style={{ width: '82px', padding: '6px 8px', borderRadius: '8px', border: '1px solid #FCD34D', background: '#FFFFFF', fontSize: '12.5px', fontWeight: 700, color: '#1E1B3A', outline: 'none' }}
                                                                />
                                                                <button
                                                                    type="button"
                                                                    disabled={savingAdvanceId === s.id}
                                                                    onClick={() => handleQuickAdvanceAdd(s)}
                                                                    style={{ padding: '6px 10px', borderRadius: '8px', border: 'none', background: '#D97706', color: '#FFFFFF', fontSize: '12px', fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap' }}
                                                                >
                                                                    {savingAdvanceId === s.id ? '...' : '+ Diya'}
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>
                                                );
                                            })()}
                                            <div className="bottom-row">
                                                <button className="edit-btn" onClick={() => openEditModal(s)} title={L.editStaffDetails}>✏️ {t.edit || L.edit}</button>
                                                {deleteStaff && !s.is_deleted && (
                                                    <button className="del-btn" onClick={async () => {
                                                        if (window.confirm(L.confirmDeleteStaff.replace('{name}', s.name))) {
                                                            await deleteStaff(s.id);
                                                            toast.success(L.staffRemoved);
                                                        }
                                                    }}>🗑 {t.delete || L.delete}</button>
                                                )}
                                                <button className="details-btn" onClick={() => { setSelectedStaff(s); setIsDetailOpen(true); }}>{L.details} ↓</button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Fixed Floating Action Button (+) */}
                    <button className="fab" onClick={openAddModal} title={L.addStaffMember} aria-label={L.addStaffMember}>
                        +
                    </button>

                    {/* Add / Edit Staff Modal */}
                    <div className={`modal-overlay ${isModalOpen ? 'show' : ''}`} onClick={() => setIsModalOpen(false)}>
                        <div className="modal" onClick={e => e.stopPropagation()}>
                            <div className="modal-handle"></div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                                <h3 style={{ margin: 0, fontSize: '17px', fontWeight: 700 }}>
                                    {editingStaffId ? `✏️ ${L.editStaffMember}` : `➕ ${L.addStaffMember}`}
                                </h3>
                                <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', color: 'var(--ink-soft)', padding: '4px' }}>✕</button>
                            </div>

                            <label className="photo-upload-zone" htmlFor="photoInputAdd" title={L.uploadStaffPhoto}>
                                {pendingPhoto ? <img src={pendingPhoto} alt={L.photo} /> : <span className="plus-icon">📷<br/><span style={{fontSize:'11px', fontWeight:600}}>{L.photo}</span></span>}
                            </label>
                            <input type="file" id="photoInputAdd" accept="image/*" style={{display:'none'}} onChange={handlePhotoUpload} />
                            
                            <div className="field">
                                <label>{L.fullName} *</label>
                                <input value={newName} onChange={e => setNewName(e.target.value)} placeholder={L.namePlaceholder} />
                            </div>

                            <div className="field">
                                <label>{L.phoneNumber}</label>
                                <input type="tel" value={newPhone} onChange={e => setNewPhone(e.target.value)} placeholder={L.phonePlaceholder} />
                            </div>

                            <div className="field">
                                <label>{L.roleDesignation}</label>
                                <select value={newRole} onChange={e => setNewRole(e.target.value)}>
                                    <option value="Worker">{L.roles.Worker}</option>
                                    <option value="Manager">{L.roles.Manager}</option>
                                    <option value="Accountant">{L.roles.Accountant}</option>
                                    <option value="Sales">{L.roles.Sales}</option>
                                    <option value="Cook">{L.roles.Cook}</option>
                                    <option value="Driver">{L.roles.Driver}</option>
                                    <option value="Housekeeping">{L.roles.Housekeeping}</option>
                                    <option value="Security">{L.roles.Security}</option>
                                    <option value="Gardener">{L.roles.Gardener}</option>
                                    <option value="Helper">{L.roles.Helper}</option>
                                    <option value="Other">{L.roles.Other}</option>
                                </select>
                            </div>

                            <div className="field">
                                <label>{L.salaryCalcType}</label>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '4px' }}>
                                    <button 
                                        type="button"
                                        onClick={() => setNewSalaryType('daily')}
                                        style={{
                                            padding: '9px',
                                            borderRadius: '10px',
                                            border: newSalaryType === 'daily' ? '2px solid var(--primary)' : '1.5px solid var(--line)',
                                            background: newSalaryType === 'daily' ? 'var(--primary-light)' : 'var(--card)',
                                            color: newSalaryType === 'daily' ? 'var(--primary)' : 'var(--ink)',
                                            fontWeight: 700,
                                            fontSize: '13px',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '4px'
                                        }}
                                    >
                                        📅 {L.dailyWage}
                                    </button>
                                    <button 
                                        type="button"
                                        onClick={() => setNewSalaryType('monthly')}
                                        style={{
                                            padding: '9px',
                                            borderRadius: '10px',
                                            border: newSalaryType === 'monthly' ? '2px solid var(--primary)' : '1.5px solid var(--line)',
                                            background: newSalaryType === 'monthly' ? 'var(--primary-light)' : 'var(--card)',
                                            color: newSalaryType === 'monthly' ? 'var(--primary)' : 'var(--ink)',
                                            fontWeight: 700,
                                            fontSize: '13px',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '4px'
                                        }}
                                    >
                                        🗓️ {L.monthlySalary}
                                    </button>
                                </div>
                            </div>

                            {newSalaryType === 'daily' ? (
                                <div className="field">
                                    <label>{L.dailyWageRate}</label>
                                    <input 
                                        type="number" 
                                        value={newDailyWage} 
                                        onChange={e => setNewDailyWage(e.target.value)} 
                                        placeholder={L.dailyWagePlaceholder} 
                                    />
                                </div>
                            ) : (
                                <div className="field">
                                    <label>{L.monthlySalaryLabel}</label>
                                    <input 
                                        type="number" 
                                        value={newMonthlySalary} 
                                        onChange={e => setNewMonthlySalary(e.target.value)} 
                                        placeholder={L.monthlySalaryPlaceholder} 
                                    />
                                </div>
                            )}

                            <div className="field">
                                <label>{L.advanceBalance}</label>
                                <input 
                                    type="number" 
                                    value={newAdvance} 
                                    onChange={e => setNewAdvance(e.target.value)} 
                                    placeholder={L.advancePlaceholder} 
                                />
                            </div>

                            <div className="modal-actions">
                                <button className="btn-secondary" onClick={() => setIsModalOpen(false)}>{t.cancel || L.cancel}</button>
                                <button className="btn-primary" onClick={handleSaveStaff} disabled={isSaving}>
                                    {isSaving ? L.saving : editingStaffId ? `✓ ${L.updateStaff}` : `✓ ${L.saveStaff}`}
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    {/* Details Sheet Modal */}
                    <div className={`modal-overlay ${isDetailOpen ? 'show' : ''}`} onClick={() => setIsDetailOpen(false)}>
                        <div className="modal" onClick={e => e.stopPropagation()}>
                            <div className="modal-handle"></div>
                            {selectedStaff && (() => {
                                const liveSelected = staff?.find((x: any) => x.id === selectedStaff.id) || selectedStaff;
                                const sRecord = attendance?.find((a: any) => a.staff_id === liveSelected.id && a.date === selectedDate);
                                const sStatus = sRecord?.status;
                                const totalAdv = getStaffTotalAdvance(liveSelected);
                                const advHistory = getStaffAdvanceHistory(liveSelected);
                                return (
                                <>
                                    <div style={{ display:'flex', gap:'12px', alignItems:'center', justifyContent:'space-between', marginBottom:'16px' }}>
                                        <div style={{ display:'flex', gap:'12px', alignItems:'center' }}>
                                            <div className="avatar-ring" style={{'--ring-color':'var(--primary)', '--ring-pct':'100%', width:'48px', height:'48px'} as any}>
                                                <div className="avatar-inner" style={{width:'100%', height:'100%'}}>
                                                    {liveSelected.photo ? <img src={liveSelected.photo} /> : initials(liveSelected.name)}
                                                </div>
                                            </div>
                                            <div>
                                                <div style={{fontWeight:600, fontSize:'16px'}}>{liveSelected.name}</div>
                                                <div style={{fontSize:'12px', color:'var(--ink-soft)'}}>{translateRole(liveSelected.role || 'Worker')} {liveSelected.phone ? `• 📞 ${liveSelected.phone}` : ''}</div>
                                            </div>
                                        </div>
                                        <button 
                                            style={{ 
                                                padding: '6px 12px', 
                                                fontSize: '12px', 
                                                borderRadius: '10px', 
                                                display: 'flex', 
                                                alignItems: 'center', 
                                                gap: '4px', 
                                                background: '#F0EBFF', 
                                                color: 'var(--primary)', 
                                                border: '1px solid #D6C7FF',
                                                fontWeight: 600,
                                                cursor: 'pointer' 
                                            }}
                                            onClick={() => {
                                                setIsDetailOpen(false);
                                                openEditModal(liveSelected);
                                            }}
                                        >
                                            ✏️ {t.edit || L.edit}
                                        </button>
                                    </div>
                                    
                                    {(sStatus === 'PRESENT' || sStatus === 'HALF_DAY' || sStatus === 'PRESENT_1_5') && (
                                        <div className="time-card-box">
                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                                                <span style={{ fontSize: '12px', fontWeight: 700, color: '#4338CA', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                                    ⏰ {L.shiftTimings}
                                                </span>
                                                <span style={{ fontSize: '10.5px', background: sStatus === 'PRESENT' ? '#DCFCE7' : sStatus === 'PRESENT_1_5' ? '#F3E8FF' : '#FEF3C7', color: sStatus === 'PRESENT' ? '#166534' : sStatus === 'PRESENT_1_5' ? '#7C3AED' : '#92400E', padding: '3px 8px', borderRadius: '12px', fontWeight: 700 }}>
                                                    {sStatus === 'PRESENT' ? `✓ ${L.present}` : sStatus === 'PRESENT_1_5' ? '1.5 Hajri' : `½ ${L.halfDay}`}
                                                </span>
                                            </div>
                                            
                                            <div className="time-grid-row">
                                                {/* IN TIME - Distinct Green Box */}
                                                <div className="time-box-in">
                                                    <label style={{ fontSize: '11px', fontWeight: 800, color: '#15803D', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                        🟢 {L.inTime}
                                                    </label>
                                                    <input 
                                                        type="time" 
                                                        className="time-input-field"
                                                        value={sRecord?.in_time || ''} 
                                                        onChange={(e) => handleSetAtt(liveSelected.id, sStatus, e.target.value, undefined, undefined)} 
                                                        title={L.inTimeTitle}
                                                    />
                                                </div>

                                                {/* OUT TIME - Distinct Red/Coral Box */}
                                                <div className="time-box-out">
                                                    <label style={{ fontSize: '11px', fontWeight: 800, color: '#B91C1C', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                        🔴 {L.outTime}
                                                    </label>
                                                    <input 
                                                        type="time" 
                                                        className="time-input-field"
                                                        value={sRecord?.out_time || ''} 
                                                        onChange={(e) => handleSetAtt(liveSelected.id, sStatus, undefined, e.target.value, undefined)} 
                                                        title={L.outTimeTitle}
                                                    />
                                                </div>
                                            </div>

                                            {/* Note / Remark Box */}
                                            <div className="note-box-field">
                                                <label style={{ fontSize: '10.5px', fontWeight: 700, color: '#475569', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                    📝 {L.noteRemark}
                                                </label>
                                                <input 
                                                    type="text" 
                                                    className="note-input"
                                                    placeholder={L.notePlaceholder} 
                                                    defaultValue={sRecord?.note || ''} 
                                                    onBlur={(e) => { if(e.target.value !== sRecord?.note) handleSetAtt(liveSelected.id, sStatus, undefined, undefined, e.target.value) }} 
                                                />
                                            </div>
                                        </div>
                                    )}

                                    <div style={{background:'var(--card)', border:'1px solid var(--line)', borderRadius:'12px', padding:'12px', marginBottom:'12px'}}>
                                        <div style={{display:'flex', justifyContent:'space-between', marginBottom:'8px'}}>
                                            <span style={{fontSize:'12px', color:'var(--ink-soft)'}}>{L.salaryType}</span>
                                            <span style={{fontWeight:600}}>{liveSelected.salary_type === 'monthly' ? L.monthly : L.daily}</span>
                                        </div>
                                        <div style={{display:'flex', justifyContent:'space-between', marginBottom:'8px'}}>
                                            <span style={{fontSize:'12px', color:'var(--ink-soft)'}}>{liveSelected.salary_type === 'monthly' ? L.monthlySalary : L.dailyWage}</span>
                                            <span style={{fontWeight:600}}>₹{liveSelected.salary_type === 'monthly' ? (liveSelected.monthly_salary || 0) : (liveSelected.daily_wage || 0)}</span>
                                        </div>
                                        <div style={{display:'flex', justifyContent:'space-between', marginBottom: liveSelected.phone ? '8px' : '0'}}>
                                            <span style={{fontSize:'12px', color:'var(--ink-soft)'}}>{L.advance}</span>
                                            <span style={{fontWeight:700, color:'var(--half)'}}>₹{totalAdv}</span>
                                        </div>
                                        {liveSelected.phone && (
                                            <div style={{display:'flex', justifyContent:'space-between'}}>
                                                <span style={{fontSize:'12px', color:'var(--ink-soft)'}}>{t.phone || L.phone}</span>
                                                <span style={{fontWeight:600}}>{liveSelected.phone}</span>
                                            </div>
                                        )}
                                    </div>

                                    {(isAshishAccount || advHistory.length > 0) && (
                                        <div style={{ background:'#FFFBEB', border:'1px solid #FDE68A', borderRadius:'12px', padding:'10px 12px', marginBottom:'14px' }}>
                                            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: advHistory.length > 0 ? '8px' : '0' }}>
                                                <span style={{ fontSize:'12px', fontWeight:700, color:'#92400E' }}>
                                                    💰 Advance History ({dateLabel})
                                                </span>
                                                <span style={{ fontSize:'12.5px', fontWeight:800, color:'#B45309' }}>
                                                    Total: ₹{totalAdv}
                                                </span>
                                            </div>
                                            {isAshishAccount && !liveSelected.is_deleted && (
                                                <div style={{ display:'flex', gap:'6px', marginBottom: advHistory.length > 0 ? '8px' : '0' }}>
                                                    <input
                                                        type="number"
                                                        min="0"
                                                        inputMode="numeric"
                                                        placeholder="₹ Advance amount"
                                                        value={quickAdvanceMap[liveSelected.id] ?? ''}
                                                        onChange={(e) => setQuickAdvanceMap(prev => ({ ...prev, [liveSelected.id]: e.target.value }))}
                                                        onKeyDown={(e) => { if (e.key === 'Enter') handleQuickAdvanceAdd(liveSelected); }}
                                                        style={{ flex: 1, padding: '7px 10px', borderRadius: '8px', border: '1px solid #FCD34D', background: '#FFFFFF', fontSize: '12.5px', fontWeight: 700, color: '#1E1B3A', outline: 'none' }}
                                                    />
                                                    <button
                                                        type="button"
                                                        disabled={savingAdvanceId === liveSelected.id}
                                                        onClick={() => handleQuickAdvanceAdd(liveSelected)}
                                                        style={{ padding: '7px 12px', borderRadius: '8px', border: 'none', background: '#D97706', color: '#FFFFFF', fontSize: '12px', fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap' }}
                                                    >
                                                        {savingAdvanceId === liveSelected.id ? '...' : '+ Diya'}
                                                    </button>
                                                </div>
                                            )}
                                            {advHistory.length > 0 && (
                                                <div style={{ maxHeight:'120px', overflowY:'auto', display:'flex', flexDirection:'column', gap:'5px' }}>
                                                    {advHistory.map((item) => {
                                                        const dt = item.date ? new Date(item.date) : null;
                                                        const dtText = dt && !Number.isNaN(dt.getTime())
                                                            ? dt.toLocaleDateString(dateLocale, { day:'2-digit', month:'short', year:'numeric' })
                                                            : (item.date || '-');
                                                        return (
                                                            <div key={item.id} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', background:'#FFFFFF', border:'1px solid #FDE68A', borderRadius:'8px', padding:'6px 8px', fontSize:'12px' }}>
                                                                <span style={{ color:'#78350F', fontWeight:600 }}>{dtText}</span>
                                                                <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
                                                                    <span style={{ color:'#B45309', fontWeight:800 }}>₹{Number(item.amount) || 0}</span>
                                                                    {!liveSelected.is_deleted && (
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => handleDeleteAdvanceEntry(liveSelected, item.id)}
                                                                            style={{ background:'none', border:'none', color:'#DC2626', cursor:'pointer', fontSize:'12px', padding:'0 2px' }}
                                                                            title="Delete Advance Entry"
                                                                        >
                                                                            🗑
                                                                        </button>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    <div className="modal-actions">
                                        <button className="btn-secondary" onClick={() => setIsDetailOpen(false)}>{t.close || L.close}</button>
                                        <button 
                                            className="btn-secondary" 
                                            style={{ background: '#F0EBFF', color: 'var(--primary)', borderColor: '#D6C7FF' }}
                                            onClick={() => {
                                                setIsDetailOpen(false);
                                                openEditModal(liveSelected);
                                            }}
                                        >
                                            ✏️ {L.editStaff}
                                        </button>
                                        <button className="btn-primary" onClick={() => { setIsDetailOpen(false); setPdfActionSheet({ show: true, type: 'salary' }); }}>📄 {L.salarySlip}</button>
                                    </div>
                                </>
                            )})()}
                        </div>
                    </div>

                    {/* PDF Action Sheet Modal */}
                    <div className={`modal-overlay ${pdfActionSheet.show ? 'show' : ''}`} onClick={() => setPdfActionSheet({...pdfActionSheet, show: false})}>
                        <div className="modal" onClick={e => e.stopPropagation()}>
                            <div className="modal-handle"></div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                                <h3 style={{ margin: 0, fontSize: '17px', fontWeight: 700, textAlign: 'center', flex: 1 }}>
                                    {pdfActionSheet.type === 'master' ? `📊 ${L.masterPdfOptions}` : `📄 ${L.salarySlipOptions}`}
                                </h3>
                                <button onClick={() => setPdfActionSheet({...pdfActionSheet, show: false})} style={{ background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', color: 'var(--ink-soft)', padding: '4px' }}>✕</button>
                            </div>

                            <div className="field">
                                <label style={{textAlign:'center', display:'block', fontWeight: 600, color: 'var(--ink-soft)'}}>{L.selectMonthForPdf}</label>
                                <input 
                                    type="month" 
                                    value={`${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}`}
                                    onChange={(e) => {
                                        if (e.target.value) {
                                            const [year, month] = e.target.value.split('-');
                                            setCurrentMonth(new Date(parseInt(year), parseInt(month) - 1, 1));
                                            setSelectedDate(`${year}-${month}-01`);
                                        }
                                    }}
                                    style={{textAlign:'center', fontWeight:700, color:'var(--primary)', fontSize: '15px', padding: '12px'}}
                                />
                            </div>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '18px', marginBottom: '14px' }}>
                                <button className="btn-secondary" style={{display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', padding: '13px', fontSize: '14px', borderRadius: '14px'}} onClick={() => { setPdfActionSheet({...pdfActionSheet, show: false}); pdfActionSheet.type === 'master' ? generateMasterReportPDF('view') : generateSalarySlipPDF('view'); }}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="18" height="18"><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                    {t.view || L.view}
                                </button>
                                <button className="btn-primary" style={{display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', padding: '13px', fontSize: '14px', borderRadius: '14px'}} onClick={() => { setPdfActionSheet({...pdfActionSheet, show: false}); pdfActionSheet.type === 'master' ? generateMasterReportPDF('share') : generateSalarySlipPDF('share'); }}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="18" height="18"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" /></svg>
                                    {t.share || L.share}
                                </button>
                                <button className="btn-secondary" style={{display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', padding: '13px', fontSize: '14px', borderRadius: '14px'}} onClick={() => { setPdfActionSheet({...pdfActionSheet, show: false}); pdfActionSheet.type === 'master' ? generateMasterReportPDF('download') : generateSalarySlipPDF('download'); }}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="18" height="18"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" /></svg>
                                    {t.download || L.download}
                                </button>
                                <button className="btn-secondary" style={{display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', color:'#ef4444', borderColor:'#ef4444', padding: '13px', fontSize: '14px', borderRadius: '14px'}} onClick={() => { setPdfActionSheet({...pdfActionSheet, show: false}); pdfActionSheet.type === 'master' ? generateMasterReportPDF('view') : generateSalarySlipPDF('view'); toast(L.printFromViewer, { icon: '🖨️' }); }}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="18" height="18"><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></svg>
                                    {L.print}
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}
