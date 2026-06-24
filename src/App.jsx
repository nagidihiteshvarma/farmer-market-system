import React, { useState, useEffect, useRef } from 'react';
import { 
  Eye, EyeOff, Home, User, Search, 
  LogOut, Trash2, PlusCircle, MessageSquare,
  ChevronLeft, MapPin, Sun, Moon, Send, Sparkles, TrendingUp
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer 
} from 'recharts';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_MODEL = "gemini-2.5-flash";

const TRANSLATIONS = {
  English: {
    appName: "Farhelp", login: "Log In", signup: "Sign Up", phone: "Phone Number", password: "Password",
    forgot: "Forgot Password?", market: "Market Pulse", search: "Search", sell: "Sell", 
    profile: "Profile", logout: "Logout", delete: "Delete Account", predicted: "Next Week", local: "Local",
    lang: "Language", theme: "Theme", verify: "Verify Identity", otp: "Enter 4-digit OTP",
    resend: "Resend", submit: "Submit", listCrop: "List My Crop", cropName: "Crop Name", price: "Price",
    back: "Back", confirmPass: "Confirm Password", name: "Full Name", invalidPhone: "Invalid phone number.", 
    weakPass: "Weak password (min 8 chars).", mismatch: "Passwords don't match.", invalidLogin: "Incorrect details.",
    invalidOtp: "Invalid OTP.", reset: "Reset Password", update: "Update", autofill: "Autofill", aiAdvisor: "AI Advisor",
    getInsight: "Get Expert Insight", insightLabel: "Market Outlook"
  },
  Telugu: {
    appName: "ఫార్‌హెల్ప్", login: "లాగిన్", signup: "సైన్ అప్", phone: "ఫోన్ నంబర్", password: "పాస్‌వర్డ్",
    forgot: "పాస్‌వర్డ్ మర్చిపోయారా?", market: "మార్కెట్ పల్స్", search: "శోధన", sell: "అమ్మండి", 
    profile: "ప్రొఫైల్", logout: "లాగ్ అవుట్", delete: "ఖాతాను తొలగించండి", predicted: "తదుపరి వారం", local: "స్థానిక",
    lang: "భాష", theme: "థీమ్", verify: "గుర్తింపును ధృవీకరించండి", otp: "4-అంకెల OTP",
    resend: "మళ్ళీ పంపండి", submit: "సమర్పించు", listCrop: "పంటను అమ్మండి", cropName: "పంట పేరు", price: "ధర",
    back: "వెనుకకు", confirmPass: "పాస్‌వర్డ్ నిర్ధారించండి", name: "పూర్తి పేరు", invalidPhone: "చెల్లని ఫోన్ నంబర్.", 
    weakPass: "బలహీనమైన పాస్‌వర్డ్.", mismatch: "పాస్‌వర్డ్‌లు సరిపోలడం లేదు.", invalidLogin: "తప్పు వివరాలు.",
    invalidOtp: "చెల్లని OTP.", reset: "పాస్‌వర్డ్ మార్చండి", update: "నవీకరించు", autofill: "ఆటోఫిల్", aiAdvisor: "AI సలహాదారు",
    getInsight: "మార్కెట్ విశ్లేషణ పొందండి", insightLabel: "మార్కెట్ అవుట్‌లుక్"
  },
  Tamil: {
    appName: "பார்ஹெல்ப்", login: "உள்நுழை", signup: "பதிவு", phone: "தொலைபேசி எண்", password: "கடவுச்சொல்",
    forgot: "கடவுச்சொல் மறந்துவிட்டதா?", market: "சந்தை துடிப்பு", search: "தேடு", sell: "விற்பனை", 
    profile: "சுயவிவரம்", logout: "வெளியேறு", delete: "கணக்கை நீக்கு", predicted: "அடுத்த வாரம்", local: "உள்ளூர்",
    lang: "மொழி", theme: "தீம்", verify: "அடையாளத்தைச் சரிபார்க்கவும்", otp: "4-இலக்க OTP",
    resend: "மீண்டும் அனுப்பு", submit: "சமர்ப்பி", listCrop: "பயிரை வரிசைப்படுத்து", cropName: "பயிரின் பெயர்", price: "விலை",
    back: "பின்", confirmPass: "கடவுச்சொல்லை உறுதிப்படுத்துக", name: "முழு பெயர்", invalidPhone: "தவறான தொலைபேசி எண்.", 
    weakPass: "பலவீனமான கடவுச்சொல்.", mismatch: "கடவுச்சொற்கள் பொருந்தவில்லை.", invalidLogin: "தவறான விவரங்கள்.",
    invalidOtp: "தவறான OTP.", reset: "கடவுச்சொல்லை மாற்று", update: "புதுப்பி", autofill: "தானாக நிரப்பு", aiAdvisor: "AI ஆலோசகர்",
    getInsight: "நிபுணர் நுண்ணறிவு பெறுங்கள்", insightLabel: "சந்தை கண்ணோட்டம்"
  },
  Hindi: {
    appName: "फारहेल्प", login: "लॉगिन", signup: "साइन अप", phone: "फ़ोन नंबर", password: "पासवर्ड",
    forgot: "पासवर्ड भूल गए?", market: "मार्केट पल्स", search: "खोजें", sell: "बेचें", 
    profile: "प्रोफ़ाइल", logout: "लॉग आउट", delete: "खाता हटाएं", predicted: "अगला सप्ताह", local: "स्थानीय",
    lang: "भाषा", theme: "थीम", verify: "पहचान सत्यापित करें", otp: "4-अंकीय OTP",
    resend: "पुनः भेजें", submit: "जमा करें", listCrop: "फसल सूचीबद्ध करें", cropName: "फसल का नाम", price: "कीमत",
    back: "वापस", confirmPass: "पासवर्ड की पुष्टि करें", name: "पूरा नाम", invalidPhone: "अमान्य फ़ोन नंबर.", 
    weakPass: "कमजोर पासवर्ड.", mismatch: "पासवर्ड मेल नहीं खाते।", invalidLogin: "गलत विवरण।",
    invalidOtp: "अमान्य OTP.", reset: "पासवर्ड रीसेट करें", update: "अपडेट करें", autofill: "ऑटोफिल", aiAdvisor: "AI सलाहकार",
    getInsight: "विशेषज्ञ अंतर्दृष्टि प्राप्त करें", insightLabel: "बाज़ार का दृष्टिकोण"
  }
};

