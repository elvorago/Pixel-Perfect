// All site copy lives here as { en, hi } pairs.
// PLACEHOLDER content (stats, toppers, faculty, reviews) is marked — replace with real data.

export type L = { en: string; hi: string };
export const t = (en: string, hi: string): L => ({ en, hi });

export const PHONES = ["9411816611", "6307656291", "6391878390"];
export const WHATSAPP = "919411816611";
export const ADDRESS = t("Near Primary School, Katra Pani Tanki, Basti (UP)", "निकट प्राइमरी स्कूल, कटरा पानी टंकी, बस्ती");

export const nav = [
  { id: "courses", label: t("Courses", "कोर्स") },
  { id: "why", label: t("Why Us", "क्यों हम") },
  { id: "results", label: t("Results", "परिणाम") },
  { id: "faculty", label: t("Faculty", "शिक्षक") },
  { id: "contact", label: t("Contact", "संपर्क") },
];

export const ui = {
  join: t("Join Now", "अभी जुड़ें"),
  enroll: t("Enroll Now", "अभी दाखिला लें"),
  call: t("Call Us", "कॉल करें"),
  enquire: t("Enquire", "पूछताछ करें"),
  newBatch: t("New Batch Started", "नया बैच शुरू"),
  tagline: t("The Place to Win Race...", "जीत की दौड़ का स्थान..."),
};

export const hero = {
  title: t("Crack Your Government Exam with Career Point", "कैरियर प्वाइंट के साथ सरकारी नौकरी पक्की करें"),
  sub: t(
    "Basti's trusted coaching for TET, UP Police, SSC, Bank, Railway & UP State exams — expert faculty, daily tests and complete study material.",
    "TET, UP पुलिस, SSC, बैंक, रेलवे और UP राज्य परीक्षाओं के लिए बस्ती का भरोसेमंद कोचिंग — अनुभवी शिक्षक, रोज़ टेस्ट और पूरा स्टडी मटेरियल।",
  ),
  // PLACEHOLDER stats
  stats: [
    { value: "5000+", label: t("Students", "छात्र") },
    { value: "1200+", label: t("Selections", "चयन") },
    { value: "10+", label: t("Years", "वर्ष") },
  ],
};

export type Category = "teaching" | "police" | "ssc" | "bank" | "up";
export const filters: { id: "all" | Category; label: L }[] = [
  { id: "all", label: t("All", "सभी") },
  { id: "teaching", label: t("Teaching", "शिक्षण") },
  { id: "police", label: t("Police", "पुलिस") },
  { id: "ssc", label: t("SSC & Railway", "SSC और रेलवे") },
  { id: "bank", label: t("Banking", "बैंकिंग") },
  { id: "up", label: t("UP State Exams", "UP राज्य परीक्षा") },
];

export type Tint = "rose" | "sky" | "mint" | "amber" | "lavender" | "peach";
export type Course = { id: string; name: L; desc: L; cat: Category; tint: Tint; icon: string };

