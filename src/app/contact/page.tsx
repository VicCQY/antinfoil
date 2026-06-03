import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the AnTinfoil team.",
};

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="font-serif text-3xl sm:text-4xl text-navy mb-6">Contact Us</h1>

      <div className="prose mb-12">
        <p>
          Have a myth you want investigated? Found an error in one of our
          articles? Want to collaborate? We would love to hear from you.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-8">
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="font-semibold text-navy mb-2">Email</h3>
          <p className="text-gray-600 text-sm mb-3">
            For tips, corrections, and general inquiries.
          </p>
          <a
            href="mailto:hello@antinfoil.com"
            className="text-teal-dark hover:text-teal font-medium"
          >
            hello@antinfoil.com
          </a>
        </div>

        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="font-semibold text-navy mb-2">Social</h3>
          <p className="text-gray-600 text-sm mb-3">
            Follow us for updates and discussions.
          </p>
          <div className="flex gap-4">
            <a
              href="https://twitter.com/antinfoil"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-dark hover:text-teal font-medium"
            >
              Twitter / X
            </a>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 sm:col-span-2">
          <h3 className="font-semibold text-navy mb-2">Submit a Myth</h3>
          <p className="text-gray-600 text-sm">
            Know a widely-believed claim that deserves scrutiny? Send us the
            details at{" "}
            <a
              href="mailto:tips@antinfoil.com"
              className="text-teal-dark hover:text-teal font-medium"
            >
              tips@antinfoil.com
            </a>{" "}
            and we will look into it. Include any sources or context you have
            &mdash; it helps us get started faster.
          </p>
        </div>
      </div>
    </div>
  );
}
