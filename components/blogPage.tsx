'use client';

import { useEffect, useState } from 'react';
import { ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BlogPage() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-screen-xl mx-auto px-4 md:px-6 lg:px-8 py-8">
      {/* Blog Title */}
      <h1 className="text-4xl font-bold mb-2 text-center">Blog Title</h1>

      {/* Meta Description */}
      <p className="text-sm text-muted-foreground mb-6">
        Meta Description<br />
        Author | Date Posted | Max read time
      </p>

      {/* Featured Image */}
      <div className="w-full h-64 bg-gray-200 mb-8 rounded-md"></div>

      {/* Blog Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Body */}
        <div className="lg:col-span-9">
          <div className="prose dark:prose-invert max-w-none">
            <h2>Introduction</h2>
            <p>Content goes here. If content is too long, include visual content.</p>
          </div>

          {/* FAQ Section */}
          <div className="mt-12">
            <h3 className="text-xl font-semibold mb-2">FAQ Section (optional for SEO/GEO)</h3>
            <p>FAQ content...</p>
          </div>

          {/* Conclusion */}
          <div className="mt-12">
            <h3 className="text-xl font-semibold mb-2">Conclusion / Summary</h3>
            <p>Summary content...</p>
          </div>

          {/* Acmeai CTA */}
          <div className="mt-12 p-4 bg-yellow-100 rounded-lg">
            <p className="font-semibold">Clear CTA statement / Answering how Acmeai can help</p>
          </div>

          {/* Final CTA */}
          <div className="mt-6 p-4 bg-blue-100 rounded-lg">
            <p className="font-semibold">CTA - (Newsletter / Contact Us / Book a demo)</p>
          </div>
        </div>

        {/* Right Table of Contents (Only on large screens) */}
        <div className="hidden lg:block lg:col-span-3">
          <div className="sticky top-20 p-4 border rounded-md bg-white dark:bg-neutral-900 shadow-md">
            <h4 className="font-semibold mb-2">Table of Contents</h4>
            <ul className="text-sm space-y-1">
              <li><a href="#">Introduction</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Conclusion</a></li>
              <li><a href="#">CTA</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScroll && (
        <Button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 rounded-full p-2 shadow-lg bg-primary text-white hover:bg-primary/90"
          size="icon"
        >
          <ChevronUp size={20} />
        </Button>
      )}
    </div>
  );
}
