import React, { useState } from 'react';
import {
  Truck,
  Users,
  Shield,
  MessageSquare,
  Plus,
  Search,
  CheckCircle2,
  MapPin,
  Unlock,
  LogOut,
  UserPlus,
  LogIn,
  Edit3,
  Ban,
  Phone,
  AlertTriangle,
} from 'lucide-react';

const INITIAL_USERS = [
  {
    id: 'admin-1',
    role: 'admin',
    email: 'admin@freightbridge.com',
    password: '123',
    fullName: 'Platform Owner',
    companyName: 'FreightBridge HQ',
    status: 'active',
  },
  {
    id: 'rec-1',
    role: 'recruiter',
    email: 'oscar@simascdl.com',
    password: '123',
    fullName: 'Oscar Martinez',
    companyName: 'Simas CDL Agency',
    location: 'Chicago, IL',
    phone: '(312) 555-0198',
    status: 'active',
  },
  {
    id: 'car-1',
    role: 'carrier',
    email: 'dispatch@aivatrans.com',
    password: '123',
    fullName: 'Michael Vance',
    companyName: 'AIVA TRANS INC',
    mcNumber: 'MC-549912',
    dotNumber: '2962405',
    location: 'Elk Grove Village, IL',
    aboutCompany:
      'Established OTR Dry Van & Reefer carrier operating 85 late-model Volvo & Freightliner trucks across all 48 states with 24/7 dispatch support.',
    avgOfferSummary:
      '$0.75 - $0.85 CPM or 30% Gross • 2-3 Weeks Out • 3 Days Home • Direct Deposit Weekly',
    phone: '(847) 555-0144',
    status: 'active',
    verified: true,
  },
  {
    id: 'car-2',
    role: 'carrier',
    email: 'hr@roadkingexpress.com',
    password: '123',
    fullName: 'David Miller',
    companyName: 'ROAD KING EXPRESS INC',
    mcNumber: 'MC-884120',
    dotNumber: '3104892',
    location: 'Dallas, TX',
    aboutCompany:
      'Specialized Flatbed and Step Deck fleet serving Midwest and Southern lanes. Zero forced dispatch and brand-new trailers.',
    avgOfferSummary:
      '$0.85 CPM or 32% Gross • Flatbed/Step Deck • Weekly Home Time Available',
    phone: '(214) 555-0177',
    status: 'active',
    verified: true,
  },
];

const INITIAL_OFFERS = [
  {
    id: 'off-1',
    carrierId: 'car-1',
    companyName: 'AIVA TRANS INC',
    mcNumber: 'MC-549912',
    dotNumber: '2962405',
    location: 'Elk Grove Village, IL',
    title: 'OTR Class A Dry Van Driver (All 48 States)',
    payRate: '$0.80 CPM or 30% of Gross',
    equipment: 'Dry Van',
    homeTime: '2-3 Weeks Out / 3 Days Home',
    openSlots: 5,
    requirements: 'Min 12 months Class A CDL experience, clean MVR, no SAP.',
  },
  {
    id: 'off-2',
    carrierId: 'car-2',
    companyName: 'ROAD KING EXPRESS INC',
    mcNumber: 'MC-884120',
    dotNumber: '3104892',
    location: 'Dallas, TX',
    title: 'Regional & OTR Flatbed Specialist',
    payRate: '$0.85 CPM or 32% of Gross',
    equipment: 'Flatbed',
    homeTime: '2 Weeks Out / 3-4 Days Home',
    openSlots: 3,
    requirements: 'Min 6 months flatbed experience, tarping pay included.',
  },
];

const INITIAL_DRIVERS = [
  {
    id: 'drv-1',
    recruiterId: 'rec-1',
    recruiterName: 'Oscar Martinez',
    fullName: 'Taye Mayika Boyd',
    phone: '(810) 350-9394',
    location: 'Mount Morris, MI',
    cdlClass: 'Class A',
    experience: '14 months',
    preferredEquipment: 'Dry Van / Reefer',
    docs: { cdl: true, medCard: true, mvr: true, psp: true },
    stage: 'In Process',
    assignedCarrier: 'AIVA TRANS INC',
  },
  {
    id: 'drv-2',
    recruiterId: 'rec-1',
    recruiterName: 'Oscar Martinez',
    fullName: 'Eric Jerome McMahan',
    phone: '(803) 677-0401',
    location: 'Columbia, SC',
    cdlClass: 'Class A',
    experience: '3 years',
    preferredEquipment: 'Flatbed',
    docs: { cdl: true, medCard: true, mvr: true, psp: false },
    stage: 'Hired',
    assignedCarrier: 'ROAD KING EXPRESS INC',
  },
];

