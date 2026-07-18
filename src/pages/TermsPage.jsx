import React from 'react';
import { motion } from 'framer-motion';

const TermsPage = () => {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-10">
          Terms of Use
        </h1>
        
        <div className="prose dark:prose-invert max-w-3xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
          <p>Last updated: November 13, 2025</p>

          <p>
            Welcome to the Millions for Missions website. By accessing our website and using our services, you agree to be bound by these Terms of Use. Please read them carefully.
          </p>

          <h2>1. Acceptance of Terms</h2>
          <p>
            By using this site, you confirm that you have read, understood, and agree to these Terms of Use in their entirety. If you do not agree to these terms, please do not use the site.
          </p>

          <h2>2. Use of the Site</h2>
          <p>
            You agree to use the site only for lawful purposes and in a manner that does not infringe on the rights of, or restrict or inhibit the use and enjoyment of the site by, any third party. Prohibited behavior includes harassing, transmitting obscene or offensive content, or disrupting the normal flow of dialogue within the site.
          </p>

          <h2>3. User Accounts</h2>
          <p>
            If you create an account on our site, you are responsible for maintaining the security of your account and for all activities that occur under the account. You must notify us immediately of any unauthorized use of your account or any other breach of security. Millions for Missions will not be liable for any acts or omissions by you, including any damages of any kind incurred as a result of such acts or omissions.
          </p>
          
          <h2>4. Donations</h2>
          <p>
            All donations made through our site are processed by secure third-party payment service providers (e.g., PayPal, Stripe). Millions for Missions does not store your credit card information. Donations are generally non-refundable. If you have any questions regarding a donation, please contact us.
          </p>

          <h2>5. Intellectual Property</h2>
          <p>
            The content of this site, including but not limited to text, graphics, logos, images, as well as their compilation, and any software used on the site, is the property of Millions for Missions or its content suppliers and is protected by copyright and other intellectual property laws.
          </p>

          <h2>6. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by applicable law, Millions for Missions shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including, without limitation, loss of profits, resulting from your use of the site or our services.
          </p>

          <h2>7. Changes to Terms of Use</h2>
          <p>
            Millions for Missions reserves the right to modify these Terms of Use at any time. We will notify you of any changes by posting the new Terms of Use on this page. Your continued use of the site after such changes constitutes your acceptance of the new Terms of Use.
          </p>

          <h2>8. Governing Law</h2>
          <p>
            These Terms of Use are governed by and construed in accordance with the laws of the country/jurisdiction where Millions for Missions is registered, without regard to its conflict of law provisions.
          </p>

          <h2>9. Contact</h2>
          <p>
            If you have any questions about these Terms of Use, please contact us via the information provided on our contact page.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default TermsPage;