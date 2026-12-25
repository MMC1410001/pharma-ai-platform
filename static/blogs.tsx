import AIFORHCPENGAGEMENT from "./ai-for-hcp-engagement";
import PharmaAIReport from "./pharma-ai-report";
import RegulatoryComplianceAI from "./regulatory-compliance";


export const blogsTitle = [
  {
    slug: 'pharma-ai-Report',
    title: 'How AI Is Streamlining Pharma Operations: The Acmeai Advantage',
   // description: 'Exploring how AI is transforming enterprise operations and decision-making.',
    date: 'March 14, 2025'
  },
    {
    slug: 'ai-for-hcp-engagement',
    title: 'AI For HCP Engagement',
   // description: 'Exploring how AI is transforming enterprise operations and decision-making.',
    date: 'May 16, 2025'
  },
    {
    slug: 'regulatory-compliance',
    title: 'Regulatory Compliance and AI at Acmeai Pharma',
    //description: 'Exploring how AI is transforming enterprise operations and decision-making.',
    date: 'March 15, 2025'
  },
  ];

export const blogsContent = {
'pharma-ai-Report': {
    content: <iframe
      src="/HowAIIsStreamliningPharmaOperationsTheAcmeai.html"
      style={{ width: '100%', height: '100vh', border: 'none' }}
      title="Pharma AI Report"
    />,
    date: 'March 15, 2025'
  },
 'ai-for-hcp-engagement': {
    content: <iframe
      src="/AIFORHCPENGAGEMENT.html"
      style={{ width: '100%', height: '100vh', border: 'none' }}
      title="Pharma AI Report"
    />,
    date: 'March 15, 2025'
  },
   'regulatory-compliance': {
    content: <iframe
      src="/RegulatoryComplianceandAI.html"
      style={{ width: '100%', height: '100vh', border: 'none' }}
      title="Pharma AI Report"
    />,
    date: 'March 15, 2025'
  },
};

export const blogsNewContent = {
'pharma-ai-Report': {
   component: <PharmaAIReport />,
    date: 'March 15, 2025'
  },
 'ai-for-hcp-engagement': {
   component: <AIFORHCPENGAGEMENT />,
    date: 'March 15, 2025'
  },
   'regulatory-compliance': {
    component: <RegulatoryComplianceAI />,
    date: 'March 15, 2025'
  },
};