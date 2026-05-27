import { CheckoutClient } from "@/components/checkout-client";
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

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ courseId: string; sectionId: string }>;
}) {
  const { courseId, sectionId } = await params;
  return <CheckoutClient courseId={courseId} sectionId={sectionId} />;
}
