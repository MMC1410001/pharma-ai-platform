'use client';

import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';

export default function CookieConsent() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const consent = Cookies.get('cookie_consent');
    if (!consent) {
      setShowPopup(true);
    }
  }, []);

  const handleAccept = () => {
    Cookies.set('cookie_consent', 'accepted', { expires: 365 });
    setShowPopup(false);
  };

  const handleReject = () => {
    Cookies.set('cookie_consent', 'rejected', { expires: 365 });
    setShowPopup(false);
  };

  if (!showPopup) return null;

  return (
    <div className="fixed bottom-4 left-4  bg-white shadow-lg p-4 rounded-lg z-50 max-w-xs mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
      <p className="text-sm text-gray-700">
       We only use necessary cookies to improve the website and analyse the traffic.
      </p>
      <div className="flex gap-2">
        {/* <button
          onClick={handleReject}
          className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300 text-sm"
        >
          Reject
        </button> */}
        <button
          onClick={handleAccept}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm"
        >
          OK
        </button>
      </div>
    </div>
  );
}
