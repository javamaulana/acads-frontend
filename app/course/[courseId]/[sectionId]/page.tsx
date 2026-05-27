import { CourseViewer } from "@/components/course-viewer";
import { courses } from "@/lib/mock-data";

export function generateStaticParams() {
  return courses.flatMap((course) =>
    course.chapters.flatMap((chapter) =>
      chapter.sections.map((section) => ({
        courseId: course.id,
        sectionId: section.id,
      })),
    ),
  );
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ courseId: string; sectionId: string }>;
}) {
  const { courseId, sectionId } = await params;
  return <CourseViewer courseId={courseId} sectionId={sectionId} />;
}
