import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  console.log('App component is rendering');
  const [question, setQuestion] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [showDownloadPage, setShowDownloadPage] = useState(false);
  const [showHeaderLogo, setShowHeaderLogo] = useState(false);

  // Ensure input is focused when component mounts
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  // Handle scroll to show/hide header logo
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setShowHeaderLogo(scrollY > 200); // Show header logo after scrolling 200px
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const [liveStats, setLiveStats] = useState({
    totalTenders: 1247,
    totalValue: 2.8,
    newToday: 23,
    preQualified: 156
  });
  const [flashingIndexes, setFlashingIndexes] = useState<number[]>([]);

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        totalTenders: prev.totalTenders + Math.floor(Math.random() * 3),
        totalValue: prev.totalValue + (Math.random() * 0.1),
        newToday: prev.newToday + (Math.random() > 0.8 ? 1 : 0),
        preQualified: prev.preQualified + (Math.random() > 0.9 ? 1 : 0)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly pick 2-3 bars to flash red
      const allIndexes = Array.from({ length: 12 }, (_, i) => i);
      const shuffled = allIndexes.sort(() => 0.5 - Math.random());
      setFlashingIndexes(shuffled.slice(0, 3));
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim()) {
      setIsThinking(true);
      
      // Clear the question field
      setQuestion('');
      
      // Simulate thinking/processing time
      setTimeout(() => {
        setIsThinking(false);
        // Open Tally form instead of custom modal
        const tallyButton = document.querySelector('[data-tally-open="mY1Nzq"]') as HTMLButtonElement;
        if (tallyButton) {
          tallyButton.click();
        }
      }, 2000);
    }
  };


  const scrollToSignup = () => {
    const signupSection = document.getElementById('signup-section');
    signupSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleReportDownload = () => {
    // Here you would typically handle the report download/signup
    scrollToSignup();
  };

  const handleDownloadReport = () => {
    try {
      // Create a temporary link to download the report
      const link = document.createElement('a');
      link.href = '/bahrain-market-report-2024.pdf';
      link.download = 'Bahrain-Market-Report-2024-2025.pdf';
      link.target = '_blank'; // Open in new tab if download fails
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Show success message
      alert('Report download started! Check your downloads folder.');
    } catch (error) {
      // Fallback: open in new tab
      window.open('/bahrain-market-report-2024.pdf', '_blank');
    }
  };

  // GCC Country Flag Components
  const UAEFlag = () => (
    <div className="w-6 h-6 rounded-full overflow-hidden border-2 border-white shadow-sm">
      <div className="w-full h-full relative">
        <div className="absolute top-0 left-0 w-1/4 h-full bg-coral-600"></div>
        <div className="absolute top-0 right-0 w-3/4 h-full">
          <div className="w-full h-1/3 bg-green-600"></div>
          <div className="w-full h-1/3 bg-white"></div>
          <div className="w-full h-1/3 bg-black"></div>
        </div>
      </div>
    </div>
  );

  const SaudiFlag = () => (
    <div className="w-6 h-6 rounded-full overflow-hidden border-2 border-white shadow-sm bg-green-700 flex items-center justify-center relative">
      {/* Sword */}
      <div className="absolute bottom-2 left-2 right-2 h-1 bg-white rounded-full" style={{ width: '60%', left: '20%' }}></div>
      {/* Arabic script (simplified as white lines) */}
      <div className="absolute top-2 left-2 right-2 flex flex-col gap-0.5 items-center" style={{ width: '60%', left: '20%' }}>
        <div className="w-4 h-0.5 bg-white rounded"></div>
        <div className="w-3 h-0.5 bg-white rounded"></div>
        <div className="w-2 h-0.5 bg-white rounded"></div>
      </div>
    </div>
  );

  const QatarFlag = () => (
    <div className="w-6 h-6 rounded-full overflow-hidden border-2 border-white shadow-sm">
      <div className="w-full h-full relative bg-white">
        <div className="absolute left-0 top-0 w-1/3 h-full bg-coral-800"></div>
        <div className="absolute left-1/3 top-0 w-2/3 h-full bg-white"></div>
      </div>
    </div>
  );

  const KuwaitFlag = () => (
    <div className="w-6 h-6 rounded-full overflow-hidden border-2 border-white shadow-sm">
      <div className="w-full h-full relative">
        <div className="absolute top-0 left-0 w-1/4 h-full bg-black"></div>
        <div className="absolute top-0 right-0 w-3/4 h-full">
          <div className="w-full h-1/3 bg-green-600"></div>
          <div className="w-full h-1/3 bg-white"></div>
          <div className="w-full h-1/3 bg-coral-600"></div>
        </div>
      </div>
    </div>
  );

  const OmanFlag = () => (
    <div className="w-6 h-6 rounded-full overflow-hidden border-2 border-white shadow-sm">
      <div className="w-full h-full relative">
        <div className="absolute top-0 left-0 w-1/4 h-full bg-coral-600"></div>
        <div className="absolute top-0 right-0 w-3/4 h-full">
          <div className="w-full h-1/3 bg-white"></div>
          <div className="w-full h-1/3 bg-coral-600"></div>
          <div className="w-full h-1/3 bg-green-600"></div>
        </div>
      </div>
    </div>
  );

  const BahrainFlag = () => (
    <div className="w-6 h-6 rounded-full overflow-hidden border-2 border-white shadow-sm">
      <div className="w-full h-full relative bg-white">
        <div className="absolute left-0 top-0 w-1/3 h-full bg-coral-600"></div>
        <div className="absolute left-1/3 top-0 w-2/3 h-full bg-white"></div>
      </div>
    </div>
  );

  // Replace the static dashboard with a dynamic, animated pipeline
  const sampleOpportunities = [
    { id: 1, title: 'IT Infrastructure Upgrade', value: '$1.2M', location: 'Riyadh', ministry: 'Ministry of Transportation', country: 'Saudi Arabia', expiryDate: '2024-08-15', contractDate: '2024-09-01' },
    { id: 2, title: 'Hospital Cleaning Services', value: '$400K', location: 'Dubai', ministry: 'Ministry of Health', country: 'UAE', expiryDate: '2024-08-10', contractDate: '2024-08-25' },
    { id: 3, title: 'School Bus Fleet', value: '$2.1M', location: 'Manama', ministry: 'Ministry of Education', country: 'Bahrain', expiryDate: '2024-08-20', contractDate: '2024-09-05' },
    { id: 4, title: 'Airport Security Systems', value: '$950K', location: 'Jeddah', ministry: 'Ministry of Interior', country: 'Saudi Arabia', expiryDate: '2024-08-18', contractDate: '2024-09-02' },
    { id: 5, title: 'Smart Meter Rollout', value: '$3.5M', location: 'Abu Dhabi', ministry: 'Ministry of Electricity & Water', country: 'UAE', expiryDate: '2024-08-22', contractDate: '2024-09-10' },
    { id: 6, title: 'Road Maintenance', value: '$800K', location: 'Dammam', ministry: 'Ministry of Works', country: 'Saudi Arabia', expiryDate: '2024-08-12', contractDate: '2024-08-28' },
    { id: 7, title: 'Digital Marketing Campaign', value: '$120K', location: 'Sharjah', ministry: 'Ministry of Tourism', country: 'UAE', expiryDate: '2024-08-25', contractDate: '2024-09-15' },
    { id: 8, title: 'Medical Equipment Supply', value: '$2.7M', location: 'Muharraq', ministry: 'Ministry of Health', country: 'Bahrain', expiryDate: '2024-08-14', contractDate: '2024-08-30' },
    { id: 9, title: 'Port Expansion Feasibility', value: '$1.8M', location: 'Jubail', ministry: 'Ministry of Transportation', country: 'Saudi Arabia', expiryDate: '2024-08-28', contractDate: '2024-09-20' },
    { id: 10, title: 'University Cafeteria Services', value: '$300K', location: 'Ajman', ministry: 'Ministry of Education', country: 'UAE', expiryDate: '2024-08-30', contractDate: '2024-09-18' },
  ];
  const [visibleOpportunities, setVisibleOpportunities] = useState(sampleOpportunities.slice(0, 3));
  const opportunityIndexRef = useRef(3);
  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleOpportunities(prev => {
        // If the new card is already in the list, skip (avoid duplicate keys)
        const nextCard = sampleOpportunities[opportunityIndexRef.current % sampleOpportunities.length];
        if (prev.find(o => o.id === nextCard.id)) {
          return prev;
        }
        // Add new card to the front, remove the last
        return [nextCard, ...prev].slice(0, 3);
      });
      opportunityIndexRef.current += 1;
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen text-white" style={{ background: 'radial-gradient(at center bottom, rgb(55, 65, 81), rgb(17, 24, 39), rgb(0, 0, 0))' }}>
      {showDownloadPage ? (
        // Download Page
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <div className="w-20 h-20 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="w-10 h-10 text-white text-4xl">✓</div>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Thank You! 🎉
              </h1>
              
              <p className="text-lg text-gray-600 mb-8">
                You're now on our early access list. We'll notify you as soon as TenderScope launches.
              </p>
              
              <div className="space-y-4 text-sm text-gray-500">
                <p>📧 We've sent a copy to your email: <span className="font-medium text-gray-700">{modalEmail}</span></p>
                <p>🏢 Company: <span className="font-medium text-gray-700">{company}</span></p>
                <p>🏭 Industry: <span className="font-medium text-gray-700">{industry}</span></p>
              </div>
              
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4">What's Next?</h3>
                <div className="grid md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                      <span className="text-blue-600 font-bold text-xs">1</span>
                    </div>
                    <span>Review the market report</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                      <span className="text-blue-600 font-bold text-xs">2</span>
                    </div>
                    <span>Check your email for updates</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                      <span className="text-blue-600 font-bold text-xs">3</span>
                    </div>
                    <span>Get early access to TenderScope</span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => setShowDownloadPage(false)}
                className="mt-8 text-blue-600 hover:text-blue-700 font-medium"
              >
                ← Back to Homepage
              </button>
            </div>
          </div>
        </div>
      ) : (
        // Main Landing Page Content
        <>
          {/* Header */}
          <header className="sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center py-4">
                <div className={`flex items-center space-x-2 transition-opacity duration-300 ${showHeaderLogo ? 'opacity-100' : 'opacity-0'}`}>
                  <img src="/noun-eye-421.svg" alt="Eye icon" className="w-6 h-6 text-white" />
                  <span className="text-2xl font-normal text-white font-serif">OpenRegulation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <button 
                    data-tally-open="mY1Nzq"
                    data-tally-layout="modal"
                    className="px-8 py-2 bg-coral-600 text-white font-medium rounded-lg shadow hover:bg-coral-700 transition-all duration-150 disabled:opacity-60"
                  >
                    Sign Up
                  </button>
                  <button 
                    data-tally-open="mY1Nzq"
                    data-tally-layout="modal"
                    className="px-8 py-2 border-2 border-coral-600 text-coral-600 font-medium rounded-lg hover:bg-coral-600 hover:text-white transition-all duration-150"
                  >
                    Log In
                  </button>
                </div>
              </div>
            </div>
          </header>

          {/* Hero Section */}
          <section className="relative overflow-hidden pt-24 pb-12 sm:pt-32 sm:pb-16">
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                {/* Centered Logo */}
                <div className="flex justify-center items-center space-x-4 mb-4">
                  <img src="/noun-eye-421.svg" alt="Eye icon" className="w-10 h-10 text-white" />
                  <span className="text-5xl font-normal text-white font-serif">OpenRegulation</span>
                </div>
                
                {/* Trusted by text */}
                <div className="text-base text-gray-400 mb-8">
                  Financial regulations, simplified - instant, citation-backed answers.
                </div>
                
                <div className="flex flex-col items-center justify-center mb-8 w-full max-w-2xl mx-auto">
                  <form
                    onSubmit={handleSubmit}
                    className="flex w-full bg-black rounded-full overflow-hidden border border-neutral-800 shadow-lg"
                    style={{ boxShadow: '0 2px 8px 0 rgba(0,0,0,0.10)' }}
                  >
                    <input
                      ref={inputRef}
                      type="text"
                      name="question"
                      value={question}
                      onChange={e => setQuestion(e.target.value)}
                      placeholder="Ask a regulatory question..."
                      className="flex-1 px-4 py-3 bg-black text-white placeholder-gray-400 focus:outline-none"
                      required
                      autoFocus
                      autoComplete="off"
                    />
                    <button
                      type="submit"
                      disabled={isThinking}
                      className="w-12 h-12 bg-coral-600 text-white font-semibold rounded-full shadow hover:bg-coral-700 transition-all duration-150 ml-2 disabled:opacity-60 flex items-center justify-center"
                      style={{ boxShadow: '0 2px 8px 0 rgba(255,0,0,0.10)' }}
                    >
                      {isThinking ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : '→'}
                    </button>
                  </form>
                  
                  
                  {/* Question Prompts */}
                  <div className="flex flex-wrap justify-center gap-3 mt-6 mb-4">
                    <div className="flex items-center px-4 py-2 border border-neutral-600 rounded-lg bg-neutral-900/50 hover:bg-neutral-800/50 transition-colors cursor-pointer">
                      <span className="text-neutral-400 mr-2">?</span>
                      <span className="text-neutral-300 text-sm">Check my route to market</span>
                    </div>
                    <div className="flex items-center px-4 py-2 border border-neutral-600 rounded-lg bg-neutral-900/50 hover:bg-neutral-800/50 transition-colors cursor-pointer">
                      <span className="text-neutral-400 mr-2">?</span>
                      <span className="text-neutral-300 text-sm">Understand new company set-up requirements</span>
                    </div>
                    <div className="flex items-center px-4 py-2 border border-neutral-600 rounded-lg bg-neutral-900/50 hover:bg-neutral-800/50 transition-colors cursor-pointer">
                      <span className="text-neutral-400 mr-2">?</span>
                      <span className="text-neutral-300 text-sm">Assess new product approval steps</span>
                    </div>
                  </div>
                </div>

                {/* Markets we cover link */}
                <div className="mt-8">
                  <button 
                    onClick={() => document.getElementById('markets-section')?.scrollIntoView({ behavior: 'smooth' })}
                    className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors duration-200 mx-auto"
                  >
                    <span className="text-sm underline">Markets we cover</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </button>
                </div>

              </div>
            </div>
          </section>



          {/* Divider Line */}
          <div className="flex justify-center py-8">
            <div className="w-32 h-px bg-white/20"></div>
          </div>

              {/* GCC Countries Coverage Section */}
          <section id="markets-section" className="py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <h1 className="text-2xl sm:text-4xl font-medium text-white mb-8 leading-tight">
                  The Middle East's leading regulatory information platform
                </h1>
                <div className="text-xs font-medium text-gray-600 mb-4">MONITORING ACROSS GCC COUNTRIES</div>
                <div className="flex justify-center items-center space-x-6 flex-wrap gap-y-3">
                  <div className="flex items-center space-x-2">
                    <UAEFlag />
                    <span className="text-sm font-medium text-gray-300">UAE</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <SaudiFlag />
                    <span className="text-sm font-medium text-gray-300">KSA</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <QatarFlag />
                    <span className="text-sm font-medium text-gray-300">Qatar</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <KuwaitFlag />
                    <span className="text-sm font-medium text-gray-300">Kuwait</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <OmanFlag />
                    <span className="text-sm font-medium text-gray-300">Oman</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <BahrainFlag />
                    <span className="text-sm font-medium text-gray-300">Bahrain</span>
                  </div>
                </div>

                {/* Regulatory Authorities Carousel */}
                <div className="mt-12 overflow-hidden">
                  <div className="flex animate-scroll-left">
                    <div className="flex space-x-8 whitespace-nowrap">
                      {/* First set */}
                      <div className="flex flex-col items-center space-y-3 px-6">
                        <div className="w-28 h-28 flex items-center justify-center">
                          <img src="/DIFC logo.png" alt="DIFC Logo" className="w-full h-full object-contain carousel-logo" />
                        </div>
                        <div className="text-center">
                          <div className="text-base font-medium text-white">Dubai</div>
                          <div className="text-sm text-gray-400">Dubai Financial Services Authority (DFSA)</div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-center space-y-3 px-6">
                        <div className="w-28 h-28 flex items-center justify-center">
                          <img src="/CBUAE logo.png" alt="CBUAE Logo" className="w-full h-full object-contain carousel-logo" />
                        </div>
                        <div className="text-center">
                          <div className="text-base font-medium text-white">Dubai</div>
                          <div className="text-sm text-gray-400">Central Bank of the UAE (CBUAE)</div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-center space-y-3 px-6">
                        <div className="w-28 h-28 flex items-center justify-center">
                          <img src="/dubaiscalogo.png" alt="SCA Logo" className="w-full h-full object-contain carousel-logo" />
                        </div>
                        <div className="text-center">
                          <div className="text-base font-medium text-white">Dubai</div>
                          <div className="text-sm text-gray-400">Securities & Commodities Authority (SCA)</div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-center space-y-3 px-6">
                        <div className="w-28 h-28 flex items-center justify-center">
                          <img src="/SAMAlogo.png" alt="SAMA Logo" className="w-full h-full object-contain carousel-logo" />
                        </div>
                        <div className="text-center">
                          <div className="text-base font-medium text-white">Saudi Arabia</div>
                          <div className="text-sm text-gray-400">Saudi Central Bank (SAMA)</div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-center space-y-3 px-6">
                        <div className="w-28 h-28 flex items-center justify-center">
                          <img src="/KSA CMA logo.png" alt="CMA Logo" className="w-full h-full object-contain carousel-logo" />
                        </div>
                        <div className="text-center">
                          <div className="text-base font-medium text-white">Saudi Arabia</div>
                          <div className="text-sm text-gray-400">Capital Market Authority (CMA)</div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-center space-y-3 px-6">
                        <div className="w-28 h-28 flex items-center justify-center">
                          <img src="/CentralBankofBahrainLogo.png" alt="CBB Logo" className="w-full h-full object-contain carousel-logo" />
                        </div>
                        <div className="text-center">
                          <div className="text-base font-medium text-white">Bahrain</div>
                          <div className="text-sm text-gray-400">Central Bank of Bahrain (CBB)</div>
                        </div>
                      </div>
                      
                      {/* Duplicate set for seamless loop */}
                      <div className="flex flex-col items-center space-y-3 px-6">
                        <div className="w-28 h-28 flex items-center justify-center">
                          <img src="/DIFC logo.png" alt="DIFC Logo" className="w-full h-full object-contain carousel-logo" />
                        </div>
                        <div className="text-center">
                          <div className="text-base font-medium text-white">Dubai</div>
                          <div className="text-sm text-gray-400">Dubai Financial Services Authority (DFSA)</div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-center space-y-3 px-6">
                        <div className="w-28 h-28 flex items-center justify-center">
                          <img src="/CBUAE logo.png" alt="CBUAE Logo" className="w-full h-full object-contain carousel-logo" />
                        </div>
                        <div className="text-center">
                          <div className="text-base font-medium text-white">Dubai</div>
                          <div className="text-sm text-gray-400">Central Bank of the UAE (CBUAE)</div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-center space-y-3 px-6">
                        <div className="w-28 h-28 flex items-center justify-center">
                          <img src="/dubaiscalogo.png" alt="SCA Logo" className="w-full h-full object-contain carousel-logo" />
                        </div>
                        <div className="text-center">
                          <div className="text-base font-medium text-white">Dubai</div>
                          <div className="text-sm text-gray-400">Securities & Commodities Authority (SCA)</div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-center space-y-3 px-6">
                        <div className="w-28 h-28 flex items-center justify-center">
                          <img src="/SAMAlogo.png" alt="SAMA Logo" className="w-full h-full object-contain carousel-logo" />
                        </div>
                        <div className="text-center">
                          <div className="text-base font-medium text-white">Saudi Arabia</div>
                          <div className="text-sm text-gray-400">Saudi Central Bank (SAMA)</div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-center space-y-3 px-6">
                        <div className="w-28 h-28 flex items-center justify-center">
                          <img src="/KSA CMA logo.png" alt="CMA Logo" className="w-full h-full object-contain carousel-logo" />
                        </div>
                        <div className="text-center">
                          <div className="text-base font-medium text-white">Saudi Arabia</div>
                          <div className="text-sm text-gray-400">Capital Market Authority (CMA)</div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-center space-y-3 px-6">
                        <div className="w-28 h-28 flex items-center justify-center">
                          <img src="/CentralBankofBahrainLogo.png" alt="CBB Logo" className="w-full h-full object-contain carousel-logo" />
                        </div>
                        <div className="text-center">
                          <div className="text-base font-medium text-white">Bahrain</div>
                          <div className="text-sm text-gray-400">Central Bank of Bahrain (CBB)</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Divider Line */}
          <div className="flex justify-center py-8">
            <div className="w-32 h-px bg-white/20"></div>
          </div>

          {/* Enterprise CTA Section */}
          <section id="signup-section" className="py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                Want to provide 24/7 regulatory insight to your team?
              </h2>
              <p className="text-lg text-gray-300 mb-8">
                Get enterprise access to comprehensive regulatory monitoring across all GCC markets. 
                Keep your entire organization ahead of regulatory changes.
              </p>
              
              <div className="flex justify-center">
                <button 
                  data-tally-open="mY1Nzq"
                  data-tally-layout="modal"
                  className="px-8 py-4 bg-coral-600 text-white font-medium rounded-lg shadow hover:bg-coral-700 transition-all duration-150"
                >
                  Contact Sales
                </button>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <div className="flex items-center space-x-2 mb-4 md:mb-0">
                  <img src="/noun-eye-421.svg" alt="Eye icon" className="w-6 h-6 text-white" />
                  <span className="text-xl font-medium font-serif">OpenRegulation</span>
                </div>
                <div className="text-gray-400 text-sm">
                  © 2025 OpenRegulation. Built for Middle East businesses.
                </div>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

export default App;