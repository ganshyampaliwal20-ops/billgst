import React, { useState, useMemo, useEffect, useCallback } from "react";
import { useStore } from "@/lib/store";
import { translations } from "@/lib/translations";
import { LOGO_B64 } from "@/lib/logo-b64";

const LOCAL_I18N: Record<string, any> = {
  en: {
    presetToday: "Today",
    presetThisWeek: "This Week",
    presetThisMonth: "This Month",
    presetThisYear: "This Year",
    presetCustom: "Custom",
    startDate: "Start Date",
    endDate: "End Date",
    incomeCardTitle: "This month's income / salary",
    incomeStat: "Income",
    expenseStat: "Expense",
    savingsStat: "Savings",
    spentPctSuffix: "% spent",
    savedPctSuffix: "% saved",
    incomeSourcePlaceholder: "Note / Source (e.g. Salary, Rent)",
    enterAmountPlaceholder: "₹ Enter amount",
    addIncomeBtn: "+ Add Income",
    incomeLabel: "Income / Salary",
    initialBalance: "Initial Balance",
    grouped: "Grouped",
    delete: "Delete",
    showLess: "Show Less",
    viewAll: "More (View All)",
    confirmDeleteAllIncome: 'Are you sure you want to delete all ({count}) entries for "{source}"?',
    addExpenseTitle: "Add New Expense",
    categoryInputPlaceholder: "Type or select category",
    amountPlaceholder: "₹ Amount",
    addExpenseBtn: "+ Add Expense",
    expenseListTitle: "Expenses for selected dates",
    noExpensesYet: "No expenses added yet.",
    confirmDeleteAllExpense: 'Are you sure you want to delete all ({count}) entries for "{category}"?',
    budgetOverMsg: "{category} budget exceeded! ({spent} / {limit})",
    budgetNearMsg: "Reached 80% of {category} budget.",
    fixedExpenseTitle: "Fixed Monthly Expenses",
    fixedExpenseSub: "Set fixed expenses like shop rent, electricity bill once, they will be added automatically every month",
    fixedNamePlaceholder: "Name (e.g., Shop Rent)",
    addFixedBtn: "+ Add Fixed Expense",
    remove: "Remove",
    applyFixedBtn: "Add all fixed expenses to this month",
    chartTitle: "📊 Expense Chart",
    chartSub: "Your expenses and savings in chart",
    daily: "Daily",
    weekly: "Weekly",
    monthly: "Monthly",
    yearly: "Yearly",
    noChartData: "No data for selected filter",
    legendExpense: "Expense",
    legendSavings: "Savings",
    tooltipExpense: "Expense",
    tooltipSavings: "Savings",
    donutTitle: "Where is the money going?",
    totalExpense: "Total Expense",
    aiTitle: "✨ AI Suggestions",
    aiSubtitle: "Where you are spending more, where to cut down",
    aiMore: "📈 Spending most here",
    aiLess: "📉 Can save by reducing here",
    aiShareLine: "{expensePct}% of total expenses · {incomePct}% of income",
    aiCanSaveBadge: "~{amount} can be saved",
    aiAdvicePrefix: "Currently taking",
    aiAdviceMid: "of income; ideal range is ~",
    aiAdviceSuffix: ". Keep tracking this category.",
    goalTitle: "Savings Goal",
    goalPlaceholder: "How much to save this month",
    setGoalBtn: "Set Goal",
    savedSoFar: "Saved so far:",
    goalLabel: "Goal:",
    goalAchieved: "🎉 Congratulations! Goal achieved",
    monthlyComp: "Monthly Comparison",
    savingStreakLabel: "Saving Streak (months)",
    diffLastMonthLabel: "Difference from Last Month",
    lastMonthExpenseLabel: "Last month's expense",
    spentLessMsg: "✅ This month you spent {amount} less than last month — great going!",
    spentMoreMsg: "⚠️ This month you spent {amount} more than last month.",
    budgetTitle: "🔔 Budget Alert",
    budgetSub: "Set budget for category, get warned at 80%",
    categoryPlaceholder: "Category",
    budgetPlaceholder: "₹ Budget",
    setBudgetBtn: "Set Budget",
    yearlyProjTitle: "Yearly Projection",
    yearlyProjSub: "At this rate, you can save this much in a year",
    yearlyProjTip: "{amount} — with this much, you can complete a new investment or a big savings goal!",
    achievementsTitle: "Achievements",
    achFirst: "First Entry",
    achFive: "5 Entries",
    achCats: "3+ Categories",
    achStreak: "Savings Streak",
    achGoal: "Goal Hit",
    achSmart: "Smart Saver",
    heatmapTitle: "📅 Day-wise Expense",
    low: "Low",
    high: "High",
    expensesForDate: "Expenses for {date}:",
    noExpenseOnDate: "No expenses on this date.",
    reportTitle: "📄 Download Report or Share",
    reportSub: "Full month's account in PDF/Excel report or WhatsApp",
    excel: "Excel",
    pdf: "PDF",
    share: "Share",
    pdfTitle: "Personal Expenses",
    pdfClose: "⬅ Go Back / Close",
    pdfCategory: "Category",
    pdfAmount: "Amount",
    pdfDate: "Date",
    pdfFooter: "Created for free using",
    waTitle: "Kharcha Tracker",
    waAchieved: "achieved",
    waSentVia: "Sent via Billgst Kharcha Tracker",
  },
  hi: {
    presetToday: "आज",
    presetThisWeek: "इस सप्ताह",
    presetThisMonth: "इस महीने",
    presetThisYear: "इस वर्ष",
    presetCustom: "कस्टम",
    startDate: "प्रारंभ तिथि",
    endDate: "अंतिम तिथि",
    incomeCardTitle: "इस महीने की आय / वेतन",
    incomeStat: "आय",
    expenseStat: "खर्च",
    savingsStat: "बचत",
    spentPctSuffix: "% खर्च हुआ",
    savedPctSuffix: "% बचा",
    incomeSourcePlaceholder: "नोट / स्रोत (जैसे वेतन, किराया)",
    enterAmountPlaceholder: "₹ राशि दर्ज करें",
    addIncomeBtn: "+ आय जोड़ें",
    incomeLabel: "आय / वेतन",
    initialBalance: "प्रारंभिक शेष",
    grouped: "समूहीकृत",
    delete: "हटाएं",
    showLess: "कम दिखाएं",
    viewAll: "और देखें (सभी)",
    confirmDeleteAllIncome: 'क्या आप वाकई "{source}" की सभी ({count}) प्रविष्टियाँ हटाना चाहते हैं?',
    addExpenseTitle: "नया खर्च जोड़ें",
    categoryInputPlaceholder: "श्रेणी लिखें या चुनें",
    amountPlaceholder: "₹ राशि",
    addExpenseBtn: "+ खर्च जोड़ें",
    expenseListTitle: "चुनी गई तिथियों के खर्च",
    noExpensesYet: "अभी कोई खर्च नहीं जोड़ा गया है।",
    confirmDeleteAllExpense: 'क्या आप वाकई "{category}" की सभी ({count}) प्रविष्टियाँ हटाना चाहते हैं?',
    budgetOverMsg: "{category} का बजट पार हो गया! ({spent} / {limit})",
    budgetNearMsg: "{category} के बजट का 80% पूरा हो गया है।",
    fixedExpenseTitle: "🔁 निश्चित मासिक खर्च",
    fixedExpenseSub: "दुकान का किराया, बिजली बिल आदि निश्चित खर्च एक बार सेट करें, ये हर महीने अपने आप जुड़ जाएंगे",
    fixedNamePlaceholder: "नाम (जैसे दुकान का किराया)",
    addFixedBtn: "+ निश्चित खर्च जोड़ें",
    remove: "हटाएं",
    applyFixedBtn: "इस महीने के सभी निश्चित खर्च जोड़ें",
    chartTitle: "📊 खर्च चार्ट",
    chartSub: "आपका खर्च और बचत चार्ट में",
    daily: "दैनिक",
    weekly: "साप्ताहिक",
    monthly: "मासिक",
    yearly: "वार्षिक",
    noChartData: "चयनित फ़िल्टर के लिए कोई डेटा नहीं",
    legendExpense: "खर्च",
    legendSavings: "बचत",
    tooltipExpense: "खर्च",
    tooltipSavings: "बचत",
    donutTitle: "पैसा कहाँ जा रहा है?",
    totalExpense: "कुल खर्च",
    aiTitle: "✨ AI सुझाव",
    aiSubtitle: "आप कहाँ अधिक खर्च कर रहे हैं, कहाँ कम कर सकते हैं",
    aiMore: "📈 यहाँ सबसे अधिक खर्च",
    aiLess: "📉 यहाँ कम करके बचत कर सकते हैं",
    aiShareLine: "कुल खर्च का {expensePct}% · आय का {incomePct}%",
    aiCanSaveBadge: "~{amount} की बचत संभव",
    aiAdvicePrefix: "अभी आय का",
    aiAdviceMid: "जा रहा है, आदर्श सीमा ~",
    aiAdviceSuffix: " तक है। इस श्रेणी के खर्च पर नज़र रखें।",
    goalTitle: "बचत लक्ष्य",
    goalPlaceholder: "इस महीने कितनी बचत करनी है",
    setGoalBtn: "लक्ष्य सेट करें",
    savedSoFar: "अब तक बचत:",
    goalLabel: "लक्ष्य:",
    goalAchieved: "🎉 बधाई हो! लक्ष्य पूरा हो गया",
    monthlyComp: "मासिक तुलना",
    savingStreakLabel: "बचत स्ट्रीक (महीने)",
    diffLastMonthLabel: "पिछले महीने से अंतर",
    lastMonthExpenseLabel: "पिछले महीने का खर्च",
    spentLessMsg: "✅ इस महीने आपने पिछले महीने से {amount} कम खर्च किया — बहुत बढ़िया!",
    spentMoreMsg: "⚠️ इस महीने आपने पिछले महीने से {amount} अधिक खर्च किया।",
    budgetTitle: "🔔 बजट अलर्ट",
    budgetSub: "श्रेणी के लिए बजट सेट करें, 80% पर चेतावनी पाएं",
    categoryPlaceholder: "श्रेणी",
    budgetPlaceholder: "₹ बजट",
    setBudgetBtn: "बजट सेट करें",
    yearlyProjTitle: "वार्षिक अनुमान",
    yearlyProjSub: "इस दर से आप एक साल में इतनी बचत कर सकते हैं",
    yearlyProjTip: "{amount} — इतने में आप नया निवेश या बड़ा बचत लक्ष्य पूरा कर सकते हैं!",
    achievementsTitle: "उपलब्धियाँ",
    achFirst: "पहली प्रविष्टि",
    achFive: "5 प्रविष्टियाँ",
    achCats: "3+ श्रेणियाँ",
    achStreak: "बचत स्ट्रीक",
    achGoal: "लक्ष्य पूरा",
    achSmart: "स्मार्ट सेवर",
    heatmapTitle: "📅 दिन के अनुसार खर्च",
    low: "कम",
    high: "अधिक",
    expensesForDate: "{date} के खर्च:",
    noExpenseOnDate: "इस तारीख को कोई खर्च नहीं।",
    reportTitle: "📄 रिपोर्ट डाउनलोड या शेयर करें",
    reportSub: "पूरे महीने का हिसाब PDF/Excel रिपोर्ट या WhatsApp पर",
    excel: "एक्सेल",
    pdf: "PDF",
    share: "शेयर",
    pdfTitle: "व्यक्तिगत खर्च",
    pdfClose: "⬅ वापस जाएं / बंद करें",
    pdfCategory: "श्रेणी",
    pdfAmount: "राशि",
    pdfDate: "तिथि",
    pdfFooter: "मुफ़्त में बनाया गया",
    waTitle: "खर्च ट्रैकर",
    waAchieved: "पूरा हुआ",
    waSentVia: "Billgst खर्च ट्रैकर द्वारा भेजा गया",
  },
  gu: {
    presetToday: "આજે",
    presetThisWeek: "આ અઠવાડિયે",
    presetThisMonth: "આ મહિને",
    presetThisYear: "આ વર્ષે",
    presetCustom: "કસ્ટમ",
    startDate: "શરૂઆતની તારીખ",
    endDate: "અંતિમ તારીખ",
    incomeCardTitle: "આ મહિનાની આવક / પગાર",
    incomeStat: "આવક",
    expenseStat: "ખર્ચ",
    savingsStat: "બચત",
    spentPctSuffix: "% ખર્ચ થયો",
    savedPctSuffix: "% બચત",
    incomeSourcePlaceholder: "નોંધ / સ્ત્રોત (દા.ત. પગાર, ભાડું)",
    enterAmountPlaceholder: "₹ રકમ દાખલ કરો",
    addIncomeBtn: "+ આવક ઉમેરો",
    incomeLabel: "આવક / પગાર",
    initialBalance: "પ્રારંભિક બેલેન્સ",
    grouped: "જૂથબદ્ધ",
    delete: "કાઢી નાખો",
    showLess: "ઓછું બતાવો",
    viewAll: "વધુ (બધું જુઓ)",
    confirmDeleteAllIncome: 'શું તમે ખરેખર "{source}" ની બધી ({count}) એન્ટ્રીઓ કાઢી નાખવા માંગો છો?',
    addExpenseTitle: "નવો ખર્ચ ઉમેરો",
    categoryInputPlaceholder: "શ્રેણી લખો અથવા પસંદ કરો",
    amountPlaceholder: "₹ રકમ",
    addExpenseBtn: "+ ખર્ચ ઉમેરો",
    expenseListTitle: "પસંદ કરેલી તારીખોના ખર્ચ",
    noExpensesYet: "હજુ સુધી કોઈ ખર્ચ ઉમેરાયો નથી.",
    confirmDeleteAllExpense: 'શું તમે ખરેખર "{category}" ની બધી ({count}) એન્ટ્રીઓ કાઢી નાખવા માંગો છો?',
    budgetOverMsg: "{category} નું બજેટ વધી ગયું! ({spent} / {limit})",
    budgetNearMsg: "{category} ના બજેટના 80% સુધી પહોંચી ગયા છો.",
    fixedExpenseTitle: "🔁 નિશ્ચિત માસિક ખર્ચ",
    fixedExpenseSub: "દુકાનનું ભાડું, વીજળી બિલ જેવા નિશ્ચિત ખર્ચ એકવાર સેટ કરો, તે દર મહિને આપમેળે ઉમેરાશે",
    fixedNamePlaceholder: "નામ (દા.ત., દુકાન ભાડું)",
    addFixedBtn: "+ નિશ્ચિત ખર્ચ ઉમેરો",
    remove: "દૂર કરો",
    applyFixedBtn: "આ મહિનામાં બધા નિશ્ચિત ખર્ચ ઉમેરો",
    chartTitle: "📊 ખર્ચ ચાર્ટ",
    chartSub: "તમારો ખર્ચ અને બચત ચાર્ટમાં",
    daily: "દૈનિક",
    weekly: "સાપ્તાહિક",
    monthly: "માસિક",
    yearly: "વાર્ષિક",
    noChartData: "પસંદ કરેલ ફિલ્ટર માટે કોઈ ડેટા નથી",
    legendExpense: "ખર્ચ",
    legendSavings: "બચત",
    tooltipExpense: "ખર્ચ",
    tooltipSavings: "બચત",
    donutTitle: "પૈસા ક્યાં જઈ રહ્યા છે?",
    totalExpense: "કુલ ખર્ચ",
    aiTitle: "✨ AI સૂચનો",
    aiSubtitle: "તમે ક્યાં વધુ ખર્ચ કરી રહ્યા છો, ક્યાં ઘટાડી શકો છો",
    aiMore: "📈 અહીં સૌથી વધુ ખર્ચ",
    aiLess: "📉 અહીં ઘટાડીને બચત કરી શકો છો",
    aiShareLine: "કુલ ખર્ચના {expensePct}% · આવકના {incomePct}%",
    aiCanSaveBadge: "~{amount} બચાવી શકાય",
    aiAdvicePrefix: "હાલમાં આવકના",
    aiAdviceMid: "જઈ રહ્યા છે, આદર્શ મર્યાદા ~",
    aiAdviceSuffix: " છે. આ શ્રેણીના ખર્ચ પર નજર રાખો.",
    goalTitle: "બચત લક્ષ્ય",
    goalPlaceholder: "આ મહિને કેટલી બચત કરવી છે",
    setGoalBtn: "લક્ષ્ય સેટ કરો",
    savedSoFar: "અત્યાર સુધી બચત:",
    goalLabel: "લક્ષ્ય:",
    goalAchieved: "🎉 અભિનંદન! લક્ષ્ય પ્રાપ્ત થયું",
    monthlyComp: "માસિક સરખામણી",
    savingStreakLabel: "બચત સ્ટ્રીક (મહિના)",
    diffLastMonthLabel: "ગયા મહિનાથી તફાવત",
    lastMonthExpenseLabel: "ગયા મહિનાનો ખર્ચ",
    spentLessMsg: "✅ આ મહિને તમે ગયા મહિના કરતાં {amount} ઓછો ખર્ચ કર્યો — સરસ!",
    spentMoreMsg: "⚠️ આ મહિને તમે ગયા મહિના કરતાં {amount} વધુ ખર્ચ કર્યો.",
    budgetTitle: "🔔 બજેટ એલર્ટ",
    budgetSub: "શ્રેણી માટે બજેટ સેટ કરો, 80% પર ચેતવણી મેળવો",
    categoryPlaceholder: "શ્રેણી",
    budgetPlaceholder: "₹ બજેટ",
    setBudgetBtn: "બજેટ સેટ કરો",
    yearlyProjTitle: "વાર્ષિક અંદાજ",
    yearlyProjSub: "આ દરે તમે એક વર્ષમાં આટલી બચત કરી શકો છો",
    yearlyProjTip: "{amount} — આટલામાં તમે નવું રોકાણ અથવા મોટું બચત લક્ષ્ય પૂર્ણ કરી શકો છો!",
    achievementsTitle: "સિદ્ધિઓ",
    achFirst: "પ્રથમ એન્ટ્રી",
    achFive: "5 એન્ટ્રીઓ",
    achCats: "3+ શ્રેણીઓ",
    achStreak: "બચત સ્ટ્રીક",
    achGoal: "લક્ષ્ય પ્રાપ્ત",
    achSmart: "સ્માર્ટ સેવર",
    heatmapTitle: "📅 દિવસ મુજબ ખર્ચ",
    low: "ઓછું",
    high: "વધુ",
    expensesForDate: "{date} ના ખર્ચ:",
    noExpenseOnDate: "આ તારીખે કોઈ ખર્ચ નથી.",
    reportTitle: "📄 રિપોર્ટ ડાઉનલોડ અથવા શેર કરો",
    reportSub: "આખા મહિનાનો હિસાબ PDF/Excel રિપોર્ટ અથવા WhatsApp પર",
    excel: "એક્સેલ",
    pdf: "PDF",
    share: "શેર",
    pdfTitle: "વ્યક્તિગત ખર્ચ",
    pdfClose: "⬅ પાછા જાઓ / બંધ કરો",
    pdfCategory: "શ્રેણી",
    pdfAmount: "રકમ",
    pdfDate: "તારીખ",
    pdfFooter: "મફતમાં બનાવેલ",
    waTitle: "ખર્ચ ટ્રેકર",
    waAchieved: "પ્રાપ્ત",
    waSentVia: "Billgst ખર્ચ ટ્રેકર દ્વારા મોકલેલ",
  },
  mr: {
    presetToday: "आज",
    presetThisWeek: "हा आठवडा",
    presetThisMonth: "हा महिना",
    presetThisYear: "हे वर्ष",
    presetCustom: "कस्टम",
    startDate: "सुरुवातीची तारीख",
    endDate: "शेवटची तारीख",
    incomeCardTitle: "या महिन्याचे उत्पन्न / पगार",
    incomeStat: "उत्पन्न",
    expenseStat: "खर्च",
    savingsStat: "बचत",
    spentPctSuffix: "% खर्च झाला",
    savedPctSuffix: "% वाचले",
    incomeSourcePlaceholder: "नोंद / स्रोत (उदा. पगार, भाडे)",
    enterAmountPlaceholder: "₹ रक्कम टाका",
    addIncomeBtn: "+ उत्पन्न जोडा",
    incomeLabel: "उत्पन्न / पगार",
    initialBalance: "प्रारंभिक शिल्लक",
    grouped: "गटबद्ध",
    delete: "हटवा",
    showLess: "कमी दाखवा",
    viewAll: "अधिक (सर्व पहा)",
    confirmDeleteAllIncome: 'तुम्हाला खरोखर "{source}" च्या सर्व ({count}) नोंदी हटवायच्या आहेत का?',
    addExpenseTitle: "नवीन खर्च जोडा",
    categoryInputPlaceholder: "प्रकार लिहा किंवा निवडा",
    amountPlaceholder: "₹ रक्कम",
    addExpenseBtn: "+ खर्च जोडा",
    expenseListTitle: "निवडलेल्या तारखांचा खर्च",
    noExpensesYet: "अजून कोणताही खर्च जोडलेला नाही.",
    confirmDeleteAllExpense: 'तुम्हाला खरोखर "{category}" च्या सर्व ({count}) नोंदी हटवायच्या आहेत का?',
    budgetOverMsg: "{category} चे बजेट ओलांडले! ({spent} / {limit})",
    budgetNearMsg: "{category} च्या बजेटच्या 80% पर्यंत पोहोचले.",
    fixedExpenseTitle: "🔁 निश्चित मासिक खर्च",
    fixedExpenseSub: "दुकानाचे भाडे, वीज बिल यासारखे निश्चित खर्च एकदाच सेट करा, ते दरमहा आपोआप जोडले जातील",
    fixedNamePlaceholder: "नाव (उदा., दुकान भाडे)",
    addFixedBtn: "+ निश्चित खर्च जोडा",
    remove: "काढा",
    applyFixedBtn: "या महिन्यात सर्व निश्चित खर्च जोडा",
    chartTitle: "📊 खर्च चार्ट",
    chartSub: "तुमचा खर्च आणि बचत चार्टमध्ये",
    daily: "दैनिक",
    weekly: "साप्ताहिक",
    monthly: "मासिक",
    yearly: "वार्षिक",
    noChartData: "निवडलेल्या फिल्टरसाठी डेटा नाही",
    legendExpense: "खर्च",
    legendSavings: "बचत",
    tooltipExpense: "खर्च",
    tooltipSavings: "बचत",
    donutTitle: "पैसा कुठे जात आहे?",
    totalExpense: "एकूण खर्च",
    aiTitle: "✨ AI सूचना",
    aiSubtitle: "कुठे जास्त खर्च होत आहे, कुठे बचत करता येईल",
    aiMore: "📈 येथे सर्वाधिक खर्च",
    aiLess: "📉 येथे कमी करून बचत करू शकता",
    aiShareLine: "एकूण खर्चाच्या {expensePct}% · उत्पन्नाच्या {incomePct}%",
    aiCanSaveBadge: "~{amount} वाचवता येतील",
    aiAdvicePrefix: "सध्या उत्पन्नाच्या",
    aiAdviceMid: "खर्च होत आहे, आदर्श मर्यादा ~",
    aiAdviceSuffix: " पर्यंत आहे. या प्रकारातील खर्चावर लक्ष ठेवा.",
    goalTitle: "बचत लक्ष्य",
    goalPlaceholder: "या महिन्यात किती बचत करायची",
    setGoalBtn: "लक्ष्य सेट करा",
    savedSoFar: "आतापर्यंत बचत:",
    goalLabel: "लक्ष्य:",
    goalAchieved: "🎉 अभिनंदन! लक्ष्य पूर्ण झाले",
    monthlyComp: "मासिक तुलना",
    savingStreakLabel: "बचत स्ट्रीक (महिने)",
    diffLastMonthLabel: "मागील महिन्यापेक्षा फरक",
    lastMonthExpenseLabel: "मागील महिन्याचा खर्च",
    spentLessMsg: "✅ या महिन्यात तुम्ही मागील महिन्यापेक्षा {amount} कमी खर्च केला — छान!",
    spentMoreMsg: "⚠️ या महिन्यात तुम्ही मागील महिन्यापेक्षा {amount} जास्त खर्च केला.",
    budgetTitle: "🔔 बजेट अलर्ट",
    budgetSub: "प्रकारासाठी बजेट सेट करा, 80% वर सूचना मिळवा",
    categoryPlaceholder: "प्रकार",
    budgetPlaceholder: "₹ बजेट",
    setBudgetBtn: "बजेट सेट करा",
    yearlyProjTitle: "वार्षिक अंदाज",
    yearlyProjSub: "या दराने तुम्ही एका वर्षात इतकी बचत करू शकता",
    yearlyProjTip: "{amount} — इतक्या रकमेत तुम्ही नवीन गुंतवणूक किंवा मोठे बचत लक्ष्य पूर्ण करू शकता!",
    achievementsTitle: "यश",
    achFirst: "पहिली नोंद",
    achFive: "5 नोंदी",
    achCats: "3+ प्रकार",
    achStreak: "बचत स्ट्रीक",
    achGoal: "लक्ष्य पूर्ण",
    achSmart: "स्मार्ट सेव्हर",
    heatmapTitle: "📅 दिवसनिहाय खर्च",
    low: "कमी",
    high: "जास्त",
    expensesForDate: "{date} साठी खर्च:",
    noExpenseOnDate: "या तारखेला कोणताही खर्च नाही.",
    reportTitle: "📄 अहवाल डाउनलोड किंवा शेअर करा",
    reportSub: "संपूर्ण महिन्याचा हिशोब PDF/Excel किंवा WhatsApp वर",
    excel: "एक्सेल",
    pdf: "PDF",
    share: "शेअर",
    pdfTitle: "वैयक्तिक खर्च",
    pdfClose: "⬅ मागे जा / बंद करा",
    pdfCategory: "प्रकार",
    pdfAmount: "रक्कम",
    pdfDate: "तारीख",
    pdfFooter: "मोफत तयार केले",
    waTitle: "खर्च ट्रॅकर",
    waAchieved: "पूर्ण झाले",
    waSentVia: "Billgst खर्च ट्रॅकरद्वारे पाठवले",
  },
  ta: {
    presetToday: "இன்று",
    presetThisWeek: "இந்த வாரம்",
    presetThisMonth: "இந்த மாதம்",
    presetThisYear: "இந்த ஆண்டு",
    presetCustom: "தனிப்பயன்",
    startDate: "தொடக்க தேதி",
    endDate: "முடிவு தேதி",
    incomeCardTitle: "இந்த மாத வருமானம் / சம்பளம்",
    incomeStat: "வருமானம்",
    expenseStat: "செலவு",
    savingsStat: "சேமிப்பு",
    spentPctSuffix: "% செலவானது",
    savedPctSuffix: "% சேமிப்பு",
    incomeSourcePlaceholder: "குறிப்பு / மூலம் (எ.கா. சம்பளம், வாடகை)",
    enterAmountPlaceholder: "₹ தொகையை உள்ளிடவும்",
    addIncomeBtn: "+ வருமானம் சேர்",
    incomeLabel: "வருமானம் / சம்பளம்",
    initialBalance: "ஆரம்ப இருப்பு",
    grouped: "தொகுக்கப்பட்டது",
    delete: "அழி",
    showLess: "குறைவாக காட்டு",
    viewAll: "மேலும் (அனைத்தும் பார்)",
    confirmDeleteAllIncome: '"{source}" இன் அனைத்து ({count}) பதிவுகளையும் நீக்க விரும்புகிறீர்களா?',
    addExpenseTitle: "புதிய செலவைச் சேர்",
    categoryInputPlaceholder: "வகையைத் தட்டச்சு செய்யவும் அல்லது தேர்ந்தெடுக்கவும்",
    amountPlaceholder: "₹ தொகை",
    addExpenseBtn: "+ செலவு சேர்",
    expenseListTitle: "தேர்ந்தெடுக்கப்பட்ட தேதிகளின் செலவுகள்",
    noExpensesYet: "இன்னும் செலவுகள் எதுவும் சேர்க்கப்படவில்லை.",
    confirmDeleteAllExpense: '"{category}" இன் அனைத்து ({count}) பதிவுகளையும் நீக்க விரும்புகிறீர்களா?',
    budgetOverMsg: "{category} பட்ஜெட் தாண்டிவிட்டது! ({spent} / {limit})",
    budgetNearMsg: "{category} பட்ஜெட்டில் 80% எட்டப்பட்டது.",
    fixedExpenseTitle: "🔁 நிலையான மாதாந்திர செலவுகள்",
    fixedExpenseSub: "கடை வாடகை, மின் கட்டணம் போன்ற நிலையான செலவுகளை ஒருமுறை அமைத்தால், அவை மாதந்தோறும் தானாக சேர்க்கப்படும்",
    fixedNamePlaceholder: "பெயர் (எ.கா., கடை வாடகை)",
    addFixedBtn: "+ நிலையான செலவு சேர்",
    remove: "நீக்கு",
    applyFixedBtn: "அனைத்து நிலையான செலவுகளையும் இந்த மாதத்தில் சேர்",
    chartTitle: "📊 செலவு விளக்கப்படம்",
    chartSub: "உங்கள் செலவுகள் மற்றும் சேமிப்பு விளக்கப்படத்தில்",
    daily: "தினசரி",
    weekly: "வாராந்திர",
    monthly: "மாதாந்திர",
    yearly: "வருடாந்திர",
    noChartData: "தேர்ந்தெடுக்கப்பட்ட வடிப்பானுக்கு தரவு இல்லை",
    legendExpense: "செலவு",
    legendSavings: "சேமிப்பு",
    tooltipExpense: "செலவு",
    tooltipSavings: "சேமிப்பு",
    donutTitle: "பணம் எங்கே செல்கிறது?",
    totalExpense: "மொத்த செலவு",
    aiTitle: "✨ AI பரிந்துரைகள்",
    aiSubtitle: "எங்கே அதிகம் செலவு செய்கிறீர்கள், எங்கே குறைக்கலாம்",
    aiMore: "📈 அதிக செலவு இங்கே",
    aiLess: "📉 இங்கே குறைத்து சேமிக்கலாம்",
    aiShareLine: "மொத்த செலவில் {expensePct}% · வருமானத்தில் {incomePct}%",
    aiCanSaveBadge: "~{amount} சேமிக்கலாம்",
    aiAdvicePrefix: "தற்போது வருமானத்தில்",
    aiAdviceMid: "செல்கிறது; சிறந்த வரம்பு ~",
    aiAdviceSuffix: ". இந்த வகையைத் தொடர்ந்து கண்காணிக்கவும்.",
    goalTitle: "சேமிப்பு இலக்கு",
    goalPlaceholder: "இந்த மாதம் எவ்வளவு சேமிக்க வேண்டும்",
    setGoalBtn: "இலக்கை அமை",
    savedSoFar: "இதுவரை சேமித்தது:",
    goalLabel: "இலக்கு:",
    goalAchieved: "🎉 வாழ்த்துக்கள்! இலக்கை அடைந்துவிட்டீர்கள்",
    monthlyComp: "மாதாந்திர ஒப்பீடு",
    savingStreakLabel: "சேமிப்பு தொடர்ச்சி (மாதங்கள்)",
    diffLastMonthLabel: "கடந்த மாதத்துடன் வேறுபாடு",
    lastMonthExpenseLabel: "கடந்த மாத செலவு",
    spentLessMsg: "✅ இந்த மாதம் கடந்த மாதத்தை விட {amount} குறைவாக செலவு செய்துள்ளீர்கள் — அருமை!",
    spentMoreMsg: "⚠️ இந்த மாதம் கடந்த மாதத்தை விட {amount} அதிகமாக செலவு செய்துள்ளீர்கள்.",
    budgetTitle: "🔔 பட்ஜெட் எச்சரிக்கை",
    budgetSub: "வகைக்கு பட்ஜெட் அமைக்கவும், 80% இல் எச்சரிக்கை பெறுங்கள்",
    categoryPlaceholder: "வகை",
    budgetPlaceholder: "₹ பட்ஜெட்",
    setBudgetBtn: "பட்ஜெட் அமை",
    yearlyProjTitle: "வருடாந்திர கணிப்பு",
    yearlyProjSub: "இந்த வேகத்தில் ஒரு ஆண்டில் இவ்வளவு சேமிக்க முடியும்",
    yearlyProjTip: "{amount} — இதன் மூலம் புதிய முதலீடு அல்லது பெரிய சேமிப்பு இலக்கை நிறைவேற்றலாம்!",
    achievementsTitle: "சாதனைகள்",
    achFirst: "முதல் பதிவு",
    achFive: "5 பதிவுகள்",
    achCats: "3+ வகைகள்",
    achStreak: "சேமிப்பு தொடர்ச்சி",
    achGoal: "இலக்கு வெற்றி",
    achSmart: "ஸ்மார்ட் சேமிப்பாளர்",
    heatmapTitle: "📅 நாள் வாரியான செலவு",
    low: "குறைவு",
    high: "அதிகம்",
    expensesForDate: "{date} க்கான செலவுகள்:",
    noExpenseOnDate: "இந்த தேதியில் செலவுகள் இல்லை.",
    reportTitle: "📄 அறிக்கை பதிவிறக்கம் அல்லது பகிர்வு",
    reportSub: "முழு மாத கணக்கு PDF/Excel அல்லது WhatsApp இல்",
    excel: "எக்செல்",
    pdf: "PDF",
    share: "பகிர்",
    pdfTitle: "தனிப்பட்ட செலவுகள்",
    pdfClose: "⬅ திரும்பிச் செல் / மூடு",
    pdfCategory: "வகை",
    pdfAmount: "தொகை",
    pdfDate: "தேதி",
    pdfFooter: "இலவசமாக உருவாக்கப்பட்டது",
    waTitle: "செலவு கண்காணிப்பான்",
    waAchieved: "அடைந்தது",
    waSentVia: "Billgst செலவு கண்காணிப்பான் வழியாக அனுப்பப்பட்டது",
  },
  te: {
    presetToday: "ఈరోజు",
    presetThisWeek: "ఈ వారం",
    presetThisMonth: "ఈ నెల",
    presetThisYear: "ఈ సంవత్సరం",
    presetCustom: "కస్టమ్",
    startDate: "ప్రారంభ తేదీ",
    endDate: "ముగింపు తేదీ",
    incomeCardTitle: "ఈ నెల ఆదాయం / జీతం",
    incomeStat: "ఆదాయం",
    expenseStat: "ఖర్చు",
    savingsStat: "పొదుపు",
    spentPctSuffix: "% ఖర్చయింది",
    savedPctSuffix: "% పొదుపు",
    incomeSourcePlaceholder: "గమనిక / మూలం (ఉదా. జీతం, అద్దె)",
    enterAmountPlaceholder: "₹ మొత్తం నమోదు చేయండి",
    addIncomeBtn: "+ ఆదాయం జోడించు",
    incomeLabel: "ఆదాయం / జీతం",
    initialBalance: "ప్రారంభ నిల్వ",
    grouped: "సమూహం",
    delete: "తొలగించు",
    showLess: "తక్కువ చూపించు",
    viewAll: "మరిన్ని (అన్నీ చూడండి)",
    confirmDeleteAllIncome: 'మీరు నిజంగా "{source}" యొక్క అన్ని ({count}) ఎంట్రీలను తొలగించాలనుకుంటున్నారా?',
    addExpenseTitle: "కొత్త ఖర్చు జోడించండి",
    categoryInputPlaceholder: "వర్గాన్ని టైప్ చేయండి లేదా ఎంచుకోండి",
    amountPlaceholder: "₹ మొత్తం",
    addExpenseBtn: "+ ఖర్చు జోడించు",
    expenseListTitle: "ఎంచుకున్న తేదీల ఖర్చులు",
    noExpensesYet: "ఇంకా ఏ ఖర్చు జోడించబడలేదు.",
    confirmDeleteAllExpense: 'మీరు నిజంగా "{category}" యొక్క అన్ని ({count}) ఎంట్రీలను తొలగించాలనుకుంటున్నారా?',
    budgetOverMsg: "{category} బడ్జెట్ దాటింది! ({spent} / {limit})",
    budgetNearMsg: "{category} బడ్జెట్‌లో 80%కి చేరుకున్నారు.",
    fixedExpenseTitle: "🔁 స్థిర నెలవారీ ఖర్చులు",
    fixedExpenseSub: "షాప్ అద్దె, కరెంట్ బిల్లు వంటి స్థిర ఖర్చులను ఒకసారి సెట్ చేస్తే, అవి ప్రతి నెలా ఆటోమేటిక్‌గా జోడించబడతాయి",
    fixedNamePlaceholder: "పేరు (ఉదా., షాప్ అద్దె)",
    addFixedBtn: "+ స్థిర ఖర్చు జోడించు",
    remove: "తీసివేయి",
    applyFixedBtn: "ఈ నెలలో అన్ని స్థిర ఖర్చులను జోడించు",
    chartTitle: "📊 ఖర్చు చార్ట్",
    chartSub: "మీ ఖర్చులు మరియు పొదుపు చార్ట్‌లో",
    daily: "రోజువారీ",
    weekly: "వారానికోసారి",
    monthly: "నెలవారీ",
    yearly: "వార్షిక",
    noChartData: "ఎంచుకున్న ఫిల్టర్‌కు డేటా లేదు",
    legendExpense: "ఖర్చు",
    legendSavings: "పొదుపు",
    tooltipExpense: "ఖర్చు",
    tooltipSavings: "పొదుపు",
    donutTitle: "డబ్బు ఎక్కడికి వెళుతోంది?",
    totalExpense: "మొత్తం ఖర్చు",
    aiTitle: "✨ AI సూచనలు",
    aiSubtitle: "మీరు ఎక్కడ ఎక్కువ ఖర్చు చేస్తున్నారు, ఎక్కడ తగ్గించవచ్చు",
    aiMore: "📈 ఇక్కడ ఎక్కువ ఖర్చు అవుతోంది",
    aiLess: "📉 ఇక్కడ తగ్గించి పొదుపు చేయవచ్చు",
    aiShareLine: "మొత్తం ఖర్చులో {expensePct}% · ఆదాయంలో {incomePct}%",
    aiCanSaveBadge: "~{amount} పొదుపు చేయవచ్చు",
    aiAdvicePrefix: "ప్రస్తుతం ఆదాయంలో",
    aiAdviceMid: "ఖర్చవుతోంది, ఆదర్శ పరిధి ~",
    aiAdviceSuffix: ". ఈ వర్గాన్ని ట్రాక్ చేస్తూ ఉండండి.",
    goalTitle: "పొదుపు లక్ష్యం",
    goalPlaceholder: "ఈ నెల ఎంత పొదుపు చేయాలి",
    setGoalBtn: "లక్ష్యం సెట్ చేయి",
    savedSoFar: "ఇప్పటివరకు పొదుపు:",
    goalLabel: "లక్ష్యం:",
    goalAchieved: "🎉 అభినందనలు! లక్ష్యం చేరుకున్నారు",
    monthlyComp: "నెలవారీ పోలిక",
    savingStreakLabel: "పొదుపు స్ట్రీక్ (నెలలు)",
    diffLastMonthLabel: "గత నెల నుండి తేడా",
    lastMonthExpenseLabel: "గత నెల ఖర్చు",
    spentLessMsg: "✅ ఈ నెల మీరు గత నెల కంటే {amount} తక్కువ ఖర్చు చేశారు — బాగుంది!",
    spentMoreMsg: "⚠️ ఈ నెల మీరు గత నెల కంటే {amount} ఎక్కువ ఖర్చు చేశారు.",
    budgetTitle: "🔔 బడ్జెట్ అలర్ట్",
    budgetSub: "వర్గానికి బడ్జెట్ సెట్ చేయండి, 80% వద్ద హెచ్చరిక పొందండి",
    categoryPlaceholder: "వర్గం",
    budgetPlaceholder: "₹ బడ్జెట్",
    setBudgetBtn: "బడ్జెట్ సెట్ చేయి",
    yearlyProjTitle: "వార్షిక అంచనా",
    yearlyProjSub: "ఈ వేగంతో మీరు ఒక సంవత్సరంలో ఇంత పొదుపు చేయగలరు",
    yearlyProjTip: "{amount} — ఇంత మొత్తంతో మీరు కొత్త పెట్టుబడి లేదా పెద్ద పొదుపు లక్ష్యాన్ని పూర్తి చేయవచ్చు!",
    achievementsTitle: "విజయాలు",
    achFirst: "మొదటి ఎంట్రీ",
    achFive: "5 ఎంట్రీలు",
    achCats: "3+ వర్గాలు",
    achStreak: "పొదుపు స్ట్రీక్",
    achGoal: "లక్ష్యం సాధన",
    achSmart: "స్మార్ట్ సేవర్",
    heatmapTitle: "📅 రోజువారీ ఖర్చు",
    low: "తక్కువ",
    high: "ఎక్కువ",
    expensesForDate: "{date} ఖర్చులు:",
    noExpenseOnDate: "ఈ తేదీన ఖర్చులు లేవు.",
    reportTitle: "📄 నివేదిక డౌన్‌లోడ్ లేదా షేర్ చేయండి",
    reportSub: "పూర్తి నెల ఖాతా PDF/Excel లేదా WhatsApp లో",
    excel: "ఎక్సెల్",
    pdf: "PDF",
    share: "షేర్",
    pdfTitle: "వ్యక్తిగత ఖర్చులు",
    pdfClose: "⬅ వెనక్కి వెళ్ళు / మూసివేయి",
    pdfCategory: "వర్గం",
    pdfAmount: "మొత్తం",
    pdfDate: "తేదీ",
    pdfFooter: "ఉచితంగా రూపొందించబడింది",
    waTitle: "ఖర్చు ట్రాకర్",
    waAchieved: "సాధించబడింది",
    waSentVia: "Billgst ఖర్చు ట్రాకర్ ద్వారా పంపబడింది",
  },
  bn: {
    presetToday: "আজ",
    presetThisWeek: "এই সপ্তাহ",
    presetThisMonth: "এই মাস",
    presetThisYear: "এই বছর",
    presetCustom: "কাস্টম",
    startDate: "শুরুর তারিখ",
    endDate: "শেষের তারিখ",
    incomeCardTitle: "এই মাসের আয় / বেতন",
    incomeStat: "আয়",
    expenseStat: "খরচ",
    savingsStat: "সঞ্চয়",
    spentPctSuffix: "% খরচ হয়েছে",
    savedPctSuffix: "% সঞ্চয়",
    incomeSourcePlaceholder: "নোট / উৎস (যেমন বেতন, ভাড়া)",
    enterAmountPlaceholder: "₹ পরিমাণ লিখুন",
    addIncomeBtn: "+ আয় যোগ করুন",
    incomeLabel: "আয় / বেতন",
    initialBalance: "প্রাথমিক ব্যালেন্স",
    grouped: "একত্রিত",
    delete: "মুছুন",
    showLess: "কম দেখান",
    viewAll: "আরও (সব দেখুন)",
    confirmDeleteAllIncome: 'আপনি কি নিশ্চিত যে "{source}" এর সমস্ত ({count}) টি এন্ট্রি মুছে ফেলতে চান?',
    addExpenseTitle: "নতুন খরচ যোগ করুন",
    categoryInputPlaceholder: "বিভাগ লিখুন বা নির্বাচন করুন",
    amountPlaceholder: "₹ পরিমাণ",
    addExpenseBtn: "+ খরচ যোগ করুন",
    expenseListTitle: "নির্বাচিত তারিখের খরচ",
    noExpensesYet: "এখনো কোনো খরচ যোগ করা হয়নি।",
    confirmDeleteAllExpense: 'আপনি কি নিশ্চিত যে "{category}" এর সমস্ত ({count}) টি এন্ট্রি মুছে ফেলতে চান?',
    budgetOverMsg: "{category} বাজেট ছাড়িয়ে গেছে! ({spent} / {limit})",
    budgetNearMsg: "{category} বাজেটের ৮০% পূর্ণ হয়েছে।",
    fixedExpenseTitle: "🔁 নির্দিষ্ট মাসিক খরচ",
    fixedExpenseSub: "দোকানের ভাড়া, বিদ্যুৎ বিল ইত্যাদি নির্দিষ্ট খরচ একবার সেট করুন, প্রতি মাসে স্বয়ংক্রিয়ভাবে যোগ হবে",
    fixedNamePlaceholder: "নাম (যেমন, দোকান ভাড়া)",
    addFixedBtn: "+ নির্দিষ্ট খরচ যোগ করুন",
    remove: "সরান",
    applyFixedBtn: "এই মাসে সমস্ত নির্দিষ্ট খরচ যোগ করুন",
    chartTitle: "📊 খরচের চার্ট",
    chartSub: "চার্টে আপনার খরচ এবং সঞ্চয়",
    daily: "দৈনিক",
    weekly: "সাপ্তাহিক",
    monthly: "মাসিক",
    yearly: "বার্ষিক",
    noChartData: "নির্বাচিত ফিল্টারের জন্য কোনো ডেটা নেই",
    legendExpense: "খরচ",
    legendSavings: "সঞ্চয়",
    tooltipExpense: "খরচ",
    tooltipSavings: "সঞ্চয়",
    donutTitle: "টাকা কোথায় যাচ্ছে?",
    totalExpense: "মোট খরচ",
    aiTitle: "✨ AI পরামর্শ",
    aiSubtitle: "কোথায় বেশি খরচ হচ্ছে, কোথায় কমানো যায়",
    aiMore: "📈 এখানে সবচেয়ে বেশি খরচ",
    aiLess: "📉 এখানে কমিয়ে সঞ্চয় করতে পারেন",
    aiShareLine: "মোট খরচের {expensePct}% · আয়ের {incomePct}%",
    aiCanSaveBadge: "~{amount} সাশ্রয় হতে পারে",
    aiAdvicePrefix: "বর্তমানে আয়ের",
    aiAdviceMid: "খরচ হচ্ছে, আদর্শ সীমা ~",
    aiAdviceSuffix: "। এই বিভাগটি নজরে রাখুন।",
    goalTitle: "সঞ্চয়ের লক্ষ্য",
    goalPlaceholder: "এই মাসে কত সঞ্চয় করতে চান",
    setGoalBtn: "লক্ষ্য সেট করুন",
    savedSoFar: "এখন পর্যন্ত সঞ্চয়:",
    goalLabel: "লক্ষ্য:",
    goalAchieved: "🎉 অভিনন্দন! লক্ষ্য অর্জিত হয়েছে",
    monthlyComp: "মাসিক তুলনা",
    savingStreakLabel: "সঞ্চয়ের ধারা (মাস)",
    diffLastMonthLabel: "গত মাসের থেকে পার্থক্য",
    lastMonthExpenseLabel: "গত মাসের খরচ",
    spentLessMsg: "✅ এই মাসে আপনি গত মাসের চেয়ে {amount} কম খরচ করেছেন — দারুণ!",
    spentMoreMsg: "⚠️ এই মাসে আপনি গত মাসের চেয়ে {amount} বেশি খরচ করেছেন।",
    budgetTitle: "🔔 বাজেট সতর্কতা",
    budgetSub: "বিভাগের জন্য বাজেট সেট করুন, ৮০% এ সতর্কতা পান",
    categoryPlaceholder: "বিভাগ",
    budgetPlaceholder: "₹ বাজেট",
    setBudgetBtn: "বাজেট সেট করুন",
    yearlyProjTitle: "বার্ষিক অনুমান",
    yearlyProjSub: "এই হারে আপনি এক বছরে এত সঞ্চয় করতে পারবেন",
    yearlyProjTip: "{amount} — এই টাকায় আপনি নতুন বিনিয়োগ বা বড় সঞ্চয়ের লক্ষ্য পূরণ করতে পারবেন!",
    achievementsTitle: "অর্জন",
    achFirst: "প্রথম এন্ট্রি",
    achFive: "৫টি এন্ট্রি",
    achCats: "৩+ বিভাগ",
    achStreak: "সঞ্চয়ের ধারা",
    achGoal: "লক্ষ্য পূরণ",
    achSmart: "স্মার্ট সেভার",
    heatmapTitle: "📅 দিনভিত্তিক খরচ",
    low: "কম",
    high: "বেশি",
    expensesForDate: "{date} এর খরচ:",
    noExpenseOnDate: "এই তারিখে কোনো খরচ নেই।",
    reportTitle: "📄 রিপোর্ট ডাউনলোড বা শেয়ার করুন",
    reportSub: "পুরো মাসের হিসাব PDF/Excel বা WhatsApp-এ",
    excel: "এক্সেল",
    pdf: "PDF",
    share: "শেয়ার",
    pdfTitle: "ব্যক্তিগত খরচ",
    pdfClose: "⬅ ফিরে যান / বন্ধ করুন",
    pdfCategory: "বিভাগ",
    pdfAmount: "পরিমাণ",
    pdfDate: "তারিখ",
    pdfFooter: "বিনামূল্যে তৈরি",
    waTitle: "খরচ ট্র্যাকার",
    waAchieved: "অর্জিত",
    waSentVia: "Billgst খরচ ট্র্যাকারের মাধ্যমে পাঠানো হয়েছে",
  },
  kn: {
    presetToday: "ಇಂದು",
    presetThisWeek: "ಈ ವಾರ",
    presetThisMonth: "ಈ ತಿಂಗಳು",
    presetThisYear: "ಈ ವರ್ಷ",
    presetCustom: "ಕಸ್ಟಮ್",
    startDate: "ಪ್ರಾರಂಭ ದಿನಾಂಕ",
    endDate: "ಅಂತಿಮ ದಿನಾಂಕ",
    incomeCardTitle: "ಈ ತಿಂಗಳ ಆದಾಯ / ಸಂಬಳ",
    incomeStat: "ಆದಾಯ",
    expenseStat: "ವೆಚ್ಚ",
    savingsStat: "ಉಳಿತಾಯ",
    spentPctSuffix: "% ಖರ್ಚಾಗಿದೆ",
    savedPctSuffix: "% ಉಳಿತಾಯ",
    incomeSourcePlaceholder: "ಟಿಪ್ಪಣಿ / ಮೂಲ (ಉದಾ. ಸಂಬಳ, ಬಾಡಿಗೆ)",
    enterAmountPlaceholder: "₹ ಮೊತ್ತವನ್ನು ನಮೂದಿಸಿ",
    addIncomeBtn: "+ ಆದಾಯ ಸೇರಿಸಿ",
    incomeLabel: "ಆದಾಯ / ಸಂಬಳ",
    initialBalance: "ಆರಂಭಿಕ ಶಿಲ್ಕು",
    grouped: "ಗುಂಪು ಮಾಡಲಾಗಿದೆ",
    delete: "ಅಳಿಸಿ",
    showLess: "ಕಡಿಮೆ ತೋರಿಸಿ",
    viewAll: "ಇನ್ನಷ್ಟು (ಎಲ್ಲವನ್ನೂ ನೋಡಿ)",
    confirmDeleteAllIncome: 'ನೀವು ನಿಜವಾಗಿಯೂ "{source}" ನ ಎಲ್ಲಾ ({count}) ನಮೂದುಗಳನ್ನು ಅಳಿಸಲು ಬಯಸುವಿರಾ?',
    addExpenseTitle: "ಹೊಸ ವೆಚ್ಚ ಸೇರಿಸಿ",
    categoryInputPlaceholder: "ವರ್ಗವನ್ನು ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಆಯ್ಕೆಮಾಡಿ",
    amountPlaceholder: "₹ ಮೊತ್ತ",
    addExpenseBtn: "+ ವೆಚ್ಚ ಸೇರಿಸಿ",
    expenseListTitle: "ಆಯ್ಕೆಮಾಡಿದ ದಿನಾಂಕಗಳ ವೆಚ್ಚಗಳು",
    noExpensesYet: "ಇನ್ನೂ ಯಾವುದೇ ವೆಚ್ಚಗಳನ್ನು ಸೇರಿಸಲಾಗಿಲ್ಲ.",
    confirmDeleteAllExpense: 'ನೀವು ನಿಜವಾಗಿಯೂ "{category}" ನ ಎಲ್ಲಾ ({count}) ನಮೂದುಗಳನ್ನು ಅಳಿಸಲು ಬಯಸುವಿರಾ?',
    budgetOverMsg: "{category} ಬಜೆಟ್ ಮೀರಿದೆ! ({spent} / {limit})",
    budgetNearMsg: "{category} ಬಜೆಟ್‌ನ 80% ತಲುಪಿದೆ.",
    fixedExpenseTitle: "🔁 ನಿಗದಿತ ಮಾಸಿಕ ವೆಚ್ಚಗಳು",
    fixedExpenseSub: "ಅಂಗಡಿ ಬಾಡಿಗೆ, ವಿದ್ಯುತ್ ಬಿಲ್ ಮುಂತಾದ ನಿಗದಿತ ವೆಚ್ಚಗಳನ್ನು ಒಮ್ಮೆ ಹೊಂದಿಸಿ, ಅವು ಪ್ರತಿ ತಿಂಗಳು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸೇರುತ್ತವೆ",
    fixedNamePlaceholder: "ಹೆಸರು (ಉದಾ., ಅಂಗಡಿ ಬಾಡಿಗೆ)",
    addFixedBtn: "+ ನಿಗದಿತ ವೆಚ್ಚ ಸೇರಿಸಿ",
    remove: "ತೆಗೆದುಹಾಕಿ",
    applyFixedBtn: "ಈ ತಿಂಗಳಿಗೆ ಎಲ್ಲಾ ನಿಗದಿತ ವೆಚ್ಚಗಳನ್ನು ಸೇರಿಸಿ",
    chartTitle: "📊 ವೆಚ್ಚ ಚಾರ್ಟ್",
    chartSub: "ಚಾರ್ಟ್‌ನಲ್ಲಿ ನಿಮ್ಮ ವೆಚ್ಚಗಳು ಮತ್ತು ಉಳಿತಾಯ",
    daily: "ದೈನಂದಿನ",
    weekly: "ಸಾಪ್ತಾಹಿಕ",
    monthly: "ಮಾಸಿಕ",
    yearly: "ವಾರ್ಷಿಕ",
    noChartData: "ಆಯ್ಕೆಮಾಡಿದ ಫಿಲ್ಟರ್‌ಗೆ ಡೇಟಾ ಇಲ್ಲ",
    legendExpense: "ವೆಚ್ಚ",
    legendSavings: "ಉಳಿತಾಯ",
    tooltipExpense: "ವೆಚ್ಚ",
    tooltipSavings: "ಉಳಿತಾಯ",
    donutTitle: "ಹಣ ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತಿದೆ?",
    totalExpense: "ಒಟ್ಟು ವೆಚ್ಚ",
    aiTitle: "✨ AI ಸಲಹೆಗಳು",
    aiSubtitle: "ನೀವು ಎಲ್ಲಿ ಹೆಚ್ಚು ಖರ್ಚು ಮಾಡುತ್ತಿದ್ದೀರಿ, ಎಲ್ಲಿ ಕಡಿಮೆ ಮಾಡಬಹುದು",
    aiMore: "📈 ಇಲ್ಲಿ ಹೆಚ್ಚು ಖರ್ಚಾಗುತ್ತಿದೆ",
    aiLess: "📉 ಇಲ್ಲಿ ಕಡಿಮೆ ಮಾಡಿ ಉಳಿಸಬಹುದು",
    aiShareLine: "ಒಟ್ಟು ವೆಚ್ಚದ {expensePct}% · ಆದಾಯದ {incomePct}%",
    aiCanSaveBadge: "~{amount} ಉಳಿಸಬಹುದು",
    aiAdvicePrefix: "ಪ್ರಸ್ತುತ ಆದಾಯದ",
    aiAdviceMid: "ಹೋಗುತ್ತಿದೆ, ಆದರ್ಶ ಮಿತಿ ~",
    aiAdviceSuffix: ". ಈ ವರ್ಗವನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡುತ್ತಿರಿ.",
    goalTitle: "ಉಳಿತಾಯ ಗುರಿ",
    goalPlaceholder: "ಈ ತಿಂಗಳು ಎಷ್ಟು ಉಳಿಸಬೇಕು",
    setGoalBtn: "ಗುರಿ ಹೊಂದಿಸಿ",
    savedSoFar: "ಇದುವರೆಗೆ ಉಳಿತಾಯ:",
    goalLabel: "ಗುರಿ:",
    goalAchieved: "🎉 ಅಭಿನಂದನೆಗಳು! ಗುರಿ ಸಾಧಿಸಲಾಗಿದೆ",
    monthlyComp: "ಮಾಸಿಕ ಹೋಲಿಕೆ",
    savingStreakLabel: "ಉಳಿತಾಯ ಸ್ಟ್ರೀಕ್ (ತಿಂಗಳುಗಳು)",
    diffLastMonthLabel: "ಕಳೆದ ತಿಂಗಳಿನಿಂದ ವ್ಯತ್ಯಾಸ",
    lastMonthExpenseLabel: "ಕಳೆದ ತಿಂಗಳ ವೆಚ್ಚ",
    spentLessMsg: "✅ ಈ ತಿಂಗಳು ನೀವು ಕಳೆದ ತಿಂಗಳಿಗಿಂತ {amount} ಕಡಿಮೆ ಖರ್ಚು ಮಾಡಿದ್ದೀರಿ — ಉತ್ತಮ!",
    spentMoreMsg: "⚠️ ಈ ತಿಂಗಳು ನೀವು ಕಳೆದ ತಿಂಗಳಿಗಿಂತ {amount} ಹೆಚ್ಚು ಖರ್ಚು ಮಾಡಿದ್ದೀರಿ.",
    budgetTitle: "🔔 ಬಜೆಟ್ ಎಚ್ಚರಿಕೆ",
    budgetSub: "ವರ್ಗಕ್ಕೆ ಬಜೆಟ್ ಹೊಂದಿಸಿ, 80% ನಲ್ಲಿ ಎಚ್ಚರಿಕೆ ಪಡೆಯಿರಿ",
    categoryPlaceholder: "ವರ್ಗ",
    budgetPlaceholder: "₹ ಬಜೆಟ್",
    setBudgetBtn: "ಬಜೆಟ್ ಹೊಂದಿಸಿ",
    yearlyProjTitle: "ವಾರ್ಷಿಕ ಅಂದಾಜು",
    yearlyProjSub: "ಈ ದರದಲ್ಲಿ ನೀವು ಒಂದು ವರ್ಷದಲ್ಲಿ ಇಷ್ಟು ಉಳಿಸಬಹುದು",
    yearlyProjTip: "{amount} — ಇಷ್ಟರಲ್ಲಿ ನೀವು ಹೊಸ ಹೂಡಿಕೆ ಅಥವಾ ದೊಡ್ಡ ಉಳಿತಾಯ ಗುರಿಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಬಹುದು!",
    achievementsTitle: "ಸಾಧನೆಗಳು",
    achFirst: "ಮೊದಲ ನಮೂದು",
    achFive: "5 ನಮೂದುಗಳು",
    achCats: "3+ ವರ್ಗಗಳು",
    achStreak: "ಉಳಿತಾಯ ಸ್ಟ್ರೀಕ್",
    achGoal: "ಗುರಿ ಸಾಧನೆ",
    achSmart: "ಸ್ಮಾರ್ಟ್ ಸೇವರ್",
    heatmapTitle: "📅 ದಿನವಾರು ವೆಚ್ಚ",
    low: "ಕಡಿಮೆ",
    high: "ಹೆಚ್ಚು",
    expensesForDate: "{date} ರ ವೆಚ್ಚಗಳು:",
    noExpenseOnDate: "ಈ ದಿನಾಂಕದಂದು ವೆಚ್ಚಗಳಿಲ್ಲ.",
    reportTitle: "📄 ವರದಿ ಡೌನ್‌ಲೋಡ್ ಅಥವಾ ಹಂಚಿಕೊಳ್ಳಿ",
    reportSub: "ಪೂರ್ಣ ತಿಂಗಳ ಲೆಕ್ಕ PDF/Excel ಅಥವಾ WhatsApp ನಲ್ಲಿ",
    excel: "ಎಕ್ಸೆಲ್",
    pdf: "PDF",
    share: "ಹಂಚಿಕೊಳ್ಳಿ",
    pdfTitle: "ವೈಯಕ್ತಿಕ ವೆಚ್ಚಗಳು",
    pdfClose: "⬅ ಹಿಂದಕ್ಕೆ ಹೋಗಿ / ಮುಚ್ಚಿ",
    pdfCategory: "ವರ್ಗ",
    pdfAmount: "ಮೊತ್ತ",
    pdfDate: "ದಿನಾಂಕ",
    pdfFooter: "ಉಚಿತವಾಗಿ ರಚಿಸಲಾಗಿದೆ",
    waTitle: "ವೆಚ್ಚ ಟ್ರ್ಯಾಕರ್",
    waAchieved: "ಸಾಧಿಸಲಾಗಿದೆ",
    waSentVia: "Billgst ವೆಚ್ಚ ಟ್ರ್ಯಾಕರ್ ಮೂಲಕ ಕಳುಹಿಸಲಾಗಿದೆ",
  },
  ml: {
    presetToday: "ഇന്ന്",
    presetThisWeek: "ഈ ആഴ്ച",
    presetThisMonth: "ഈ മാസം",
    presetThisYear: "ഈ വർഷം",
    presetCustom: "കസ്റ്റം",
    startDate: "ആരംഭ തീയതി",
    endDate: "അവസാന തീയതി",
    incomeCardTitle: "ഈ മാസത്തെ വരുമാനം / ശമ്പളം",
    incomeStat: "വരുമാനം",
    expenseStat: "ചെലവ്",
    savingsStat: "സമ്പാദ്യം",
    spentPctSuffix: "% ചെലവായി",
    savedPctSuffix: "% ലാഭിച്ചു",
    incomeSourcePlaceholder: "കുറിപ്പ് / ഉറവിടം (ഉദാ. ശമ്പളം, വാടക)",
    enterAmountPlaceholder: "₹ തുക നൽകുക",
    addIncomeBtn: "+ വരുമാനം ചേർക്കുക",
    incomeLabel: "വരുമാനം / ശമ്പളം",
    initialBalance: "പ്രാരംഭ ബാലൻസ്",
    grouped: "ഗ്രൂപ്പ് ചെയ്തത്",
    delete: "നീക്കം ചെയ്യുക",
    showLess: "കുറച്ച് കാണിക്കുക",
    viewAll: "കൂടുതൽ (എല്ലാം കാണുക)",
    confirmDeleteAllIncome: '"{source}" എന്നതിന്റെ എല്ലാ ({count}) എൻട്രികളും ഇല്ലാതാക്കണമെന്ന് ഉറപ്പാണോ?',
    addExpenseTitle: "പുതിയ ചെലവ് ചേർക്കുക",
    categoryInputPlaceholder: "വിഭാഗം ടൈപ്പ് ചെയ്യുക അല്ലെങ്കിൽ തിരഞ്ഞെടുക്കുക",
    amountPlaceholder: "₹ തുക",
    addExpenseBtn: "+ ചെലവ് ചേർക്കുക",
    expenseListTitle: "തിരഞ്ഞെടുത്ത തീയതികളിലെ ചെലവുകൾ",
    noExpensesYet: "ഇതുവരെ ചെലവുകളൊന്നും ചേർത്തിട്ടില്ല.",
    confirmDeleteAllExpense: '"{category}" എന്നതിന്റെ എല്ലാ ({count}) എൻട്രികളും ഇല്ലാതാക്കണമെന്ന് ഉറപ്പാണോ?',
    budgetOverMsg: "{category} ബജറ്റ് കവിഞ്ഞു! ({spent} / {limit})",
    budgetNearMsg: "{category} ബജറ്റിന്റെ 80% എത്തി.",
    fixedExpenseTitle: "🔁 സ്ഥിരമായ പ്രതിമാസ ചെലവുകൾ",
    fixedExpenseSub: "കട വാടക, വൈദ്യുതി ബിൽ പോലുള്ള സ്ഥിര ചെലവുകൾ ഒരിക്കൽ സെറ്റ് ചെയ്താൽ എല്ലാ മാസവും സ്വയമേവ ചേർക്കപ്പെടും",
    fixedNamePlaceholder: "പേര് (ഉദാ., കട വാടക)",
    addFixedBtn: "+ സ്ഥിര ചെലവ് ചേർക്കുക",
    remove: "നീക്കം ചെയ്യുക",
    applyFixedBtn: "ഈ മാസത്തേക്ക് എല്ലാ സ്ഥിര ചെലവുകളും ചേർക്കുക",
    chartTitle: "📊 ചെലവ് ചാർട്ട്",
    chartSub: "നിങ്ങളുടെ ചെലവുകളും സമ്പാദ്യവും ചാർട്ടിൽ",
    daily: "ദിവസേന",
    weekly: "ആഴ്ചതോറും",
    monthly: "പ്രതിമാസം",
    yearly: "വാർഷികം",
    noChartData: "തിരഞ്ഞെടുത്ത ഫിൽട്ടറിന് ഡാറ്റയില്ല",
    legendExpense: "ചെലവ്",
    legendSavings: "സമ്പാദ്യം",
    tooltipExpense: "ചെലവ്",
    tooltipSavings: "സമ്പാദ്യം",
    donutTitle: "പണം എവിടേക്കാണ് പോകുന്നത്?",
    totalExpense: "ആകെ ചെലവ്",
    aiTitle: "✨ AI നിർദ്ദേശങ്ങൾ",
    aiSubtitle: "എവിടെയാണ് കൂടുതൽ ചെലവഴിക്കുന്നത്, എവിടെ കുറയ്ക്കാം",
    aiMore: "📈 ഇവിടെയാണ് ഏറ്റവും കൂടുതൽ ചെലവ്",
    aiLess: "📉 ഇവിടെ കുറച്ച് ലാഭിക്കാം",
    aiShareLine: "ആകെ ചെലവിന്റെ {expensePct}% · വരുമാനത്തിന്റെ {incomePct}%",
    aiCanSaveBadge: "~{amount} ലാഭിക്കാം",
    aiAdvicePrefix: "നിലവിൽ വരുമാനത്തിന്റെ",
    aiAdviceMid: "ചെലവാകുന്നു; അനുയോജ്യ പരിധി ~",
    aiAdviceSuffix: ". ഈ വിഭാഗം ശ്രദ്ധിക്കുക.",
    goalTitle: "സമ്പാദ്യ ലക്ഷ്യം",
    goalPlaceholder: "ഈ മാസം എത്ര ലാഭിക്കണം",
    setGoalBtn: "ലക്ഷ്യം വെക്കുക",
    savedSoFar: "ഇതുവരെ ലാഭിച്ചത്:",
    goalLabel: "ലക്ഷ്യം:",
    goalAchieved: "🎉 അഭിനന്ദനങ്ങൾ! ലക്ഷ്യം നേടി",
    monthlyComp: "പ്രതിമാസ താരതമ്യം",
    savingStreakLabel: "സമ്പാദ്യ സ്ട്രീക്ക് (മാസങ്ങൾ)",
    diffLastMonthLabel: "കഴിഞ്ഞ മാസവുമായുള്ള വ്യത്യാസം",
    lastMonthExpenseLabel: "കഴിഞ്ഞ മാസത്തെ ചെലവ്",
    spentLessMsg: "✅ ഈ മാസം കഴിഞ്ഞ മാസത്തേക്കാൾ {amount} കുറവാണ് ചെലവഴിച്ചത് — കൊള്ളാം!",
    spentMoreMsg: "⚠️ ഈ മാസം കഴിഞ്ഞ മാസത്തേക്കാൾ {amount} കൂടുതൽ ചെലവഴിച്ചു.",
    budgetTitle: "🔔 ബജറ്റ് അലേർട്ട്",
    budgetSub: "വിഭാഗത്തിന് ബജറ്റ് നിശ്ചയിക്കുക, 80% ആകുമ്പോൾ മുന്നറിയിപ്പ് നേടുക",
    categoryPlaceholder: "വിഭാഗം",
    budgetPlaceholder: "₹ ബജറ്റ്",
    setBudgetBtn: "ബജറ്റ് നിശ്ചയിക്കുക",
    yearlyProjTitle: "വാർഷിക പ്രവചനം",
    yearlyProjSub: "ഈ നിരക്കിൽ ഒരു വർഷത്തിൽ ഇത്രയും ലാഭിക്കാം",
    yearlyProjTip: "{amount} — ഇത്രയും തുക കൊണ്ട് പുതിയ നിക്ഷേപമോ വലിയ സമ്പാദ്യ ലക്ഷ്യമോ പൂർത്തിയാക്കാം!",
    achievementsTitle: "നേട്ടങ്ങൾ",
    achFirst: "ആദ്യ എൻട്രി",
    achFive: "5 എൻട്രികൾ",
    achCats: "3+ വിഭാഗങ്ങൾ",
    achStreak: "സമ്പാദ്യ സ്ട്രീക്ക്",
    achGoal: "ലക്ഷ്യം നേടി",
    achSmart: "സ്മാർട്ട് സേവർ",
    heatmapTitle: "📅 ദിവസേനയുള്ള ചെലവ്",
    low: "കുറവ്",
    high: "കൂടുതൽ",
    expensesForDate: "{date} ലെ ചെലവുകൾ:",
    noExpenseOnDate: "ഈ തീയതിയിൽ ചെലവുകളൊന്നുമില്ല.",
    reportTitle: "📄 റിപ്പോർട്ട് ഡൗൺലോഡ് അല്ലെങ്കിൽ പങ്കിടുക",
    reportSub: "മുഴുവൻ മാസത്തെ കണക്ക് PDF/Excel അല്ലെങ്കിൽ WhatsApp-ൽ",
    excel: "എക്സൽ",
    pdf: "PDF",
    share: "പങ്കിടുക",
    pdfTitle: "വ്യക്തിഗത ചെലവുകൾ",
    pdfClose: "⬅ തിരികെ പോകുക / അടയ്ക്കുക",
    pdfCategory: "വിഭാഗം",
    pdfAmount: "തുക",
    pdfDate: "തീയതി",
    pdfFooter: "സൗജന്യമായി നിർമ്മിച്ചത്",
    waTitle: "ചെലവ് ട്രാക്കർ",
    waAchieved: "നേടി",
    waSentVia: "Billgst ചെലവ് ട്രാക്കർ വഴി അയച്ചത്",
  },
  pa: {
    presetToday: "ਅੱਜ",
    presetThisWeek: "ਇਸ ਹਫ਼ਤੇ",
    presetThisMonth: "ਇਸ ਮਹੀਨੇ",
    presetThisYear: "ਇਸ ਸਾਲ",
    presetCustom: "ਕਸਟਮ",
    startDate: "ਸ਼ੁਰੂਆਤੀ ਮਿਤੀ",
    endDate: "ਅੰਤਿਮ ਮਿਤੀ",
    incomeCardTitle: "ਇਸ ਮਹੀਨੇ ਦੀ ਆਮਦਨ / ਤਨਖਾਹ",
    incomeStat: "ਆਮਦਨ",
    expenseStat: "ਖ਼ਰਚ",
    savingsStat: "ਬੱਚਤ",
    spentPctSuffix: "% ਖ਼ਰਚ ਹੋਇਆ",
    savedPctSuffix: "% ਬੱਚਤ",
    incomeSourcePlaceholder: "ਨੋਟ / ਸਰੋਤ (ਜਿਵੇਂ ਤਨਖਾਹ, ਕਿਰਾਇਆ)",
    enterAmountPlaceholder: "₹ ਰਕਮ ਦਰਜ ਕਰੋ",
    addIncomeBtn: "+ ਆਮਦਨ ਸ਼ਾਮਲ ਕਰੋ",
    incomeLabel: "ਆਮਦਨ / ਤਨਖਾਹ",
    initialBalance: "ਸ਼ੁਰੂਆਤੀ ਬਕਾਇਆ",
    grouped: "ਸਮੂਹਬੱਧ",
    delete: "ਹਟਾਓ",
    showLess: "ਘੱਟ ਦਿਖਾਓ",
    viewAll: "ਹੋਰ (ਸਭ ਦੇਖੋ)",
    confirmDeleteAllIncome: 'ਕੀ ਤੁਸੀਂ ਸੱਚਮੁੱਚ "{source}" ਦੀਆਂ ਸਾਰੀਆਂ ({count}) ਐਂਟਰੀਆਂ ਮਿਟਾਉਣਾ ਚਾਹੁੰਦੇ ਹੋ?',
    addExpenseTitle: "ਨਵਾਂ ਖ਼ਰਚ ਸ਼ਾਮਲ ਕਰੋ",
    categoryInputPlaceholder: "ਸ਼੍ਰੇਣੀ ਲਿਖੋ ਜਾਂ ਚੁਣੋ",
    amountPlaceholder: "₹ ਰਕਮ",
    addExpenseBtn: "+ ਖ਼ਰਚ ਸ਼ਾਮਲ ਕਰੋ",
    expenseListTitle: "ਚੁਣੀਆਂ ਗਈਆਂ ਮਿਤੀਆਂ ਦੇ ਖ਼ਰਚੇ",
    noExpensesYet: "ਅਜੇ ਕੋਈ ਖ਼ਰਚ ਸ਼ਾਮਲ ਨਹੀਂ ਕੀਤਾ ਗਿਆ।",
    confirmDeleteAllExpense: 'ਕੀ ਤੁਸੀਂ ਸੱਚਮੁੱਚ "{category}" ਦੀਆਂ ਸਾਰੀਆਂ ({count}) ਐਂਟਰੀਆਂ ਮਿਟਾਉਣਾ ਚਾਹੁੰਦੇ ਹੋ?',
    budgetOverMsg: "{category} ਦਾ ਬਜਟ ਪਾਰ ਹੋ ਗਿਆ! ({spent} / {limit})",
    budgetNearMsg: "{category} ਦੇ ਬਜਟ ਦਾ 80% ਪੂਰਾ ਹੋ ਗਿਆ ਹੈ।",
    fixedExpenseTitle: "🔁 ਪੱਕੇ ਮਹੀਨਾਵਾਰ ਖ਼ਰਚੇ",
    fixedExpenseSub: "ਦੁਕਾਨ ਦਾ ਕਿਰਾਇਆ, ਬਿਜਲੀ ਬਿੱਲ ਆਦਿ ਪੱਕੇ ਖ਼ਰਚੇ ਇੱਕ ਵਾਰ ਸੈੱਟ ਕਰੋ, ਇਹ ਹਰ ਮਹੀਨੇ ਆਪਣੇ ਆਪ ਜੁੜ ਜਾਣਗੇ",
    fixedNamePlaceholder: "ਨਾਮ (ਜਿਵੇਂ, ਦੁਕਾਨ ਦਾ ਕਿਰਾਇਆ)",
    addFixedBtn: "+ ਪੱਕਾ ਖ਼ਰਚ ਸ਼ਾਮਲ ਕਰੋ",
    remove: "ਹਟਾਓ",
    applyFixedBtn: "ਇਸ ਮਹੀਨੇ ਵਿੱਚ ਸਾਰੇ ਪੱਕੇ ਖ਼ਰਚੇ ਸ਼ਾਮਲ ਕਰੋ",
    chartTitle: "📊 ਖ਼ਰਚ ਚਾਰਟ",
    chartSub: "ਤੁਹਾਡਾ ਖ਼ਰਚ ਅਤੇ ਬੱਚਤ ਚਾਰਟ ਵਿੱਚ",
    daily: "ਰੋਜ਼ਾਨਾ",
    weekly: "ਹਫ਼ਤਾਵਾਰੀ",
    monthly: "ਮਹੀਨਾਵਾਰ",
    yearly: "ਸਾਲਾਨਾ",
    noChartData: "ਚੁਣੇ ਗਏ ਫਿਲਟਰ ਲਈ ਕੋਈ ਡਾਟਾ ਨਹੀਂ",
    legendExpense: "ਖ਼ਰਚ",
    legendSavings: "ਬੱਚਤ",
    tooltipExpense: "ਖ਼ਰਚ",
    tooltipSavings: "ਬੱਚਤ",
    donutTitle: "ਪੈਸਾ ਕਿੱਥੇ ਜਾ ਰਿਹਾ ਹੈ?",
    totalExpense: "ਕੁੱਲ ਖ਼ਰਚ",
    aiTitle: "✨ AI ਸੁਝਾਅ",
    aiSubtitle: "ਤੁਸੀਂ ਕਿੱਥੇ ਜ਼ਿਆਦਾ ਖ਼ਰਚ ਕਰ ਰਹੇ ਹੋ, ਕਿੱਥੇ ਘਟਾ ਸਕਦੇ ਹੋ",
    aiMore: "📈 ਇੱਥੇ ਸਭ ਤੋਂ ਵੱਧ ਖ਼ਰਚ",
    aiLess: "📉 ਇੱਥੇ ਘਟਾ ਕੇ ਬੱਚਤ ਕਰ ਸਕਦੇ ਹੋ",
    aiShareLine: "ਕੁੱਲ ਖ਼ਰਚ ਦਾ {expensePct}% · ਆਮਦਨ ਦਾ {incomePct}%",
    aiCanSaveBadge: "~{amount} ਬਚਾਏ ਜਾ ਸਕਦੇ ਹਨ",
    aiAdvicePrefix: "ਹੁਣ ਆਮਦਨ ਦਾ",
    aiAdviceMid: "ਜਾ ਰਿਹਾ ਹੈ, ਆਦਰਸ਼ ਸੀਮਾ ~",
    aiAdviceSuffix: " ਤੱਕ ਹੈ। ਇਸ ਸ਼੍ਰੇਣੀ 'ਤੇ ਨਜ਼ਰ ਰੱਖੋ।",
    goalTitle: "ਬੱਚਤ ਟੀਚਾ",
    goalPlaceholder: "ਇਸ ਮਹੀਨੇ ਕਿੰਨੀ ਬੱਚਤ ਕਰਨੀ ਹੈ",
    setGoalBtn: "ਟੀਚਾ ਸੈੱਟ ਕਰੋ",
    savedSoFar: "ਹੁਣ ਤੱਕ ਬੱਚਤ:",
    goalLabel: "ਟੀਚਾ:",
    goalAchieved: "🎉 ਵਧਾਈਆਂ! ਟੀਚਾ ਪੂਰਾ ਹੋ ਗਿਆ",
    monthlyComp: "ਮਹੀਨਾਵਾਰ ਤੁਲਨਾ",
    savingStreakLabel: "ਬੱਚਤ ਸਟ੍ਰੀਕ (ਮਹੀਨੇ)",
    diffLastMonthLabel: "ਪਿਛਲੇ ਮਹੀਨੇ ਨਾਲੋਂ ਫ਼ਰਕ",
    lastMonthExpenseLabel: "ਪਿਛਲੇ ਮਹੀਨੇ ਦਾ ਖ਼ਰਚ",
    spentLessMsg: "✅ ਇਸ ਮਹੀਨੇ ਤੁਸੀਂ ਪਿਛਲੇ ਮਹੀਨੇ ਨਾਲੋਂ {amount} ਘੱਟ ਖ਼ਰਚ ਕੀਤਾ — ਵਧੀਆ!",
    spentMoreMsg: "⚠️ ਇਸ ਮਹੀਨੇ ਤੁਸੀਂ ਪਿਛਲੇ ਮਹੀਨੇ ਨਾਲੋਂ {amount} ਵੱਧ ਖ਼ਰਚ ਕੀਤਾ।",
    budgetTitle: "🔔 ਬਜਟ ਅਲਰਟ",
    budgetSub: "ਸ਼੍ਰੇਣੀ ਲਈ ਬਜਟ ਸੈੱਟ ਕਰੋ, 80% 'ਤੇ ਚੇਤਾਵਨੀ ਪਾਓ",
    categoryPlaceholder: "ਸ਼੍ਰੇਣੀ",
    budgetPlaceholder: "₹ ਬਜਟ",
    setBudgetBtn: "ਬਜਟ ਸੈੱਟ ਕਰੋ",
    yearlyProjTitle: "ਸਾਲਾਨਾ ਅਨੁਮਾਨ",
    yearlyProjSub: "ਇਸ ਦਰ ਨਾਲ ਤੁਸੀਂ ਇੱਕ ਸਾਲ ਵਿੱਚ ਇੰਨੀ ਬੱਚਤ ਕਰ ਸਕਦੇ ਹੋ",
    yearlyProjTip: "{amount} — ਇੰਨੇ ਵਿੱਚ ਤੁਸੀਂ ਨਵਾਂ ਨਿਵੇਸ਼ ਜਾਂ ਵੱਡਾ ਬੱਚਤ ਟੀਚਾ ਪੂਰਾ ਕਰ ਸਕਦੇ ਹੋ!",
    achievementsTitle: "ਪ੍ਰਾਪਤੀਆਂ",
    achFirst: "ਪਹਿਲੀ ਐਂਟਰੀ",
    achFive: "5 ਐਂਟਰੀਆਂ",
    achCats: "3+ ਸ਼੍ਰੇਣੀਆਂ",
    achStreak: "ਬੱਚਤ ਸਟ੍ਰੀਕ",
    achGoal: "ਟੀਚਾ ਪੂਰਾ",
    achSmart: "ਸਮਾਰਟ ਸੇਵਰ",
    heatmapTitle: "📅 ਦਿਨ ਮੁਤਾਬਕ ਖ਼ਰਚ",
    low: "ਘੱਟ",
    high: "ਵੱਧ",
    expensesForDate: "{date} ਦੇ ਖ਼ਰਚੇ:",
    noExpenseOnDate: "ਇਸ ਮਿਤੀ ਨੂੰ ਕੋਈ ਖ਼ਰਚ ਨਹੀਂ।",
    reportTitle: "📄 ਰਿਪੋਰਟ ਡਾਊਨਲੋਡ ਜਾਂ ਸਾਂਝੀ ਕਰੋ",
    reportSub: "ਪੂਰੇ ਮਹੀਨੇ ਦਾ ਹਿਸਾਬ PDF/Excel ਜਾਂ WhatsApp 'ਤੇ",
    excel: "ਐਕਸਲ",
    pdf: "PDF",
    share: "ਸਾਂਝਾ ਕਰੋ",
    pdfTitle: "ਨਿੱਜੀ ਖ਼ਰਚੇ",
    pdfClose: "⬅ ਵਾਪਸ ਜਾਓ / ਬੰਦ ਕਰੋ",
    pdfCategory: "ਸ਼੍ਰੇਣੀ",
    pdfAmount: "ਰਕਮ",
    pdfDate: "ਮਿਤੀ",
    pdfFooter: "ਮੁਫ਼ਤ ਬਣਾਇਆ ਗਿਆ",
    waTitle: "ਖ਼ਰਚ ਟਰੈਕਰ",
    waAchieved: "ਪੂਰਾ ਹੋਇਆ",
    waSentVia: "Billgst ਖ਼ਰਚ ਟਰੈਕਰ ਰਾਹੀਂ ਭੇਜਿਆ ਗਿਆ",
  },
};


