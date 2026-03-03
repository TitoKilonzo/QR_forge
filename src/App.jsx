import { useState, useEffect, useRef } from 'react';
import { QrCode, Link, MessageSquare, User, Download, Copy, Check } from 'lucide-react';

const QRForge = () => {
  const [activeTab, setActiveTab] = useState('url');
  const [qrData, setQrData] = useState('');
  const [copied, setCopied] = useState(false);
  const qrContainerRef = useRef(null);

  const [urlInput, setUrlInput] = useState('');
  const [textInput, setTextInput] = useState('');
  const [contactInfo, setContactInfo] = useState({
    firstName: '', lastName: '', phone: '',
    email: '', organization: '', url: ''
  });

  const formatUrl = (url) => {
    if (!url.trim()) return '';
    return (!url.startsWith('http://') && !url.startsWith('https://'))
      ? 'https://' + url : url;
  };

  const generateVCard = (c) =>
    `BEGIN:VCARD\nVERSION:3.0\nFN:${c.firstName} ${c.lastName}\nN:${c.lastName};${c.firstName};;;\nORG:${c.organization}\nTEL:${c.phone}\nEMAIL:${c.email}\nURL:${c.url}\nEND:VCARD`;

  const createQR = (text) => {
    if (!qrContainerRef.current) return;
    qrContainerRef.current.innerHTML = '';
    const canvas = document.createElement('canvas');
    qrContainerRef.current.appendChild(canvas);
    new window.QRious({
      element: canvas,
      value: text,
      size: 300,
      background: 'white',
      foreground: '#1e1b4b',
      level: 'M',
    });
    canvas.style.cssText = 'width:100%;max-width:300px;height:auto;border-radius:12px;box-shadow:0 4px 20px rgba(0,0,0,0.1);';
  };

  const generateFallbackQR = (text) => {
    if (!qrContainerRef.current) return;
    qrContainerRef.current.innerHTML = '';
    const img = document.createElement('img');
    img.src = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(text)}&format=png&margin=10`;
    img.alt = 'QR Code';
    img.style.cssText = 'width:100%;max-width:300px;height:auto;border-radius:12px;';
    qrContainerRef.current.appendChild(img);
  };

  const generateQRCode = (text) => {
    if (!text.trim()) {
      if (qrContainerRef.current) qrContainerRef.current.innerHTML = '';
      return;
    }
    if (!window.QRious) {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrious/4.0.2/qrious.min.js';
      script.onload = () => createQR(text);
      script.onerror = () => generateFallbackQR(text);
      document.head.appendChild(script);
    } else {
      createQR(text);
    }
  };

  useEffect(() => {
    let data = '';
    if (activeTab === 'url') data = formatUrl(urlInput);
    else if (activeTab === 'text') data = textInput;
    else if (activeTab === 'contact') {
      const { firstName, lastName, phone, email } = contactInfo;
      if (firstName || lastName || phone || email) data = generateVCard(contactInfo);
    }
    setQrData(data);
    generateQRCode(data);
  }, [activeTab, urlInput, textInput, contactInfo]);

  const downloadQR = () => {
    const canvas = qrContainerRef.current?.querySelector('canvas');
    const img = qrContainerRef.current?.querySelector('img');
    const link = document.createElement('a');
    link.download = `qrforge-${activeTab}.png`;
    link.href = canvas ? canvas.toDataURL() : img?.src || '';
    link.click();
  };

  const copyToClipboard = async () => {
    if (!qrData) return;
    await navigator.clipboard.writeText(qrData);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const resetForm = () => {
    setUrlInput(''); setTextInput('');
    setContactInfo({ firstName: '', lastName: '', phone: '', email: '', organization: '', url: '' });
    setQrData('');
    if (qrContainerRef.current) qrContainerRef.current.innerHTML = '';
  };

  const tabs = [
    { id: 'url', label: 'URL', icon: Link },
    { id: 'text', label: 'Text', icon: MessageSquare },
    { id: 'contact', label: 'Contact', icon: User },
  ];

  const inputCls = "w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-sm bg-gray-50 placeholder-gray-400";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex flex-col items-center justify-center p-6">

      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-2xl shadow-lg mb-4">
          <QrCode className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-5xl font-extrabold text-white tracking-tight mb-1">QRForge</h1>
        <p className="text-indigo-300 text-sm font-medium tracking-widest uppercase">Professional QR Code Generator</p>
      </div>

      {/* Card */}
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden">

        {/* Tabs */}
        <div className="flex border-b border-gray-100">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActiveTab(id)}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 text-sm font-semibold transition-all ${
                activeTab === id
                  ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50'
                  : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
              }`}>
              <Icon className="w-4 h-4" /> {label}
            </button>
          ))}
        </div>

        <div className="p-8 grid lg:grid-cols-2 gap-10">

          {/* Left – Input */}
          <div className="space-y-5">
            <h2 className="text-xl font-bold text-slate-800">
              {activeTab === 'url' && 'Enter URL'}
              {activeTab === 'text' && 'Enter Text'}
              {activeTab === 'contact' && 'Contact Details'}
            </h2>

            {activeTab === 'url' && (
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Website URL</label>
                <input type="text" value={urlInput} onChange={e => setUrlInput(e.target.value)}
                  placeholder="e.g. synthlink.co.ke" className={inputCls} />
                <p className="text-xs text-gray-400 mt-2">https:// will be added automatically if omitted.</p>
              </div>
            )}

            {activeTab === 'text' && (
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Text Content</label>
                <textarea value={textInput} onChange={e => setTextInput(e.target.value)}
                  placeholder="Enter any text to encode..." rows={5} className={inputCls + ' resize-none'} />
              </div>
            )}

            {activeTab === 'contact' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {[['firstName','First Name','e.g. John'],['lastName','Last Name','e.g. Doe']].map(([key,label,ph]) => (
                    <div key={key}>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">{label}</label>
                      <input type="text" value={contactInfo[key]} placeholder={ph}
                        onChange={e => setContactInfo({...contactInfo, [key]: e.target.value})} className={inputCls} />
                    </div>
                  ))}
                </div>
                {[
                  ['phone','Phone','tel','+254 700 000 000'],
                  ['email','Email','email','you@example.com'],
                  ['organization','Organization','text','Company / NGO'],
                  ['url','Website','url','https://example.com'],
                ].map(([key,label,type,ph]) => (
                  <div key={key}>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">{label}</label>
                    <input type={type} value={contactInfo[key]} placeholder={ph}
                      onChange={e => setContactInfo({...contactInfo, [key]: e.target.value})} className={inputCls} />
                  </div>
                ))}
              </div>
            )}

            <button onClick={resetForm}
              className="w-full py-3 rounded-xl bg-gray-100 text-gray-500 text-sm font-semibold hover:bg-gray-200 transition-all">
              Clear All Fields
            </button>
          </div>

          {/* Right – QR Output */}
          <div className="flex flex-col items-center gap-6">
            <h2 className="text-xl font-bold text-slate-800 self-start">Generated QR Code</h2>

            <div className="w-full bg-gradient-to-br from-slate-50 to-indigo-50 rounded-2xl p-8 flex flex-col items-center justify-center min-h-64">
              {/* Placeholder shown when no data */}
              {!qrData && (
                <div className="text-center pointer-events-none">
                  <QrCode className="w-20 h-20 text-indigo-200 mx-auto mb-3" />
                  <p className="text-sm text-gray-400">Your QR code will appear here</p>
                </div>
              )}
              {/* QR container always mounted, ref always stable */}
              <div ref={qrContainerRef} className={`flex flex-col items-center ${!qrData ? 'hidden' : ''}`} />
              {qrData && (
                <p className="text-xs text-gray-400 mt-4 text-center">Scan with any camera or QR reader app</p>
              )}
            </div>

            {qrData && (
              <>
                <div className="flex gap-3 w-full">
                  <button onClick={downloadQR}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-all shadow-md">
                    <Download className="w-4 h-4" /> Download PNG
                  </button>
                  <button onClick={copyToClipboard}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gray-100 text-gray-700 text-sm font-semibold hover:bg-gray-200 transition-all">
                    {copied ? <><Check className="w-4 h-4 text-green-500" /> Copied!</> : <><Copy className="w-4 h-4" /> Copy Data</>}
                  </button>
                </div>

                <div className="w-full">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Encoded Data</p>
                  <pre className="bg-slate-900 text-green-400 text-xs rounded-xl p-4 max-h-28 overflow-y-auto whitespace-pre-wrap break-words font-mono">
                    {qrData}
                  </pre>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <p className="text-indigo-400 text-xs mt-8 tracking-wide">
        QRForge &copy; {new Date().getFullYear()} &mdash; Instant. Secure. Professional.
      </p>
    </div>
  );
};

export default QRForge;