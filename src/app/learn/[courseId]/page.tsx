import { notFound } from 'next/navigation';
import { COURSES } from '@/data/courses';
import CoursePlayerClient from './CoursePlayerClient';

interface Props {
  params: {
    courseId: string;
  };
}

export function generateStaticParams() {
  return COURSES.map((course) => ({
    courseId: course.id,
  }));
}

export function generateMetadata({ params }: Props) {
  const course = COURSES.find((c) => c.id === params.courseId);
  if (!course) {
    return {
      title: 'Course Player | EduHeaven London Academy',
    };
  }
  return {
    title: `Player: ${course.title} | EduHeaven London Academy`,
    description: `Interactive learning player for ${course.title} at EduHeaven London Academy.`,
  };
}

export default function CoursePlayerPage({ params }: Props) {
  const course = COURSES.find((c) => c.id === params.courseId);
  if (!course) {
    notFound();
  }
  return <CoursePlayerClient courseId={params.courseId} />;
}
