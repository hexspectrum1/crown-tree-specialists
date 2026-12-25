import { Legal } from "@/components/legal";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta("/privacy-policy", "Privacy Policy", "How Crown Tree Specialists handles the personal information you provide through this website.");

export default function Privacy() {
  return (
    <Legal title="Privacy policy">
      <p>This policy explains what personal information {site.name} collects through this website, why, and what rights you have under UK data protection law.</p>
      <h2>This demonstration</h2>
      <p>This website is a demonstration. Unless it has been connected to a secure server, details entered in the quote form stay in your own browser and are not sent to anyone. Please use made-up details when you try it. The rest of this policy describes how a live version would work.</p>
      <h2>What we collect</h2>
      <p>When you use the quotation form, we ask for:</p>
      <ul><li>your name, email address, phone number and postcode</li><li>details of your property and the work you would like done</li><li>any photographs you choose to add</li><li>how you would like us to contact you</li></ul>
      <p>Our hosting provider may also keep standard server logs, including IP addresses, for security.</p>
      <h2>Why we use it</h2>
      <p>We use your details to answer your enquiry, prepare a quotation and, if you go ahead, carry out the work. Our lawful basis is taking steps at your request before entering into a contract, and our legitimate interest in running the business. We do not sell your information or use it for unrelated marketing.</p>
      <h2>Who sees it</h2>
      <p>Your details are seen by the people who handle your enquiry, and by service providers that deliver our email and host this website. If your tree is protected, we may need to share relevant details with the local planning authority. We will tell you first.</p>
      <h2>How long we keep it</h2>
      <p>Enquiries that do not lead to work are deleted after 12 months. Records of completed work are kept for as long as tax and insurance rules require.</p>
      <h2>Your rights</h2>
      <p>You can ask to see, correct, delete or restrict the use of your information, object to how we use it, or ask for a copy in a portable format. Email <a href={`mailto:${site.email}`}>{site.email}</a> and we will respond within one month.</p>
      <p>If you are unhappy with how we have handled your information, you can complain to the <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">Information Commissioner&rsquo;s Office</a>.</p>
    </Legal>
  );
}
