export type GuideLanguage = 'en' | 'hi';

interface GuideCopy {
  title: string;
  description: string;
  checklist: string[];
  sections: { heading: string; text: string }[];
}

export const guideIndex = {
  en: {
    title: 'Public Legal Guides',
    description: 'Plain-language guides to cheque dishonour, bank and NBFC recovery complaints, and arbitration notices in India.',
    checklist: 'Documents and details to keep',
    sources: 'Official sources',
    related: 'Related guides',
    disclaimer: 'This guide provides general information. Deadlines and procedures can depend on the facts. Seek independent legal advice for your situation.',
  },
  hi: {
    title: 'कानूनी जानकारी सरल भाषा में',
    description: 'भारत में चेक बाउंस, बैंक और एनबीएफसी की वसूली से जुड़ी शिकायतों और मध्यस्थता नोटिस पर सरल जानकारी।',
    checklist: 'ये दस्तावेज़ और जानकारियाँ संभालकर रखें',
    sources: 'आधिकारिक स्रोत',
    related: 'संबंधित लेख',
    disclaimer: 'यह सामान्य जानकारी है। समय-सीमा और प्रक्रिया मामले के तथ्यों पर निर्भर कर सकती है। अपने मामले के लिए स्वतंत्र कानूनी सलाह लें।',
  },
};

export const guidePath = (language: GuideLanguage, slug = '') =>
  `${language === 'hi' ? '/hi' : ''}/guides${slug ? `/${slug}` : ''}`;

interface Guide {
  copy: Record<GuideLanguage, GuideCopy>;
  sources: { href: string; label: Record<GuideLanguage, string> }[];
}

