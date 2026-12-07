import Layout from "@/shared/Layout";
import RulesGrid from "@/shared/RulesGrid";
import Reveal from "@/shared/Reveal";
import { Info } from "lucide-react";
import { Link } from "react-router-dom";

const Rule = () => (
  <Layout
    title="Rules & Regulations"
    subtitle="Please follow these guidelines to ensure a safe and enjoyable experience for all members."
    breadcrumb={[{ label: "Home", to: "/" }, { label: "Rules" }]}
  >
    <div className="container py-14 md:py-20">
      <RulesGrid />

      <Reveal className="mt-12 flex items-start gap-3 rounded-2xl border border-brand-500/30 bg-accent p-5 text-sm text-accent-foreground">
        <Info className="mt-0.5 h-5 w-5 shrink-0" />
        <p>
          Repeated violations may lead to suspension of gym membership. If you notice anything unsafe, please
          inform the gym staff or reach out via the <Link to="/contact" className="font-semibold underline underline-offset-4">contact page</Link>.
        </p>
      </Reveal>
    </div>
  </Layout>
);

export default Rule;
