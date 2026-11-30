
import PageHero from "../../components/global/PageHero.jsx";
import ContactForm from "../../components/contact/ContactForm.jsx";

  // === CONTACT-PAGE-CONTENT ===
export default function Contact() {
  return (
    <main>
      <PageHero title="Contact Us" showLine />
      <section className="container-content py-14 text-white">
        <ContactForm />
      </section>
    </main>
  );
}