/**
 * KharchaTrackerAdvanced
 * -----------------------
 * Full "advanced" Billgst Kharcha Tracker: fixed monthly expenses, donut
 * breakdown, AI-style spending suggestions, savings goal with streak,
 * month-over-month comparison + bar chart, WhatsApp share, per-category
 * budget alerts, yearly projection, achievement badges, a day-wise
 * expense heatmap, and PDF/Excel export.
 *
 * IMPORTANT: This version uses 100% inline styles (no Tailwind classes).
 * If your app's Tailwind build doesn't scan this file, the earlier
 * version rendered unstyled (white background, invisible text). Inline
 * styles always work regardless of your CSS setup, so this is the safe
 * drop-in version.
 *
 * INTEGRATION
 * - npm install xlsx
 * - No localStorage is used. Pass `initialData` to hydrate from your
 *   backend and `onChange` to receive the full state on every update so
 *   you can persist it via your own API.
 */

const PALETTE = ["#f97316", "#ec4899", "#22d3ee", "#4ade80", "#a78bfa", "#eab308", "#f43f5e", "#38bdf8", "#fb923c", "#2dd4bf"];
const IDEAL_PCT_OF_INCOME: Record<string, number> = { default: 15, sip: 15, loan: 20, "home expense": 20, rent: 25, "electricity & water": 8 };