const INITIAL_MESSAGES = [
  {
    id: 'msg-1',
    driverId: 'drv-1',
    driverName: 'Taye Mayika Boyd',
    carrierId: 'car-1',
    carrierName: 'AIVA TRANS INC',
    recruiterId: 'rec-1',
    recruiterName: 'Oscar Martinez',
    senderRole: 'carrier',
    senderName: 'AIVA TRANS INC',
    text: 'We reviewed Taye’s CDL and MVR. Everything looks clean! We can offer $0.78 CPM starting Monday. Can she attend orientation in Illinois?',
    time: '10:42 AM',
  },
  {
    id: 'msg-2',
    driverId: 'drv-1',
    driverName: 'Taye Mayika Boyd',
    carrierId: 'car-1',
    carrierName: 'AIVA TRANS INC',
    recruiterId: 'rec-1',
    recruiterName: 'Oscar Martinez',
    senderRole: 'recruiter',
    senderName: 'Oscar Martinez',
    text: 'Thank you! I just spoke with Taye at (810) 350-9394. She agrees to $0.78 CPM and is ready for Drug Test scheduling.',
    time: '11:15 AM',
  },
];

export default function App() {
  const [siteConfig, setSiteConfig] = useState({
    siteName: 'FreightBridge',
    tagline: 'US Logistics Carrier & CDL Recruiter Network',
    announcement:
      'Welcome to FreightBridge! All Carriers must verify valid MC & DOT numbers.',
  });

  const [users, setUsers] = useState(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [authError, setAuthError] = useState('');

  const [regRole, setRegRole] = useState<'carrier' | 'recruiter'>('carrier');
  const [regForm, setRegForm] = useState({
    fullName: '',
    email: '',
    password: '',
    companyName: '',
    phone: '',
    location: '',
    mcNumber: '',
    dotNumber: '',
    aboutCompany: '',
    avgOfferSummary: '',
  });

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [offers, setOffers] = useState(INITIAL_OFFERS);
  const [drivers, setDrivers] = useState(INITIAL_DRIVERS);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [activeTab, setActiveTab] = useState('dashboard');

  const [showNewOfferModal, setShowNewOfferModal] = useState(false);
  const [newOffer, setNewOffer] = useState({
    title: '',
    payRate: '',
    equipment: 'Dry Van',
    homeTime: '',
    openSlots: 2,
    requirements: '',
  });

  const [showNewDriverModal, setShowNewDriverModal] = useState(false);
  const [newDriver, setNewDriver] = useState({
    fullName: '',
    phone: '',
    location: '',
    cdlClass: 'Class A',
    experience: '',
    preferredEquipment: 'Dry Van',
    cdl: true,
    medCard: true,
    mvr: true,
    psp: false,
  });

  const [selectedChatDriverId, setSelectedChatDriverId] = useState('drv-1');
  const [chatInput, setChatInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const found = users.find(
      (u) =>
        u.email.toLowerCase() === loginEmail.toLowerCase() &&
        u.password === loginPassword
    );
    if (!found) {
      setAuthError('Invalid email or password.');
      return;
    }
    if (found.status === 'blocked') {
      setAuthError(
        'Your account has been suspended by the Platform Administrator.'
      );
      return;
    }
    setCurrentUser(found);
    setActiveTab(found.role === 'admin' ? 'admin-users' : 'dashboard');
  };

  const handleQuickDemoLogin = (email: string) => {
    const found = users.find((u) => u.email === email);
    if (found) {
      if (found.status === 'blocked') {
        setAuthError('This demo account is currently blocked by Admin.');
        return;
      }
      setCurrentUser(found);
      setActiveTab(found.role === 'admin' ? 'admin-users' : 'dashboard');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (
      !regForm.fullName ||
      !regForm.email ||
      !regForm.password ||
      !regForm.companyName ||
      !regForm.location ||
      !regForm.phone
    ) {
      setAuthError('Please fill in all required personal and company details.');
      return;
    }

    if (regRole === 'carrier') {
      if (!regForm.mcNumber.trim() || !regForm.dotNumber.trim()) {
        setAuthError(
          'MC Number and DOT Number are strictly mandatory for Carriers.'
        );
        return;
      }
      if (
        !regForm.aboutCompany.trim() ||
        regForm.aboutCompany.trim().length < 20
      ) {
        setAuthError(
          'Please provide a detailed description about your company (at least 20 characters).'
        );
        return;
      }
      if (!regForm.avgOfferSummary.trim()) {
        setAuthError(
          'Please specify your average driver offer details (CPM / % Gross, Equipment, Home Time).'
        );
        return;
      }
    }

    if (
      users.some((u) => u.email.toLowerCase() === regForm.email.toLowerCase())
    ) {
      setAuthError('An account with this email already exists.');
      return;
    }

    const createdUser = {
      id: `user-${Date.now()}`,
      role: regRole,
      ...regForm,
      status: 'active',
      verified: regRole === 'carrier',
    };

    setUsers([...users, createdUser]);
    setCurrentUser(createdUser);
    setActiveTab('dashboard');
  };

  const handleCreateOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !newOffer.title ||
      !newOffer.payRate ||
      !newOffer.homeTime ||
      !currentUser
    )
      return;
    const created = {
      id: `off-${Date.now()}`,
      carrierId: currentUser.id,
      companyName: currentUser.companyName,
      mcNumber: currentUser.mcNumber || 'MC-PENDING',
      dotNumber: currentUser.dotNumber || 'DOT-PENDING',
      location: currentUser.location || 'US',
      ...newOffer,
    };
    setOffers([created, ...offers]);
    setShowNewOfferModal(false);
    setNewOffer({
      title: '',
      payRate: '',
      equipment: 'Dry Van',
      homeTime: '',
      openSlots: 2,
      requirements: '',
    });
  };

  const handleCreateDriver = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !newDriver.fullName ||
      !newDriver.phone ||
      !newDriver.location ||
      !currentUser
    )
      return;
    const created = {
      id: `drv-${Date.now()}`,
      recruiterId: currentUser.id,
      recruiterName: currentUser.fullName,
      fullName: newDriver.fullName,
      phone: newDriver.phone,
      location: newDriver.location,
      cdlClass: newDriver.cdlClass,
      experience: newDriver.experience || '12 months',
      preferredEquipment: newDriver.preferredEquipment,
      docs: {
        cdl: newDriver.cdl,
        medCard: newDriver.medCard,
        mvr: newDriver.mvr,
        psp: newDriver.psp,
      },
      stage: 'Submitted',
      assignedCarrier: 'Open to Offers',
    };
    setDrivers([created, ...drivers]);
    setShowNewDriverModal(false);
    setNewDriver({
      fullName: '',
      phone: '',
      location: '',
      cdlClass: 'Class A',
      experience: '',
      preferredEquipment: 'Dry Van',
      cdl: true,
      medCard: true,
      mvr: true,
      psp: false,
    });
  };

  const handleSubmitDriverToOffer = (offer: any) => {
    if (!currentUser) return;
    const myDriver =
      drivers.find((d) => d.recruiterId === currentUser.id) || drivers[0];
    if (!myDriver) return;
    setDrivers(
      drivers.map((d) =>
        d.id === myDriver.id
          ? { ...d, assignedCarrier: offer.companyName, stage: 'In Process' }
          : d
      )
    );
    setMessages([
      ...messages,
      {
        id: `msg-${Date.now()}`,
        driverId: myDriver.id,
        driverName: myDriver.fullName,
        carrierId: offer.carrierId,
        carrierName: offer.companyName,
        recruiterId: currentUser.id,
        recruiterName: currentUser.fullName,
        senderRole: 'recruiter',
        senderName: currentUser.fullName,
        text: `Submitted driver ${myDriver.fullName} (${myDriver.cdlClass}, ${myDriver.experience} exp) for your offer: "${offer.title}". All compliance docs are attached.`,
        time: 'Just now',
      },
    ]);
    setSelectedChatDriverId(myDriver.id);
    setActiveTab('chat');
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || !currentUser) return;
    const activeDriver =
      drivers.find((d) => d.id === selectedChatDriverId) || drivers[0];
    setMessages([
      ...messages,
      {
        id: `msg-${Date.now()}`,
        driverId: activeDriver.id,
        driverName: activeDriver.fullName,
        carrierId: 'car-1',
        carrierName: activeDriver.assignedCarrier,
        recruiterId: activeDriver.recruiterId,
        recruiterName: activeDriver.recruiterName,
        senderRole: currentUser.role,
        senderName:
          currentUser.role === 'carrier'
            ? currentUser.companyName
            : currentUser.fullName,
        text: chatInput,
        time: 'Just now',
      },
    ]);
    setChatInput('');
  };

  const toggleUserBlock = (userId: string) => {
    setUsers(
      users.map((u) =>
        u.id === userId
          ? { ...u, status: u.status === 'active' ? 'blocked' : 'active' }
          : u
      )
    );
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8 font-sans text-slate-900">
        <div className="max-w-2xl w-full mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                {siteConfig.siteName}
              </h1>
              <p className="text-xs text-slate-500 font-medium">
                {siteConfig.tagline}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-50/70">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setAuthError('');
                }}
                className={`py-3.5 text-sm font-semibold flex items-center justify-center gap-2 transition ${
                  authMode === 'login'
                    ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <LogIn className="w-4 h-4" /> Sign In to Portal
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('register');
                  setAuthError('');
                }}
                className={`py-3.5 text-sm font-semibold flex items-center justify-center gap-2 transition ${
                  authMode === 'register'
                    ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <UserPlus className="w-4 h-4" /> Create Account
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {authError && (
                <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2.5">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              {authMode === 'login' ? (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm shadow-sm transition"
                  >
                    Sign In
                  </button>

                  <div className="pt-5 border-t border-slate-100">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 text-center">
                      Instant Role Testing (1-Click Login)
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          handleQuickDemoLogin('dispatch@aivatrans.com')
                        }
                        className="p-2.5 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 text-left transition"
                      >
                        <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                          <Truck className="w-3.5 h-3.5 text-blue-600" />{' '}
                          Carrier Portal
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          AIVA TRANS INC
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleQuickDemoLogin('oscar@simascdl.com')
                        }
                        className="p-2.5 rounded-xl border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/50 text-left transition"
                      >
                        <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-emerald-600" />{' '}
                          Recruiter Portal
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          Simas CDL Agency
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleQuickDemoLogin('admin@freightbridge.com')
                        }
                        className="p-2.5 rounded-xl border border-slate-200 hover:border-purple-400 hover:bg-purple-50/50 text-left transition"
                      >
                        <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                          <Shield className="w-3.5 h-3.5 text-purple-600" />{' '}
                          Owner / Admin
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          Manage & Block Users
                        </div>
                      </button>
                    </div>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                      Select Your Account Type *
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setRegRole('carrier')}
                        className={`p-3.5 rounded-xl border text-left transition ${
                          regRole === 'carrier'
                            ? 'border-blue-600 bg-blue-50/60 ring-1 ring-blue-600'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="font-bold text-sm text-slate-900 flex items-center gap-2">
                          <Truck className="w-4 h-4 text-blue-600" /> Trucking
                          Carrier
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          Post job offers & hire CDL drivers
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setRegRole('recruiter')}
                        className={`p-3.5 rounded-xl border text-left transition ${
                          regRole === 'recruiter'
                            ? 'border-emerald-600 bg-emerald-50/60 ring-1 ring-emerald-600'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="font-bold text-sm text-slate-900 flex items-center gap-2">
                          <Users className="w-4 h-4 text-emerald-600" /> CDL
                          Recruiter
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          Submit drivers & match with carriers
                        </div>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={regForm.fullName}
                        onChange={(e) =>
                          setRegForm({ ...regForm, fullName: e.target.value })
                        }
                        placeholder="John Doe"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Company / Agency Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={regForm.companyName}
                        onChange={(e) =>
                          setRegForm({
                            ...regForm,
                            companyName: e.target.value,
                          })
                        }
                        placeholder={
                          regRole === 'carrier'
                            ? 'Apex Logistics LLC'
                            : 'Prime CDL Recruiting'
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={regForm.email}
                        onChange={(e) =>
                          setRegForm({ ...regForm, email: e.target.value })
                        }
                        placeholder="hr@company.com"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Password *
                      </label>
                      <input
                        type="password"
                        required
                        value={regForm.password}
                        onChange={(e) =>
                          setRegForm({ ...regForm, password: e.target.value })
                        }
                        placeholder="Create strong password"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="text"
                        required
                        value={regForm.phone}
                        onChange={(e) =>
                          setRegForm({ ...regForm, phone: e.target.value })
                        }
                        placeholder="(312) 555-0199"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Company Location (City, State) *
                      </label>
                      <input
                        type="text"
                        required
                        value={regForm.location}
                        onChange={(e) =>
                          setRegForm({ ...regForm, location: e.target.value })
                        }
                        placeholder="Chicago, IL"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  {regRole === 'carrier' && (
                    <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200 space-y-3.5">
                      <div className="text-xs font-bold text-blue-800 uppercase tracking-wider flex items-center gap-1.5">
                        <Shield className="w-4 h-4" /> Mandatory FMCSA Carrier
                        Verification & Offer Profile
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            MC Number *
                          </label>
                          <input
                            type="text"
                            required
                            value={regForm.mcNumber}
                            onChange={(e) =>
                              setRegForm({
                                ...regForm,
                                mcNumber: e.target.value,
                              })
                            }
                            placeholder="MC-123456"
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-mono outline-none focus:border-blue-500"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            USDOT Number *
                          </label>
                          <input
                            type="text"
                            required
                            value={regForm.dotNumber}
                            onChange={(e) =>
                              setRegForm({
                                ...regForm,
                                dotNumber: e.target.value,
                              })
                            }
                            placeholder="3456789"
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-mono outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          About Company (Fleet size, lanes, dispatch info) *
                        </label>
                        <textarea
                          rows={2}
                          required
                          value={regForm.aboutCompany}
                          onChange={(e) =>
                            setRegForm({
                              ...regForm,
                              aboutCompany: e.target.value,
                            })
                          }
                          placeholder="Describe your fleet, truck models, operating states, and company culture..."
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Average Driver Offer Details (CPM / % Gross,
                          Equipment, Home Time) *
                        </label>
                        <input
                          type="text"
                          required
                          value={regForm.avgOfferSummary}
                          onChange={(e) =>
                            setRegForm({
                              ...regForm,
                              avgOfferSummary: e.target.value,
                            })
                          }
                          placeholder="e.g., $0.75-$0.85 CPM or 30% Gross • Dry Van & Reefer • 2 Weeks Out / 3 Days Home"
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-sm shadow-sm transition"
                  >
                    Complete Registration & Enter Portal
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const carrierUsers = users.filter((u) => u.role === 'carrier');

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <div className="bg-slate-900 text-slate-200 text-xs py-1.5 px-4 text-center font-medium">
        {siteConfig.announcement}
      </div>

      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base tracking-tight">
                  {siteConfig.siteName}
                </span>
                <span
                  className={`text-[11px] font-bold uppercase px-2 py-0.5 rounded-full ${
                    currentUser.role === 'admin'
                      ? 'bg-purple-100 text-purple-700'
                      : currentUser.role === 'carrier'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-emerald-100 text-emerald-700'
                  }`}
                >
                  {currentUser.role} Portal
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">
                {currentUser.companyName}
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1.5">
            {currentUser.role === 'admin' ? (
              <>
                <button
                  onClick={() => setActiveTab('admin-users')}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                    activeTab === 'admin-users'
                      ? 'bg-purple-50 text-purple-700'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Users & Blocking
                </button>
                <button
                  onClick={() => setActiveTab('admin-offers')}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                    activeTab === 'admin-offers'
                      ? 'bg-purple-50 text-purple-700'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  All Job Offers
                </button>
                <button
                  onClick={() => setActiveTab('admin-settings')}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                    activeTab === 'admin-settings'
                      ? 'bg-purple-50 text-purple-700'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Edit Website
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                    activeTab === 'dashboard'
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Dashboard & Pipeline
                </button>
                <button
                  onClick={() => setActiveTab('offers')}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                    activeTab === 'offers'
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {currentUser.role === 'carrier'
                    ? 'My Job Offers & Carriers'
                    : 'Carrier Offers'}
                </button>
                <button
                  onClick={() => setActiveTab('drivers')}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                    activeTab === 'drivers'
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {currentUser.role === 'recruiter'
                    ? 'My Drivers & Docs'
                    : 'Submitted Drivers'}
                </button>
                <button
                  onClick={() => setActiveTab('chat')}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 ${
                    activeTab === 'chat'
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" /> Direct Chat
                </button>
              </>
            )}
          </nav>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <div className="text-xs font-bold text-slate-800">
                {currentUser.fullName}
              </div>
              <div className="text-[11px] text-slate-500 font-mono">
                {currentUser.mcNumber
                  ? `${currentUser.mcNumber} • DOT ${currentUser.dotNumber}`
                  : currentUser.email}
              </div>
            </div>
            <button
              onClick={() => setCurrentUser(null)}
              className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200 text-xs font-semibold flex items-center gap-1.5 transition"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {currentUser.role === 'admin' && (
          <div className="space-y-6">
            {activeTab === 'admin-users' && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Platform Users & Access Control
                    </h2>
                    <p className="text-xs text-slate-500">
                      Verify MC/DOT credentials or block accounts violating
                      platform rules.
                    </p>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-purple-50 text-purple-700">
                    Total Registered Accounts: {users.length}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase text-slate-500">
                        <th className="py-3 px-4">Company & Contact</th>
                        <th className="py-3 px-4">Role</th>
                        <th className="py-3 px-4">MC / DOT & Location</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Admin Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {users.map((u) => (
                        <tr key={u.id} className="hover:bg-slate-50/70">
                          <td className="py-3.5 px-4">
                            <div className="font-bold text-slate-900">
                              {u.companyName}
                            </div>
                            <div className="text-xs text-slate-500">
                              {u.fullName} • {u.email}
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="text-xs font-semibold uppercase px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
                              {u.role}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-xs">
                            {u.role === 'carrier' ? (
                              <div>
                                <span className="font-mono font-bold text-blue-700">
                                  {u.mcNumber}
                                </span>{' '}
                                •{' '}
                                <span className="font-mono text-slate-600">
                                  DOT {u.dotNumber}
                                </span>
                                <div className="text-slate-500 mt-0.5">
                                  {u.location}
                                </div>
                              </div>
                            ) : (
                              <span className="text-slate-400">
                                {u.location || 'Platform HQ'}
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4">
                            {u.status === 'active' ? (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Active
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-red-50 text-red-700">
                                <Ban className="w-3.5 h-3.5" /> Blocked
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            {u.role !== 'admin' && (
                              <button
                                onClick={() => toggleUserBlock(u.id)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition ${
                                  u.status === 'active'
                                    ? 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200'
                                    : 'bg-emerald-600 text-white hover:bg-emerald-700'
                                }`}
                              >
                                {u.status === 'active' ? (
                                  <>
                                    <Ban className="w-3.5 h-3.5" /> Block User
                                  </>
                                ) : (
                                  <>
                                    <Unlock className="w-3.5 h-3.5" /> Unblock
                                    User
                                  </>
                                )}
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'admin-offers' && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <h2 className="text-lg font-bold">
                  Moderate Carrier Job Offers
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {offers.map((off) => (
                    <div
                      key={off.id}
                      className="p-4 rounded-xl border border-slate-200 flex justify-between items-start"
                    >
                      <div>
                        <div className="text-xs font-mono text-blue-600 font-bold">
                          {off.companyName} ({off.mcNumber})
                        </div>
                        <div className="font-bold text-slate-900 mt-0.5">
                          {off.title}
                        </div>
                        <div className="text-xs text-slate-600 mt-1">
                          {off.payRate} • {off.equipment}
                        </div>
                      </div>
                      <button
                        onClick={() =>
                          setOffers(offers.filter((o) => o.id !== off.id))
                        }
                        className="px-2.5 py-1.5 rounded-lg bg-red-50 text-red-600 text-xs font-semibold hover:bg-red-100"
                      >
                        Remove Offer
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'admin-settings' && (
              <div className="max-w-xl bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-center gap-2 text-purple-700 font-bold">
                  <Edit3 className="w-5 h-5" /> Edit Website Branding &
                  Announcements
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Platform Name
                  </label>
                  <input
                    type="text"
                    value={siteConfig.siteName}
                    onChange={(e) =>
                      setSiteConfig({ ...siteConfig, siteName: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tagline
                  </label>
                  <input
                    type="text"
                    value={siteConfig.tagline}
                    onChange={(e) =>
                      setSiteConfig({ ...siteConfig, tagline: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Top Banner Announcement
                  </label>
                  <input
                    type="text"
                    value={siteConfig.announcement}
                    onChange={(e) =>
                      setSiteConfig({
                        ...siteConfig,
                        announcement: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div className="p-3 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-medium">
                  Changes apply live across the entire platform immediately.
                </div>
              </div>
            )}
          </div>
        )}

        {currentUser.role !== 'admin' && (
          <>
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Welcome back, {currentUser.fullName}
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {currentUser.role === 'carrier'
                        ? `Verified Carrier Profile: ${currentUser.companyName} (${currentUser.mcNumber} / DOT ${currentUser.dotNumber}) • ${currentUser.location}`
                        : `Recruiter Workspace: ${currentUser.companyName} • Submit CDL drivers directly to verified US carriers.`}
                    </p>
                  </div>

                  {currentUser.role === 'carrier' ? (
                    <button
                      onClick={() => setShowNewOfferModal(true)}
                      className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl flex items-center gap-2 shadow-sm"
                    >
                      <Plus className="w-4 h-4" /> Post New Driver Offer
                    </button>
                  ) : (
                    <button
                      onClick={() => setShowNewDriverModal(true)}
                      className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl flex items-center gap-2 shadow-sm"
                    >
                      <Plus className="w-4 h-4" /> Submit New CDL Driver
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white p-4 rounded-2xl border border-slate-200">
                    <div className="text-xs font-semibold text-slate-500">
                      Active Job Offers
                    </div>
                    <div className="text-2xl font-bold text-slate-900 mt-1">
                      {offers.length}
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-2xl border border-slate-200">
                    <div className="text-xs font-semibold text-slate-500">
                      Drivers in Pipeline
                    </div>
                    <div className="text-2xl font-bold text-blue-600 mt-1">
                      {drivers.length}
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-2xl border border-slate-200">
                    <div className="text-xs font-semibold text-slate-500">
                      Verified Carriers
                    </div>
                    <div className="text-2xl font-bold text-emerald-600 mt-1">
                      {carrierUsers.length}
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-2xl border border-slate-200">
                    <div className="text-xs font-semibold text-slate-500">
                      Active Conversations
                    </div>
                    <div className="text-2xl font-bold text-slate-900 mt-1">
                      {messages.length}
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                  <div className="p-4 border-b border-slate-200 flex items-center justify-between">
                    <h3 className="font-bold text-sm text-slate-900">
                      Live Recruitment Pipeline
                    </h3>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {drivers.map((drv) => (
                      <div
                        key={drv.id}
                        className="p-4 flex flex-wrap items-center justify-between gap-4 hover:bg-slate-50"
                      >
                        <div>
                          <div className="font-bold text-sm text-slate-900">
                            {drv.fullName}
                          </div>
                          <div className="text-xs text-slate-500">
                            {drv.cdlClass} • {drv.experience} • {drv.location} •
                            Phone:{' '}
                            <span className="font-semibold text-slate-700">
                              {drv.phone}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                            {drv.assignedCarrier}
                          </span>
                          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">
                            {drv.stage}
                          </span>
                          <button
                            onClick={() => {
                              setSelectedChatDriverId(drv.id);
                              setActiveTab('chat');
                            }}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-xs font-semibold"
                          >
                            Open Chat
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'offers' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Verified Carrier Profiles & Active Offers
                    </h2>
                    <p className="text-xs text-slate-500">
                      Every carrier includes verified MC/DOT numbers, company
                      overview, location, and average offer details.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search carrier, MC#, equipment..."
                        className="pl-9 pr-3.5 py-2 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-blue-500"
                      />
                    </div>
                    {currentUser.role === 'carrier' && (
                      <button
                        onClick={() => setShowNewOfferModal(true)}
                        className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-xl flex items-center gap-1.5"
                      >
                        <Plus className="w-4 h-4" /> Post Offer
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {carrierUsers
                    .filter(
                      (c) =>
                        c.companyName
                          .toLowerCase()
                          .includes(searchQuery.toLowerCase()) ||
                        (c.mcNumber &&
                          c.mcNumber
                            .toLowerCase()
                            .includes(searchQuery.toLowerCase()))
                    )
                    .map((carrier) => (
                      <div
                        key={carrier.id}
                        className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3 shadow-sm"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-bold text-base text-slate-900">
                                {carrier.companyName}
                              </h3>
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                                Verified FMCSA
                              </span>
                            </div>
                            <div className="text-xs font-mono text-blue-700 font-semibold mt-1">
                              {carrier.mcNumber} • DOT {carrier.dotNumber}
                            </div>
                          </div>
                          <div className="text-xs text-slate-500 flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />{' '}
                            {carrier.location}
                          </div>
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed">
                          {carrier.aboutCompany}
                        </p>

                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                          <div className="text-[11px] font-bold uppercase text-slate-400">
                            Average Offer Package
                          </div>
                          <div className="text-xs font-semibold text-slate-800 mt-0.5">
                            {carrier.avgOfferSummary}
                          </div>
                        </div>
                      </div>
                    ))}
                </div>

                <h3 className="font-bold text-base text-slate-900 pt-2">
                  Open Driver Positions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {offers.map((offer) => (
                    <div
                      key={offer.id}
                      className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-blue-600">
                            {offer.companyName}
                          </span>
                          <span className="font-mono text-slate-500">
                            {offer.mcNumber} • DOT {offer.dotNumber}
                          </span>
                        </div>
                        <h4 className="font-bold text-base text-slate-900 mt-1">
                          {offer.title}
                        </h4>
                        <div className="flex flex-wrap gap-2 mt-2.5">
                          <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700">
                            {offer.payRate}
                          </span>
                          <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                            {offer.equipment}
                          </span>
                          <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                            {offer.homeTime}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-3">
                          {offer.requirements}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" /> {offer.location} (
                          {offer.openSlots} slots)
                        </span>
                        {currentUser.role === 'recruiter' && (
                          <button
                            onClick={() => handleSubmitDriverToOffer(offer)}
                            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition"
                          >
                            Submit Driver to Offer
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'drivers' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      CDL Drivers & Compliance Documents
                    </h2>
                    <p className="text-xs text-slate-500">
                      CDL, Medical Card, MVR, and PSP verification vault.
                    </p>
                  </div>
                  {currentUser.role === 'recruiter' && (
                    <button
                      onClick={() => setShowNewDriverModal(true)}
                      className="px-4 py-2 bg-emerald-600 text-white text-sm font-semibold rounded-xl flex items-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" /> Add Driver
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {drivers.map((drv) => (
                    <div
                      key={drv.id}
                      className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-base text-slate-900">
                            {drv.fullName}
                          </h3>
                          <div className="text-xs text-slate-500">
                            {drv.cdlClass} • {drv.experience} • {drv.location}
                          </div>
                          <div className="text-xs font-semibold text-blue-700 mt-1 flex items-center gap-1">
                            <Phone className="w-3.5 h-3.5" /> {drv.phone}
                          </div>
                        </div>
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">
                          {drv.stage}
                        </span>
                      </div>

                      <div className="grid grid-cols-4 gap-2 pt-2">
                        {[
                          { label: 'CDL', ok: drv.docs.cdl },
                          { label: 'Med Card', ok: drv.docs.medCard },
                          { label: 'MVR', ok: drv.docs.mvr },
                          { label: 'PSP', ok: drv.docs.psp },
                        ].map((doc) => (
                          <div
                            key={doc.label}
                            className={`p-2 rounded-xl border text-center text-xs font-semibold ${
                              doc.ok
                                ? 'bg-emerald-50/70 border-emerald-200 text-emerald-700'
                                : 'bg-slate-50 border-slate-200 text-slate-400'
                            }`}
                          >
                            {doc.label} {doc.ok ? '✓' : '—'}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'chat' && (
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-3 min-h-[500px]">
                <div className="border-r border-slate-200 p-3 space-y-2 bg-slate-50/50">
                  <div className="text-xs font-bold uppercase text-slate-400 px-2 py-1">
                    Applicant Threads
                  </div>
                  {drivers.map((drv) => (
                    <button
                      key={drv.id}
                      onClick={() => setSelectedChatDriverId(drv.id)}
                      className={`w-full text-left p-3 rounded-xl transition ${
                        selectedChatDriverId === drv.id
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'hover:bg-white text-slate-800'
                      }`}
                    >
                      <div className="font-bold text-sm">{drv.fullName}</div>
                      <div
                        className={`text-xs ${
                          selectedChatDriverId === drv.id
                            ? 'text-blue-100'
                            : 'text-slate-500'
                        }`}
                      >
                        {drv.assignedCarrier} • {drv.phone}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="md:col-span-2 flex flex-col">
                  <div className="p-4 border-b border-slate-200 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-sm text-slate-900">
                        Applicant:{' '}
                        {
                          (
                            drivers.find(
                              (d) => d.id === selectedChatDriverId
                            ) || drivers[0]
                          )?.fullName
                        }
                      </div>
                      <div className="text-xs text-slate-500">
                        Direct Recruiter ↔ Carrier Communication
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-[360px]">
                    {messages
                      .filter((m) => m.driverId === selectedChatDriverId)
                      .map((m) => (
                        <div
                          key={m.id}
                          className={`max-w-md p-3.5 rounded-2xl text-sm ${
                            m.senderRole === currentUser.role
                              ? 'ml-auto bg-blue-600 text-white'
                              : 'bg-slate-100 text-slate-800'
                          }`}
                        >
                          <div className="text-[11px] font-bold opacity-80 mb-1">
                            {m.senderName} • {m.time}
                          </div>
                          <div>{m.text}</div>
                        </div>
                      ))}
                  </div>

                  <form
                    onSubmit={handleSendMessage}
                    className="p-3 border-t border-slate-200 flex gap-2"
                  >
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Write a direct message..."
                      className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-blue-500"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl"
                    >
                      Send
                    </button>
                  </form>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {showNewOfferModal && (
        <div className="fixed inset-0 bg-slate-900/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold">Publish New Driver Job Offer</h3>
            <form onSubmit={handleCreateOffer} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Position Title *
                </label>
                <input
                  type="text"
                  required
                  value={newOffer.title}
                  onChange={(e) =>
                    setNewOffer({ ...newOffer, title: e.target.value })
                  }
                  placeholder="OTR Class A Dry Van Driver"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Pay Rate (CPM / Gross) *
                  </label>
                  <input
                    type="text"
                    required
                    value={newOffer.payRate}
                    onChange={(e) =>
                      setNewOffer({ ...newOffer, payRate: e.target.value })
                    }
                    placeholder="$0.80 CPM or 30% Gross"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Equipment Type *
                  </label>
                  <select
                    value={newOffer.equipment}
                    onChange={(e) =>
                      setNewOffer({ ...newOffer, equipment: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  >
                    <option>Dry Van</option>
                    <option>Reefer</option>
                    <option>Flatbed</option>
                    <option>Step Deck</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Home Time Schedule *
                </label>
                <input
                  type="text"
                  required
                  value={newOffer.homeTime}
                  onChange={(e) =>
                    setNewOffer({ ...newOffer, homeTime: e.target.value })
                  }
                  placeholder="2 Weeks Out / 3 Days Home"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Driver Requirements
                </label>
                <textarea
                  rows={2}
                  value={newOffer.requirements}
                  onChange={(e) =>
                    setNewOffer({ ...newOffer, requirements: e.target.value })
                  }
                  placeholder="Experience required, MVR standards..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewOfferModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold"
                >
                  Publish Offer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showNewDriverModal && (
        <div className="fixed inset-0 bg-slate-900/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold">
              Add CDL Driver & Compliance Docs
            </h3>
            <form onSubmit={handleCreateDriver} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Driver Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={newDriver.fullName}
                    onChange={(e) =>
                      setNewDriver({ ...newDriver, fullName: e.target.value })
                    }
                    placeholder="Marcus Vance"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Driver Phone *
                  </label>
                  <input
                    type="text"
                    required
                    value={newDriver.phone}
                    onChange={(e) =>
                      setNewDriver({ ...newDriver, phone: e.target.value })
                    }
                    placeholder="(678) 555-0192"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Home City & State *
                  </label>
                  <input
                    type="text"
                    required
                    value={newDriver.location}
                    onChange={(e) =>
                      setNewDriver({ ...newDriver, location: e.target.value })
                    }
                    placeholder="Atlanta, GA"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    CDL Experience *
                  </label>
                  <input
                    type="text"
                    required
                    value={newDriver.experience}
                    onChange={(e) =>
                      setNewDriver({ ...newDriver, experience: e.target.value })
                    }
                    placeholder="2 years"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Attached Compliance Documents
                </label>
                <div className="grid grid-cols-4 gap-2 text-xs">
                  {(['cdl', 'medCard', 'mvr', 'psp'] as const).map((docKey) => (
                    <label
                      key={docKey}
                      className="flex items-center gap-1.5 p-2 rounded-lg border border-slate-200 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={newDriver[docKey]}
                        onChange={(e) =>
                          setNewDriver({
                            ...newDriver,
                            [docKey]: e.target.checked,
                          })
                        }
                      />
                      <span className="uppercase font-semibold">{docKey}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewDriverModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold"
                >
                  Save Driver
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
