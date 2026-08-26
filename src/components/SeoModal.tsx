import { useState } from 'react';
import { X, Search, CheckCircle2, Copy, Check, ExternalLink, ShieldCheck, Globe } from 'lucide-react';

interface SeoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SeoModal({ isOpen, onClose }: SeoModalProps) {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (text: string, sectionId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionId);
    setTimeout(() => setCopiedSection(null), 2500);
  };

  const jsonLdSchema = `{
  "@context": "https://schema.org",
  "@type": "LegalService",
  "name": "Bhardwaj & Singh Associates",
  "image": "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80",
  "url": "https://www.bhardwajandsinghassociates.in/",
  "telephone": "+918527200481",
  "email": "adv.mohit.bhardwaj1@gmail.com",
  "priceRange": "₹₹",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "LE/A 603, Luxuria Estate, Sector 6, Aditya World City",
    "addressLocality": "Ghaziabad",
    "addressRegion": "Uttar Pradesh",
    "postalCode": "201002",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 28.6692,
    "longitude": 77.4538
  },
  "areaServed": ["Delhi", "Ghaziabad", "Noida", "Gurugram", "Faridabad", "Uttar Pradesh"]
}`;

  const recommendedKeywords = [
    { cat: 'Cheque Bounce', kw: 'Cheque bounce lawyer Delhi, 138 NI Act advocate Ghaziabad, 143A interim compensation lawyer' },
    { cat: 'High Court', kw: 'Delhi High Court appeal advocate, Writ petition lawyer Delhi, 482 CrPC quashing advocate' },
    { cat: 'Service Matters', kw: 'CAT advocate New Delhi, Central Administrative Tribunal lawyer, government employee pension dispute' },
    { cat: 'Contract & Corporate', kw: 'Contract drafting advocate Delhi, SaaS agreement vetting lawyer, SHA founders agreement legal counsel' },
    { cat: 'RERA & Property', kw: 'UP RERA advocate Greater Noida, Builder delay refund lawyer, Partition suit civil advocate Delhi' },
    { cat: 'Matrimonial', kw: 'Mutual consent divorce lawyer Delhi, 498A defense advocate Ghaziabad, child custody advocate' }
  ];

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center space-x-2">
            <Search size={20} className="text-blue-400" />
            <h3 className="font-bold text-lg">SEO & Technical Metadata Report</h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-md transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-700">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start space-x-3">
            <CheckCircle2 size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-blue-900">SEO Enhancements Implemented in Codebase</h4>
              <p className="text-xs text-blue-700 mt-1 leading-relaxed">
                Your <code className="font-mono bg-white px-1 py-0.5 rounded text-blue-900">index.html</code> has been loaded with full semantic OpenGraph tags, Geo coordinates for Delhi NCR / Ghaziabad, Twitter cards, and Google Schema JSON-LD structured data.
              </p>
            </div>
          </div>

          {/* Core SEO Meta Tags */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-slate-900 text-base flex items-center">
                <Globe size={18} className="mr-2 text-slate-600" />
                Live Meta Tags & Descriptions
              </h4>
              <button
                type="button"
                onClick={() => copyToClipboard(`<title>Bhardwaj & Singh Associates | Advocates & Legal Consultants | Delhi High Court & NCR</title>\n<meta name="description" content="Premier legal chambers practicing before Delhi High Court, District Courts, UP RERA, NCLT, and Tribunals..." />`, 'meta')}
                className="inline-flex items-center text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded transition-colors"
              >
                {copiedSection === 'meta' ? <Check size={14} className="mr-1 text-green-600" /> : <Copy size={14} className="mr-1" />}
                {copiedSection === 'meta' ? 'Copied' : 'Copy Meta Tags'}
              </button>
            </div>
            <div className="bg-slate-900 text-slate-200 p-4 rounded-xl font-mono text-xs overflow-x-auto space-y-1">
              <p><span className="text-blue-400">&lt;title&gt;</span>Bhardwaj & Singh Associates | Advocates & Legal Consultants | Delhi High Court & NCR<span className="text-blue-400">&lt;/title&gt;</span></p>
              <p><span className="text-blue-400">&lt;meta</span> name="description" content="Premier legal chambers practicing before Delhi High Court, District Courts, UP RERA, NCLT, and Tribunals. Expert counsel in Cheque Bounce (138 NI Act), High Court Appeals, Property & RERA Disputes, Contract Drafting, Matrimonial Law, and Corporate Advisory." <span className="text-blue-400">/&gt;</span></p>
              <p><span className="text-blue-400">&lt;meta</span> name="geo.placename" content="Ghaziabad, Delhi NCR" <span className="text-blue-400">/&gt;</span></p>
            </div>
          </div>

          {/* JSON-LD Schema */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-slate-900 text-base flex items-center">
                <ShieldCheck size={18} className="mr-2 text-slate-600" />
                Google LegalService JSON-LD Schema
              </h4>
              <button
                type="button"
                onClick={() => copyToClipboard(jsonLdSchema, 'schema')}
                className="inline-flex items-center text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded transition-colors"
              >
                {copiedSection === 'schema' ? <Check size={14} className="mr-1 text-green-600" /> : <Copy size={14} className="mr-1" />}
                {copiedSection === 'schema' ? 'Copied' : 'Copy JSON-LD'}
              </button>
            </div>
            <pre className="bg-slate-900 text-slate-200 p-4 rounded-xl font-mono text-xs overflow-x-auto">
              {jsonLdSchema}
            </pre>
          </div>

          {/* Target Practice Keywords */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-900 text-base">Recommended Practice Area Keyword Clusters</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {recommendedKeywords.map((item, idx) => (
                <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <span className="font-semibold text-xs text-slate-900 uppercase tracking-wider block mb-1">{item.cat}</span>
                  <p className="text-xs text-slate-600">{item.kw}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 text-white font-medium text-xs rounded-lg hover:bg-slate-800 transition-colors"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
}
