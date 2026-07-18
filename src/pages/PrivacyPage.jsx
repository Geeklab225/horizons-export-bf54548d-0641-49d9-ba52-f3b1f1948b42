import React from 'react';
import { motion } from 'framer-motion';

const PrivacyPage = () => {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-10">
          Privacy Policy
        </h1>
        
        <div className="prose dark:prose-invert max-w-3xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
          <p>Last updated: November 13, 2025</p>

          <p>
            Millions for Missions ("us", "we", or "our") is committed to protecting the privacy of our website visitors and service users. This Privacy Policy explains how we collect, use, disclose, and protect your personal information.
          </p>

          <h2>1. Information We Collect</h2>
          <p>We may collect the following types of information:</p>
          <ul>
            <li>
              <strong>Personally Identifiable Information:</strong> Name, email address, mailing address, phone number, and other information you voluntarily provide when creating an account, making a donation, or contacting us.
            </li>
            <li>
              <strong>Log Information:</strong> IP address, browser type, operating system, pages visited, access dates and times, and other traffic data.
            </li>
            <li>
              <strong>Donation Information:</strong> Donation amount, date, and transaction information (payment details are processed by our third-party providers and are not stored by us).
            </li>
            <li>
              <strong>Cookies and Similar Technologies:</strong> We use cookies to enhance your experience on our site. You can control cookies through your browser settings.
            </li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <p>We use the collected information to:</p>
          <ul>
            <li>Provide, operate, and maintain our website and services.</li>
            <li>Process your donations and send confirmations.</li>
            <li>Communicate with you, including responding to your inquiries and sending newsletters (if you have consented).</li>
            <li>Improve our website, services, and fundraising efforts.</li>
            <li>Prevent fraud and ensure the security of our site.</li>
            <li>Comply with our legal obligations.</li>
          </ul>

          <h2>3. Sharing Your Information</h2>
          <p>We do not sell, trade, or rent your personal information to third parties. We may share your information with:</p>
          <ul>
            <li>
              <strong>Third-Party Service Providers:</strong> Who help us operate our website, process payments, or conduct our business (e.g., Supabase for authentication and database, PayPal/Stripe for donations). These providers only have access to your information to perform these tasks on our behalf and are obligated not to disclose or use it for other purposes.
            </li>
            <li>
              <strong>Legal Authorities:</strong> If required by law or if we believe in good faith that such action is necessary to comply with a legal obligation.
            </li>
          </ul>
          
          <h2>4. Data Security</h2>
          <p>
            We implement reasonable security measures to protect your personal information from unauthorized access, use, or disclosure. However, no method of transmission over the Internet or electronic storage is 100% secure.
          </p>

          <h2>5. Your Data Protection Rights</h2>
          <p>
            Depending on your jurisdiction, you may have certain rights regarding your personal information, such as the right to access, correct, delete, or restrict processing. To exercise these rights, please contact us.
          </p>
          
          <h2>6. Data Retention</h2>
          <p>
            We will retain your personal information for as long as necessary to fulfill the purposes described in this policy, unless a longer retention period is required or permitted by law.
          </p>

          <h2>7. Links to Other Sites</h2>
          <p>
            Our site may contain links to other websites that are not operated by us. If you click on a third-party link, you will be directed to that third-party's site. We strongly advise you to review the privacy policy of every site you visit.
          </p>

          <h2>8. Changes to This Privacy Policy</h2>
          <p>
            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
          </p>

          <h2>9. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us via the information provided on our contact page.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default PrivacyPage;