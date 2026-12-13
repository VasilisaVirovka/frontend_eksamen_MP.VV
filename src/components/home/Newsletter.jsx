
import NewsletterForm from "./NewsletterForm";

export default function Newsletter() {
  return (
    <section className="w-full bg-black px-5 py-8 text-white sm:px-8 sm:py-16">
      <div className="mx-auto max-w-[390px] text-center md:max-w-[760px]">
        {/* Heading */}
        <h2 className="text-[15px] font-medium uppercase leading-tight tracking-wide md:text-[20px]">
          Want the latest night club news
        </h2>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-[290px] text-[16px] font-medium leading-[1.5] md:mt-4 md:max-w-none md:text-[17px]">
          Subscribe to our newsletter
          <br className="md:hidden" />
          <span className="hidden md:inline"> </span>
          and never miss an{" "}
          <span className="text-[var(--color-primary)]">
            Event
          </span>
        </p>

        {/* Interactive form */}
        <NewsletterForm />
      </div>
    </section>
  );
}
