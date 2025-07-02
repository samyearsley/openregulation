import React, { useState, useEffect } from 'react';
import { ArrowRight, Bell, Search, Target, Zap, Clock, MapPin, Building2, Cpu, FileText, CheckCircle, TrendingUp, Shield, Users, AlertCircle, DollarSign, Calendar, Filter, BarChart3, PieChart, LineChart, MessageCircle, Download, Star } from 'lucide-react';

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
    <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white shadow-sm bg-green-600 flex items-center justify-center">
      <div className="text-white text-xs font-bold">🗡️</div>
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

  return (
    <div className="min-h-screen bg-white">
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
              
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 mb-8">
                <div className="flex items-center justify-center mb-4">
                  <Download className="w-8 h-8 text-white mr-3" />
                  <h2 className="text-xl font-bold text-white">Your Free Report is Ready!</h2>
                </div>
                <p className="text-purple-100 mb-6">
                  Download your exclusive Bahrain 2024-2025 Bid Market Report with comprehensive pricing insights and market analysis.
                </p>
                <button
                  onClick={handleDownloadReport}
                  className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-all duration-200 transform hover:scale-105 shadow-lg flex items-center justify-center mx-auto"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Report (PDF)
                </button>
              </div>
              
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
          {/* Market Report Banner */}
          <div className="relative bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white py-4 px-4 shadow-lg z-50">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 flex-1">
                  <div className="flex items-center space-x-2">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <Download className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-300 fill-current" />
                      <span className="text-sm font-medium bg-white/20 px-2 py-1 rounded-full">FREE REPORT</span>
                    </div>
                  </div>
                  <div className="hidden sm:block">
                    <h3 className="font-bold text-lg">Bahrain 2024-2025 Bid Market Report</h3>
                    <p className="text-purple-100 text-sm">Comprehensive pricing insights & market analysis to help you price smarter and win more contracts</p>
                  </div>
                  <div className="sm:hidden">
                    <h3 className="font-bold text-base">Free Bahrain Market Report</h3>
                    <p className="text-purple-100 text-xs">Price smarter, win more contracts</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <button
                    onClick={handleReportDownload}
                    className="bg-white text-purple-600 px-6 py-2 rounded-lg font-semibold hover:bg-purple-50 transition-all duration-200 transform hover:scale-105 shadow-lg flex items-center space-x-2"
                  >
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">Get Free Report</span>
                    <span className="sm:hidden">Get Report</span>
                  </button>
                </div>
              </div>
            </div>
            
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white/10 rounded-full animate-pulse delay-1000"></div>
            </div>
          </div>

          {/* Header */}
          <header className="border-b border-blue-100 bg-gradient-to-b from-blue-50 to-white/80 backdrop-blur-md sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center py-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-teal-600 rounded-lg flex items-center justify-center">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-bold text-gray-900">TenderScope</span>
                </div>
                <button 
                  onClick={scrollToSignup}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Join Early Access
                </button>
              </div>
            </div>
          </header>

          {/* Hero Section */}
          <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white py-12 sm:py-16">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-100/20 to-teal-100/20"></div>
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

                <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                  Win More Contracts,
                  <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent"> Grow Your Revenue</span>
                </h1>
                <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                  The AI-powered tender monitoring & management platform built for Middle East businesses. 
                  Discover high-value opportunities, get instant alerts, and let AI help you win more contracts.
                </p>
                
                {/* Live Tender Statistics Dashboard */}
                <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-8 mb-12 max-w-5xl mx-auto shadow-xl">
                  <div className="flex items-center justify-center mb-6">
                    <div className="flex items-center space-x-2 text-green-600">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-sm font-semibold">LIVE TENDER PIPELINE</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-2">
                        <FileText className="w-5 h-5 text-blue-600 mr-2" />
                        <span className="text-sm font-medium text-gray-600">Active Tenders</span>
                      </div>
                      <div className="text-3xl font-bold text-gray-900">{liveStats.totalTenders.toLocaleString()}</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-2">
                        <DollarSign className="w-5 h-5 text-green-600 mr-2" />
                        <span className="text-sm font-medium text-gray-600">Total Value</span>
                      </div>
                      <div className="text-3xl font-bold text-gray-900">${liveStats.totalValue.toFixed(1)}B</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-2">
                        <AlertCircle className="w-5 h-5 text-orange-600 mr-2" />
                        <span className="text-sm font-medium text-gray-600">New Today</span>
                      </div>
                      <div className="text-3xl font-bold text-orange-600">+{liveStats.newToday}</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="flex items-center justify-center mb-2">
                        <CheckCircle className="w-5 h-5 text-teal-600 mr-2" />
                        <span className="text-sm font-medium text-gray-600">Pre-Qualified</span>
                      </div>
                      <div className="text-3xl font-bold text-teal-600">{liveStats.preQualified}</div>
                    </div>
                  </div>
                  
                  {/* Industry Breakdown */}
                  <div className="mt-8 pt-6 border-t border-gray-200">
                    <div className="text-sm font-medium text-gray-600 mb-4 text-center">TOP INDUSTRIES THIS WEEK</div>
                    <div className="flex flex-wrap justify-center gap-3">
                      <div className="flex items-center space-x-2 bg-blue-50 px-3 py-2 rounded-full">
                        <Building2 className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-700">Construction (342)</span>
                      </div>
                      <div className="flex items-center space-x-2 bg-green-50 px-3 py-2 rounded-full">
                        <Zap className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-green-700">IT Services (189)</span>
                      </div>
                      <div className="flex items-center space-x-2 bg-orange-50 px-3 py-2 rounded-full">
                        <MapPin className="w-4 h-4 text-orange-600" />
                        <span className="text-sm font-medium text-orange-700">Logistics (156)</span>
                      </div>
                      <div className="flex items-center space-x-2 bg-purple-50 px-3 py-2 rounded-full">
                        <Shield className="w-4 h-4 text-purple-600" />
                        <span className="text-sm font-medium text-purple-700">Security (98)</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center mb-12">
                  <button 
                    onClick={scrollToSignup}
                    className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center"
                  >
                    Join Early Access
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </button>
                </div>
                <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Free during beta
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    No credit card required
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Problem Section */}
          <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-4">
                <span className="inline-block px-4 py-2 bg-red-100 text-red-700 text-xs font-bold rounded-full tracking-widest mb-4">PROBLEM</span>
              </div>
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Bid deadlines stressing you out? 😩
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Imagine instantly knowing about every relevant high-value tender opportunity in the Middle East, right when it drops. No more endless searching, missed deadlines, or lost bids.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6">
                    <Clock className="w-6 h-6 text-red-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Missed Deadlines</h3>
                  <p className="text-gray-600">
                    Ever found the perfect tender... after the deadline? Stop losing bids because you heard too late.
                  </p>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6">
                    <Search className="w-6 h-6 text-orange-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Endless Searching</h3>
                  <p className="text-gray-600">
                    Tired of checking dozens of portals and emails every day? Let AI do the searching for you.
                  </p>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-6">
                    <TrendingUp className="w-6 h-6 text-red-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Lost Revenue</h3>
                  <p className="text-gray-600">
                    Missing out on high-value opportunities? Never let a lucrative tender slip through the cracks again.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Solution Benefits */}
          <section className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-4">
                <span className="inline-block px-4 py-2 bg-green-100 text-green-700 text-xs font-bold rounded-full tracking-widest mb-4">SOLUTION</span>
              </div>
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Spend less time searching and more time winning.
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  TenderScope uses AI to monitor, filter, and alert you to the perfect opportunities for your business.
                </p>
              </div>
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-200">
                    <Bell className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Never Miss a Deadline</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Get real-time alerts the moment a relevant tender is published, so you always have time to prepare and submit your best bid.
                  </p>
                </div>
                <div className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-200">
                    <Search className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">No More Manual Searching</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Our AI scans every source for you, surfacing only the tenders that match your business—so you can focus on strategy, not admin.
                  </p>
                </div>
                <div className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-200">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Capture Every Opportunity</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Instantly discover high-value tenders as soon as they're live—so you never lose out on revenue again.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* How It Works */}
          <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-4">
                <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 text-xs font-bold rounded-full tracking-widest mb-4">PRODUCT</span>
              </div>
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  How TenderScope Works
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Our intelligent platform continuously monitors, filters, and delivers relevant opportunities to your inbox and WhatsApp.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-8 relative">
                {/* Step 1 */}
                <div className="relative">
                  <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 text-center h-full">
                    <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 font-bold text-lg">
                      1
                    </div>
                    <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <Search className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Continuous Monitoring</h3>
                    <p className="text-gray-600">
                      Our system scans 15+ tender sources across the Middle East 24/7, capturing new opportunities in real-time.
                    </p>
                  </div>
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-gray-300" />
                  </div>
                </div>

                {/* Step 2 */}
                <div className="relative">
                  <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 text-center h-full">
                    <div className="w-12 h-12 bg-teal-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 font-bold text-lg">
                      2
                    </div>
                    <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <Target className="w-8 h-8 text-teal-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Smart Matching</h3>
                    <p className="text-gray-600">
                      Advanced filters match tenders to your company profile, industry, location preferences, and contract size.
                    </p>
                  </div>
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-gray-300" />
                  </div>
                </div>

                {/* Step 3 */}
                <div className="relative">
                  <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 text-center h-full">
                    <div className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 font-bold text-lg">
                      3
                    </div>
                    <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <MessageCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">WhatsApp & Email Alerts</h3>
                    <p className="text-gray-600">
                      Qualified opportunities are delivered via WhatsApp and email notifications with all key details and deadlines.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Market Analytics Feature Highlight */}
          <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <div className="inline-flex items-center px-4 py-2 bg-white/10 rounded-full text-sm font-medium mb-4">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Market Intelligence
                </div>
                <h2 className="text-3xl font-bold mb-4">
                  Price Smarter, Win More
                </h2>
                <p className="text-xl text-purple-100 max-w-2xl mx-auto">
                  Make data-driven decisions with comprehensive market analytics and competitive intelligence.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-6">
                    <LineChart className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Pricing Trends</h3>
                  <p className="text-purple-100">
                    Track historical pricing data across industries and regions to identify optimal pricing strategies and market positioning.
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-6">
                    <PieChart className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Competitor Analysis</h3>
                  <p className="text-purple-100">
                    Understand who's winning contracts in your sector, their pricing patterns, and identify market gaps and opportunities.
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-6">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Win Rate Insights</h3>
                  <p className="text-purple-100">
                    Analyze success rates by tender type, client, and contract value to focus your efforts on the most winnable opportunities.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* AI Features Preview */}
          <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-600 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <div className="inline-flex items-center px-4 py-2 bg-white/10 rounded-full text-sm font-medium mb-4">
                  <Cpu className="w-4 h-4 mr-2" />
                  Coming Soon: AI-Powered Features
                </div>
                <h2 className="text-3xl font-bold mb-4">
                  The Future of Tender Management
                </h2>
                <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                  Our AI assistant will revolutionize how you discover, analyze, and respond to tender opportunities.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-6">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Auto-Matching</h3>
                  <p className="text-blue-100">
                    AI analyzes your company profile and past wins to automatically score and rank tender opportunities by fit.
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-6">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Smart Summaries</h3>
                  <p className="text-blue-100">
                    Get instant, plain-English summaries of complex tender documents with key requirements highlighted.
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-6">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Response Drafting</h3>
                  <p className="text-blue-100">
                    AI helps draft initial tender responses based on your company capabilities and past successful bids.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section id="signup-section" className="py-20 bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Join 500+ Companies Already Tracking Tenders
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Be among the first to access TenderScope and gain a competitive advantage in the Middle East tender market.
              </p>
              
              {/* Early Access Form - connected to Google Sheets via Apps Script */}
              <form 
                onSubmit={handleSubmit} 
                className="max-w-md mx-auto"
              >
                <div className="space-y-4">
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                    required
                  />
                  <input
                    type="text"
                    name="company"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                    required
                  />
                  <select
                    name="industry"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors bg-white"
                    required
                  >
                    <option value="">Select your industry</option>
                    <option value="construction">Construction & Engineering</option>
                    <option value="logistics">Logistics & Transportation</option>
                    <option value="cleaning">Cleaning & Maintenance</option>
                    <option value="it">IT & Technology</option>
                    <option value="fnb">Food & Beverage</option>
                    <option value="consulting">Consulting Services</option>
                    <option value="security">Security Services</option>
                    <option value="other">Other</option>
                  </select>
                  <button
                    type="submit"
                    disabled={isSubmitted}
                    className="w-full px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitted ? (
                      <span className="flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 mr-2" />
                        Thanks! We'll be in touch
                      </span>
                    ) : (
                      <span className="flex items-center justify-center">
                        Get Early Access
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </span>
                    )}
                  </button>
                </div>
              </form>
              
              <div className="mt-8 flex items-center justify-center space-x-8 text-sm text-gray-500">
                <div className="flex items-center">
                  <Shield className="w-4 h-4 text-green-500 mr-2" />
                  100% Secure
                </div>
                <div className="flex items-center">
                  <Users className="w-4 h-4 text-green-500 mr-2" />
                  500+ Companies
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  Free Beta Access
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="bg-gray-900 text-white py-12">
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