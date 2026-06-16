'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';

const SECTION_LABELS = {
  hero: 'Hero Section',
  about: 'About Us',
  services: 'Services',
  faq: 'FAQ',
  gbp_description: 'GBP Description',
  facebook_posts: 'Facebook Posts',
  review_replies: 'Review Replies',
};

export default function ProjectPage() {
  const router = useRouter();
  const params = useParams();
  const [project, setProject] = useState(null);
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('hero');
  const [copied, setCopied] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }

    const fetchProject = async () => {
      try {
        const res = await fetch(`/api/projects/${params.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          if (res.status === 404) {
            setError('Project not found');
          } else {
            setError('Failed to load project');
          }
          return;
        }
        const data = await res.json();
        setProject(data);
        setContent(JSON.parse(data.content));
      } catch {
        setError('Something went wrong');
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [params.id]);

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  };

  const generatePDF = () => {
    if (!content) return;
    const { jsPDF } = require('jspdf');
    const doc = new jsPDF();
    let y = 20;

    doc.setFontSize(20);
    doc.text(project.business_name, 20, y);
    y += 10;
    doc.setFontSize(12);
    doc.text(`${project.business_type} • ${project.location}`, 20, y);
    y += 15;

    Object.keys(SECTION_LABELS).forEach((section) => {
      if (y > 260) { doc.addPage(); y = 20; }
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text(SECTION_LABELS[section], 20, y);
      y += 8;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);

      const sectionContent = content[section];
      if (!sectionContent) return;

      if (section === 'hero' || section === 'about' || section === 'gbp_description') {
        const lines = doc.splitTextToSize(sectionContent, 170);
        lines.forEach((line) => {
          if (y > 275) { doc.addPage(); y = 20; }
          doc.text(line, 20, y);
          y += 6;
        });
        y += 5;
      } else if (section === 'services') {
        sectionContent.forEach((service) => {
          if (y > 250) { doc.addPage(); y = 20; }
          doc.setFont('helvetica', 'bold');
          doc.text(service.title, 25, y);
          y += 6;
          doc.setFont('helvetica', 'normal');
          const lines = doc.splitTextToSize(service.description, 160);
          lines.forEach((line) => {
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
        sectionContent.forEach((item) => {
          if (y > 250) { doc.addPage(); y = 20; }
          doc.setFont('helvetica', 'bold');
          doc.text(`Q: ${item.question}`, 25, y);
          y += 6;
          doc.setFont('helvetica', 'normal');
          const lines = doc.splitTextToSize(`A: ${item.answer}`, 160);
          lines.forEach((line) => {
            if (y > 275) { doc.addPage(); y = 20; }
            doc.text(line, 25, y);
            y += 5;
          });
          y += 3;
        });
      } else if (section === 'facebook_posts') {
        sectionContent.forEach((post) => {
          if (y > 245) { doc.addPage(); y = 20; }
          doc.setFont('helvetica', 'bold');
          doc.text(post.headline, 25, y);
          y += 6;
          doc.setFont('helvetica', 'normal');
          const lines = doc.splitTextToSize(post.body, 160);
          lines.forEach((line) => {
            if (y > 275) { doc.addPage(); y = 20; }
            doc.text(line, 25, y);
            y += 5;
          });
          y += 3;
        });
      } else if (section === 'review_replies') {
        sectionContent.forEach((reply) => {
          if (y > 245) { doc.addPage(); y = 20; }
          doc.setFont('helvetica', 'bold');
          doc.text(`Scenario: ${reply.scenario}`, 25, y);
          y += 6;
          doc.setFont('helvetica', 'normal');
          const lines = doc.splitTextToSize(reply.reply, 160);
          lines.forEach((line) => {
            if (y > 275) { doc.addPage(); y = 20; }
            doc.text(line, 25, y);
            y += 5;
          });
          y += 3;
        });
      }
    });

    doc.save(`${project.business_name.replace(/\s+/g, '_')}_content.pdf`);
  };

  const renderContent = (section) => {
    if (!content || !content[section]) return <p className="text-gray-500 italic">No content.</p>;
    const sectionContent = content[section];

    if (section === 'hero' || section === 'about' || section === 'gbp_description') {
      return (
        <div className="relative group">
          <p className="text-gray-800 leading-relaxed whitespace-pre-line">{sectionContent}</p>
          <button onClick={() => copyToClipboard(sectionContent, section)} className="absolute top-0 right-0 text-xs text-primary-600 hover:text-primary-700 opacity-0 group-hover:opacity-100 transition">
            {copied === section ? 'Copied!' : 'Copy'}
          </button>
        </div>
      );
    }

    if (section === 'services') {
      return (
        <div className="space-y-6">
          {sectionContent.map((service, i) => (
            <div key={i} className="bg-gray-50 rounded-lg p-4 relative group">
              <h4 className="font-semibold text-gray-900">{service.title}</h4>
              <p className="text-gray-700 mt-1">{service.description}</p>
              {service.key_points && (
                <ul className="mt-2 space-y-1">
                  {service.key_points.map((point, j) => (
                    <li key={j} className="text-sm text-gray-600"><span className="text-primary-500 mr-2">•</span>{point}</li>
                  ))}
                </ul>
              )}
              <button onClick={() => copyToClipboard(JSON.stringify(service, null, 2), `srv-${i}`)} className="absolute top-2 right-2 text-xs text-primary-600 hover:text-primary-700 opacity-0 group-hover:opacity-100 transition">
                {copied === `srv-${i}` ? 'Copied!' : 'Copy'}
              </button>
            </div>
          ))}
        </div>
      );
    }

    if (section === 'faq') {
      return (
        <div className="space-y-4">
          {sectionContent.map((item, i) => (
            <div key={i} className="border-b pb-4 relative group">
              <h4 className="font-medium">Q: {item.question}</h4>
              <p className="text-gray-700 mt-1">A: {item.answer}</p>
              <button onClick={() => copyToClipboard(`Q: ${item.question}\nA: ${item.answer}`, `faq-${i}`)} className="absolute top-0 right-0 text-xs text-primary-600 opacity-0 group-hover:opacity-100 transition">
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
          {sectionContent.map((post, i) => (
            <div key={i} className="bg-blue-50 rounded-lg p-4 relative group">
              <h4 className="font-semibold">{post.headline}</h4>
              <p className="text-gray-700 mt-1">{post.body}</p>
              <button onClick={() => copyToClipboard(`${post.headline}\n${post.body}`, `fb-${i}`)} className="absolute top-2 right-2 text-xs text-primary-600 opacity-0 group-hover:opacity-100 transition">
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
          {sectionContent.map((reply, i) => (
            <div key={i} className="bg-green-50 rounded-lg p-4 relative group">
              <h4 className="font-semibold text-sm">{reply.scenario}</h4>
              <p className="text-gray-700 mt-1">{reply.reply}</p>
              <button onClick={() => copyToClipboard(`Scenario: ${reply.scenario}\nReply: ${reply.reply}`, `rr-${i}`)} className="absolute top-2 right-2 text-xs text-primary-600 opacity-0 group-hover:opacity-100 transition">
                {copied === `rr-${i}` ? 'Copied!' : 'Copy'}
              </button>
            </div>
          ))}
        </div>
      );
    }

    return null;
  };

  if (loading) {
    return <div className="min-h-[60vh] flex items-center justify-center"><div className="text-gray-500">Loading...</div></div>;
  }

  if (error) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-gray-900">{error}</h1>
        <a href="/dashboard" className="mt-4 inline-block text-primary-600 hover:text-primary-700">Back to Dashboard</a>
      </div>
    );
  }

  const sections = Object.keys(SECTION_LABELS);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <a href="/dashboard" className="text-primary-600 hover:text-primary-700 text-sm">&larr; Back to Dashboard</a>
        <h1 className="text-3xl font-bold text-gray-900 mt-2">{project.business_name}</h1>
        <p className="text-gray-600">{project.business_type} • {project.location}</p>
        <p className="text-sm text-gray-400 mt-1">Tone: {project.tone} • Created: {new Date(project.created_at).toLocaleDateString()}</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="bg-gray-50 border-b p-4 flex flex-wrap gap-2">
          <button onClick={generatePDF} className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition">
            Download PDF
          </button>
          <button onClick={() => {
            const text = JSON.stringify(content, null, 2);
            navigator.clipboard.writeText(text);
            setCopied('all');
            setTimeout(() => setCopied(''), 2000);
          }} className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition">
            {copied === 'all' ? 'Copied!' : 'Copy All'}
          </button>
        </div>

        <div className="border-b overflow-x-auto">
          <div className="flex">
            {sections.map((section) => (
              <button key={section} onClick={() => setActiveTab(section)}
                className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition ${
                  activeTab === section ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {SECTION_LABELS[section]}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {renderContent(activeTab)}
        </div>
      </div>
    </div>
  );
}