export const courses: Course[] = [
  { id: "tet", name: t("TET / CTET / Super TET / Teacher Recruitment", "TET / CTET / सुपर TET / शिक्षक भर्ती"), desc: t("Complete pedagogy, CDP & subject prep.", "बाल विकास, शिक्षणशास्त्र और विषयों की पूरी तैयारी।"), cat: "teaching", tint: "rose", icon: "GraduationCap" },
  { id: "tgt", name: t("TGT / PGT", "TGT / PGT"), desc: t("Subject-depth classes for LT & lecturer posts.", "LT व प्रवक्ता पदों के लिए गहन विषय कक्षाएँ।"), cat: "teaching", tint: "lavender", icon: "BookOpen" },
  { id: "pet", name: t("UP-PET", "UP-PET"), desc: t("Score high in the preliminary eligibility test.", "प्रारंभिक अर्हता परीक्षा में उच्च स्कोर।"), cat: "up", tint: "sky", icon: "ClipboardCheck" },
  { id: "si", name: t("UP-SI", "UP-SI (दरोगा)"), desc: t("Written + physical strategy for Sub-Inspector.", "दरोगा भर्ती हेतु लिखित व शारीरिक रणनीति।"), cat: "police", tint: "amber", icon: "Shield" },
  { id: "constable", name: t("UP Police Constable", "सिपाही"), desc: t("Reasoning, GK & Hindi for constable exam.", "सिपाही परीक्षा हेतु रीज़निंग, GK और हिंदी।"), cat: "police", tint: "peach", icon: "BadgeCheck" },
  { id: "ssc", name: t("SSC (CGL / CHSL / GD / MTS)", "SSC (CGL / CHSL / GD / MTS)"), desc: t("Maths & English focused SSC batches.", "गणित व अंग्रेज़ी केंद्रित SSC बैच।"), cat: "ssc", tint: "mint", icon: "Landmark" },
  { id: "upsssc", name: t("UPSSSC", "UPSSSC"), desc: t("Junior Assistant, Forest Guard & more.", "कनिष्ठ सहायक, वन रक्षक आदि।"), cat: "up", tint: "rose", icon: "FileText" },
  { id: "roaro", name: t("RO / ARO", "RO / ARO"), desc: t("Review Officer prelims & mains guidance.", "समीक्षा अधिकारी प्री व मेन्स मार्गदर्शन।"), cat: "up", tint: "lavender", icon: "Award" },
  { id: "bank", name: t("Bank (PO / Clerk)", "बैंक (PO / क्लर्क)"), desc: t("Speed maths, reasoning & banking awareness.", "स्पीड गणित, रीज़निंग और बैंकिंग जागरूकता।"), cat: "bank", tint: "sky", icon: "Banknote" },
  { id: "rly", name: t("Railway Group C / D", "रेलवे ग्रुप C / D"), desc: t("NTPC & Group D full syllabus coverage.", "NTPC व ग्रुप D का पूरा सिलेबस।"), cat: "ssc", tint: "amber", icon: "TrainFront" },
  { id: "vdo", name: t("VDO", "VDO (ग्राम विकास अधिकारी)"), desc: t("Village Development Officer exam prep.", "ग्राम विकास अधिकारी परीक्षा तैयारी।"), cat: "up", tint: "mint", icon: "Home" },
  { id: "lekhpal", name: t("Lekhpal", "लेखपाल"), desc: t("Rural development & revenue focused prep.", "ग्रामीण विकास व राजस्व केंद्रित तैयारी।"), cat: "up", tint: "peach", icon: "Map" },
];

export const why = {
  title: t("Why Choose Career Point", "कैरियर प्वाइंट ही क्यों?"),
  items: [
    { icon: "Users", title: t("Experienced Faculty", "अनुभवी शिक्षक"), desc: t("Teachers with years of selection-focused teaching.", "चयन-केंद्रित पढ़ाई का वर्षों का अनुभव।") },
    { icon: "ClipboardList", title: t("Daily Tests & Mock Series", "रोज़ टेस्ट और मॉक सीरीज़"), desc: t("Exam-pattern practice with analysis.", "परीक्षा पैटर्न पर अभ्यास व विश्लेषण।") },
    { icon: "NotebookPen", title: t("Notes & Study Material", "नोट्स और स्टडी मटेरियल"), desc: t("Concise printed notes for every subject.", "हर विषय के संक्षिप्त प्रिंटेड नोट्स।") },
    { icon: "MessageCircleQuestion", title: t("Doubt Clearing", "डाउट क्लियरिंग"), desc: t("Dedicated sessions for every question.", "हर सवाल के लिए विशेष सत्र।") },
    { icon: "UsersRound", title: t("Small Batches", "छोटे बैच"), desc: t("Personal attention for each student.", "हर छात्र पर व्यक्तिगत ध्यान।") },
    { icon: "IndianRupee", title: t("Affordable Fees", "किफ़ायती फ़ीस"), desc: t("Quality coaching that fits your budget.", "आपके बजट में बेहतरीन कोचिंग।") },
  ],
};

