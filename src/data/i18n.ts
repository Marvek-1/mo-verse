export type Locale = 'en' | 'sw' | 'ibb';

export interface TranslationSchema {
  hero: {
    tag: string;
    headline: string;
    text: string;
    seeWhatWeDo: string;
    exploreUniverse: string;
  };
  statsStrip: {
    nothingErased: string;
    absenceProven: string;
    peopleDecide: string;
  };
  whatWeDo: {
    sectionTag: string;
    sectionTitle: string;
    sectionSubtitle: string;
    cards: {
      id: string;
      title: string;
      description: string;
      status: 'Built' | 'Building';
      howToCheckLabel: string;
    }[];
  };
  common: {
    howToCheck: string;
    close: string;
    verificationMethod: string;
    verificationSteps: string;
    status: string;
  };
}

export const translations: Record<Locale, TranslationSchema> = {
  en: {
    hero: {
      tag: "GOVERNED INTELLIGENCE",
      headline: "Intelligence that keeps its word.",
      text: "MoStar Intelligent Systems builds governed AI rooted in African knowledge. Answers show their sources, corrections stay on the record, and people decide.",
      seeWhatWeDo: "See what we do ↓",
      exploreUniverse: "Explore the Universe →",
    },
    statsStrip: {
      nothingErased: "Nothing is erased.",
      absenceProven: "Absence can be proven.",
      peopleDecide: "Models propose. People decide.",
    },
    whatWeDo: {
      sectionTag: "GOVERNED ARCHITECTURE",
      sectionTitle: "What we do",
      sectionSubtitle: "Every claim below represents a verifiable architectural commitment.",
      cards: [
        {
          id: "answer-from-what-we-hold",
          title: "We answer from what we hold.",
          description: "Answers come from stored knowledge, with sources shown. If nothing is there, the system says so and shows the check it ran.",
          status: "Built",
          howToCheckLabel: "How to check →",
        },
        {
          id: "keep-the-record-straight",
          title: "We keep the record straight.",
          description: "Mistakes are corrected in the open. The error and its correction both stay on the record.",
          status: "Built",
          howToCheckLabel: "How to check →",
        },
        {
          id: "keep-people-in-charge",
          title: "We keep people in charge.",
          description: "The system proposes. Consequential actions wait for a person.",
          status: "Built",
          howToCheckLabel: "How to check →",
        },
        {
          id: "hold-knowledge-with-consent",
          title: "We hold knowledge with consent.",
          description: "Our language and testimony work is designed around named sources, consent and the right to withdraw. Pilot design.",
          status: "Building",
          howToCheckLabel: "How to check →",
        },
      ],
    },
    common: {
      howToCheck: "How to check",
      close: "Close",
      verificationMethod: "Verification Method",
      verificationSteps: "Inspection Steps",
      status: "Status",
    },
  },
  sw: {
    hero: {
      tag: "AKILI INAYOONGOZWA",
      headline: "Akili inayotimiza ahadi yake.",
      text: "MoStar Intelligent Systems inajenga akili unde inayoongozwa na misingi ya maarifa ya Kiafrika. Majibu huonyesha vyanzo vyake, marekebisho hubaki kwenye kumbukumbu, na wanadamu ndio huamua.",
      seeWhatWeDo: "Tazama tunachofanya ↓",
      exploreUniverse: "Chunguza Ulimwengu →",
    },
    statsStrip: {
      nothingErased: "Hakuna kinachofutwa.",
      absenceProven: "Kutokuwepo kunaweza kuthibitishwa.",
      peopleDecide: "Mifumo inapendekeza. Wanadamu wanaamua.",
    },
    whatWeDo: {
      sectionTag: "MUUNDO UNAOONGOZWA",
      sectionTitle: "Tunachofanya",
      sectionSubtitle: "Kila ahadi hapa chini inawakilisha uthibitisho halisi wa kiufundi.",
      cards: [
        {
          id: "answer-from-what-we-hold",
          title: "Tunajibu kutoka kwa kile tunachoshikilia.",
          description: "Majibu yanatoka kwenye maarifa yaliyohifadhiwa, vyanzo vikionyeshwa. Ikiwa hakuna chochote, mfumo husema hivyo na kuonyesha ukaguzi uliofanywa.",
          status: "Built",
          howToCheckLabel: "Jinsi ya kukagua →",
        },
        {
          id: "keep-the-record-straight",
          title: "Tunaweka kumbukumbu wazi na sahihi.",
          description: "Makosa hurekebishwa waziwazi. Kosa na marekebisho yake yote hubaki kwenye kumbukumbu.",
          status: "Built",
          howToCheckLabel: "Jinsi ya kukagua →",
        },
        {
          id: "keep-people-in-charge",
          title: "Tunaweka wanadamu madarakani.",
          description: "Mfumo unapendekeza. Vitendo vyenye athari husubiri uamuzi wa mtu.",
          status: "Built",
          howToCheckLabel: "Jinsi ya kukagua →",
        },
        {
          id: "hold-knowledge-with-consent",
          title: "Tunashikilia maarifa kwa idhini.",
          description: "Kazi yetu ya lugha na ushuhuda imeundwa kuhusu vyanzo vilivyotajwa, idhini na haki ya kujiondoa. Mpango wa majaribio.",
          status: "Building",
          howToCheckLabel: "Jinsi ya kukagua →",
        },
      ],
    },
    common: {
      howToCheck: "Jinsi ya kukagua",
      close: "Funga",
      verificationMethod: "Mbinu ya Uthibitishaji",
      verificationSteps: "Hatua za Ukaguzi",
      status: "Hali",
    },
  },
  ibb: {
    hero: {
      tag: "GOVERNED INTELLIGENCE",
      headline: "Akwa Ufan, abadie?",
      text: "MoStar Intelligent Systems builds governed AI rooted in African knowledge. Answers show their sources, corrections stay on the record, and people decide.",
      seeWhatWeDo: "Se se inamde ↓",
      exploreUniverse: "Dụn̄ọde Ekondo →",
    },
    statsStrip: {
      nothingErased: "Idoho se ẹfọnde.",
      absenceProven: "Ekeme ndiwụt ke iduhe.",
      peopleDecide: "AI ọnọ ekikere. Owo ebiere.",
    },
    whatWeDo: {
      sectionTag: "IBET UBỌP SYSTEM",
      sectionTitle: "Se inamde",
      sectionSubtitle: "Kpukpru se idude mi edi se ẹkemede ndise nnyụn̄ ndụn̄ọde.",
      cards: [
        {
          id: "answer-from-what-we-hold",
          title: "Inọ ibọrọ ito se ikamade.",
          description: "Mbọrọ eto ke ifiọk eke ewetde, ye ebiet emi ẹbọde. Edieke se ẹyomde miduhe, system ayadọhọ onyụn̄ owụt ndụn̄ọde esie.",
          status: "Built",
          howToCheckLabel: "Nte ẹkpedụn̄ọde →",
        },
        {
          id: "keep-the-record-straight",
          title: "Inam nwed etịm asana.",
          description: "Ẹnanam ndutịme an̄wa-an̄wa. Ndutịme ye edinam emi ẹkpụhọde eyedu ke nwed.",
          status: "Built",
          howToCheckLabel: "Nte ẹkpedụn̄ọde →",
        },
        {
          id: "keep-people-in-charge",
          title: "Owo ada usụn̄.",
          description: "System ọnọ ekikere. Se iditịmde inam akana ebet owo ebiere.",
          status: "Built",
          howToCheckLabel: "Nte ẹkpedụn̄ọde →",
        },
        {
          id: "hold-knowledge-with-consent",
          title: "Ikama ifiọk ke unyịme.",
          description: "Utom usem ye ikọ nnyịn ada ke enyịn̄ mbon eke ẹnọde, unyịme, ye unen ndisio idem. Utom pilot.",
          status: "Building",
          howToCheckLabel: "Nte ẹkpedụn̄ọde →",
        },
      ],
    },
    common: {
      howToCheck: "Nte ẹkpedụn̄ọde",
      close: "Kọbi",
      verificationMethod: "Usụn̄ Ndụn̄ọde",
      verificationSteps: "Ndadiana Ndụn̄ọde",
      status: "Idaha",
    },
  },
};
