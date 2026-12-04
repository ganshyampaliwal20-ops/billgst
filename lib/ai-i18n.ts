export const SPEECH_LOCALE_MAP: Record<string, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  gu: 'gu-IN',
  mr: 'mr-IN',
  ta: 'ta-IN',
  te: 'te-IN',
  bn: 'bn-IN',
  kn: 'kn-IN',
  ml: 'ml-IN',
  pa: 'pa-IN',
  or: 'or-IN',
};

export const LANGUAGE_PROMPT_MAP: Record<string, string> = {
  en: 'English',
  hi: 'Hindi / Hinglish (natural conversational Hindi in simple phrasing)',
  gu: 'Gujarati',
  mr: 'Marathi',
  ta: 'Tamil',
  te: 'Telugu',
  bn: 'Bengali',
  kn: 'Kannada',
  ml: 'Malayalam',
  pa: 'Punjabi',
  or: 'Odia',
};

export interface AiUiStrings {
  greeting: string;
  listeningToast: string;
  speakPrompt: string;
  voiceNotUnderstood: string;
  voiceUnsupported: string;
  networkError: string;
  noSpeech: string;
  micDenied: string;
  voiceStartFailed: string;
  emptyInventory: string;
  understanding: (heard: string) => string;
  productsAdded: (count: number, usedAI: boolean) => string;
  noItemMatched: (heard: string) => string;
  askAnythingPlaceholder: string;
  inputPlaceholder: string;
  listeningPlaceholder: string;
  langNote: string;
  suggestions: string[];
  chipInvoice: (item: string) => string;
  chipAttendance: (staff: string) => string;
  chipExpense: string;
  chatGreeting: string;
  chatFallback: string;
  chatNetworkError: string;
  billReady: string;
  copilot: {
    invoiceTitle: string;
    invoiceSub: (cust?: string) => string;
    invoiceStep1: (cust?: string) => string;
    invoiceStep2: string;
    invoiceStep3: string;
    attendanceTitle: string;
    attendanceSub: (name?: string) => string;
    attendanceStep1: (name?: string) => string;
    attendanceStep2: (status?: string) => string;
    attendanceStep3: string;
    expenseTitle: string;
    expenseSub: (amt?: any, desc?: string) => string;
    expenseStep1: string;
    expenseStep2: (amt?: any) => string;
    expenseStep3: string;
    inventoryTitle: string;
    inventorySub: (item?: string) => string;
    inventoryStep1: string;
    inventoryStep2: (item?: string) => string;
    customerTitle: string;
    customerSub: (name?: string) => string;
    customerStep1: string;
    customerStep2: (name?: string) => string;
    supplierTitle: string;
    supplierSub: (name?: string) => string;
    supplierStep1: string;
    supplierStep2: string;
    paymentTitle: string;
    paymentSub: (party?: string) => string;
    paymentStep1: string;
    paymentStep2: (amt?: any) => string;
    purchaseTitle: string;
    purchaseSub: string;
    purchaseStep1: string;
    navTitle: string;
    navSub: (path: string) => string;
    navStep1: (path: string) => string;
    balanceResult: (name: string, bal: number, isReceivable: boolean) => string;
    balanceNotFound: (name: string) => string;
  };
}