export const batch = {
  title: t("New Batch Starting", "नया बैच शुरू हो रहा है"),
  limited: t("Limited Seats", "सीमित सीटें"),
  // PLACEHOLDER timings
  timings: [
    { label: t("Morning", "सुबह"), time: "7:00 – 9:00 AM" },
    { label: t("Day", "दोपहर"), time: "11:00 AM – 1:00 PM" },
    { label: t("Evening", "शाम"), time: "4:00 – 6:00 PM" },
  ],
  note: t("Free demo class available — visit or call to book your seat.", "फ्री डेमो क्लास उपलब्ध — सीट बुक करने के लिए आएँ या कॉल करें।"),
  cta: t("Reserve My Seat", "मेरी सीट बुक करें"),
};

// PLACEHOLDER toppers — replace with real names/photos
export const toppers = [
  { name: "Ankit Yadav", exam: t("UP Police Constable", "UP पुलिस सिपाही"), post: t("Selected 2025", "चयनित 2025") },
  { name: "Priya Shukla", exam: t("Super TET", "सुपर TET"), post: t("Asst. Teacher", "सहायक अध्यापक") },
  { name: "Rahul Chaudhary", exam: t("SSC GD", "SSC GD"), post: t("Constable, CRPF", "कांस्टेबल, CRPF") },
  { name: "Neha Pandey", exam: t("UPSSSC JA", "UPSSSC कनिष्ठ सहायक"), post: t("Selected 2024", "चयनित 2024") },
  { name: "Saurabh Mishra", exam: t("UP-SI", "UP-SI"), post: t("Sub-Inspector", "दरोगा") },
  { name: "Pooja Verma", exam: t("Lekhpal", "लेखपाल"), post: t("Selected 2024", "चयनित 2024") },
];

// PLACEHOLDER faculty
export const faculty = [
  { name: "R. K. Tripathi", subject: t("Mathematics & Reasoning", "गणित व रीज़निंग"), exp: t("15 yrs experience", "15 वर्ष अनुभव") },
  { name: "S. N. Pandey", subject: t("Hindi & Sanskrit", "हिंदी व संस्कृत"), exp: t("12 yrs experience", "12 वर्ष अनुभव") },
  { name: "A. Srivastava", subject: t("General Studies & GK", "सामान्य अध्ययन व GK"), exp: t("10 yrs experience", "10 वर्ष अनुभव") },
  { name: "M. Singh", subject: t("Child Development & Pedagogy", "बाल विकास व शिक्षणशास्त्र"), exp: t("9 yrs experience", "9 वर्ष अनुभव") },
];

// PLACEHOLDER reviews
export const testimonials = [
  { name: "Vikas Kumar", exam: "UP Police", text: t("Daily tests made me exam-ready. The teachers always cleared my doubts.", "रोज़ के टेस्ट ने मुझे परीक्षा के लिए तैयार किया। शिक्षक हर डाउट क्लियर करते हैं।") },
  { name: "Anjali Gupta", exam: "Super TET", text: t("The CDP notes were short and to the point. I cleared in my first attempt.", "बाल विकास के नोट्स छोटे और सटीक थे। पहले ही प्रयास में पास हुई।") },
  { name: "Deepak Yadav", exam: "SSC GD", text: t("Fees are affordable and batches are small, so we get personal attention.", "फ़ीस किफ़ायती है और बैच छोटे हैं, इसलिए व्यक्तिगत ध्यान मिलता है।") },
  { name: "Shivani Mishra", exam: "UPSSSC", text: t("Mock series exactly matched the real paper pattern.", "मॉक सीरीज़ बिल्कुल असली पेपर जैसी थी।") },
  { name: "Arun Chaudhary", exam: "Railway Group D", text: t("Best coaching in Basti for government exams. Highly recommended!", "सरकारी परीक्षाओं के लिए बस्ती की सबसे अच्छी कोचिंग।") },
];