function colorFor(category: string, known: string[]) {
  const idx = known.indexOf(category);
  return PALETTE[idx % PALETTE.length];
}
function formatINR(n: number | string) {
  return "₹" + Math.round(Number(n) || 0).toLocaleString("en-IN");
}
function monthKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}
function monthLabel(key: string) {
  const [y, m] = key.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("en-IN", { month: "short", year: "2-digit" });
}
function daysInMonth(key: string) {
  const [y, m] = key.split("-").map(Number);
  return new Date(y, m, 0).getDate();
}
function idealPctFor(category: string) {
  return IDEAL_PCT_OF_INCOME[category.toLowerCase()] ?? IDEAL_PCT_OF_INCOME.default;
}
function uid() {
  return crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random());
}

// ---- design tokens (all colors live here — edit these to reskin the whole thing) ----
const T = {
  bg: "#0b1224",
  card: "#111a30",
  cardBorder: "rgba(255,255,255,0.06)",
  fieldBg: "#0f1730",
  fieldBorder: "rgba(255,255,255,0.12)",
  text: "#f5f6fa",
  textDim: "rgba(245,246,250,0.55)",
  textFaint: "rgba(245,246,250,0.35)",
  amber: "#f5b301",
  amberSoft: "rgba(245,179,1,0.15)",
  emerald: "#34d399",
  emeraldSoft: "rgba(52,211,153,0.15)",
  rose: "#fb7185",
  roseSoft: "rgba(251,113,133,0.15)",
  gradFrom: "#6366f1",
  gradTo: "#a855f7",
};