const generate30DayHistory = (basePrice) => 
  Array.from({ length: 30 }, (_, i) => ({ day: i + 1, price: Math.floor(basePrice + (Math.random() * 200 - 100)) }));

const INITIAL_CROPS = [
  { id: 1, name: 'Rice', emoji: '🍚', price: 2800, history: generate30DayHistory(2800), prediction: 2950 },
  { id: 2, name: 'Chillies', emoji: '🌶️', price: 12000, history: generate30DayHistory(12000), prediction: 12500 },
  { id: 3, name: 'Cotton', emoji: '☁️', price: 6500, history: generate30DayHistory(6500), prediction: 6800 },
  { id: 4, name: 'Turmeric', emoji: '🌿', price: 8000, history: generate30DayHistory(8000), prediction: 8200 },
  { id: 5, name: 'Maize', emoji: '🌽', price: 1800, history: generate30DayHistory(1800), prediction: 1900 },
  { id: 6, name: 'Groundnut', emoji: '🥜', price: 5500, history: generate30DayHistory(5500), prediction: 5700 },
  { id: 7, name: 'Sugarcane', emoji: '🎋', price: 3000, history: generate30DayHistory(3000), prediction: 3200 },
];

export default function App() {
  const [lang, setLang] = useState('English');
  const t = (key) => TRANSLATIONS[lang][key] || key;
  const [theme, setTheme] = useState('light');
  const [view, setView] = useState('auth');
  const [authMode, setAuthMode] = useState('login'); 
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCrop, setSelectedCrop] = useState(null);
  
  const [users, setUsers] = useState([{ phone: '9876543210', password: 'Password123!', name: 'Ramesh Kumar' }]);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  
  const [chatMessages, setChatMessages] = useState([{role: 'assistant', text: 'Hello! I am your AI Crop Advisor. How can I help you today?'}]);
  const [chatInput, setChatInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const [aiInsight, setAiInsight] = useState('');
  const [insightLoading, setInsightLoading] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    if (!GEMINI_API_KEY) {
      console.warn('⚠️ VITE_GEMINI_API_KEY is not set in .env file');
    }
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const fetchMarketInsight = async (crop) => {
    if (!GEMINI_API_KEY) {
      setAiInsight('API key not configured. Please set VITE_GEMINI_API_KEY in your .env file.');
      return;
    }

    setInsightLoading(true);
    setAiInsight('');
    
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Act as a senior agricultural market analyst. Provide a 3-sentence expert insight for the crop: ${crop.name}. Current local price is ₹${crop.price} and prediction for next week is ₹${crop.prediction}. Keep it actionable for a farmer.`
                  }
                ]
              }
            ],
            systemInstruction: {
              parts: [
                {
                  text: "You are a professional agricultural market expert. Be concise, encouraging, and use simple language."
                }
              ]
            }
          })
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `API error: ${response.status}`);
      }

      const data = await response.json();
      const insightText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (insightText) {
        setAiInsight(insightText);
      } else {
        throw new Error('No response content received from API');
      }
    } catch (error) {
      console.error('Market insight error:', error);
      setAiInsight(`Unable to fetch insights: ${error.message}`);
    } finally {
      setInsightLoading(false);
    }
  };

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;
    
    if (!GEMINI_API_KEY) {
      alert('API key not configured. Please set VITE_GEMINI_API_KEY in your .env file.');
      return;
    }

    const context = selectedCrop ? `Context: User is currently asking about ${selectedCrop.name}. ` : "";
    const userMessage = { role: 'user', text: chatInput };
    const newMessages = [...chatMessages, userMessage];
    
    setChatMessages(newMessages);
    setChatInput('');
    setIsAiLoading(true);

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: context + chatInput
                  }
                ]
              }
            ],
            systemInstruction: {
              parts: [
                {
                  text: "You are a helpful and professional AI Crop Advisor. Give concise, practical, and localized advice for Indian farmers."
                }
              ]
            }
          })
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `API error: ${response.status}`);
      }

      const data = await response.json();
      const botResponse = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (botResponse) {
        setChatMessages([...newMessages, { role: 'assistant', text: botResponse }]);
      } else {
        throw new Error('No response content received from API');
      }
    } catch (error) {
      console.error('Chat error:', error);
      setChatMessages([...newMessages, { 
        role: 'assistant', 
        text: `Sorry, I couldn't reach the advice server. Error: ${error.message}` 
      }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const validatePhone = (phoneNum) => /^[0-9]{10}$/.test(phoneNum);
  const validatePassword = (pwd) => pwd.length >= 8;
  
  const handleSignup = (e) => {
    e.preventDefault();
    
    if (!validatePhone(phone)) {
      alert(t('invalidPhone'));
      return;
    }
    if (!validatePassword(password)) {
      alert(t('weakPass'));
      return;
    }
    if (password !== confirmPassword) {
      alert(t('mismatch'));
      return;
    }
    
    setUsers([...users, { phone, password, name }]);
    alert('Signup successful!');
    setAuthMode('login');
    setPhone('');
    setPassword('');
    setConfirmPassword('');
    setName('');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    
    const user = users.find(u => u.phone === phone && u.password === password);
    if (user) {
      setView('main');
      setPhone('');
      setPassword('');
    } else {
      alert(t('invalidLogin'));
    }
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-slate-950' : 'bg-slate-100'} flex items-center justify-center p-4 font-sans`}>
      <div className={`w-full max-w-[400px] h-[800px] rounded-[40px] shadow-2xl overflow-hidden flex flex-col relative ${theme === 'dark' ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}`}>
        
        {view === 'auth' && (
          <div className="flex-1 flex flex-col justify-center p-6 space-y-4 overflow-y-auto">
            <h1 className="text-3xl font-black mb-6">{t('appName')}</h1>
            
            {authMode === 'login' ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <input 
                  type="tel"
                  placeholder={t('phone')}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                  required
                />
                
                <div className="relative">
                  <input 
                    type={showPassword ? 'text' : 'password'}
                    placeholder={t('password')}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                    required
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>

                <button 
                  type="submit"
                  className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700"
                >
                  {t('login')}
                </button>

                <button 
                  type="button"
                  onClick={() => setAuthMode('signup')}
                  className="w-full py-2 text-blue-600 font-semibold hover:text-blue-700"
                >
                  {t('signup')}
                </button>
              </form>
            ) : (
              <form onSubmit={handleSignup} className="space-y-4">
                <input 
                  type="text"
                  placeholder={t('name')}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                  required
                />

                <input 
                  type="tel"
                  placeholder={t('phone')}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                  required
                />
                
                <div className="relative">
                  <input 
                    type={showPassword ? 'text' : 'password'}
                    placeholder={t('password')}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                    required
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>

                <div className="relative">
                  <input 
                    type={showConfirmPass ? 'text' : 'password'}
                    placeholder={t('confirmPass')}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}
                    required
                  />
                  <button 
                    type="button"
                    onClick={() => setShowConfirmPass(!showConfirmPass)}
                    className="absolute right-3 top-3"
                  >
                    {showConfirmPass ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>

                <button 
                  type="submit"
                  className="w-full py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700"
                >
                  {t('signup')}
                </button>

                <button 
                  type="button"
                  onClick={() => setAuthMode('login')}
                  className="w-full py-2 text-blue-600 font-semibold hover:text-blue-700"
                >
                  {t('login')}
                </button>
              </form>
            )}
          </div>
        )}

        {view === 'main' && (
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6">
              
              {selectedCrop ? (
                <div className="space-y-4">
                  <button 
                    onClick={() => {setSelectedCrop(null); setAiInsight('');}} 
                    className="flex items-center gap-2 font-bold text-blue-600 hover:text-blue-700"
                  >
                    <ChevronLeft size={20}/> {t('back')}
                  </button>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-4xl">{selectedCrop.emoji}</span>
                    <h2 className="text-2xl font-black">{selectedCrop.name}</h2>
                  </div>

                  <div className={`${theme === 'dark' ? 'bg-slate-800' : 'bg-slate-50'} p-4 rounded-2xl`}>
                    <ResponsiveContainer width="100%" height={200}>
                      <LineChart data={selectedCrop.history}>
                        <XAxis dataKey="day" tick={{fontSize: 12}} />
                        <YAxis tick={{fontSize: 12}} />
                        <Tooltip />
                        <Line type="monotone" dataKey="price" stroke="#3b82f6" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-100 dark:bg-blue-900 p-4 rounded-xl">
                      <p className="text-xs text-slate-600 dark:text-slate-300">{t('local')}</p>
                      <p className="text-xl font-bold">₹{selectedCrop.price}</p>
                    </div>
                    <div className="bg-green-100 dark:bg-green-900 p-4 rounded-xl">
                      <p className="text-xs text-slate-600 dark:text-slate-300">{t('predicted')}</p>
                      <p className="text-xl font-bold">₹{selectedCrop.prediction}</p>
                    </div>
                  </div>

                  <div className={`${theme === 'dark' ? 'bg-blue-900/20 border-blue-800' : 'bg-blue-50 border-blue-200'} p-6 rounded-3xl border`}>
                    <div className="flex items-center gap-2 mb-3 text-blue-600 dark:text-blue-400 font-black">
                      <Sparkles size={20}/> {t('insightLabel')}
                    </div>
                    {aiInsight ? (
                      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{aiInsight}</p>
                    ) : (
                      <button 
                        onClick={() => fetchMarketInsight(selectedCrop)} 
                        disabled={insightLoading}
                        className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-blue-700 disabled:opacity-50"
                      >
                        {insightLoading ? 'Analyzing...' : <><TrendingUp size={16}/> {t('getInsight')}</>}
                      </button>
                    )}
                  </div>

                  {activeTab === 'chat' && (
                    <div className={`${theme === 'dark' ? 'bg-slate-800' : 'bg-slate-50'} rounded-2xl p-4`}>
                      <h3 className="font-bold mb-3 flex items-center gap-2">
                        <MessageSquare size={20} /> {t('aiAdvisor')}
                      </h3>
                      <div className="space-y-3 mb-3 h-48 overflow-y-auto border rounded-lg p-2">
                        {chatMessages.map((msg, idx) => (
                          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-xs px-3 py-2 rounded-lg text-sm ${msg.role === 'user' ? 'bg-blue-600 text-white' : theme === 'dark' ? 'bg-slate-700 text-white' : 'bg-slate-200 text-slate-900'}`}>
                              {msg.text}
                            </div>
                          </div>
                        ))}
                        {isAiLoading && (
                          <div className="flex justify-start">
                            <div className={`px-3 py-2 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-slate-200'}`}>
                              <div className="flex gap-1">
                                <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                                <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                              </div>
                            </div>
                          </div>
                        )}
                        <div ref={chatEndRef} />
                      </div>
                      <div className="flex gap-2">
                        <input 
                          type="text"
                          placeholder="Ask about this crop..."
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                          className={`flex-1 px-3 py-2 rounded-lg border text-sm ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-slate-300'}`}
                        />
                        <button 
                          onClick={handleSendMessage}
                          disabled={isAiLoading}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-slate-400"
                        >
                          <Send size={18} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <h2 className="text-2xl font-black">{t('market')}</h2>
                  <div className="space-y-2">
                    {INITIAL_CROPS.map(crop => (
                      <button
                        key={crop.id}
                        onClick={() => setSelectedCrop(crop)}
                        className={`w-full p-4 rounded-xl flex items-center justify-between hover:shadow-lg transition ${theme === 'dark' ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-50 hover:bg-slate-100'}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{crop.emoji}</span>
                          <div className="text-left">
                            <p className="font-bold">{crop.name}</p>
                            <p className={`text-sm ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`}>₹{crop.price}</p>
                          </div>
                        </div>
                        <TrendingUp className={crop.prediction > crop.price ? 'text-green-600' : 'text-red-600'} size={20} />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className={`border-t ${theme === 'dark' ? 'border-slate-700 bg-slate-800' : 'border-slate-200 bg-slate-50'} p-4 flex justify-around`}>
              <button 
                onClick={() => {setActiveTab('home'); setSelectedCrop(null);}}
                className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-blue-600' : theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}
              >
                <Home size={24} />
                <span className="text-xs">{t('market')}</span>
              </button>
              <button 
                onClick={() => setActiveTab('chat')}
                className={`flex flex-col items-center gap-1 ${activeTab === 'chat' ? 'text-blue-600' : theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}
              >
                <MessageSquare size={24} />
                <span className="text-xs">{t('aiAdvisor')}</span>
              </button>
              <button 
                onClick={() => setActiveTab('profile')}
                className={`flex flex-col items-center gap-1 ${activeTab === 'profile' ? 'text-blue-600' : theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}
              >
                <User size={24} />
                <span className="text-xs">{t('profile')}</span>
              </button>
              <button 
                onClick={() => {setView('auth'); setActiveTab('home');}}
                className={`flex flex-col items-center gap-1 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}
              >
                <LogOut size={24} />
                <span className="text-xs">{t('logout')}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}