import LandingPage from "@/components/LandingPage/LandingPage";
import getEvents from "@/payload-find/getEvents";

export default async function Home() {
    const data = await getEvents()
    const now = new Date();
    const currentYear = now.getFullYear();
    // A tanév szeptemberben kezdődik.
    const academicYearStart = now.getMonth() >= 8 ? currentYear : currentYear - 1;

    return (
        <LandingPage data={data} currentYear={currentYear} academicYearStart={academicYearStart} />
    );
}