const EN_STRINGS: AiUiStrings = {
  greeting: 'Hello! I am your BillGST AI Assistant. Need to create a bill, add an expense, or check balances? Just speak or type.',
  listeningToast: 'Listening... Please speak',
  speakPrompt: 'Speak now...',
  voiceNotUnderstood: 'Could not hear clearly. Please try again or type.',
  voiceUnsupported: 'Voice input is not supported in this browser. Please use Chrome/Edge or type.',
  networkError: 'Network error. Please check your internet connection.',
  noSpeech: 'No voice detected. Tap the mic button and speak right away.',
  micDenied: 'Microphone permission denied. Please allow mic access in settings.',
  voiceStartFailed: 'Could not start voice billing. Please check microphone permissions.',
  emptyInventory: 'Your inventory is empty. Please add products first.',
  understanding: (heard) => `Understanding: "${heard}"...`,
  productsAdded: (count, usedAI) => `Added ${count} product(s) to the bill!${usedAI ? '' : ' (Offline Mode)'}`,
  noItemMatched: (heard) => `Heard "${heard}", but no matching inventory item was found.`,
  askAnythingPlaceholder: 'Ask anything...',
  inputPlaceholder: 'Type your command...',
  listeningPlaceholder: 'Listening... Speak now',
  langNote: 'English • Hindi • Regional — speaks & replies in your selected language',
  suggestions: ['What is GST?', 'How to create an invoice?', 'How to manage stock?'],
  chipInvoice: (item) => `Create bill for ${item}`,
  chipAttendance: (staff) => `Mark ${staff} present`,
  chipExpense: 'Add expense 500 today',
  chatGreeting: 'Hello! I am the BillGST AI Assistant. How can I help you with billing, GST, or your business today?',
  chatFallback: 'Sorry, I could not process that right now. Please try again in a moment.',
  chatNetworkError: 'Network error. Please try again.',
  billReady: 'Bill is ready! Please review the details and click Save.',
  copilot: {
    invoiceTitle: 'Invoice Generator',
    invoiceSub: (cust) => `${cust ? `Preparing bill for "${cust}"...` : 'Auto-filling invoice...'}`,
    invoiceStep1: (cust) => `Selecting customer "${cust || 'Customer'}"`,
    invoiceStep2: 'Filling items & prices',
    invoiceStep3: 'Calculating tax & grand total',
    attendanceTitle: 'Staff Attendance',
    attendanceSub: (name) => `Marking attendance for ${name || 'Staff'}...`,
    attendanceStep1: (name) => `Finding staff member "${name || 'Staff'}"`,
    attendanceStep2: (status) => `Marking status (${status || 'PRESENT'})`,
    attendanceStep3: 'Record verified & saved',
    expenseTitle: 'Expense & Ledger',
    expenseSub: (amt, desc) => `Adding ₹${amt || ''} expense (${desc || 'Expense'})...`,
    expenseStep1: 'Finding & verifying ledger',
    expenseStep2: (amt) => `Adding amount ₹${amt || ''}`,
    expenseStep3: 'Updating ledger balance',
    inventoryTitle: 'Inventory Item',
    inventorySub: (item) => `Adding product (${item || ''}) to inventory...`,
    inventoryStep1: 'Opening Add Product form',
    inventoryStep2: (item) => `Filling stock & unit for "${item || ''}"`,
    customerTitle: 'Add Customer',
    customerSub: (name) => `Adding new customer (${name || ''})...`,
    customerStep1: 'Opening customer form',
    customerStep2: (name) => `Filling name (${name || ''}) and phone`,
    supplierTitle: 'Add Supplier',
    supplierSub: (name) => `Adding new supplier (${name || ''})...`,
    supplierStep1: 'Opening supplier form',
    supplierStep2: 'Filling supplier details',
    paymentTitle: 'Record Payment',
    paymentSub: (party) => `Recording payment for ${party || 'Customer'}...`,
    paymentStep1: 'Loading customer profile',
    paymentStep2: (amt) => `Filling payment amount ₹${amt || ''}`,
    purchaseTitle: 'Purchase Bill',
    purchaseSub: 'Auto-filling purchase bill form...',
    purchaseStep1: 'Filling supplier & items',
    navTitle: 'Page Navigation',
    navSub: (path) => `Opening ${path}...`,
    navStep1: (path) => `Navigating to ${path}`,
    balanceResult: (name, bal, isReceivable) => `${name}'s balance is ₹${bal} (${isReceivable ? 'to receive' : 'to pay'}).`,
    balanceNotFound: (name) => `Sorry, could not find customer "${name}".`,
  },
};

