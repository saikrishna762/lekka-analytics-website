import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { BlueprintShowcase } from "@/components/sections/BlueprintShowcase";
import { Button } from "@/components/ui/Button";

export const metadata = buildPageMetadata({
  title: "Projects & Case Studies",
  description:
    "Explore real Power BI, Tableau, Python, SQL, and Data Warehouse analytics projects built by Lekka Analytics Founder Sai Krishna.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Featured Work & Case Studies"
        title="Proven Data Analytics, BI Dashboards & ETL Engineering Projects"
        description="Real-world analytics platforms, executive Power BI & Tableau dashboards, automated Python EDA tools, and data warehouses ready to be tailored for your business."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact" variant="primary" size="md">
            Book a Free Initial Consultation
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button href="/solutions" variant="secondary" size="md">
            See Excel-to-Insights Solutions
          </Button>
        </div>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <BlueprintShowcase />
      </section>
    </>
  );
}
