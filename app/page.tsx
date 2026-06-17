import Sidebar from "@/components/Sidebar";
import MobileNav from "@/components/MobileNav";
import DashboardContent from "@/components/DashboardContent";
import HeroTile from "@/components/HeroTile";
import CourseCard from "@/components/CourseCard";
import ActivityTile from "@/components/ActivityTile";
import { getCourses } from "@/lib/getCourses";

export default async function Home() {
  const courses = await getCourses();

  return (
    <main className="min-h-screen bg-black text-white p-4 lg:p-8">

      <div className="flex gap-6">

        {/* SIDEBAR (desktop only) */}
        <Sidebar />

        {/* MAIN GRID */}
        <DashboardContent>

          <HeroTile />

          {courses.map((course) => (
            <CourseCard
              key={course.id}
              title={course.title}
              progress={course.progress}
              icon_name={course.icon_name}
            />
          ))}

          <ActivityTile />

        </DashboardContent>

      </div>

      {/* MOBILE NAV */}
      <MobileNav />

      {/* padding so bottom nav doesn't overlap */}
      <div className="h-20 lg:hidden" />

    </main>
  );
}