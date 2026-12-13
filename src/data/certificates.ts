import { Certificate } from '@/types';

export interface DetailedCertificate extends Certificate {
  honorific?: string;
  postNominals?: string;
  fellowship?: string;
  qualificationCode?: string;
  ofqualLevel?: string;
  ofqualRef?: string;
  cpdHours?: number;
  credits?: number;
  gpa?: string;
  academicRegistrar?: {
    name: string;
    title: string;
    signatureText: string;
  };
  facultyDean?: {
    name: string;
    title: string;
    signatureText: string;
  };
  merkleRoot?: string;
  txHash?: string;
  blockNumber?: number;
  blockConfirmations?: number;
  did?: string;
  cohort?: string;
  specimenId?: string;
  modules?: Array<{
    name: string;
    score: number;
    credits: number;
    grade: string;
    description: string;
  }>;
  capstone?: {
    title: string;
    supervisor: string;
    score: number;
    grade: string;
  };
}

export const VERIFIED_CERTIFICATES: Record<string, DetailedCertificate> = {
  'EHL-2025-9841': {
    id: 'cert-thorne',
    certificateNumber: 'EHL-2025-9841',
    learnerName: 'Dr. Eleanor Thorne',
    honorific: 'Dr.',
    postNominals: 'CEng, FBCS',
    fellowship: 'Scholar of Wolfson Trust',
    courseTitle: 'Postgraduate Diploma in Cloud Architecture & Virtual Infrastructure',
    issueDate: '14 February 2025',
    completionScore: 98.4,
    grade: 'Awarded with Distinction',
    status: 'VERIFIED',
    awardingBody: 'EduHeaven London Academy — Faculty of Advanced Technology & Systems Engineering',
    credentialUrl: 'https://verify.eduheaven.ac.uk/EHL-2025-9841',
    cryptographicHash: '0x849219b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d90',
    qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=https://verify.eduheaven.ac.uk/EHL-2025-9841',
    qualificationCode: 'OFQ-L7-CLOUD-401',
    ofqualLevel: 'Ofqual Framework Level 7 (RQF Level 7 Masters Equivalent)',
    ofqualRef: 'QAN 603/4921/8',
    cpdHours: 40,
    credits: 120,
    gpa: '3.96 / 4.0',
    cohort: 'Michaelmas 2024–2025',
    specimenId: '0092-ENG-LON',
    merkleRoot: '0x9f18a23d8c11e74100778a2e5c898b04aef7210e741029cba0018aef82b90412',
    txHash: '0x849219b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d90',
    blockNumber: 849219,
    blockConfirmations: 14208,
    did: 'did:cheqd:mainnet:ehl-9841-thorne',
    academicRegistrar: {
      name: 'Prof. Robert Sterling',
      title: 'Academic Registrar & Senate Chair',
      signatureText: 'R. Sterling, FAcSS',
    },
    facultyDean: {
      name: 'Dr. Alistair Vance, PhD',
      title: 'Dean of Computing & Faculty Lead',
      signatureText: 'Alistair Vance, DPhil',
    },
    modules: [
      {
        name: 'Enterprise Multi-Cloud Foundations',
        score: 98,
        credits: 30,
        grade: 'High Distinction',
        description: 'AWS / Azure / GCP Topologies, VPC Peering & Interconnect',
      },
      {
        name: 'IaC with Terraform & Terragrunt',
        score: 95,
        credits: 30,
        grade: 'Distinction',
        description: 'Immutable Infrastructure Automation & Policy-as-Code',
      },
      {
        name: 'Multi-Region Hybrid Topology & Transit Gateway',
        score: 96,
        credits: 30,
        grade: 'Distinction',
        description: 'SD-WAN, DirectConnect & ExpressRoute Architecture',
      },
      {
        name: 'Zero-Trust Identity, SPIRE & Cryptography',
        score: 94,
        credits: 30,
        grade: 'Distinction',
        description: 'mTLS, KMS, Hardware Security Modules (HSM) & UK Sovereign Compliance',
      },
    ],
    capstone: {
      title: 'London Tier-1 Bank Hybrid Resiliency Migration: Chaos-Tested Architecture Under FCA Operational Resilience Mandate',
      supervisor: 'Prof. Robert Sterling, FAcSS',
      score: 99.2,
      grade: 'Passed with Highest Honors',
    },
  },
  'EH-2026-882190': {
    id: 'cert-1',
    certificateNumber: 'EH-2026-882190',
    learnerName: 'Jonathan Sterling, MEng',
    honorific: 'Mr.',
    postNominals: 'MEng (Cantab), MIET',
    fellowship: 'Senior Cloud Systems Architect',
    courseTitle: 'AWS & Azure Hybrid Cloud Solutions Architect Diploma (Level 7 Postgraduate)',
    issueDate: '14 October 2026',
    completionScore: 98.4,
    grade: 'Awarded with Distinction',
    status: 'VERIFIED',
    awardingBody: 'EduHeaven London Academy & UK Academic Standards Senate',
    credentialUrl: 'https://verify.eduheaven.ac.uk/EH-2026-882190',
    cryptographicHash: '0x8f9c2d1b74a382e0591f4a9b2d4c6e8012f459ba38201948acde67018329bc01',
    qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=https://verify.eduheaven.ac.uk/EH-2026-882190',
    qualificationCode: 'OFQ-L7-CLOUD-401',
    ofqualLevel: 'Ofqual Framework Level 7 (RQF Level 7 Masters Equivalent)',
    ofqualRef: 'QAN 603/4921/8',
    cpdHours: 40,
    credits: 120,
    gpa: '3.98 / 4.0',
    cohort: 'Michaelmas 2026',
    specimenId: '0142-ENG-LON',
    merkleRoot: '0x7e29a1b023f9901bca280148acff102948bcde901840291ba2910849bacde710',
    txHash: '0x8f9c2d1b74a382e0591f4a9b2d4c6e8012f459ba38201948acde67018329bc01',
    blockNumber: 914201,
    blockConfirmations: 8940,
    did: 'did:cheqd:mainnet:ehl-8821-sterling',
    academicRegistrar: {
      name: 'Prof. Robert Sterling',
      title: 'Academic Registrar & Senate Chair',
      signatureText: 'R. Sterling, FAcSS',
    },
    facultyDean: {
      name: 'Dr. Alistair Vance, PhD',
      title: 'Dean of Computing & Faculty Lead',
      signatureText: 'Alistair Vance, DPhil',
    },
    modules: [
      {
        name: 'Enterprise Multi-Cloud Architecture',
        score: 99,
        credits: 30,
        grade: 'High Distinction',
        description: 'Multi-account AWS Control Tower & Azure Landing Zones',
      },
      {
        name: 'Sovereign Cloud & UK GDPR Compliance',
        score: 98,
        credits: 30,
        grade: 'Distinction',
        description: 'Data Sovereignty, Schrems II & Bank of England Resilience',
      },
    ],
  },
  'EH-2026-440192': {
    id: 'cert-2',
    certificateNumber: 'EH-2026-440192',
    learnerName: 'Sarah Jenkins, BSc',
    honorific: 'Ms.',
    postNominals: 'BSc (Hons), CISSP',
    fellowship: 'Lead Security Operations Engineer',
    courseTitle: 'Executive Cyber Threat Intelligence & Incident Response Mastery',
    issueDate: '02 November 2026',
    completionScore: 94.2,
    grade: 'Awarded with Merit',
    status: 'VERIFIED',
    awardingBody: 'EduHeaven London Academy Cyber Defense Council',
    credentialUrl: 'https://verify.eduheaven.ac.uk/EH-2026-440192',
    cryptographicHash: '0x71a2e45bf9012384a6c8e9b0123456789abcdef0123456789abcdef012345678',
    qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=https://verify.eduheaven.ac.uk/EH-2026-440192',
    qualificationCode: 'OFQ-L7-CYBER-882',
    ofqualLevel: 'Ofqual Framework Level 7',
    ofqualRef: 'QAN 603/5109/2',
    cpdHours: 35,
    credits: 90,
    gpa: '3.82 / 4.0',
    cohort: 'Michaelmas 2026',
    specimenId: '0189-CYB-LON',
    merkleRoot: '0x12a849bca02981df9804bcde71a28901bfa829104bcdef9012384910283bcde1',
    txHash: '0x71a2e45bf9012384a6c8e9b0123456789abcdef0123456789abcdef012345678',
    blockNumber: 928410,
    blockConfirmations: 6112,
    did: 'did:cheqd:mainnet:ehl-4401-jenkins',
    academicRegistrar: {
      name: 'Prof. Robert Sterling',
      title: 'Academic Registrar & Senate Chair',
      signatureText: 'R. Sterling, FAcSS',
    },
    facultyDean: {
      name: 'Dr. Alistair Vance, PhD',
      title: 'Dean of Computing & Faculty Lead',
      signatureText: 'Alistair Vance, DPhil',
    },
  },
};

export function getCertificateById(id: string): DetailedCertificate | undefined {
  const cleanId = id.trim().toUpperCase();
  // Exact match
  if (VERIFIED_CERTIFICATES[cleanId]) {
    return VERIFIED_CERTIFICATES[cleanId];
  }
  // Loose search
  return Object.values(VERIFIED_CERTIFICATES).find(
    (c) =>
      c.certificateNumber.toUpperCase() === cleanId ||
      c.certificateNumber.toUpperCase().includes(cleanId) ||
      c.cryptographicHash.toLowerCase() === id.toLowerCase()
  );
}

export function getAllCertificates(): DetailedCertificate[] {
  return Object.values(VERIFIED_CERTIFICATES);
}