// ---- reusable inline style objects ----
const S: Record<string, React.CSSProperties> = {
  page: { background: T.bg, color: T.text, padding: 16, display: "flex", flexDirection: "column", gap: 20, borderRadius: 16, fontFamily: "inherit", boxSizing: "border-box" },
  card: { background: T.card, border: `1px solid ${T.cardBorder}`, borderRadius: 18, padding: 20 },
  cardTitle: { fontSize: 14, fontWeight: 600, margin: 0, color: T.text },
  cardSubtitle: { fontSize: 12, color: T.textDim, margin: "4px 0 16px 0", lineHeight: 1.4 },
  input: {
    width: "100%",
    boxSizing: "border-box",
    background: T.fieldBg,
    border: `1px solid ${T.fieldBorder}`,
    borderRadius: 12,
    padding: "12px 16px",
    fontSize: 14,
    color: T.text,
    outline: "none",
    colorScheme: "dark",
  },
  row: { display: "flex", gap: 12 },
  col: { display: "flex", flexDirection: "column", gap: 12 },
  goldBtn: { background: T.amber, color: "#171100", fontWeight: 700, border: "none", borderRadius: 12, padding: "0 24px", cursor: "pointer", fontSize: 14 },
  gradientBtn: {
    width: "100%",
    background: `linear-gradient(90deg, ${T.gradFrom}, ${T.gradTo})`,
    color: "#fff",
    fontWeight: 700,
    border: "none",
    borderRadius: 12,
    padding: "13px 0",
    cursor: "pointer",
    fontSize: 14,
    textAlign: "center",
  },
  outlineBtn: { width: "100%", background: "#1a2340", border: `1px solid ${T.fieldBorder}`, color: T.text, borderRadius: 12, padding: "11px 0", fontSize: 13, fontWeight: 500, cursor: "pointer" },
  smallDelete: { color: T.rose, fontSize: 12, background: "none", border: "none", cursor: "pointer", padding: 0 },
};

