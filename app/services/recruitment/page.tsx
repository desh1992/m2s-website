import { MainNav } from "@/components/navigation/main-nav"
import { Footer } from "@/components/sections/footer"
import { RecruitmentServicesShowcase } from "@/components/sections/recruitment-services-showcase"

export default function RecruitmentServicesPage() {
  return (
    <div className="min-h-screen bg-bg-primary">
      <MainNav />
      <RecruitmentServicesShowcase />
      <Footer />
    </div>
  )
}
