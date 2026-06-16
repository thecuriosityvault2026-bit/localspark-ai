'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

const SECTIONS = ['hero', 'about', 'services', 'faq', 'gbp_description', 'facebook_posts', 'review_replies'];

const SECTION_LABELS = {
  hero: 'Hero Section',
  about: 'About Us',
  services: 'Services',
  faq: 'FAQ',
  gbp_description: 'GBP Description',
  facebook_posts: 'Facebook Posts',
  review_replies: 'Review Replies',
};

export default function GeneratorPage() {
  const router = useRouter();
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(null);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('hero');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');
  const formRef = useRef(null);

  const [form, setForm] = useState({
    businessName: '',
    businessType: '',
    location: '',
    services: '',
    tone: 'professional',
  });

  useEffect(() => {
    const t = localStorage.getItem('token');
    if (!t) {
      router.push('/login');
      return;
    }
    setToken(t);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setGenerated(null);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Generation failed');
      } else {
        setGenerated(data);
        setActiveTab('hero');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!generated) return;
    setSaving(true);
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          content: JSON.stringify(generated),
        }),
      });
      const data = await res.json();
      if (res.ok) {
        router.push(`/project/${data.id}`);
      } else {
        setError(data.error || 'Failed to save');
      }
    } catch {
      setError('Failed to save project');
    } finally {
      setSaving(false);
    }
  };

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  };

  const generatePDF = () => {
    if (!generated) return;
    // Use jsPDF to create a PDF
    const { jsPDF } = require('jspdf');
    const doc = new jsPDF();
    let y = 20;

    doc.setFontSize(20);
    doc.text(form.businessName, 20, y);
    y += 10;
    doc.setFontSize(12);
    doc.text(`${form.businessType} • ${form.location}`, 20, y);
    y += 15;

    SECTIONS.forEach((section) => {
      if (y > 260) {
        doc.addPage();
        y = 20;
      }

      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text(SECTION_LABELS[section], 20, y);
      y += 8;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);

      const content = generated[section];
      if (!content) return;

      if (section === 'hero') {
        const lines = doc.splitTextToSize(content, 170);
        lines.forEach((line) => {
          if (y > 275) { doc.addPage(); y = 20; }
          doc.text(line, 20, y);
          y += 6;
        });
        y += 5;
      } else if (section === 'about') {
        const lines = doc.splitTextToSize(content, 170);
        lines.forEach((line) => {
          if (y > 275) { doc.addPage(); y = 20; }
          doc.text(line, 20, y);
          y += 6;
        });
        y += 5;
      } else if (section === 'services') {
        content.forEach((service) => {
          if (y > 250) { doc.addPage(); y = 20; }
          doc.setFont('helvetica', 'bold');
          doc.text(service.title, 25, y);
          y += 6;
          doc.setFont('helvetica', 'normal');
          const descLines = doc.splitTextToSize(service.description, 160);
          descLines.forEach((line) => {
            if (y > 275) { doc.addPage(); y = 20; }
            doc.text(line, 25, y);
            y += 5;
          });
          service.key_points?.forEach((point) => {
            if (y > 275) { doc.addPage(); y = 20; }
            doc.text(`• ${point}`, 30, y);
            y += 5;
          });
          y += 3;
        });
      } else if (section === 'faq') {
        content.forEach((item) => {
          if (y > 250) { doc.addPage(); y = 20; }
          doc.setFont('helvetica', 'bold');
          const qLines = doc.splitTextToSize(`Q: ${item.question}`, 165);
          qLines.forEach((line) => {
            if (y > 275) { doc.addPage(); y = 20; }
            doc.text(line, 25, y);
            y += 5;
          });
          doc.setFont('helvetica', 'normal');
          const aLines = doc.splitTextToSize(`A: ${item.answer}`, 160);
          aLines.forEach((line) => {
            if (y > 275) { doc.addPage(); y = 20; }
            doc.text(line, 25, y);
            y += 5;
          });
          y += 3;
        });
      } else if (section === 'gbp_description') {
        const lines = doc.splitTextToSize(content, 170);
        lines.forEach((line) => {
          if (y > 275) { doc.addPage(); y = 20; }
          doc.text(line, 20, y);
          y += 6;
        });
        y += 5;
      } else if (section === 'facebook_posts') {
        content.forEach((post) => {
          if (y > 245) { doc.addPage(); y = 20; }
          doc.setFont('helvetica', 'bold');
          doc.text(post.headline, 25, y);
          y += 6;
          doc.setFont('helvetica', 'normal');
          const bodyLines = doc.splitTextToSize(post.body, 160);
          bodyLines.forEach((line) => {
            if (y > 275) { doc.addPage(); y = 20; }
            doc.text(line, 25, y);
            y += 5;
          });
          y += 3;
        });
      } else if (section === 'review_replies') {
        content.forEach((reply) => {
          if (y > 245) { doc.addPage(); y = 20; }
          doc.setFont('helvetica', 'bold');
          doc.text(`Scenario: ${reply.scenario}`, 25, y);
          y += 6;
          doc.setFont('helvetica', 'normal');
          const replyLines = doc.splitTextToSize(reply.reply, 160);
          replyLines.forEach((line) => {
            if (y > 275) { doc.addPage(); y = 20; }
            doc.text(line, 25, y);
            y += 5;
          });
          y += 3;
        });
      }
    });

    doc.save(`${form.businessName.replace(/\s+/g, '_')}_content.pdf`);
  };

  const getAllContentForCopy = () => {
    if (!generated) return '';
    let text = `${form.businessName}\n${'='.repeat(form.businessName.length)}\n\n`;
    SECTIONS.forEach((section) => {
      text += `\n${SECTION_LABELS[section]}\n${'-'.repeat(SECTION_LABELS[section].length)}\n`;
      const content = generated[section];
      if (!content) return;

      if (section === 'services') {
        content.forEach((s) => {
          text += `\n${s.title}\n${s.description}\n`;
          if (s.key_points) {
            s.key_points.forEach((p) => { text += `  • ${p}\n`; });
          }
        });
      } else if (section === 'faq') {
        content.forEach((item) => {
          text += `\nQ: ${item.question}\nA: ${item.answer}\n`;
        });
      } else if (section === 'facebook_posts') {
        content.forEach((post) => {
          text += `\n${post.headline}\n${post.body}\n`;
        });
      } else if (section === 'review_replies') {
        content.forEach((reply) => {
          text += `\nScenario: ${reply.scenario}\nReply: ${reply.reply}\n`;
        });
      } else {
        text += `${content}\n`;
      }
    });
    return text;
  };

  const renderSectionContent = (section) => {
    if (!generated || !generated[section]) return <p className="text-gray-500 italic">No content generated.</p>;

    const content = generated[section];

    if (section === 'hero' || section === 'about' || section === 'gbp_description') {
      return (
        <div className="relative group">
          <p className="text-gray-800 leading-relaxed whitespace-pre-line">{content}</p>
          <button
            onClick={() => copyToClipboard(content, section)}
            className="absolute top-0 right-0 text-xs text-primary-600 hover:text-primary-700 opacity-0 group-hover:opacity-100 transition"
          >
            {copied === section ? 'Copied!' : 'Copy'}
          </button>
        </div>
      );
    }

    if (section === 'services') {
      return (
        <div className="space-y-6">
          {content.map((service, i) => (
            <div key={i} className="bg-gray-50 rounded-lg p-4 relative group">
              <h4 className="font-semibold text-gray-900">{service.title}</h4>
              <p className="text-gray-700 mt-1">{service.description}</p>
              {service.key_points && (
                <ul className="mt-2 space-y-1">
                  {service.key_points.map((point, j) => (
                    <li key={j} className="text-sm text-gray-600 flex items-start">
                      <span className="text-primary-500 mr-2">•</span> {point}
                    </li>
                  ))}
                </ul>
              )}
              <button
                onClick={() => copyToClipboard(`${service.title}\n${service.description}\n${service.key_points?.join('\n') || ''}`, `service-${i}`)}
                className="absolute top-2 right-2 text-xs text-primary-600 hover:text-primary-700 opacity-0 group-hover:opacity-100 transition"
              >
                {copied === `service-${i}` ? 'Copied!' : 'Copy'}
              </button>
            </div>
          ))}
        </div>
      );
    }

    if (section === 'faq') {
      return (
        <div className="space-y-4">
          {content.map((item, i) => (
            <div key={i} className="border-b border-gray-200 pb-4 relative group">
              <h4 className="font-medium text-gray-900">Q: {item.question}</h4>
              <p className="text-gray-700 mt-1">A: {item.answer}</p>
              <button
                onClick={() => copyToClipboard(`Q: ${item.question}\nA: ${item.answer}`, `faq-${i}`)}
                className="absolute top-0 right-0 text-xs text-primary-600 hover:text-primary-700 opacity-0 group-hover:opacity-100 transition"
              >
                {copied === `faq-${i}` ? 'Copied!' : 'Copy'}
              </button>
            </div>
          ))}
        </div>
      );
    }

    if (section === 'facebook_posts') {
      return (
        <div className="space-y-4">
          {content.map((post, i) => (
            <div key={i} className="bg-blue-50 rounded-lg p-4 relative group">
              <h4 className="font-semibold text-gray-900">{post.headline}</h4>
              <p className="text-gray-700 mt-1">{post.body}</p>
              <button
                onClick={() => copyToClipboard(`${post.headline}\n${post.body}`, `fb-${i}`)}
                className="absolute top-2 right-2 text-xs text-primary-600 hover:text-primary-700 opacity-0 group-hover:opacity-100 transition"
              >
                {copied === `fb-${i}` ? 'Copied!' : 'Copy'}
              </button>
            </div>
          ))}
        </div>
      );
    }

    if (section === 'review_replies') {
      return (
        <div className="space-y-4">
          {content.map((reply, i) => (
            <div key={i} className="bg-green-50 rounded-lg p-4 relative group">
              <h4 className="font-semibold text-gray-900 text-sm">{reply.scenario}</h4>
              <p className="text-gray-700 mt-1">{reply.reply}</p>
              <button
                onClick={() => copyToClipboard(`Scenario: ${reply.scenario}\nReply: ${reply.reply}`, `rr-${i}`)}
                className="absolute top-2 right-2 text-xs text-primary-600 hover:text-primary-700 opacity-0 group-hover:opacity-100 transition"
              >
                {copied === `rr-${i}` ? 'Copied!' : 'Copy'}
              </button>
            </div>
          ))}
        </div>
      );
    }

    return null;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Content Generator</h1>

      {/* Form */}
      <form ref={formRef} onSubmit={handleGenerate} className="bg-white border border-gray-200 rounded-xl p-6 mb-8">
        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">{error}</div>
        )}
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
            <input
              type="text"
              name="businessName"
              value={form.businessName}
              onChange={handleChange}
              required
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              placeholder="e.g. Main Street Bakery"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Business Type</label>
            <input
              type="text"
              name="businessType"
              value={form.businessType}
              onChange={handleChange}
              required
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              placeholder="e.g. Bakery, Plumber, Yoga Studio"
            />
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              required
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              placeholder="e.g. Austin, TX"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tone</label>
            <select
              name="tone"
              value={form.tone}
              onChange={handleChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
            >
              <option value="professional">Professional</option>
              <option value="friendly">Friendly</option>
              <option value="witty">Witty</option>
              <option value="luxurious">Luxurious</option>
              <option value="casual">Casual</option>
            </select>
          </div>
        </div>
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">Services Offered</label>
          <textarea
            name="services"
            value={form.services}
            onChange={handleChange}
            required
            rows={3}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
            placeholder="List the services your business offers, separated by commas or bullet points..."
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition disabled:opacity-50"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Generating Content...
            </span>
          ) : 'Generate Content'}
        </button>
      </form>

      {/* Results */}
      {generated && (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          {/* Action bar */}
          <div className="bg-gray-50 border-b border-gray-200 p-4 flex flex-wrap gap-2 items-center justify-between">
            <div className="flex gap-2">
              <button
                onClick={generatePDF}
                className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition"
              >
                Download PDF
              </button>
              <button
                onClick={() => copyToClipboard(getAllContentForCopy(), 'all')}
                className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition"
              >
                {copied === 'all' ? 'Copied!' : 'Copy All'}
              </button>
            </div>
            <button
              onClick={handleSave}
              disabled={saving}
              className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Project'}
            </button>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200 overflow-x-auto">
            <div className="flex">
              {SECTIONS.map((section) => (
                <button
                  key={section}
                  onClick={() => setActiveTab(section)}
                  className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition ${
                    activeTab === section
                      ? 'border-primary-600 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {SECTION_LABELS[section]}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {renderSectionContent(activeTab)}
          </div>
        </div>
      )}
    </div>
  );
}