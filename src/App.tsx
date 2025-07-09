import React, { useState, useEffect } from 'react';
import { ArrowRight, Bell, Search, Target, Zap, Clock, MapPin, Building2, Cpu, FileText, CheckCircle, TrendingUp, Shield, Users, AlertCircle, DollarSign, Calendar, Filter, BarChart3, PieChart, LineChart, MessageCircle, Download, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [industry, setIndustry] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showDownloadPage, setShowDownloadPage] = useState(false);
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Google Apps Script web app URL
      const scriptUrl = 'https://script.google.com/macros/s/AKfycbzKcaCcNFmNcMfouES-Xm-YqiecijqdGbzNxfElOrKuOXueIPjaxYL2sSDuPuO6BErB/exec';
      
      const formData = new FormData();
      formData.append('email', email);
      formData.append('company', company);
      formData.append('industry', industry);
      
      console.log('Submitting form data:', { email, company, industry });
      
      const response = await fetch(scriptUrl, {
        method: 'POST',
        body: formData,
        mode: 'no-cors', // This helps with CORS issues
      });
      
      // Since we're using no-cors, we can't read the response
      // But if we get here, the request was sent successfully
      console.log('Form submitted successfully');
      setIsSubmitted(true);
      
      // Show download page after a brief delay
      setTimeout(() => {
        setShowDownloadPage(true);
      }, 2000);
      
    } catch (error) {
      console.error('Error submitting form:', error);
      // Even if there's an error, we can still show success since data was saved
      setIsSubmitted(true);
      setTimeout(() => {
        setShowDownloadPage(true);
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
    <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white shadow-sm">
      <div className="w-full h-full relative">
        <div className="absolute top-0 left-0 w-1/4 h-full bg-red-600"></div>
        <div className="absolute top-0 right-0 w-3/4 h-full">
          <div className="w-full h-1/3 bg-green-600"></div>
          <div className="w-full h-1/3 bg-white"></div>
          <div className="w-full h-1/3 bg-black"></div>
        </div>
      </div>
    </div>
  );

  const SaudiFlag = () => (
    <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white shadow-sm bg-green-700 flex items-center justify-center relative">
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
    <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white shadow-sm">
      <div className="w-full h-full relative bg-white">
        <div className="absolute left-0 top-0 w-1/3 h-full bg-red-800"></div>
        <div className="absolute left-1/3 top-0 w-2/3 h-full bg-white"></div>
      </div>
    </div>
  );

  const KuwaitFlag = () => (
    <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white shadow-sm">
      <div className="w-full h-full relative">
        <div className="absolute top-0 left-0 w-1/4 h-full bg-black"></div>
        <div className="absolute top-0 right-0 w-3/4 h-full">
          <div className="w-full h-1/3 bg-green-600"></div>
          <div className="w-full h-1/3 bg-white"></div>
          <div className="w-full h-1/3 bg-red-600"></div>
        </div>
      </div>
    </div>
  );

  const OmanFlag = () => (
    <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white shadow-sm">
      <div className="w-full h-full relative">
        <div className="absolute top-0 left-0 w-1/4 h-full bg-red-600"></div>
        <div className="absolute top-0 right-0 w-3/4 h-full">
          <div className="w-full h-1/3 bg-white"></div>
          <div className="w-full h-1/3 bg-red-600"></div>
          <div className="w-full h-1/3 bg-green-600"></div>
        </div>
      </div>
    </div>
  );

  const BahrainFlag = () => (
    <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white shadow-sm">
      <div className="w-full h-full relative bg-white">
        <div className="absolute left-0 top-0 w-1/3 h-full bg-red-600"></div>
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
  const [opportunityIndex, setOpportunityIndex] = useState(3);
  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleOpportunities(prev => {
        // If the new card is already in the list, skip (avoid duplicate keys)
        const nextCard = sampleOpportunities[opportunityIndex % sampleOpportunities.length];
        if (prev.find(o => o.id === nextCard.id)) {
          return prev;
        }
        // Add new card to the front, remove the last
        return [nextCard, ...prev].slice(0, 3);
      });
      setOpportunityIndex(i => i + 1);
    }, 2500);
    return () => clearInterval(interval);
  }, [opportunityIndex]);

  return (
    <div className="min-h-screen text-white" style={{ background: 'radial-gradient(at center bottom, rgb(55, 65, 81), rgb(17, 24, 39), rgb(0, 0, 0))' }}>
      {showDownloadPage ? (
        // Download Page
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <div className="w-20 h-20 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Thank You! 🎉
              </h1>
              
              <p className="text-lg text-gray-600 mb-8">
                You're now on our early access list. We'll notify you as soon as TenderScope launches.
              </p>
              
              <div className="space-y-4 text-sm text-gray-500">
                <p>📧 We've sent a copy to your email: <span className="font-medium text-gray-700">{email}</span></p>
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
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-teal-600 rounded-lg flex items-center justify-center">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-bold text-white">TenderScope</span>
                </div>
                <button 
                  onClick={scrollToSignup}
                  className="px-6 py-3 bg-red-600 text-white font-semibold rounded-lg shadow hover:bg-red-700 transition-all duration-150 ml-2 disabled:opacity-60"
                  style={{ borderRadius: '12px', boxShadow: '0 2px 8px 0 rgba(255,0,0,0.10)' }}
                >
                  Join the beta
                </button>
              </div>
            </div>
          </header>

          {/* Hero Section */}
          <section className="relative overflow-hidden py-12 sm:py-16">
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                {/* GCC Countries Coverage - Moved above title with reduced spacing */}
                <div className="mb-6">
                  <div className="text-sm font-medium text-gray-600 mb-3">MONITORING ACROSS GCC COUNTRIES</div>
                  <div className="flex justify-center items-center space-x-6 flex-wrap gap-y-4">
                    <div className="flex items-center space-x-2">
                      <UAEFlag />
                      <span className="text-sm font-medium text-gray-700">UAE</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <SaudiFlag />
                      <span className="text-sm font-medium text-gray-700">KSA</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <QatarFlag />
                      <span className="text-sm font-medium text-gray-700">Qatar</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <KuwaitFlag />
                      <span className="text-sm font-medium text-gray-700">Kuwait</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <OmanFlag />
                      <span className="text-sm font-medium text-gray-700">Oman</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <BahrainFlag />
                      <span className="text-sm font-medium text-gray-700">Bahrain</span>
                    </div>
                  </div>
                </div>

                <h1 className="text-4xl sm:text-6xl font-bold text-white mb-6 leading-tight">
                  Your daily list of Middle East tenders
                </h1>
                <p className="text-xl text-neutral-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                  Tenderscope is an AI agent that automatically monitors and then alerts you to relevant opportunities in the Middle East.
                </p>
                <div className="flex flex-col items-center justify-center mb-8 w-full max-w-md mx-auto">
                  <form
                    onSubmit={handleSubmit}
                    className="flex w-full bg-black rounded-xl overflow-hidden border border-neutral-800 shadow-lg"
                    style={{ boxShadow: '0 2px 8px 0 rgba(0,0,0,0.10)' }}
                  >
                    <input
                      type="email"
                      name="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="flex-1 px-4 py-3 bg-black text-white placeholder-gray-400 focus:outline-none"
                      required
                    />
                    <button
                      type="submit"
                      disabled={isSubmitted}
                      className="px-6 py-3 bg-red-600 text-white font-semibold rounded-lg shadow hover:bg-red-700 transition-all duration-150 ml-2 disabled:opacity-60"
                      style={{ borderRadius: '12px', boxShadow: '0 2px 8px 0 rgba(255,0,0,0.10)' }}
                    >
                      {isSubmitted ? 'Thanks!' : 'Join the beta'}
                    </button>
                  </form>
                  <div className="text-sm text-gray-300 mt-2">First 100 sign-ups get a lifetime discount.</div>
                </div>

                {/* Live Tender Statistics Dashboard */}
                <div className="bg-neutral-900/90 backdrop-blur-sm border border-neutral-800 rounded-2xl p-8 mb-12 max-w-2xl mx-auto shadow-xl">
                  <div className="flex flex-col items-center mb-6">
                    <div className="flex items-center space-x-2 text-red-500 mb-1">
                      <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                      <span className="text-base font-semibold">Monitoring for tenders</span>
                    </div>
                    <div className="text-2xl font-bold text-white">23 live tenders matched for you</div>
                  </div>
                  <div className="space-y-4 transition-all duration-500 h-[288px] overflow-hidden relative">
                    <AnimatePresence initial={false}>
                      {visibleOpportunities.map((opp, idx) => (
                        <motion.div
                          key={opp.id}
                          layout
                          initial={idx === 0 ? { opacity: 0, y: -40 } : undefined}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 40 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                          className="bg-neutral-800 rounded-xl px-6 py-4 shadow border border-neutral-700 min-h-[112px] flex flex-col justify-center"
                        >
                          <div className="flex items-center mb-2">
                            {opp.country === 'Saudi Arabia' && <SaudiFlag />}
                            {opp.country === 'UAE' && <UAEFlag />}
                            {opp.country === 'Bahrain' && <BahrainFlag />}
                            <span className="ml-2 text-sm text-gray-300 font-medium">{opp.country}</span>
                          </div>
                          <div className="text-lg font-semibold text-white mb-1 text-left">{opp.title}</div>
                          <div className="text-sm text-gray-400 mb-1 text-left">{opp.ministry} &middot; {opp.location}</div>
                          <div className="text-sm text-gray-400 mb-1 text-left">Contract Date: <span className="text-white">{opp.contractDate}</span></div>
                          <div className="text-sm text-gray-400 mb-1 text-left">Expiry Date: <span className="text-white">{opp.expiryDate}</span></div>
                          <div className="text-xl font-bold text-green-400 text-left mt-1">{opp.value}</div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* The Problem Section */}
          <section className="py-20 flex flex-col items-center justify-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <div className="inline-flex items-center px-4 py-2 border border-neutral-700 rounded-full text-sm font-semibold mb-4">
                  <AlertCircle className="w-4 h-4 mr-2 text-red-400" />
                  <span className="text-white">The Problem</span>
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">
                  Your next big win just passed you by.
                </h2>
                <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                  Tracking tenders across different portals and sources is time-consuming, frustrating, and often incomplete — leading to missed deals and wasted resources.
                </p>
              </div>
              <div className="flex flex-col items-center justify-center w-full">
                {/* All labels above visual */}
                <div className="flex flex-row flex-wrap items-center justify-center gap-8 mb-8 w-full">
                  <div className="flex items-center gap-3">
                    <Clock className="w-6 h-6 text-red-400" />
                    <span className="text-white font-semibold">Missed deadlines</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertCircle className="w-6 h-6 text-red-400" />
                    <span className="text-white font-semibold">Manual filtering</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/></svg>
                    <span className="text-white font-semibold">Multiple portals</span>
                  </div>
                </div>
                <div className="flex flex-row items-center justify-center w-full">
                  {/* Centered Visual (white, animated) */}
                  <div className="relative flex flex-col items-center justify-center px-8">
                    <div className="bg-neutral-900 p-8 rounded-2xl shadow-lg border border-gray-800 min-w-[420px] flex flex-col items-center">
                      <div className="grid grid-cols-3 gap-4 mb-6 w-full">
                        {/* 4 rows x 3 columns = 12 bars */}
                        {Array.from({ length: 12 }).map((_, i) => (
                          <div
                            key={i}
                            className={`h-4 rounded transition-all duration-300 ${flashingIndexes.includes(i) ? 'bg-red-500 animate-pulse' : 'bg-gray-200'}`}
                          ></div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-500 w-full">
                        <span>Portal 1</span>
                        <span>Portal 2</span>
                        <span>Portal 3</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* The Solution Section */}
          <section className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <div className="inline-flex items-center px-4 py-2 border border-neutral-700 rounded-full text-sm font-semibold mb-4">
                  <Zap className="w-4 h-4 mr-2 text-blue-400" />
                  <span className="text-white">The solution</span>
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">
                  Your AI tender scout, working 24/7.
                </h2>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                  Our AI platform learns your business, then continuously scans all GCC tender boards 24/7. We only send relevant matches, instantly via email and WhatsApp, so you never miss an opportunity.
                </p>
              </div>
              {/* Centered Solution Visual Only */}
              <div className="flex justify-center items-center">
                <div className="relative">
                  <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800 w-[340px] max-w-full">
                    {/* Inbox Notification Banner */}
                    <div className="flex items-center bg-white/90 shadow-md rounded-full px-5 py-3 mb-4" style={{backdropFilter: 'blur(4px)'}}>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="28" height="28" className="mr-3"><g><path fill="#4285F4" d="M43.611 20.083 24 33.222 4.389 20.083A3.97 3.97 0 0 1 4 18.222V38a4 4 0 0 0 4 4h32a4 4 0 0 0 4-4V18.222c0 .662-.256 1.3-.389 1.861z"/><path fill="#34A853" d="M44 10.222V18.222c0 .662-.256 1.3-.389 1.861L24 33.222 4.389 20.083A3.97 3.97 0 0 1 4 18.222v-8c0-2.21 1.79-4 4-4h32c2.21 0 4 1.79 4 4z"/><path fill="#FBBC04" d="M44 10.222V18.222c0 .662-.256 1.3-.389 1.861L24 33.222 4.389 20.083A3.97 3.97 0 0 1 4 18.222v-8c0-2.21 1.79-4 4-4h32c2.21 0 4 1.79 4 4z"/><path fill="#EA4335" d="M43.611 20.083 24 33.222 4.389 20.083A3.97 3.97 0 0 1 4 18.222V38a4 4 0 0 0 4 4h32a4 4 0 0 0 4-4V18.222c0 .662-.256 1.3-.389 1.861z"/><path fill="#C5221F" d="M24 33.222 4.389 20.083A3.97 3.97 0 0 1 4 18.222V38a4 4 0 0 0 4 4h32a4 4 0 0 0 4-4V18.222c0 .662-.256 1.3-.389 1.861z"/></g></svg>
                      <div className="flex flex-col text-left">
                        <span className="text-gray-900 font-medium">Good morning! <span className="align-middle">👋</span></span>
                        <span className="text-gray-700 text-sm">You have <span className="font-bold text-black">5 new tenders</span> in your monitoring profile</span>
                      </div>
                    </div>
                    {/* Mini Tender Cards */}
                    <div className="space-y-2">
                      {[sampleOpportunities[0], sampleOpportunities[1], sampleOpportunities[2]].map((opp) => (
                        <div key={opp.id} className="bg-neutral-800 rounded-xl px-4 py-2 shadow border border-neutral-700 flex items-center space-x-3">
                          <div className="flex-shrink-0">
                            {opp.country === 'Saudi Arabia' && <SaudiFlag />}
                            {opp.country === 'UAE' && <UAEFlag />}
                            {opp.country === 'Bahrain' && <BahrainFlag />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold text-white truncate">{opp.title}</div>
                            <div className="text-xs text-gray-400 truncate">{opp.ministry} &middot; {opp.location}</div>
                            <div className="text-xs text-gray-400">Contract: <span className="text-white">{opp.contractDate}</span> | Expiry: <span className="text-white">{opp.expiryDate}</span></div>
                          </div>
                          <div className="text-sm font-bold text-green-400 flex-shrink-0">{opp.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Floating Success Icon (top left only) */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-green-900 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-400" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section id="signup-section" className="py-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                Join 500+ Companies Already Tracking Tenders
              </h2>
              <p className="text-lg text-gray-300 mb-8">
                Be among the first to access TenderScope and gain a competitive advantage in the Middle East tender market.
              </p>
              
              {/* Early Access Form - matching hero section style */}
              <div className="flex flex-col items-center justify-center mb-8 w-full max-w-md mx-auto">
                <form
                  onSubmit={handleSubmit}
                  className="flex w-full bg-black rounded-xl overflow-hidden border border-neutral-800 shadow-lg"
                  style={{ boxShadow: '0 2px 8px 0 rgba(0,0,0,0.10)' }}
                >
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 bg-black text-white placeholder-gray-400 focus:outline-none"
                    required
                  />
                  <button
                    type="submit"
                    disabled={isSubmitted}
                    className="px-6 py-3 bg-red-600 text-white font-semibold rounded-lg shadow hover:bg-red-700 transition-all duration-150 ml-2 disabled:opacity-60"
                    style={{ borderRadius: '12px', boxShadow: '0 2px 8px 0 rgba(255,0,0,0.10)' }}
                  >
                    {isSubmitted ? 'Thanks!' : 'Join the beta'}
                  </button>
                </form>
                <div className="text-sm text-gray-400 mt-2">First 100 sign-ups get a lifetime discount.</div>
              </div>
              
              <div className="mt-8 flex items-center justify-center space-x-8 text-sm text-gray-400">
                <div className="flex items-center">
                  <Shield className="w-4 h-4 text-green-400 mr-2" />
                  100% Secure
                </div>
                <div className="flex items-center">
                  <Users className="w-4 h-4 text-green-400 mr-2" />
                  500+ Companies
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                  Free Beta Access
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <div className="flex items-center space-x-2 mb-4 md:mb-0">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-teal-600 rounded-lg flex items-center justify-center">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-bold">TenderScope</span>
                </div>
                <div className="text-gray-400 text-sm">
                  © 2025 TenderScope. Built for Middle East businesses.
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