const HI_STRINGS: AiUiStrings = {
  greeting: 'Namaste! Main aapka BillGST AI Assistant hoon. Bill banana ho ya hisaab dekhna — seedha boliye ya type karein.',
  listeningToast: 'Sun raha hoon... Boliye',
  speakPrompt: 'Boliye...',
  voiceNotUnderstood: 'Awaaz samajh nahi aayi. Kripya dobara bolein ya type karein.',
  voiceUnsupported: 'Voice support browser me uplabdh nahi hai. Chrome/Edge use karein ya type karein.',
  networkError: 'Internet check karein (Network Problem).',
  noSpeech: 'Mic se koi awaaz nahi mili. Button dabayein aur turant bolein.',
  micDenied: 'Mic ki permission allow karein browser settings me.',
  voiceStartFailed: 'Voice billing start nahi ho paayi. Mic access check karein.',
  emptyInventory: 'Inventory khali hai. Pehle products add karein.',
  understanding: (heard) => `Samajh rahe hain: "${heard}"...`,
  productsAdded: (count, usedAI) => `${count} Product(s) bill me add ho gaye!${usedAI ? '' : ' (Offline Mode)'}`,
  noItemMatched: (heard) => `Suna: "${heard}", par koi matching item nahi mila.`,
  askAnythingPlaceholder: 'Kuch bhi poochein...',
  inputPlaceholder: 'Type karein…',
  listeningPlaceholder: 'Sun raha hoon... Boliye',
  langNote: 'Hindi • English • Regional — aapki chuni hui bhasha me jawab milega',
  suggestions: ['GST kya hai?', 'Invoice kaise banayein?', 'Stock Manage kaise karein?'],
  chipInvoice: (item) => `${item} ka bill banao`,
  chipAttendance: (staff) => `${staff} ki attendance laga`,
  chipExpense: 'Aaj ka kharcha 500 add karo',
  chatGreeting: 'Namaste! Main BillGST AI Assistant hoon. Business growth ya GST ke baare mein kuch poochna chahte hain?',
  chatFallback: 'Maaf kijiye, main theek se samajh nahi paaya. Kripya dobara poochein.',
  chatNetworkError: 'Network error. Kripya dobara koshish karein.',
  billReady: 'Bill taiyar hai! Aap verify karke Save button dabayein.',
  copilot: {
    invoiceTitle: 'Invoice Generator',
    invoiceSub: (cust) => `${cust ? `"${cust}" ka ` : ''}bill auto-fill ho raha hai...`,
    invoiceStep1: (cust) => `Customer "${cust || 'Customer'}" select kiya ja raha hai`,
    invoiceStep2: 'Items & Prices fill ho rahe hain',
    invoiceStep3: 'Tax & Total amount calculate ho raha hai',
    attendanceTitle: 'Staff Attendance',
    attendanceSub: (name) => `${name || 'Staff'} ki attendance mark ho rahi hai...`,
    attendanceStep1: (name) => `Staff "${name || 'Staff'}" search ho raha hai`,
    attendanceStep2: (status) => `Attendance status (${status || 'PRESENT'}) mark ho raha hai`,
    attendanceStep3: 'Record verify & save ho gaya',
    expenseTitle: 'Expense & Hisaab',
    expenseSub: (amt, desc) => `₹${amt || ''} kharcha (${desc || 'Expense'}) add ho raha hai...`,
    expenseStep1: 'Khata search & verify ho raha hai',
    expenseStep2: (amt) => `Amount ₹${amt || ''} entry ho rahi hai`,
    expenseStep3: 'Transaction balance update ho gaya',
    inventoryTitle: 'Inventory Item',
    inventorySub: (item) => `Product (${item || ''}) inventory me fill ho raha hai...`,
    inventoryStep1: 'Add Product modal open ho raha hai',
    inventoryStep2: (item) => `Item "${item || ''}" stock & unit fill ho raha hai`,
    customerTitle: 'Customer Add',
    customerSub: (name) => `Naya customer (${name || ''}) add ho raha hai...`,
    customerStep1: 'Customer form open ho raha hai',
    customerStep2: (name) => `Name (${name || ''}) aur Phone enter ho raha hai`,
    supplierTitle: 'Supplier Add',
    supplierSub: (name) => `Naya Supplier (${name || ''}) add ho raha hai...`,
    supplierStep1: 'Supplier form open ho raha hai',
    supplierStep2: 'Supplier details fill ho rahi hain',
    paymentTitle: 'Payment Record',
    paymentSub: (party) => `${party || 'Customer'} ki payment process ho rahi hai...`,
    paymentStep1: 'Customer profile load ho raha hai',
    paymentStep2: (amt) => `Payment amount ₹${amt || ''} fill ho raha hai`,
    purchaseTitle: 'Purchase Bill',
    purchaseSub: 'Purchase bill form auto-fill ho raha hai...',
    purchaseStep1: 'Supplier & Items fill ho rahe hain',
    navTitle: 'Page Navigation',
    navSub: (path) => `${path} open kiya ja raha hai...`,
    navStep1: (path) => `${path} par ja rahe hain`,
    balanceResult: (name, bal, isReceivable) => `${name} ka balance ₹${bal} hai (${isReceivable ? 'lena hai' : 'dena hai'}).`,
    balanceNotFound: (name) => `Maaf kijiye, ${name} naam ka koi customer nahi mila.`,
  },
};

