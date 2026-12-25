import React from 'react';

const PrivacyPolicy = () => {
  return (
   <div className="mt-8 sm:mt-10 md:mt-12 lg:mt-16 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 prose prose-base sm:prose-lg dark:prose-invert">
  <h1 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold">Privacy Policy</h1>
  <p><strong>Effective Date:</strong> May 21, 2025</p>

  <p>
    <strong>Acmeai</strong> ("we", "us", or "our") is committed to respecting your privacy and protecting your data.This Privacy Policy explains how we collect, use, disclose, and protect your information when you visit our website  https://api.example.com, use our services, or interact with us in any way. 
  </p>

  <p>By using our services, you agree to the terms of this Privacy Policy.</p>

  <h3>1. Information We Collect</h3>
  <p>We may collect the following types of information:</p>
  <ul>
    <li><strong>Personal Information:</strong> Info like name, email, phone, address.</li>
    <li><strong>Usage Data:</strong> Data on IP, browser, pages visited, and diagnostics.</li>
  </ul>

  <h3>2. How We Use Your Information</h3>
  <p>We use your information to:</p>
  <ul>
    <li>Operate and maintain our services</li>
    <li>Personalise and improve our offerings</li>
    <li>Communicate and provide support</li>
    <li>Analyse trends and usage</li>
    <li>Prevent fraud and comply with laws</li>
  </ul>

  <h3>3. Sharing Your Information</h3>
  <p>
    We <strong>do not</strong> sell, trade, or share your personal info for marketing.
  </p>

  <h3>4. Data Retention</h3>
  <p>
    We retain data only as long as necessary or required by law.
  </p>

  <h3>5. Security of Your Information</h3>
  <p>
    We use encryption, access control, and audits — though no method is 100% secure.
  </p>

  <h3>6. Cookies and Tracking Technologies</h3>
  <ul>
    <li>Track user behavior and traffic</li>
    <li>Improve performance</li>
    <li>Store preferences</li>
  </ul>
  <p>Manage preferences via your browser settings.</p>

  <h3>7. Changes to This Policy</h3>
  <p>
    Updates may occur — we’ll update the “Effective Date” accordingly.
  </p>

  <h3>8. Contact Us</h3>
  <p>
    <strong>Acmeai</strong><br />
    {/* Email: user@example.com */}
      <div>
      <p>
        Email:{' '}
        <a href="mailto:user@example.com" className="text-blue-600 underline">
          user@example.com
        </a>
      </p>
    </div>
  </p>
</div>

  );
};

export default PrivacyPolicy;
