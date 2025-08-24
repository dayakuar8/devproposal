
import React, { useState } from 'react';
import { ProposalForm } from './components/ProposalForm';
import { ProposalPreview } from './components/ProposalPreview';
import { ProposalData } from './types';
import { downloadProposalAsPdf } from './services/pdfService';

const initialProposalData: ProposalData = {
  clientName: 'Jane Doe',
  clientCompany: 'Creative Solutions Inc.',
  date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
  userStrengths: [
    { id: crypto.randomUUID(), title: '10+ Years of Experience', description: 'I bring a decade of specialized expertise in delivering high-impact SEO results for businesses of all sizes.' },
    { id: crypto.randomUUID(), title: 'Upwork Top-Rated Plus', description: 'This elite status is held by the top 3% of talent on Upwork, reflecting a strong history of successful projects and client satisfaction.' },
    { id: crypto.randomUUID(), title: 'Proven Expertise', description: 'My background as an SEO, Guest Post, and Backlink Expert ensures a holistic approach to improving your website\'s authority and search ranking.' },
    { id: crypto.randomUUID(), title: 'Transparent & Data-Driven', description: 'I believe in clear communication and providing regular reports to track progress and demonstrate the value of our SEO efforts.' }
  ],
  monthlyRate: 225
};

const App: React.FC = () => {
  const [proposalData, setProposalData] = useState<ProposalData>(initialProposalData);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 100));
      await downloadProposalAsPdf('proposal-preview', `Proposal_for_${proposalData.clientCompany.replace(/\s+/g, '_')}`);
    } catch (error) {
      console.error("Failed to download PDF:", error);
      alert("There was an error generating the PDF. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="bg-slate-900 text-white min-h-screen font-sans antialiased">
      <header className="bg-slate-800 shadow-lg p-4 flex justify-between items-center sticky top-0 z-10 border-b border-slate-700">
        <h1 className="text-xl sm:text-2xl font-bold text-cyan-400">Personalized Proposal Generator</h1>
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 flex items-center disabled:bg-slate-600 disabled:cursor-not-allowed transform hover:scale-105"
        >
          {isDownloading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </>
          ) : (
             <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                Download PDF
            </>
          )}
        </button>
      </header>
      <main className="grid lg:grid-cols-2 gap-8 p-4 sm:p-8">
        <ProposalForm data={proposalData} setData={setProposalData} />
        <div className="lg:max-h-[calc(100vh-120px)] lg:overflow-y-auto rounded-lg bg-slate-800 p-2">
           <ProposalPreview data={proposalData} />
        </div>
      </main>
    </div>
  );
};

export default App;
