import Hero from '@/components/sections/Hero';
import Introduction from '@/components/sections/Introduction';
import TrustedAI from '@/components/sections/TrustedAI';
import UseCases from '@/components/sections/UseCases';
import AgenticStack from '@/components/sections/AgenticStack';
import Testimonial from '@/components/sections/Testimonial';
import Comparison from '@/components/sections/Comparison';
import AboutAcmeai from '@/components/sections/AboutAcmeai';
import FAQSection from '@/components/sections/FAQSection';
import StatsSection from '@/components/sections/StatsSection';
import LiveKitClient from '@/components/JoinRoom';
import BlogPage from '@/components/blogPage';

export default function Home() {
  const identity = 'user-789'; // dynamic or from auth
  const roomName = 'healthcare-room-6637';
  const userName = 'Vinayak';
  return (
    // <div className="min-h-screen max-w-full">
    <div className='w-full min-h-screen overflow-x-hidden'>
      <Hero />
      <StatsSection/>
      <Introduction />
      <TrustedAI />
      <UseCases />
      <AgenticStack />
      {/* <Testimonial /> */}
      <Comparison />
      <AboutAcmeai />
      <FAQSection/>
       {/* <LiveKitClient identity={identity} roomName={roomName} userName={userName} />
       <BlogPage/> */}
    </div>
  );
}