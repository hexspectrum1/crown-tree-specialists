import { Footer } from "@/components/footer";
import { PageMotion } from "@/components/page-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <PageMotion>
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <Footer />
    </PageMotion>
  );
}
