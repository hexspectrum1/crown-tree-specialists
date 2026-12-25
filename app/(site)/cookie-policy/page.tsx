import { Legal } from "@/components/legal";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta("/cookie-policy", "Cookie Policy", "This website does not set advertising or analytics cookies. Read how it works.");

export default function Cookies() {
  return (
    <Legal title="Cookie policy">
      <p>Cookies are small files that a website stores on your device. Many sites use them to measure visits or show advertising.</p>
      <h2>What this website uses</h2>
      <p>This website does not set cookies. It has no analytics, advertising or social media trackers, which is why you have not been asked to accept anything.</p>
      <p>Fonts, photographs and film are served from this website itself, not from third parties. Your browser may keep copies of them so that pages load faster on your next visit.</p>
      <h2>Browser storage in this demonstration</h2>
      <p>If you submit the demonstration quote form or change something in the demo dashboard, your entries are kept in this browser&rsquo;s local storage so that the demo works. They are not sent to us. You can remove them with &ldquo;Reset demo data&rdquo; in the dashboard, or by clearing this site&rsquo;s data in your browser.</p>
      <h2>Links to other websites</h2>
      <p>If you follow a link to another site, such as our social media pages, that site may set its own cookies under its own policy.</p>
      <h2>If this changes</h2>
      <p>If we add a tool that needs non-essential cookies, we will update this page and ask for your consent first. Questions are welcome at <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </Legal>
  );
}
