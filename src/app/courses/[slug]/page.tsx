import { COURSES } from '@/data/courses';
import CourseDetailClient from './CourseDetailClient';

export function generateStaticParams() {
  return COURSES.map((course) => ({
    slug: course.slug,
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const course = COURSES.find((c) => c.slug === params.slug) || COURSES[0];
  return {
    title: `${course.title} | EduHeaven London Academy`,
    description: course.subtitle,
  };
}

export default function CourseDetailPage({ params }: { params: { slug: string } }) {
  return <CourseDetailClient slug={params.slug} />;
}