const REGIONAL_OVERRIDES: Record<string, Partial<AiUiStrings>> = {
  gu: {
    greeting: 'નમસ્તે! હું તમારો BillGST AI સહાયક છું. બિલ બનાવવું હોય કે હિસાબ જોવો હોય — બોલો અથવા ટાઈપ કરો.',
    listeningToast: 'સાંભળી રહ્યો છું... બોલો',
    speakPrompt: 'બોલો...',
    understanding: (heard) => `સમજી રહ્યા છીએ: "${heard}"...`,
    productsAdded: (count) => `બિલમાં ${count} પ્રોડક્ટ ઉમેરાયા!`,
    noItemMatched: (heard) => `સાંભળ્યું: "${heard}", પણ કોઈ આઈટમ મળી નથી.`,
    billReady: 'બિલ તૈયાર છે! વિગતો તપાસીને Save દબાવો.',
    chatGreeting: 'નમસ્તે! હું BillGST AI સહાયક છું. બિલિંગ અથવા બિઝનેસ વિશે શું પૂછવું છે?',
  },
  mr: {
    greeting: 'नमस्कार! मी तुमचा BillGST AI सहाय्यक आहे. बिल बनवायचे असेल किंवा हिशोब पाहायचा असेल — बोला किंवा टाईप करा.',
    listeningToast: 'ऐकत आहे... बोला',
    speakPrompt: 'बोला...',
    understanding: (heard) => `समजत आहे: "${heard}"...`,
    productsAdded: (count) => `बिलामध्ये ${count} आयटम जोडले गेले!`,
    noItemMatched: (heard) => `ऐकले: "${heard}", पण कोणतेही उत्पादन सापडले नाही.`,
    billReady: 'बिल तयार आहे! कृपया तपासून Save बटण दाबा.',
    chatGreeting: 'नमस्कार! मी BillGST AI सहाय्यक आहे. बिलिंग किंवा व्यवसायाबद्दल काय मदत हवी आहे?',
  },
};

export function getAiStrings(lang?: string): AiUiStrings {
  const code = (lang || 'en').toLowerCase();
  if (code === 'hi') return HI_STRINGS;
  if (REGIONAL_OVERRIDES[code]) {
    return { ...EN_STRINGS, ...REGIONAL_OVERRIDES[code] };
  }
  return EN_STRINGS;
}

export function getSpeechRecognitionLang(lang?: string, preferLatinForHindi = false): string {
  const code = (lang || 'en').toLowerCase();
  if (preferLatinForHindi && code === 'hi') return 'en-IN';
  return SPEECH_LOCALE_MAP[code] || 'en-IN';
}

export function getSpeechSynthesisLang(lang?: string): string {
  const code = (lang || 'en').toLowerCase();
  return SPEECH_LOCALE_MAP[code] || 'en-IN';
}
