import { FAQSection, ContactFormSection } from "./sections";

function HelpPage() {
  return (
    <div className="flex flex-col gap-24 py-16 items-center">
      <FAQSection />
      <ContactFormSection />
    </div>
  );
}

export default HelpPage;
