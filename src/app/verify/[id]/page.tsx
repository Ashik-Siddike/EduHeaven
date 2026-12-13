import { notFound } from 'next/navigation';
import { getCertificateById, VERIFIED_CERTIFICATES } from '@/data/certificates';
import VerifyCertificatePage from '../page';

interface Props {
  params: {
    id: string;
  };
}

export function generateStaticParams() {
  return Object.keys(VERIFIED_CERTIFICATES).map((id) => ({
    id,
  }));
}

export function generateMetadata({ params }: Props) {
  const cert = getCertificateById(params.id);
  if (!cert) {
    return {
      title: 'Certificate Not Found | EduHeaven London Academy',
    };
  }
  return {
    title: `Verified Credential: ${cert.learnerName} | EduHeaven London Academy`,
    description: `Official verification record for ${cert.courseTitle} awarded to ${cert.learnerName}. Cryptographic consensus seal #849,219.`,
  };
}

export default function CertificateDetailPage({ params }: Props) {
  return <VerifyCertificatePage />;
}
