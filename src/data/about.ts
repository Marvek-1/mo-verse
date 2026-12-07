export interface AboutValue {
  name: string;
  text: string;
}

export interface StatutoryObject {
  code: string;
  title: string;
  description: string;
}

export interface AboutData {
  vision: string;
  mission: string;
  values: AboutValue[];
  objectives: string[];
  statutoryObjects: StatutoryObject[];
  legalName: string;
  rcNumber: string;
  jurisdiction: string;
  registeredOffice: string;
  governingAct: string;
  canonicalDescription: string;
  contactEmail: string;
  public: boolean;
  approvedBy?: string | null;
}

export const ABOUT_DATA: AboutData = {
  public: true,
  approvedBy: "Founder",
  vision: "Intelligence built from African knowledge, governed in the open, and trusted because it shows its work.",
  mission: "We build systems that answer only from what they hold, correct themselves without erasing the record, and leave consequential decisions to people.",
  values: [
    {
      name: "Memory",
      text: "Nothing is erased. Errors and their corrections both stay on the record."
    },
    {
      name: "Consent",
      text: "Knowledge is held with a named source, consent and the right to withdraw."
    },
    {
      name: "Accountability",
      text: "Every consequential decision is made by a person and recorded."
    },
    {
      name: "Humility",
      text: "We say what we do not know."
    },
    {
      name: "Reciprocity",
      text: "I am because we are."
    }
  ],
  objectives: [
    "Answers that show their sources.",
    "Every change traceable and reversible in the record.",
    "Human authorization for consequential actions.",
    "African languages and knowledge held with consent.",
    "Checkable documentation for every system."
  ],
  statutoryObjects: [
    {
      code: "Primary Object",
      title: "AI & Software Engineering",
      description: "To carry on the business of technology development, specifically the design, architecture, programming, deployment, and integration of Artificial Intelligence (AI) systems, machine learning models, algorithms, software application platforms, automated workflow engines, and geospatial data analytics software."
    },
    {
      code: "Object A",
      title: "IT Consultancy & Systems Management",
      description: "To provide information technology consulting, systems architecture design, database management, software maintenance, cloud application integration, and digital infrastructure technical services."
    },
    {
      code: "Object B",
      title: "Intellectual Property Commercialization",
      description: "To develop, acquire, register, license, hold, and commercialize proprietary digital software tools, applications, source codes, datasets, web services, and technological innovations."
    },
    {
      code: "Object C",
      title: "Incidental Operations",
      description: "To do all such other lawful things as are necessary, incidental, or conducive to the attainment of the above primary objects in full compliance with the Companies and Allied Matters Act (CAMA) 2020."
    }
  ],
  legalName: "MOSTAR INTELLIGENT SYSTEMS LTD",
  rcNumber: "RC 9753604",
  jurisdiction: "Federal Republic of Nigeria",
  registeredOffice: "Nigeria",
  governingAct: "Companies and Allied Matters Act (CAMA) 2020",
  canonicalDescription: "MoStar Intelligent Systems Ltd is a Software and Artificial Intelligence company based in Nigeria, building sovereign African intelligence systems that integrate neural intelligence, symbolic reasoning, knowledge-graph memory, voice and human-governed execution, grounded in African knowledge systems and heritage.",
  contactEmail: "flamearc@mostarsystems.com"
};
