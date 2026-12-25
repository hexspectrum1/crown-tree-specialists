import { Legal } from "@/components/legal";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta("/terms", "Terms & Conditions", "The terms that apply to quotations and tree work from Crown Tree Specialists, and to the use of this website.");

export default function Terms() {
  return (
    <Legal title={"Terms &\nconditions"}>
      <h2>Quotations</h2>
      <p>Prices on this website are indicative starting estimates and are not offers. A written quotation sets out the work, the price and how long it remains valid. It is based on what could reasonably be seen during the assessment.</p>
      <h2>Changes to the work</h2>
      <p>If we find something that could not have been known beforehand, such as hidden decay or buried metal, we will stop, explain it and agree any change in price with you before carrying on.</p>
      <h2>Permission and ownership</h2>
      <p>You confirm that you own the tree or have the owner&rsquo;s permission. If a Tree Preservation Order, conservation area or planning condition applies, work will not begin until the necessary consent or notice period is in place.</p>
      <h2>Access and services</h2>
      <p>Please make sure we can reach the tree on the agreed day, and tell us about underground cables, pipes or drains that you know of.</p>
      <h2>Weather and safety</h2>
      <p>We may postpone work if conditions make it unsafe. We will rearrange it for the earliest suitable date.</p>
      <h2>Cancellation</h2>
      <p>If you are a consumer and agree a contract away from our premises, by phone or online, you normally have 14 days to cancel. If you ask us to start within that period, you may need to pay for work already done.</p>
      <h2>Payment</h2>
      <p>Payment terms are stated on your quotation.</p>
      <h2>Your legal rights</h2>
      <p>Nothing in these terms limits your statutory rights, or our liability for anything that cannot be limited by law. These terms are governed by the law of England and Wales.</p>
      <h2>This website</h2>
      <p>The content of this website is general information, not professional advice about a particular tree. Questions can be sent to <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </Legal>
  );
}
