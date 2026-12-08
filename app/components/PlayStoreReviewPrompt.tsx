'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useStore } from '@/lib/store';
import { FaStar, FaTimes, FaGooglePlay } from 'react-icons/fa';

const LEGACY_STORAGE_KEY = 'billgst_review_prompt_v1';
const DAY_MS = 24 * 60 * 60 * 1000;

interface ReviewCopy {
  title: string;
  body: string;
  rateBtn: string;
  laterBtn: string;
  alreadyRatedBtn: string;
  closeAria: string;
}

const REVIEW_PROMPT_I18N: Record<string, ReviewCopy> = {
  en: {
    title: 'Enjoying BillGST?',
    body: 'Leave a 5-star review on Play Store — your support helps more shopkeepers across India discover this free app!',
    rateBtn: 'Rate 5⭐ Now',
    laterBtn: 'Later',
    alreadyRatedBtn: 'Already gave feedback',
    closeAria: 'Close rating prompt',
  },
  hi: {
    title: 'BillGST पसंद आ रहा है?',
    body: 'Play Store पर एक 5-स्टार रिव्यू दें — आपके एक सपोर्ट से भारत के और दुकानदारों तक यह फ्री ऐप पहुंचेगी!',
    rateBtn: 'अभी 5⭐ रेट करें',
    laterBtn: 'बाद में',
    alreadyRatedBtn: 'पहले ही फीडबैक दे दिया है',
    closeAria: 'रेटिंग प्रॉम्प्ट बंद करें',
  },
  gu: {
    title: 'BillGST પસંદ આવી રહ્યું છે?',
    body: 'Play Store પર 5-સ્ટાર રિવ્યુ આપો — તમારા એક સપોર્ટથી ભારતના વધુ દુકાનદારો સુધી આ ફ્રી એપ પહોંચશે!',
    rateBtn: 'અત્યારે 5⭐ રેટ કરો',
    laterBtn: 'પછી',
    alreadyRatedBtn: 'પહેલાથી ફીડબેક આપી દીધો છે',
    closeAria: 'રેટિંગ પ્રોમ્પ્ટ બંધ કરો',
  },
  mr: {
    title: 'BillGST आवडत आहे का?',
    body: 'Play Store वर एक 5-स्टार रिव्ह्यू द्या — तुमच्या एका सपोर्टमुळे भारतातील इतर दुकानदारांपर्यंत हे फ्री अ‍ॅप पोहोचेल!',
    rateBtn: 'आता 5⭐ रेट करा',
    laterBtn: 'नंतर',
    alreadyRatedBtn: 'आधीच फीडबॅक दिला आहे',
    closeAria: 'रेटिंग प्रॉम्प्ट बंद करा',
  },
  ta: {
    title: 'BillGST பிடித்துள்ளதா?',
    body: 'Play Store-இல் 5-நட்சத்திர மதிப்பீடு வழங்குங்கள் — உங்கள் ஆதரவு இந்தியாவின் மேலும் பல கடைக்காரர்களை இந்த இலவச ஆப்பை அடைய உதவும்!',
    rateBtn: 'இப்போதே 5⭐ மதிப்பிடுங்கள்',
    laterBtn: 'பிறகு',
    alreadyRatedBtn: 'ஏற்கனவே கருத்து தெரிவித்துவிட்டேன்',
    closeAria: 'மதிப்பீட்டு அறிவிப்பை மூடு',
  },
  te: {
    title: 'BillGST నచ్చిందా?',
    body: 'Play Store లో 5-స్టార్ రివ్యూ ఇవ్వండి — మీ సపోర్ట్‌తో భారతదేశంలోని మరిన్ని దుకాణదారులకు ఈ ఉచిత యాప్ చేరుతుంది!',
    rateBtn: 'ఇప్పుడే 5⭐ రేట్ చేయండి',
    laterBtn: 'తర్వాత',
    alreadyRatedBtn: 'ఇప్పటికే ఫీడ్‌బ్యాక్ ఇచ్చాను',
    closeAria: 'రేటింగ్ ప్రాంప్ట్ మూసివేయండి',
  },
  bn: {
    title: 'BillGST ভালো লাগছে?',
    body: 'Play Store-এ একটি 5-স্টার রিভিউ দিন — আপনার একটি সাপোর্টে ভারতের আরও দোকানদারদের কাছে এই ফ্রি অ্যাপ পৌঁছে যাবে!',
    rateBtn: 'এখনই 5⭐ রেট করুন',
    laterBtn: 'পরে',
    alreadyRatedBtn: 'ইতিমধ্যেই ফিডব্যাক দিয়েছি',
    closeAria: 'রেটিং প্রম্পট বন্ধ করুন',
  },
  kn: {
    title: 'BillGST ಇಷ್ಟವಾಗುತ್ತಿದೆಯೇ?',
    body: 'Play Store ನಲ್ಲಿ 5-ಸ್ಟಾರ್ ವಿಮರ್ಶೆ ನೀಡಿ — ನಿಮ್ಮ ಬೆಂಬಲದಿಂದ ಭಾರತದ ಇನ್ನಷ್ಟು ಅಂಗಡಿಯವರಿಗೆ ಈ ಉಚಿತ ಆ್ಯಪ್ ತಲುಪುತ್ತದೆ!',
    rateBtn: 'ಈಗಲೇ 5⭐ ರೇಟ್ ಮಾಡಿ',
    laterBtn: 'ನಂತರ',
    alreadyRatedBtn: 'ಈಗಾಗಲೇ ಪ್ರತಿಕ್ರಿಯೆ ನೀಡಿದ್ದೇನೆ',
    closeAria: 'ರೇಟಿಂಗ್ ಪ್ರಾಂಪ್ಟ್ ಮುಚ್ಚಿ',
  },
  ml: {
    title: 'BillGST ഇഷ്ടപ്പെട്ടോ?',
    body: 'Play Store-ൽ ഒരു 5-സ്റ്റാർ റിവ്യൂ നൽകൂ — നിങ്ങളുടെ പിന്തുണ ഇന്ത്യയിലെ കൂടുതൽ കടക്കാരിലേക്ക് ഈ സൗജന്യ ആപ്പ് എത്തിക്കാൻ സഹായിക്കും!',
    rateBtn: 'ഇപ്പോൾ 5⭐ റേറ്റ് ചെയ്യൂ',
    laterBtn: 'പിന്നീട്',
    alreadyRatedBtn: 'മുമ്പേ ഫീഡ്‌ബാക്ക് നൽകിയിട്ടുണ്ട്',
    closeAria: 'റേറ്റിംഗ് പ്രോംപ്റ്റ് അടയ്ക്കുക',
  },
  pa: {
    title: 'ਕੀ ਤੁਹਾਨੂੰ BillGST ਪਸੰਦ ਆ ਰਿਹਾ ਹੈ?',
    body: "Play Store 'ਤੇ 5-ਸਟਾਰ ਰਿਵਿਊ ਦਿਓ — ਤੁਹਾਡੇ ਇੱਕ ਸਹਿਯੋਗ ਨਾਲ ਭਾਰਤ ਦੇ ਹੋਰ ਦੁਕਾਨਦਾਰਾਂ ਤੱਕ ਇਹ ਮੁਫ਼ਤ ਐਪ ਪਹੁੰਚੇਗੀ!",
    rateBtn: 'ਹੁਣੇ 5⭐ ਰੇਟ ਕਰੋ',
    laterBtn: 'ਬਾਅਦ ਵਿੱਚ',
    alreadyRatedBtn: 'ਪਹਿਲਾਂ ਹੀ ਫੀਡਬੈਕ ਦੇ ਦਿੱਤਾ ਹੈ',
    closeAria: 'ਰੇਟਿੰਗ ਪ੍ਰੌਮਪਟ ਬੰਦ ਕਰੋ',
  },
};

