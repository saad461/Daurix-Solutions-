import React from "react";
import { Section } from "@/components/layout/Section";

export default function PrivacyPage() {
  return (
    <div>
      <Section className="pt-32 md:pt-40">
        <h1 className="text-4xl md:text-6xl font-bold mb-12 font-montserrat">Privacy Policy</h1>
        <div className="prose prose-invert max-w-none text-brand-offwhite/70 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Introduction</h2>
            <p>
              Welcome to Daurix Solutions. We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about this privacy notice, or our practices with regards to your personal information, please contact us at info@daurixsolutions.com.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. Information We Collect</h2>
            <p>
              We collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our products and services, when you participate in activities on the Website or otherwise when you contact us.
            </p>
            <p className="mt-4">
              The personal information that we collect depends on the context of your interactions with us and the Website, the choices you make and the products and features you use. The personal information we collect may include the following:
            </p>
            <ul className="list-disc ml-6 mt-4 space-y-2">
              <li>Name and Contact Data (Email address, phone number, company name).</li>
              <li>Project requirements and business information shared via our contact form or AI advisor.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">3. How We Use Your Information</h2>
            <p>
              We use personal information collected via our Website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.
            </p>
            <ul className="list-disc ml-6 mt-4 space-y-2">
              <li>To facilitate account creation and logon process.</li>
              <li>To send administrative information to you.</li>
              <li>To fulfill and manage your project inquiries.</li>
              <li>To improve our services and website experience.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">4. Sharing Your Information</h2>
            <p>
              We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">5. Contact Us</h2>
            <p>
              If you have questions or comments about this notice, you may email us at info@daurixsolutions.com.
            </p>
          </section>
        </div>
      </Section>
    </div>
  );
}