export const faqs = [
  { q: t("What are the fees?", "फ़ीस कितनी है?"), a: t("Fees depend on the course and duration. Call us or visit the centre for the current fee structure.", "फ़ीस कोर्स और अवधि पर निर्भर है। वर्तमान फ़ीस जानने के लिए कॉल करें या केंद्र पर आएँ।") },
  { q: t("What are the batch timings?", "बैच का समय क्या है?"), a: t("Morning, day and evening batches are available so you can pick what suits you.", "सुबह, दोपहर और शाम के बैच उपलब्ध हैं, अपनी सुविधा अनुसार चुनें।") },
  { q: t("Is a demo class available?", "क्या डेमो क्लास मिलती है?"), a: t("Yes, you can attend a free demo class before taking admission.", "हाँ, दाखिले से पहले आप फ्री डेमो क्लास ले सकते हैं।") },
  { q: t("Do you provide study material?", "क्या स्टडी मटेरियल मिलता है?"), a: t("Yes, printed notes and practice sets are included for every course.", "हाँ, हर कोर्स में प्रिंटेड नोट्स और प्रैक्टिस सेट शामिल हैं।") },
  { q: t("Are classes online or offline?", "कक्षाएँ ऑनलाइन हैं या ऑफ़लाइन?"), a: t("Classes are held offline at our Basti centre. Contact us about online support.", "कक्षाएँ बस्ती केंद्र पर ऑफ़लाइन होती हैं। ऑनलाइन सहायता के लिए संपर्क करें।") },
  { q: t("What is the admission process?", "दाखिले की प्रक्रिया क्या है?"), a: t("Fill the enquiry form or visit the centre with a photo and ID — admission is done the same day.", "पूछताछ फॉर्म भरें या फ़ोटो और ID के साथ केंद्र आएँ — उसी दिन दाखिला।") },
];

export const contact = {
  title: t("Get in Touch", "संपर्क करें"),
  sub: t("Send an enquiry and we will call you back.", "पूछताछ भेजें, हम आपको कॉल करेंगे।"),
  name: t("Your Name", "आपका नाम"),
  phone: t("Phone (10 digits)", "मोबाइल नंबर (10 अंक)"),
  course: t("Select Course", "कोर्स चुनें"),
  message: t("Message (optional)", "संदेश (वैकल्पिक)"),
  submit: t("Send Enquiry", "पूछताछ भेजें"),
  success: t("Thank you! Opening WhatsApp to send your enquiry…", "धन्यवाद! आपकी पूछताछ भेजने के लिए WhatsApp खुल रहा है…"),
  again: t("Send another", "दूसरी पूछताछ भेजें"),
  errName: t("Please enter your name", "कृपया अपना नाम लिखें"),
  errPhone: t("Enter a valid 10-digit mobile number", "सही 10 अंकों का मोबाइल नंबर लिखें"),
};

export const sections = {
  courses: { title: t("Our Courses", "हमारे कोर्स"), sub: t("Focused preparation for every major government exam.", "हर बड़ी सरकारी परीक्षा की केंद्रित तैयारी।") },
  results: { title: t("Our Toppers", "हमारे टॉपर्स"), sub: t("Students who turned hard work into selection.", "जिन्होंने मेहनत को चयन में बदला।") },
  faculty: { title: t("Meet Our Faculty", "हमारे शिक्षक"), sub: t("Experienced mentors who know every exam inside out.", "हर परीक्षा को गहराई से जानने वाले मार्गदर्शक।") },
  testimonials: { title: t("What Students Say", "छात्रों की राय"), sub: t("Real words from our classrooms.", "हमारी कक्षाओं से सच्ची बातें।") },
  faq: { title: t("Frequently Asked Questions", "अक्सर पूछे जाने वाले सवाल"), sub: t("Everything you need to know before joining.", "जुड़ने से पहले ज़रूरी जानकारी।") },
};

export const footer = {
  about: t("Career Point, Basti — preparing students for government jobs with dedication since a decade.", "कैरियर प्वाइंट, बस्ती — एक दशक से सरकारी नौकरी की तैयारी में समर्पित।"),
  quick: t("Quick Links", "त्वरित लिंक"),
  reach: t("Reach Us", "हमसे मिलें"),
  rights: t("All rights reserved.", "सर्वाधिकार सुरक्षित।"),
};