export const guides: Record<string, Guide> = {
  'cheque-bounce-notice-checklist': {
    copy: {
      en: {
        title: 'Cheque Bounce Notice Checklist',
        description: 'What to keep after a cheque is returned unpaid and how notice and payment dates are counted under Section 138.',
        checklist: [
          'The cheque or a bank-provided image, and the return memo showing the reason for dishonour.',
          'The date you received information from your bank, with the email, SMS or other record showing when it arrived.',
          'The invoice, agreement or messages showing what the cheque was meant to pay.',
          'If a notice has already been given, a copy and records showing dispatch, delivery or attempted delivery.',
        ],
        sections: [
          { heading: 'When does the notice period start?', text: 'Where Section 138 applies, the payee or holder in due course must make a written demand for the cheque amount within 30 days of receiving information from the bank that the cheque was returned unpaid. Record when you learned of the return from the bank, as that date can differ from the date printed on the memo.' },
          { heading: 'Which dates matter after notice?', text: 'The drawer generally has 15 days from receipt of the notice to pay. If payment is not made within that period, Section 142 ordinarily gives one month from when the cause of action arises to make a complaint. Disputed delivery can affect the calculation. Keep the proof of delivery and verify the actual deadlines before relying on estimates.' },
        ],
      },
      hi: {
        title: 'चेक बाउंस नोटिस के लिए ज़रूरी दस्तावेज़',
        description: 'चेक बाउंस होने पर बैंक की सूचना, रिटर्न मेमो और नोटिस से जुड़ी तारीखें कैसे दर्ज करें।',
        checklist: [
          'मूल चेक या बैंक से मिली उसकी प्रति और चेक लौटाने का कारण बताने वाला रिटर्न मेमो।',
          'बैंक से सूचना मिलने की तारीख और उसका प्रमाण, जैसे ईमेल या एसएमएस।',
          'बिल, समझौता या संदेश जिनसे पता चले कि चेक किस भुगतान के लिए दिया गया था।',
          'अगर नोटिस पहले ही दिया जा चुका है, तो उसकी प्रति और भेजने, पहुँचने या पहुँचाने की कोशिश का रिकॉर्ड।',
        ],
        sections: [
          { heading: 'नोटिस की समय-सीमा कब शुरू होती है?', text: 'जहाँ धारा 138 लागू होती है, चेक का भुगतान पाने वाले व्यक्ति या विधिपूर्वक धारक को बैंक से चेक लौटने की सूचना मिलने के 30 दिनों के अंदर चेक की राशि की लिखित माँग करनी होती है। बैंक की सूचना मिलने की तारीख और रिटर्न मेमो पर लिखी तारीख अलग हो सकती हैं।' },
          { heading: 'नोटिस मिलने के बाद कौन-सी तारीखें ज़रूरी हैं?', text: 'चेक जारी करने वाले को आम तौर पर नोटिस मिलने से 15 दिनों के भीतर भुगतान का अवसर मिलता है। उस अवधि में भुगतान न होने पर धारा 142 के अनुसार शिकायत दायर करने की सामान्य अवधि शिकायत का आधार पैदा होने से एक महीना है। नोटिस की तामील पर विवाद होने से गणना बदल सकती है। तामील का प्रमाण रखें और वास्तविक समय-सीमा की पुष्टि करें।' },
        ],
      },
    },
    sources: [
      { href: 'https://www.indiacode.nic.in/bitstream/123456789/2189/1/a1881-26.pdf#page=28', label: { en: 'India Code — Negotiable Instruments Act, 1881, Sections 138 and 142', hi: 'इंडिया कोड — परक्राम्य लिखत अधिनियम, 1881, धारा 138 और 142' } },
    ],
  },
  'bank-nbfc-recovery-complaint-checklist': {
    copy: {
      en: {
        title: 'Bank and NBFC Recovery Complaint Checklist',
        description: 'How to record recovery conduct, complain to the lender and check the RBI Ombudsman route.',
        checklist: [
          'The bank or NBFC’s name, the agreement or Key Facts Statement, and a statement showing the disputed amount.',
          'Dates and times of calls, messages or visits, plus the caller’s name or number if available.',
          'Copies of relevant messages, notices and payment receipts. Use the lender’s official grievance channel to share account details.',
          'The written complaint, the date the lender received it, the acknowledgement or reference, and any reply.',
        ],
        sections: [
          { heading: 'What does the RBI circular cover?', text: 'The August 2022 circular requires covered lenders to ensure that recovery agents avoid intimidation, harassment and persistent calling. It also bars calls for overdue recovery before 8 a.m. or after 7 p.m. Microfinance loans covered by the separate RBI framework follow different directions.' },
          { heading: 'How can you raise a complaint?', text: 'Use the grievance channel on the lender’s official website or loan documents. Describe the conduct, give the dates, and state the action or correction sought. If the response is unsatisfactory or the applicable response period has expired, check the RBI Complaint Management System for eligibility, timing and the filing process.' },
        ],
      },
      hi: {
        title: 'बैंक या एनबीएफसी की लोन वसूली की शिकायत कैसे करें',
        description: 'वसूली एजेंट की कॉल और संदेशों का रिकॉर्ड रखें, ऋणदाता को लिखित शिकायत दें और आरबीआई के विकल्प देखें।',
        checklist: [
          'बैंक या एनबीएफसी का नाम, ऋण समझौता या मुख्य तथ्य विवरण (KFS), और विवादित राशि दिखाने वाला विवरण।',
          'कॉल, संदेश या मुलाकात की तारीख और समय। जानकारी हो तो कॉल करने वाले का नाम या नंबर भी लिखें।',
          'संबंधित संदेशों, नोटिस और भुगतान रसीदों की प्रतियाँ। खाते की जानकारी ऋणदाता के आधिकारिक शिकायत माध्यम पर ही दें।',
          'लिखित शिकायत, ऋणदाता को शिकायत मिलने की तारीख, शिकायत संख्या या पावती और कोई भी जवाब।',
        ],
        sections: [
          { heading: 'आरबीआई के परिपत्र में क्या कहा गया है?', text: 'अगस्त 2022 का परिपत्र जिन ऋणदाताओं पर लागू होता है, उन्हें सुनिश्चित करना होता है कि उनके वसूली एजेंट डराएँ, परेशान करें या लगातार कॉल न करें। बकाया वसूली के लिए सुबह 8 बजे से पहले या शाम 7 बजे के बाद कॉल करने पर भी रोक है। अलग आरबीआई ढाँचे के तहत आने वाले सूक्ष्म वित्त ऋणों पर अलग निर्देश लागू होते हैं।' },
          { heading: 'शिकायत कहाँ और कैसे दें?', text: 'ऋणदाता की आधिकारिक वेबसाइट या ऋण दस्तावेज़ में दिए गए शिकायत माध्यम का उपयोग करें। घटना, उसकी तारीख और आप क्या सुधार चाहते हैं, लिखें। जवाब संतोषजनक न हो या जवाब देने की लागू अवधि बीत गई हो, तो आरबीआई के शिकायत पोर्टल पर पात्रता, समय-सीमा और शिकायत दर्ज करने की प्रक्रिया देखें।' },
        ],
      },
    },
    sources: [
      { href: 'https://www.rbi.org.in/Scripts/BS_CircularIndexDisplay.aspx?Id=12378', label: { en: 'RBI — Recovery agents circular', hi: 'आरबीआई — वसूली एजेंटों से जुड़ा परिपत्र' } },
      { href: 'https://cms.rbi.org.in/', label: { en: 'RBI Complaint Management System', hi: 'आरबीआई शिकायत प्रबंधन प्रणाली' } },
    ],
  },
  'arbitration-notice-checklist': {
    copy: {
      en: {
        title: 'Arbitration Notice Checklist',
        description: 'How to identify an arbitration notice, locate the contract clause and organise your records in India.',
        checklist: [
          'The complete notice, attachments, envelope and any email headers or delivery records.',
          'The signed agreement, annexures, later amendments and any rules incorporated by the contract.',
          'The arbitration and notice clauses, including the addresses, delivery method and any prior negotiation steps.',
          'A chronology of the dispute, supporting invoices, and any response or appointment date stated in the notice.',
        ],
        sections: [
          { heading: 'What is the sender asking for?', text: 'Look for whether the communication demands payment, asks to start arbitration, proposes an arbitrator or gives notice of a hearing. These can be different steps. Compare the notice with the arbitration clause and any earlier correspondence.' },
          { heading: 'When can arbitration commence?', text: 'Under Section 21 of the Arbitration and Conciliation Act, 1996, unless the parties agree otherwise, proceedings for a dispute commence on the date the respondent receives a request to refer that dispute to arbitration. Check the agreement, the evidence of receipt and any applicable rules before calculating a response date.' },
        ],
      },
      hi: {
        title: 'आर्बिट्रेशन नोटिस मिलने पर क्या देखें',
        description: 'माध्यस्थम् (आर्बिट्रेशन) नोटिस, अनुबंध की संबंधित शर्त और नोटिस मिलने का रिकॉर्ड कैसे पहचानें और संभालें।',
        checklist: [
          'पूरा नोटिस, उसके साथ भेजे गए दस्तावेज़, लिफ़ाफ़ा, ईमेल हेडर और पहुँचने का कोई प्रमाण।',
          'हस्ताक्षरित समझौता, उसके संलग्नक, बाद के संशोधन और अनुबंध में संदर्भित नियम।',
          'माध्यस्थम् और नोटिस की शर्तें, जिनमें पता, नोटिस देने का तरीका और पहले बातचीत करने की कोई शर्त शामिल हो।',
          'विवाद की तारीखवार जानकारी, संबंधित बिल और नोटिस में बताई गई जवाब या नियुक्ति की तारीख।',
        ],
        sections: [
          { heading: 'नोटिस भेजने वाला क्या चाहता है?', text: 'देखें कि पत्र में भुगतान की माँग है, विवाद को माध्यस्थम् में भेजने का अनुरोध है, किसी मध्यस्थ का नाम सुझाया गया है या सुनवाई की सूचना दी गई है। ये अलग-अलग चरण हो सकते हैं। पत्र को अनुबंध की शर्त और पिछली बातचीत से मिलाकर देखें।' },
          { heading: 'माध्यस्थम् की कार्यवाही कब शुरू हो सकती है?', text: 'माध्यस्थम् और सुलह अधिनियम, 1996 की धारा 21 के अनुसार, यदि पक्षों ने अलग से कुछ तय नहीं किया है तो किसी विवाद की कार्यवाही उस दिन शुरू होती है जब प्रतिवादी को उस विवाद को माध्यस्थम् में भेजने का अनुरोध मिलता है। जवाब की तारीख तय करने से पहले अनुबंध, प्राप्ति का प्रमाण और लागू नियम देखें।' },
        ],
      },
    },
    sources: [
      { href: 'https://upload.indiacode.nic.in/showfile?actid=AC_CEN_3_46_00004_199626_1517807323919&filename=a1996-26.pdf&type=actfile#page=17', label: { en: 'India Code — Arbitration and Conciliation Act, 1996, Section 21', hi: 'इंडिया कोड — माध्यस्थम् और सुलह अधिनियम, 1996, धारा 21' } },
    ],
  },
};
