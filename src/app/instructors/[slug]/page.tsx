import { notFound } from 'next/navigation';
import { INSTRUCTORS } from '@/data/instructors';
import FacultyProfileClient from './FacultyProfileClient';

interface Props {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return INSTRUCTORS.map((instructor) => ({
    slug: instructor.slug,
  }));
}

export function generateMetadata({ params }: Props) {
  const instructor = INSTRUCTORS.find((i) => i.slug === params.slug);
  if (!instructor) {
    return {
      title: 'Faculty Member Not Found | EduHeaven London Academy',
    };
  }
  return {
    title: `${instructor.name} | Faculty Fellow | EduHeaven London Academy`,
    description: `${instructor.name}, ${instructor.title} at EduHeaven London Academy. ${instructor.bio}`,
  };
}

export default function FacultyProfilePage({ params }: Props) {
  const instructor = INSTRUCTORS.find((i) => i.slug === params.slug);
  if (!instructor) {
    notFound();
  }
  return <FacultyProfileClient slug={params.slug} />;
}