export default function KharchaTrackerAdvanced({ initialData = {} as any, onChange = (d: any) => { }, whatsappNumber = "" }) {
  const lang = useStore((state: any) => state.settings?.language || 'en');
  const L = LOCAL_I18N[lang] || LOCAL_I18N.en;
  const TApp: any = (translations as any)[lang] || (translations as any).en || {};
  const presetLabels: Record<string, string> = {
    Today: L.presetToday,
    "This Week": L.presetThisWeek,
    "This Month": L.presetThisMonth,
    "This Year": L.presetThisYear,
    Custom: L.presetCustom,
  };
  const thisMonth = monthKey();

  const todayDate = new Date();
  const today = new Date();
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const startOfLastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
  const endOfLastMonth = new Date(today.getFullYear(), today.getMonth(), 0);

  const [startDate, setStartDate] = useState(startOfMonth.toISOString().slice(0, 10));
  const [endDate, setEndDate] = useState(today.toISOString().slice(0, 10));
  const [showCustomDate, setShowCustomDate] = useState(false);
  const [activePreset, setActivePreset] = useState("This Month");

  const handlePresetDate = (preset: string) => {
    setActivePreset(preset);
    const t = new Date();
    if (preset === 'Today') {
      setShowCustomDate(false);
      const d = t.toISOString().slice(0, 10);
      setStartDate(d); setEndDate(d);
    } else if (preset === 'This Week') {
      setShowCustomDate(false);
      const first = t.getDate() - t.getDay();
      const firstDay = new Date(t.setDate(first));
      const lastDay = new Date(t.setDate(first + 6));
      setStartDate(firstDay.toISOString().slice(0, 10));
      setEndDate(lastDay.toISOString().slice(0, 10));
    } else if (preset === 'This Month') {
      setShowCustomDate(false);
      setStartDate(new Date(t.getFullYear(), t.getMonth(), 1).toISOString().slice(0, 10));
      setEndDate(new Date(t.getFullYear(), t.getMonth() + 1, 0).toISOString().slice(0, 10));
    } else if (preset === 'This Year') {
      setShowCustomDate(false);
      setStartDate(new Date(t.getFullYear(), 0, 1).toISOString().slice(0, 10));
      setEndDate(new Date(t.getFullYear(), 11, 31).toISOString().slice(0, 10));
    } else if (preset === 'Custom') {
      setShowCustomDate(true);
    }
  };


  const [chartFilter, setChartFilter] = useState<'daily' | 'weekly' | 'monthly' | 'yearly'>('daily');

  const [showAllIncomes, setShowAllIncomes] = useState(false);
  const [showAllExpenses, setShowAllExpenses] = useState(false);

  const [incomes, setIncomes] = useState<any[]>(
    initialData.incomes ?? (initialData.income && initialData.income > 0 ? [{ id: uid(), source: L.initialBalance, amount: initialData.income, date: todayDate.toISOString().slice(0, 10) }] : [])
  );
  const filteredIncomes = useMemo(() => incomes.filter((i: any) => {
    if (!i.date) return true;
    return i.date >= startDate && i.date <= endDate;
  }), [incomes, startDate, endDate]);

  const [incomeSource, setIncomeSource] = useState("");
  const [incomeDate, setIncomeDate] = useState(new Date().toISOString().slice(0, 10));
  const income = filteredIncomes.reduce((s, i) => s + Number(i.amount || 0), 0);
  const [incomeInput, setIncomeInput] = useState("");
  const [expenses, setExpenses] = useState<any[]>(initialData.expenses ?? []);
  const filteredExpenses = useMemo(() => expenses.filter((e: any) => {
    if (!e.date) return true;
    return e.date >= startDate && e.date <= endDate;
  }), [expenses, startDate, endDate]);
  const [fixedExpenses, setFixedExpenses] = useState<any[]>(initialData.fixedExpenses ?? []);
  const [budgets, setBudgets] = useState<Record<string, number>>(initialData.budgets ?? {});
  const [savingGoal, setSavingGoal] = useState(initialData.savingGoal ?? 0);
  const [savingGoalInput, setSavingGoalInput] = useState("");
  const [monthlyHistory, setMonthlyHistory] = useState<any[]>(initialData.monthlyHistory ?? []);
  const [selectedHeatmapDate, setSelectedHeatmapDate] = useState<string | null>(null);
  const [lastMonthExpense, setLastMonthExpense] = useState(initialData.lastMonthExpense ?? 0);

  const [newCategory, setNewCategory] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [newDate, setNewDate] = useState(new Date().toISOString().slice(0, 10));
  const [fixedName, setFixedName] = useState("");
  const [fixedAmount, setFixedAmount] = useState("");
  const [budgetCategory, setBudgetCategory] = useState("");
  const [budgetAmount, setBudgetAmount] = useState("");
  const [budgetWarning, setBudgetWarning] = useState<any>(null);

  const totalSpent = useMemo(() => filteredExpenses.reduce((s, e) => s + Number(e.amount || 0), 0), [filteredExpenses]);
  const saved = Math.max(income - totalSpent, 0);
  const spentPct = income > 0 ? Math.min(Math.round((totalSpent / income) * 100), 100) : 0;

  const categories = useMemo(() => {
    const set = new Set([...Object.keys(budgets), ...filteredExpenses.map((e) => e.category)]);
    return Array.from(set);
  }, [budgets, filteredExpenses]);

  const categoryTotals = useMemo(() => {
    const map: Record<string, number> = {};
    filteredExpenses.forEach((e) => (map[e.category] = (map[e.category] || 0) + Number(e.amount || 0)));
    return map;
  }, [filteredExpenses]);

  const sortedCategories = useMemo(() => Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]), [categoryTotals]);

  const groupedIncomes = useMemo(() => {
    const map: Record<string, any> = {};
    [...filteredIncomes].reverse().forEach(i => {
      const key = i.source.trim().toLowerCase();
      if (map[key]) {
        map[key].amount += Number(i.amount);
        map[key].count++;
      } else {
        map[key] = { ...i, count: 1 };
      }
    });
    return Object.values(map);
  }, [filteredIncomes]);
  const displayedIncomes = showAllIncomes ? [...filteredIncomes].reverse() : groupedIncomes.slice(0, 3);

  const groupedExpenses = useMemo(() => {
    const map: Record<string, any> = {};
    [...filteredExpenses].reverse().forEach(e => {
      const key = e.category.trim().toLowerCase();
      if (map[key]) {
        map[key].amount += Number(e.amount);
        map[key].count++;
      } else {
        map[key] = { ...e, count: 1 };
      }
    });
    return Object.values(map);
  }, [filteredExpenses]);
  const displayedExpenses = showAllExpenses ? [...filteredExpenses].reverse() : groupedExpenses.slice(0, 3);

  const savingGoalPct = savingGoal > 0 ? Math.min(Math.round((saved / savingGoal) * 100), 100) : 0;
  const diffFromLastMonth = lastMonthExpense > 0 ? lastMonthExpense - totalSpent : null;

  const savingStreak = useMemo(() => {
    const months = [...monthlyHistory, { month: thisMonth, saved }];
    let streak = 0;
    for (let i = months.length - 1; i >= 0; i--) {
      if (months[i].saved > 0) streak++;
      else break;
    }
    return streak;
  }, [monthlyHistory, thisMonth, saved]);

  const yearlyProjection = saved * 12;

  const dayWise = useMemo(() => {
    const totalDays = daysInMonth(thisMonth);
    const map = Array.from({ length: totalDays }, (_, i) => ({ day: i + 1, total: 0 }));
    filteredExpenses.forEach((e) => {
      if (e.date && e.date.slice(0, 7) === thisMonth) {
        const day = Number(e.date.slice(8, 10));
        if (map[day - 1]) map[day - 1].total += Number(e.amount || 0);
      }
    });
    return map;
  }, [filteredExpenses, thisMonth]);
  const maxDay = Math.max(...dayWise.map((d) => d.total), 1);

  const candleChartData = useMemo(() => {
    const map: Record<string, { label: string; spent: number; income: number }> = {};
    const getKey = (dateStr: string) => {
      if (!dateStr) return null;
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return null;
      if (chartFilter === 'daily') return { key: dateStr, label: d.toLocaleDateString("en-IN", { day: 'numeric', month: 'short' }) };
      if (chartFilter === 'weekly') {
        const day = d.getDay();
        const diff = d.getDate() - day + (day === 0 ? -6 : 1);
        const startOfWeek = new Date(d.setDate(diff));
        return { key: startOfWeek.toISOString().slice(0, 10), label: startOfWeek.toLocaleDateString("en-IN", { day: 'numeric', month: 'short' }) };
      }
      if (chartFilter === 'monthly') return { key: dateStr.slice(0, 7), label: d.toLocaleDateString("en-IN", { month: "short", year: "2-digit" }) };
      if (chartFilter === 'yearly') return { key: dateStr.slice(0, 4), label: dateStr.slice(0, 4) };
      return null;
    };
    expenses.forEach((e: any) => {
      const res = getKey(e.date);
      if (!res) return;
      if (!map[res.key]) map[res.key] = { label: res.label, spent: 0, income: 0 };
      map[res.key].spent += Number(e.amount || 0);
    });
    incomes.forEach((i: any) => {
      const res = getKey(i.date);
      if (!res) return;
      if (!map[res.key]) map[res.key] = { label: res.label, spent: 0, income: 0 };
      map[res.key].income += Number(i.amount || 0);
    });
    const sorted = Object.entries(map).sort((a, b) => a[0].localeCompare(b[0])).map(([k, v]) => v);
    if (chartFilter === 'daily') return sorted.slice(-14);
    if (chartFilter === 'weekly') return sorted.slice(-12);
    if (chartFilter === 'monthly') return sorted.slice(-12);
    return sorted.slice(-5);
  }, [expenses, incomes, chartFilter]);

  const achievements = useMemo(
    () => [
      { key: "first", label: L.achFirst, icon: "🌱", unlocked: expenses.length >= 1 },
      { key: "five", label: L.achFive, icon: "📊", unlocked: expenses.length >= 5 },
      { key: "cats", label: L.achCats, icon: "📁", unlocked: categories.length >= 3 },
      { key: "streak", label: L.achStreak, icon: "🔥", unlocked: savingStreak >= 2 },
      { key: "goal", label: L.achGoal, icon: "🎯", unlocked: savingGoal > 0 && saved >= savingGoal },
      { key: "smart", label: L.achSmart, icon: "💎", unlocked: income > 0 && saved / income >= 0.3 },
    ],
    [expenses.length, categories.length, savingStreak, savingGoal, saved, income, L]
  );

  useEffect(() => {
    onChange({ income, incomes, expenses, fixedExpenses, budgets, savingGoal, monthlyHistory, lastMonthExpense });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [income, incomes, expenses, fixedExpenses, budgets, savingGoal, monthlyHistory, lastMonthExpense]);

  const handleAddIncome = () => {
    const val = Number(incomeInput);
    if (!val || val <= 0) return;
    setIncomes((prev: any[]) => [...prev, { id: uid(), source: incomeSource.trim() || L.incomeLabel, amount: val, date: incomeDate }]);
    setIncomeInput("");
    setIncomeSource("");
  };
  const handleRemoveIncome = (id: string) => {
    setIncomes((prev: any[]) => prev.filter(i => i.id !== id));
  };
  const handleRemoveGroupedIncome = (item: any) => {
    if (item.count === 1) {
      handleRemoveIncome(item.id);
    } else {
      const msg = L.confirmDeleteAllIncome
        .replace("{source}", item.source)
        .replace("{count}", String(item.count));
      if (window.confirm(msg)) {
        setIncomes((prev) => prev.filter((i) => i.source.trim().toLowerCase() !== item.source.trim().toLowerCase()));
      }
    }
  };

  const checkBudget = (category: string, spentInCategory: number) => {
    const limit = budgets[category];
    if (!limit) return null;
    const pct = (spentInCategory / limit) * 100;
    if (pct >= 100) return { level: "over", category, spentInCategory, limit };
    if (pct >= 80) return { level: "near", category, spentInCategory, limit };
    return null;
  };

  const handleAddExpense = () => {
    const amount = Number(newAmount);
    if (!newCategory.trim() || !amount || amount <= 0) return;
    const entry = { id: uid(), category: newCategory.trim(), amount, date: newDate };
    setExpenses((prev) => [...prev, entry]);
    const newTotal = (categoryTotals[entry.category] || 0) + amount;
    setBudgetWarning(checkBudget(entry.category, newTotal));
    setNewCategory("");
    setNewAmount("");
  };

  const handleDeleteExpense = (id: string) => setExpenses((prev) => prev.filter((e) => e.id !== id));

  const handleDeleteGroupedExpense = (item: any) => {
    if (item.count === 1) {
      handleDeleteExpense(item.id);
    } else {
      const msg = L.confirmDeleteAllExpense
        .replace("{category}", item.category)
        .replace("{count}", String(item.count));
      if (window.confirm(msg)) {
        setExpenses((prev) => prev.filter((e) => e.category.trim().toLowerCase() !== item.category.trim().toLowerCase()));
      }
    }
  };

  const handleAddFixed = () => {
    const amount = Number(fixedAmount);
    if (!fixedName.trim() || !amount || amount <= 0) return;
    setFixedExpenses((prev) => [...prev, { id: uid(), name: fixedName.trim(), amount }]);
    setFixedName("");
    setFixedAmount("");
  };

  const handleApplyFixedToThisMonth = () => {
    if (fixedExpenses.length === 0) return;
    const already = new Set(expenses.filter((e) => e.date.slice(0, 7) === thisMonth).map((e) => e.category));
    const today = new Date().toISOString().slice(0, 10);
    const toAdd = fixedExpenses.filter((f) => !already.has(f.name));
    if (toAdd.length === 0) return;
    setExpenses((prev) => [...prev, ...toAdd.map((f) => ({ id: uid(), category: f.name, amount: f.amount, date: today }))]);
  };

  const handleRemoveFixed = (id: string) => setFixedExpenses((prev) => prev.filter((f) => f.id !== id));

  const handleSetGoal = () => {
    const val = Number(savingGoalInput);
    if (!val || val <= 0) return;
    setSavingGoal(val);
    setSavingGoalInput("");
  };

  const handleSetBudget = () => {
    const val = Number(budgetAmount);
    if (!budgetCategory.trim() || !val || val <= 0) return;
    setBudgets((prev) => ({ ...prev, [budgetCategory.trim()]: val }));
    setBudgetCategory("");
    setBudgetAmount("");
  };

  const handleWhatsAppShare = () => {
    const text =
      `💰 ${L.waTitle} — ${monthLabel(thisMonth)}\n` +
      `${L.incomeStat}: ${formatINR(income)}\n` +
      `${L.expenseStat}: ${formatINR(totalSpent)}\n` +
      `${L.savingsStat}: ${formatINR(saved)}\n` +
      (savingGoal > 0 ? `${L.goalLabel} ${formatINR(savingGoal)} (${savingGoalPct}% ${L.waAchieved})\n` : "") +
      L.waSentVia;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank");
  };

  const exportExcel = useCallback(async () => {
    const XLSX = await import("xlsx");
    const wb = XLSX.utils.book_new();
    const summary = XLSX.utils.aoa_to_sheet([
      [`${L.waTitle}`, monthLabel(thisMonth)],
      [],
      [L.incomeStat, income],
      [L.totalExpense, totalSpent],
      [L.savingsStat, saved],
      [L.goalTitle, savingGoal],
      [L.yearlyProjTitle, yearlyProjection],
    ]);
    XLSX.utils.book_append_sheet(wb, summary, "Summary");
    const rows = [[L.pdfCategory, L.pdfAmount, L.pdfDate]];
    filteredExpenses.forEach((e) => rows.push([e.category, e.amount, e.date]));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rows), "Expenses");
    XLSX.writeFile(wb, `kharcha-tracker-${thisMonth}.xlsx`);
  }, [income, totalSpent, saved, savingGoal, yearlyProjection, filteredExpenses, thisMonth, L]);

  const exportPDF = useCallback(() => {
    const rows = filteredExpenses.map((e) => `<tr><td>${e.category}</td><td>${formatINR(e.amount)}</td><td>${e.date}</td></tr>`).join("");
    const html = `<html><head><title>${L.pdfTitle}</title><style>
      :root { color-scheme: light; }
      html, body { background-color: #ffffff !important; color: #000000 !important; font-family: Arial, sans-serif; padding: 24px; margin: 0; }
      .summary { margin-bottom: 24px; padding-bottom: 12px; border-bottom: 1px solid #eee; }
      .summary span { display: inline-block; margin-right: 24px; font-size: 14px; }
      table { width: 100%; border-collapse: collapse; }
      th, td { border: 1px solid #ccc; padding: 12px 8px; font-size: 13px; text-align: left; color: #000000 !important; background-color: #ffffff !important; }
      th { background-color: #f2f2f2 !important; font-weight: bold; }
      .back-btn { background: #4f46e5; color: white; border: none; padding: 10px 20px; border-radius: 8px; font-size: 16px; cursor: pointer; margin-bottom: 20px; font-weight: bold; }
      @media print { .no-print { display: none !important; } }
    </style></head><body>
      <div class="no-print">
        <button class="back-btn" onclick="window.close()">${L.pdfClose}</button>
      </div>
      <h1 style="color: #000000 !important;">${L.pdfTitle}</h1>
      <div class="summary">
        <span><b>${L.incomeStat}:</b> ${formatINR(income)}</span>
        <span><b>${L.expenseStat}:</b> ${formatINR(totalSpent)}</span>
        <span><b>${L.savingsStat}:</b> ${formatINR(saved)}</span>
      </div>
      <table><thead><tr><th>${L.pdfCategory}</th><th>${L.pdfAmount}</th><th>${L.pdfDate}</th></tr></thead>
      <tbody>${rows}</tbody></table>
      <div style="position: fixed; bottom: 10px; left: 0; width: 100%; text-align: center; color: #666; font-size: 12px; display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 40px;">
        <img src="${LOGO_B64}" alt="BillGST Logo" style="height: 16px; width: 16px; object-fit: contain;" />
        <span>${L.pdfFooter} <b>BillGST.in</b></span>
      </div>
      </body></html>`;
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(html);
    win.document.close();
    win.focus();
    win.onafterprint = () => win.close();
    win.print();
  }, [filteredExpenses, income, totalSpent, saved, L]);

  return (
    <div style={S.page}>
      {/* Date Filter */}
      <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8, marginBottom: 8, scrollbarWidth: 'none' }}>
        {['Today', 'This Week', 'This Month', 'This Year', 'Custom'].map(period => (
          <button
            key={period}
            onClick={() => handlePresetDate(period)}
            style={{
              padding: "6px 12px",
              borderRadius: 20,
              border: "none",
              background: showCustomDate && period === 'Custom' || !showCustomDate && period === activePreset ? T.gradFrom : T.fieldBg,
              color: "#fff",
              fontSize: 12,
              whiteSpace: "nowrap",
              cursor: "pointer",
              transition: "0.2s"
            }}
          >{presetLabels[period] || period}</button>
        ))}
      </div>
      {showCustomDate && (
        <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
            <label style={{ fontSize: 11, color: T.textDim }}>{L.startDate}</label>
            <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} style={S.input} />
          </div>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
            <label style={{ fontSize: 11, color: T.textDim }}>{L.endDate}</label>
            <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} style={S.input} />
          </div>
        </div>
      )}

      {/* Income */}
      <Card title={L.incomeCardTitle}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "clamp(4px, 2vw, 16px)", marginBottom: 16, textAlign: "center" }}>
          <Stat label={L.incomeStat} value={formatINR(income)} color={T.amber} />
          <Stat label={L.expenseStat} value={formatINR(totalSpent)} color={T.rose} />
          <Stat label={L.savingsStat} value={formatINR(saved)} color={T.emerald} />
        </div>
        <div style={{ marginBottom: 24 }}>
          <SegmentedBar segments={sortedCategories.map(([cat, val]) => ({ value: val as number, color: colorFor(cat, categories) }))} total={income || totalSpent || 1} />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: T.textDim, marginTop: 4 }}>
            <span>{spentPct}{L.spentPctSuffix}</span>
            <span>{100 - spentPct}{L.savedPctSuffix}</span>
          </div>
        </div>

        <div style={S.col}>
          <input value={incomeSource} onChange={(e) => setIncomeSource(e.target.value)} placeholder={L.incomeSourcePlaceholder} style={S.input} />
          <div style={S.row}>
            <input type="number" value={incomeInput} onChange={(e) => setIncomeInput(e.target.value)} placeholder={L.enterAmountPlaceholder} style={{ ...S.input, flex: 1 }} />
            <input type="date" value={incomeDate} onChange={(e) => setIncomeDate(e.target.value)} style={{ ...S.input, flex: 1 }} />
          </div>
          <button onClick={handleAddIncome} style={S.gradientBtn}>{L.addIncomeBtn}</button>
        </div>

        {incomes.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 16, borderTop: `1px solid ${T.cardBorder}`, paddingTop: 16 }}>
            {displayedIncomes.map((i: any) => (
              <div key={i.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: T.fieldBg, borderRadius: 12, padding: "10px 16px", fontSize: 14 }}>
                <div>
                  <p style={{ margin: 0, fontWeight: 500 }}>{i.source} {i.count > 1 && !showAllIncomes ? `(${i.count})` : ""}</p>
                  <p style={{ margin: 0, fontSize: 12, color: T.textFaint }}>{showAllIncomes ? i.date : L.grouped}</p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ color: T.emerald }}>+{formatINR(i.amount)}</span>
                  <button onClick={() => showAllIncomes ? handleRemoveIncome(i.id) : handleRemoveGroupedIncome(i)} style={S.smallDelete}>{TApp.delete || L.delete}</button>
                </div>
              </div>
            ))}
            {(groupedIncomes.length > 3 || showAllIncomes || incomes.length !== groupedIncomes.length) && (
              <button onClick={() => setShowAllIncomes(!showAllIncomes)} style={{ ...S.outlineBtn, marginTop: 8 }}>
                {showAllIncomes ? L.showLess : L.viewAll}
              </button>
            )}
          </div>
        )}
      </Card>

      {/* Add expense */}
      <Card title={L.addExpenseTitle}>
        <div style={S.col}>
          <input value={newCategory} onChange={(e) => setNewCategory(e.target.value)} placeholder={L.categoryInputPlaceholder} style={S.input} />
          <div style={S.row}>
            <input type="number" value={newAmount} onChange={(e) => setNewAmount(e.target.value)} placeholder={L.amountPlaceholder} style={{ ...S.input, flex: 1 }} />
            <input type="date" value={newDate} onChange={(e) => setNewDate(e.target.value)} style={{ ...S.input, flex: 1 }} />
          </div>
          <button onClick={handleAddExpense} style={S.gradientBtn}>{L.addExpenseBtn}</button>
        </div>
      </Card>

      <Card title={L.expenseListTitle}>
        {filteredExpenses.length === 0 ? (
          <p style={{ fontSize: 14, color: T.textDim, margin: 0 }}>{L.noExpensesYet}</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {displayedExpenses.map((e: any) => (
              <div key={e.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: T.fieldBg, borderRadius: 12, padding: "10px 16px", fontSize: 14 }}>
                <div>
                  <p style={{ margin: 0, fontWeight: 500 }}>{e.category} {e.count > 1 && !showAllExpenses ? `(${e.count})` : ""}</p>
                  <p style={{ margin: 0, fontSize: 12, color: T.textFaint }}>{showAllExpenses ? e.date : L.grouped}</p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span>{formatINR(e.amount)}</span>
                  <button onClick={() => showAllExpenses ? handleDeleteExpense(e.id) : handleDeleteGroupedExpense(e)} style={S.smallDelete}>{TApp.delete || L.delete}</button>
                </div>
              </div>
            ))}
            {(groupedExpenses.length > 3 || showAllExpenses || filteredExpenses.length !== groupedExpenses.length) && (
              <button onClick={() => setShowAllExpenses(!showAllExpenses)} style={{ ...S.outlineBtn, marginTop: 8 }}>
                {showAllExpenses ? L.showLess : L.viewAll}
              </button>
            )}
          </div>
        )}
      </Card>

      {budgetWarning && (
        <div style={{ borderRadius: 12, padding: "12px 16px", fontSize: 13, background: budgetWarning.level === "over" ? T.roseSoft : T.amberSoft, color: budgetWarning.level === "over" ? T.rose : T.amber, border: `1px solid ${budgetWarning.level === "over" ? "rgba(251,113,133,0.3)" : "rgba(245,179,1,0.3)"}` }}>
          {budgetWarning.level === "over"
            ? L.budgetOverMsg
                .replace("{category}", budgetWarning.category)
                .replace("{spent}", formatINR(budgetWarning.spentInCategory))
                .replace("{limit}", formatINR(budgetWarning.limit))
            : L.budgetNearMsg.replace("{category}", budgetWarning.category)}
        </div>
      )}

      {/* Fixed expenses */}
      <Card title={L.fixedExpenseTitle} subtitle={L.fixedExpenseSub}>
        <div style={S.col}>
          <input value={fixedName} onChange={(e) => setFixedName(e.target.value)} placeholder={L.fixedNamePlaceholder} style={S.input} />
          <input type="number" value={fixedAmount} onChange={(e) => setFixedAmount(e.target.value)} placeholder={L.amountPlaceholder} style={S.input} />
          <button onClick={handleAddFixed} style={S.gradientBtn}>{L.addFixedBtn}</button>
          {fixedExpenses.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingTop: 8 }}>
              {fixedExpenses.map((f) => (
                <div key={f.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: T.fieldBg, borderRadius: 12, padding: "10px 16px", fontSize: 14 }}>
                  <span>{f.name} — {formatINR(f.amount)}</span>
                  <button onClick={() => handleRemoveFixed(f.id)} style={S.smallDelete}>{L.remove}</button>
                </div>
              ))}
              <button onClick={handleApplyFixedToThisMonth} style={S.outlineBtn}>{L.applyFixedBtn}</button>
            </div>
          )}
        </div>
      </Card>

      {/* Spending trend chart */}
      <Card title={L.chartTitle} subtitle={L.chartSub}>
        {/* Filter Toggle */}
        <div style={{ display: "flex", gap: 8, marginBottom: 16, background: "rgba(255,255,255,0.05)", padding: 4, borderRadius: 12 }}>
          {['daily', 'weekly', 'monthly', 'yearly'].map((f) => (
            <button
              key={f}
              onClick={() => setChartFilter(f as any)}
              style={{
                flex: 1,
                padding: "8px 0",
                background: chartFilter === f ? "linear-gradient(135deg, #6d3ff2, #9b4dff)" : "transparent",
                color: chartFilter === f ? "#fff" : T.textDim,
                border: "none",
                borderRadius: 8,
                fontSize: 12,
                fontWeight: chartFilter === f ? 600 : 400,
                cursor: "pointer",
                textTransform: "capitalize",
                transition: "all 0.2s"
              }}
            >
              {TApp[f] || L[f]}
            </button>
          ))}
        </div>
        <CandleChart data={candleChartData} noDataText={L.noChartData} expenseLabel={L.tooltipExpense} savingsLabel={L.tooltipSavings} />
        <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 16, fontSize: 13, color: T.textDim }}>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 12, height: 12, borderRadius: 3, background: "#fb7185" }} /> {L.legendExpense}</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 12, height: 12, borderRadius: 3, background: "#34d399" }} /> {L.legendSavings}</span>
        </div>
      </Card>

      {/* Donut breakdown */}
      {sortedCategories.length > 0 && (
        <Card title={L.donutTitle}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Donut segments={sortedCategories.map(([cat, val]) => ({ value: val as number, color: colorFor(cat, categories) }))} total={totalSpent} centerLabel={formatINR(totalSpent)} centerSub={L.totalExpense} />
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px 16px", marginTop: 20, fontSize: 13 }}>
              {sortedCategories.map(([cat, val]) => (
                <span key={cat} style={{ display: "flex", alignItems: "center", gap: 6, color: T.textDim }}>
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background: colorFor(cat, categories) }} />
                  {cat} · {Math.round(((val as number) / totalSpent) * 100)}%
                </span>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 20 }}>
            {sortedCategories.map(([cat, val]) => (
              <div key={cat}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                  <span>{cat}</span>
                  <span>{formatINR(val as number)} <span style={{ color: T.textFaint }}>{Math.round(((val as number) / totalSpent) * 100)}%</span></span>
                </div>
                <ProgressBar pct={Math.round(((val as number) / totalSpent) * 100)} color={colorFor(cat, categories)} />
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* AI Suggestions */}
      {sortedCategories.length > 0 && income > 0 && (
        <Card title={L.aiTitle} subtitle={L.aiSubtitle}>
          <p style={{ fontSize: 11, letterSpacing: 0.5, textTransform: "uppercase", color: T.textFaint, marginBottom: 12 }}>{L.aiMore}</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {sortedCategories.slice(0, 3).map(([cat, val], idx) => {
              const pctOfIncome = Math.round(((val as number) / income) * 100);
              const pctOfExpense = Math.round(((val as number) / totalSpent) * 100);
              return (
                <div key={cat} style={{ display: "flex", alignItems: "flex-start", gap: 12, background: T.fieldBg, borderRadius: 12, padding: "12px 16px" }}>
                  <span style={{ width: 24, height: 24, minWidth: 24, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", background: T.amber, color: "#171100", fontSize: 12, fontWeight: 700 }}>{idx + 1}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontSize: 14, fontWeight: 500 }}>{cat}</p>
                    <p style={{ margin: "2px 0 0 0", fontSize: 12, color: T.textDim }}>
                      {L.aiShareLine.replace("{expensePct}", String(pctOfExpense)).replace("{incomePct}", String(pctOfIncome))}
                    </p>
                  </div>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{formatINR(val as number)}</span>
                </div>
              );
            })}
          </div>
          <p style={{ fontSize: 11, letterSpacing: 0.5, textTransform: "uppercase", color: T.textFaint, margin: "20px 0 12px 0" }}>{L.aiLess}</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {sortedCategories.slice(0, 3).map(([cat, val]) => {
              const idealPct = idealPctFor(cat);
              const currentPct = Math.round(((val as number) / income) * 100);
              const canSave = Math.max(((currentPct - idealPct) / 100) * income, 0);
              return (
                <div key={cat} style={{ background: T.fieldBg, borderRadius: 12, padding: "12px 16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 14, fontWeight: 500 }}>{cat}</span>
                    {canSave > 0 && <span style={{ fontSize: 11, background: T.emeraldSoft, color: T.emerald, padding: "4px 10px", borderRadius: 999 }}>{L.aiCanSaveBadge.replace("{amount}", formatINR(canSave))}</span>}
                  </div>
                  <p style={{ margin: "6px 0 0 0", fontSize: 12, color: T.textDim, lineHeight: 1.5 }}>
                    {L.aiAdvicePrefix} <b>{currentPct}%</b> {L.aiAdviceMid}{idealPct}%{L.aiAdviceSuffix}
                  </p>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* Saving goal */}
      <Card title={L.goalTitle}>
        <div style={S.row}>
          <input type="number" value={savingGoalInput} onChange={(e) => setSavingGoalInput(e.target.value)} placeholder={L.goalPlaceholder} style={{ ...S.input, flex: 1 }} />
          <button onClick={handleSetGoal} style={S.goldBtn}>{L.setGoalBtn}</button>
        </div>
        {savingGoal > 0 && (
          <div style={{ marginTop: 16 }}>
            <ProgressBar pct={savingGoalPct} color={savingGoalPct >= 100 ? T.emerald : T.amber} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginTop: 8, color: T.textDim }}>
              <span>{L.savedSoFar} <b style={{ color: T.amber }}>{formatINR(saved)}</b></span>
              <span>{L.goalLabel} <b style={{ color: T.amber }}>{formatINR(savingGoal)}</b></span>
            </div>
            {saved >= savingGoal && (
              <div style={{ marginTop: 12, background: T.emeraldSoft, border: "1px solid rgba(52,211,153,0.3)", color: T.emerald, fontSize: 13, borderRadius: 12, padding: "10px 16px" }}>
                {L.goalAchieved}
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Monthly comparison */}
      <Card title={L.monthlyComp}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, textAlign: "center" }}>
          <div style={{ background: T.fieldBg, borderRadius: 12, padding: "16px 0" }}>
            <p style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>🔥 {savingStreak}</p>
            <p style={{ margin: "4px 0 0 0", fontSize: 12, color: T.textDim }}>{L.savingStreakLabel}</p>
          </div>
          <div style={{ background: T.fieldBg, borderRadius: 12, padding: "16px 0" }}>
            <p style={{ margin: 0, fontSize: 24, fontWeight: 700, color: diffFromLastMonth == null ? T.textFaint : diffFromLastMonth >= 0 ? T.emerald : T.rose }}>
              {diffFromLastMonth == null ? "—" : `${diffFromLastMonth >= 0 ? "-" : "+"}${formatINR(Math.abs(diffFromLastMonth))}`}
            </p>
            <p style={{ margin: "4px 0 0 0", fontSize: 12, color: T.textDim }}>{L.diffLastMonthLabel}</p>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16, fontSize: 14 }}>
          <span style={{ color: T.textDim }}>{L.lastMonthExpenseLabel}</span>
          <input
            type="number"
            defaultValue={lastMonthExpense || ""}
            onBlur={(e) => setLastMonthExpense(Number(e.target.value) || 0)}
            style={{ ...S.input, width: 128 }}
          />
        </div>
        {diffFromLastMonth != null && (
          <div style={{ marginTop: 16, fontSize: 13, borderRadius: 12, padding: "12px 16px", background: diffFromLastMonth >= 0 ? T.emeraldSoft : T.roseSoft, color: diffFromLastMonth >= 0 ? T.emerald : T.rose, border: `1px solid ${diffFromLastMonth >= 0 ? "rgba(52,211,153,0.3)" : "rgba(251,113,133,0.3)"}` }}>
            {diffFromLastMonth >= 0
              ? L.spentLessMsg.replace("{amount}", formatINR(diffFromLastMonth))
              : L.spentMoreMsg.replace("{amount}", formatINR(Math.abs(diffFromLastMonth)))}
          </div>
        )}
      </Card>


      {/* Budget alert */}
      <Card title={L.budgetTitle} subtitle={L.budgetSub}>
        <div style={S.col}>
          <input value={budgetCategory} onChange={(e) => setBudgetCategory(e.target.value)} placeholder={L.categoryPlaceholder} list="tracker-categories" style={S.input} />
          <datalist id="tracker-categories">
            {categories.map((c) => <option key={c} value={c} />)}
          </datalist>
          <input type="number" value={budgetAmount} onChange={(e) => setBudgetAmount(e.target.value)} placeholder={L.budgetPlaceholder} style={S.input} />
          <button onClick={handleSetBudget} style={S.gradientBtn}>{L.setBudgetBtn}</button>
        </div>
        {categories.filter((c) => budgets[c]).length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
            {categories.filter((c) => budgets[c]).map((cat) => {
              const spent = categoryTotals[cat] || 0;
              const limit = budgets[cat];
              const pct = Math.min(Math.round((spent / limit) * 100), 100);
              const over = spent >= limit;
              const near = !over && spent / limit >= 0.8;
              return (
                <div key={cat}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                    <span>{cat}</span>
                    <span style={{ color: T.textDim }}>{formatINR(spent)} / {formatINR(limit)}</span>
                  </div>
                  <ProgressBar pct={pct} thin color={over ? T.rose : near ? T.amber : T.emerald} />
                </div>
              );
            })}
          </div>
        )}
      </Card>

      {/* Yearly projection */}
      <Card title={L.yearlyProjTitle}>
        <p style={{ fontSize: 32, fontWeight: 700, color: T.amber, textAlign: "center", margin: 0 }}>{formatINR(yearlyProjection)}</p>
        <p style={{ fontSize: 13, color: T.textDim, textAlign: "center", margin: "4px 0 0 0" }}>{L.yearlyProjSub}</p>
        <div style={{ marginTop: 16, background: T.fieldBg, border: `1px solid ${T.fieldBorder}`, borderRadius: 12, padding: "12px 16px", fontSize: 13, color: T.textDim, lineHeight: 1.5 }}>
          {L.yearlyProjTip.replace("{amount}", formatINR(yearlyProjection))}
        </div>
      </Card>

      {/* Achievements */}
      <Card title={L.achievementsTitle}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
          {achievements.map((a) => (
            <div key={a.key} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", borderRadius: 12, padding: "20px 8px", border: `1px solid ${a.unlocked ? "rgba(245,179,1,0.5)" : T.fieldBorder}`, background: a.unlocked ? T.amberSoft : T.fieldBg, opacity: a.unlocked ? 1 : 0.4 }}>
              <span style={{ fontSize: 22, marginBottom: 8 }}>{a.icon}</span>
              <span style={{ fontSize: 11, fontWeight: 500 }}>{a.label}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Day-wise heatmap */}
      <Card title={L.heatmapTitle}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 6 }}>
          {dayWise.map(({ day, total }) => {
            const intensity = total === 0 ? 0 : Math.ceil((total / maxDay) * 3);
            const bg = [T.fieldBg, "#312e81", "#4338ca", T.amber][intensity];
            const fg = intensity === 3 ? "#171100" : T.text;
            const dayDateStr = `${thisMonth}-${String(day).padStart(2, "0")}`;
            return (
              <div
                key={day}
                onClick={() => setSelectedHeatmapDate(selectedHeatmapDate === dayDateStr ? null : dayDateStr)}
                title={formatINR(total)}
                style={{ aspectRatio: "1", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, background: selectedHeatmapDate === dayDateStr ? T.amber : bg, color: selectedHeatmapDate === dayDateStr ? "#000" : fg, cursor: "pointer", border: selectedHeatmapDate === dayDateStr ? "2px solid #fff" : "none" }}
              >
                {day}
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 16, fontSize: 12, color: T.textDim }}>
          <span>{L.low}</span>
          {[T.fieldBg, "#312e81", "#4338ca", T.amber].map((c) => (
            <span key={c} style={{ width: 16, height: 16, borderRadius: 4, background: c }} />
          ))}
          <span>{L.high}</span>
        </div>
        {selectedHeatmapDate && (
          <div style={{ marginTop: 16, paddingTop: 16, borderTop: `1px solid ${T.fieldBorder}` }}>
            <p style={{ margin: "0 0 12px 0", fontSize: 14, fontWeight: 600, color: T.text }}>{L.expensesForDate.replace("{date}", selectedHeatmapDate)}</p>
            {expenses.filter((e: any) => e.date === selectedHeatmapDate).length === 0 ? (
              <p style={{ fontSize: 12, color: T.textDim }}>{L.noExpenseOnDate}</p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {expenses.filter((e: any) => e.date === selectedHeatmapDate).map((e: any) => (
                  <div key={e.id} style={{ display: "flex", justifyContent: "space-between", background: "rgba(255,255,255,0.05)", padding: "8px 12px", borderRadius: 8, fontSize: 13 }}>
                    <span>{e.category}</span>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ color: T.rose }}>{formatINR(e.amount)}</span>
                      <button onClick={(ev) => { ev.stopPropagation(); handleDeleteExpense(e.id); }} style={S.smallDelete}>{TApp.delete || L.delete}</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Expense list */}


      {/* Report download & Share */}
      <Card title={L.reportTitle} subtitle={L.reportSub}>
        <div style={{ display: "flex", gap: 12 }}>
          <button onClick={exportExcel} style={{ flex: 1, background: T.emeraldSoft, border: "1px solid rgba(52,211,153,0.3)", color: T.emerald, borderRadius: 12, padding: "14px 4px", fontWeight: 600, fontSize: 13, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 20 }}>📄</span> <span>{TApp.excel || L.excel}</span>
          </button>
          <button onClick={exportPDF} style={{ flex: 1, background: `linear-gradient(90deg, ${T.gradFrom}, ${T.gradTo})`, color: "#fff", fontWeight: 700, border: "none", borderRadius: 12, padding: "14px 4px", fontSize: 13, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 20 }}>⬇️</span> <span>{L.pdf}</span>
          </button>
          <button onClick={handleWhatsAppShare} style={{ flex: 1, background: "#22c55e", color: "#06210f", fontWeight: 700, border: "none", borderRadius: 12, padding: "14px 4px", fontSize: 13, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 20 }}>📤</span> <span>{TApp.share || L.share}</span>
          </button>
        </div>
      </Card>
    </div>
  );
}

// ---- building blocks ----
function Card({ title, subtitle, children }: any) {
  return (
    <div style={S.card}>
      <p style={S.cardTitle}>{title}</p>
      {subtitle ? <p style={S.cardSubtitle}>{subtitle}</p> : <div style={{ marginBottom: 16 }} />}
      {children}
    </div>
  );
}
function Stat({ label, value, color }: any) {
  return (
    <div style={{ minWidth: 0, overflow: "hidden" }}>
      <p style={{ margin: 0, fontSize: "clamp(16px, 4.5vw, 24px)", fontWeight: 700, color, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", letterSpacing: "-0.5px" }} title={value}>{value}</p>
      <p style={{ margin: "4px 0 0 0", fontSize: 12, color: T.textDim }}>{label}</p>
    </div>
  );
}
function ProgressBar({ pct, color = T.amber, thin = false }: any) {
  return (
    <div style={{ width: "100%", background: "rgba(255,255,255,0.06)", borderRadius: 999, overflow: "hidden", height: thin ? 6 : 10 }}>
      <div style={{ height: "100%", width: `${pct}%`, background: color, transition: "width 0.3s" }} />
    </div>
  );
}
function SegmentedBar({ segments, total }: any) {
  const safeTotal = total > 0 ? total : 1;
  return (
    <div style={{ width: "100%", height: 10, background: "rgba(255,255,255,0.06)", borderRadius: 999, overflow: "hidden", display: "flex" }}>
      {segments.map((s: any, i: number) => (
        <div key={i} style={{ width: `${(s.value / safeTotal) * 100}%`, background: s.color }} />
      ))}
    </div>
  );
}
function Donut({ segments, total, centerLabel, centerSub }: any) {
  const safeTotal = total > 0 ? total : 1;
  const gradientParts = (Array.isArray(segments) ? segments : []).reduce(
    (state: { parts: string[]; acc: number }, s: any) => {
      const start = (state.acc / safeTotal) * 360;
      const nextAcc = state.acc + (Number(s.value) || 0);
      const end = (nextAcc / safeTotal) * 360;
      return {
        parts: [...state.parts, `${s.color} ${start}deg ${end}deg`],
        acc: nextAcc,
      };
    },
    { parts: [] as string[], acc: 0 }
  ).parts;
  const background = gradientParts.length > 0 && total > 0
    ? `conic-gradient(${gradientParts.join(",")})`
    : "rgba(255,255,255,0.08)";
  return (
    <div style={{ width: 192, height: 192, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background }}>
      <div style={{ width: 128, height: 128, borderRadius: "50%", background: T.card, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 20, fontWeight: 700 }}>{centerLabel}</span>
        <span style={{ fontSize: 12, color: T.textDim, marginTop: 4 }}>{centerSub}</span>
      </div>
    </div>
  );
}
function CandleChart({ data, noDataText, expenseLabel, savingsLabel }: any) {
  const [activeChartPop, setActiveChartPop] = React.useState<number | null>(null);
  if (!data || data.length === 0) return <div style={{ color: T.textDim, fontSize: 13, textAlign: 'center', padding: 20 }}>{noDataText}</div>;

  const width = Math.max(340, data.length * 45);
  const height = 220;
  const padding = { top: 20, right: 10, bottom: 30, left: 40 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const maxVal = Math.max(...data.flatMap((d: any) => [d.spent, Math.max(d.income - d.spent, 0)]), 100);
  const groupW = chartW / Math.max(data.length, 1);
  const barW = Math.min(groupW * 0.35, 18);
  const wickW = Math.max(Math.min(barW * 0.15, 3), 1);
  const yTicks = 4;

  return (
    <div style={{ width: "100%", overflowX: "auto", paddingBottom: 8, scrollbarWidth: "none" }}>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: "100%", minWidth: width, background: T.fieldBg, borderRadius: 12 }}>
        <defs>
          <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
          <linearGradient id="redGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#be123c" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        {Array.from({ length: yTicks + 1 }, (_, i) => {
          const y = padding.top + (chartH / yTicks) * i;
          const val = Math.max(0, Math.round(maxVal - (maxVal / yTicks) * i));
          return (
            <g key={`grid-${i}`}>
              <line x1={padding.left} x2={width - padding.right} y1={y} y2={y} stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
              <text x={padding.left - 8} y={y + 3} textAnchor="end" fontSize="9" fill="rgba(255,255,255,0.4)">
                {val >= 1000 ? `${(val / 1000).toFixed(1).replace('.0', '')}k` : val}
              </text>
            </g>
          );
        })}

        {/* Candlesticks */}
        {data.map((d: any, i: number) => {
          const groupX = padding.left + i * groupW;
          const centerX = groupX + groupW / 2;

          const spent = d.spent;
          const saved = Math.max(d.income - d.spent, 0);

          const spentH = (spent / maxVal) * chartH;
          const savedH = (saved / maxVal) * chartH;

          return (
            <g key={`candle-${i}`} onClick={() => setActiveChartPop(activeChartPop === i ? null : i)} style={{ cursor: "pointer" }}>
              {/* SAVINGS CANDLE (Green) */}
              <rect x={centerX - 3 - barW / 2 - wickW / 2} y={padding.top + chartH - savedH} width={wickW} height={Math.max(savedH, 0)} fill="#10b981" opacity={0.5} />
              <rect x={centerX - 3 - barW} y={padding.top + chartH - savedH * 0.75} width={barW} height={Math.max(savedH * 0.75, 0)} rx="3" fill="url(#greenGrad)" />

              {/* EXPENSE CANDLE (Red) */}
              <rect x={centerX + 3 + barW / 2 - wickW / 2} y={padding.top + chartH - spentH} width={wickW} height={Math.max(spentH, 0)} fill="#e11d48" opacity={0.5} />
              <rect x={centerX + 3} y={padding.top + chartH - spentH * 0.75} width={barW} height={Math.max(spentH * 0.75, 0)} rx="3" fill="url(#redGrad)" />

              <text x={centerX} y={height - 10} textAnchor="middle" fontSize="9" fill="rgba(255,255,255,0.6)">
                {d.label}
              </text>

              {/* Tooltip */}
              {activeChartPop === i && (
                <g>
                  <rect x={Math.max(padding.left, Math.min(centerX - 50, width - padding.right - 100))} y={padding.top - 15} width={100} height={44} rx={6} fill="#1e293b" stroke="#334155" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.3))" />
                  <text x={Math.max(padding.left + 50, Math.min(centerX, width - padding.right - 50))} y={padding.top} textAnchor="middle" fontSize="11" fill="#fb7185" fontWeight="600">{expenseLabel}: {formatINR(spent)}</text>
                  <text x={Math.max(padding.left + 50, Math.min(centerX, width - padding.right - 50))} y={padding.top + 16} textAnchor="middle" fontSize="11" fill="#34d399" fontWeight="600">{savingsLabel}: {formatINR(saved)}</text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}