function getDoneKey(userId: string) {
  return `billgst_review_prompt_done_${userId}`;
}

function getSnoozeKey(userId: string) {
  return `billgst_review_prompt_snooze_${userId}`;
}

export default function PlayStoreReviewPrompt() {
  const pathname = usePathname();
  const invoices = useStore((state: any) => state.invoices) || [];
  const businessProfile = useStore((state: any) => state.businessProfile);
  const updateProfile = useStore((state: any) => state.updateProfile);
  const lang = useStore((state: any) => state.settings?.language || state.businessProfile?.language || 'en');
  const [visible, setVisible] = useState(false);

  const userId = businessProfile?.id ? String(businessProfile.id) : '';
  const reviewedFlag = businessProfile?.play_store_reviewed;
  const invoiceCount = Array.isArray(invoices) ? invoices.length : 0;
  const t = REVIEW_PROMPT_I18N[lang] || REVIEW_PROMPT_I18N.en;

  const persistReviewedToServer = async () => {
    try {
      await fetch('/api/users/review-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reviewed: true }),
      });
    } catch { }
  };

  useEffect(() => {
    if (pathname !== '/dashboard' || !userId || reviewedFlag === true || invoiceCount < 2) {
      return;
    }

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const evaluate = async () => {
      try {
        const doneKey = getDoneKey(userId);
        const snoozeKey = getSnoozeKey(userId);

        if (localStorage.getItem(LEGACY_STORAGE_KEY) === 'done') {
          localStorage.setItem(doneKey, '1');
          localStorage.removeItem(LEGACY_STORAGE_KEY);
          updateProfile?.({ play_store_reviewed: true });
          void persistReviewedToServer();
          return;
        }

        if (localStorage.getItem(doneKey) === '1') {
          if (reviewedFlag === false) {
            updateProfile?.({ play_store_reviewed: true });
            void persistReviewedToServer();
          }
          return;
        }

        const snoozeUntil = Number(localStorage.getItem(snoozeKey) || 0);
        if (snoozeUntil > Date.now()) {
          return;
        }

        let isReviewed = reviewedFlag;
        if (typeof isReviewed !== 'boolean') {
          const res = await fetch('/api/users/review-prompt', { cache: 'no-store' });
          if (!res.ok) return;
          const data = await res.json();
          isReviewed = Boolean(data?.reviewed);
          updateProfile?.({ play_store_reviewed: isReviewed });
        }

        if (cancelled || isReviewed) {
          if (isReviewed) {
            localStorage.setItem(doneKey, '1');
          }
          return;
        }

        timer = setTimeout(() => {
          if (!cancelled) {
            setVisible(true);
          }
        }, 2500);
      } catch { }
    };

    void evaluate();

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [pathname, invoiceCount, userId, reviewedFlag, updateProfile]);

  const markReviewed = () => {
    setVisible(false);
    updateProfile?.({ play_store_reviewed: true });
    if (userId) {
      try {
        localStorage.setItem(getDoneKey(userId), '1');
        localStorage.removeItem(getSnoozeKey(userId));
        localStorage.removeItem(LEGACY_STORAGE_KEY);
      } catch { }
    }
    void persistReviewedToServer();
  };

  const snooze = (days: number) => {
    setVisible(false);
    if (userId) {
      try {
        localStorage.setItem(getSnoozeKey(userId), String(Date.now() + days * DAY_MS));
      } catch { }
    }
  };

  if (!visible || pathname !== '/dashboard' || reviewedFlag === true) return null;

  return (
    <div className="fixed bottom-24 md:bottom-8 left-4 right-4 sm:left-auto sm:right-24 sm:w-[340px] z-[85] bg-slate-900 text-white rounded-2xl border border-slate-700 shadow-2xl p-4 animate-in slide-in-from-bottom-4 duration-300">
      <button
        type="button"
        onClick={() => snooze(30)}
        aria-label={t.closeAria}
        className="absolute top-2.5 right-2.5 text-slate-400 hover:text-white p-1"
      >
        <FaTimes size={13} />
      </button>

      <div className="flex items-center gap-1 text-amber-400 mb-1.5">
        <FaStar size={14} />
        <FaStar size={14} />
        <FaStar size={14} />
        <FaStar size={14} />
        <FaStar size={14} />
      </div>
      <div className="text-sm font-extrabold leading-snug mb-1">
        {t.title}
      </div>
      <p className="text-xs text-slate-300 leading-relaxed mb-3">
        {t.body}
      </p>

      <div className="flex items-center gap-2">
        <a
          href="https://play.google.com/store/apps/details?id=in.billgst.app"
          target="_blank"
          rel="noopener noreferrer"
          onClick={markReviewed}
          className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-1.5 transition"
        >
          <FaGooglePlay size={12} /> {t.rateBtn}
        </a>
        <button
          type="button"
          onClick={() => snooze(7)}
          className="py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-slate-200 transition"
        >
          {t.laterBtn}
        </button>
      </div>

      <button
        type="button"
        onClick={markReviewed}
        className="mt-2 w-full text-center text-[11px] font-medium text-slate-400 hover:text-slate-200 transition"
      >
        {t.alreadyRatedBtn}
      </button>
    </div>
  );
}
