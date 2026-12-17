import { useState, useEffect } from 'react';
import bgLion from '../imgs/BG_lion.png';
import googleCyberBadge from '../imgs/google-cybersecurity-badge.png';
import ciscoCcstBadge from '../imgs/cisco-ccst-cybersecurity-badge.png';
import tryhackmeLogo from '../imgs/tryhackme-logo.png';
import ciscoLogo from '../imgs/cisco-logo.png';
import ifrsLogo from '../imgs/ifrs-logo.png';
import skillfrontLogo from '../imgs/skillfront-logo.png';
import fenixLogo from '../imgs/fenix-logo.png';
import coddyLogo from '../imgs/coddy-logo.png';

// Ícones por categoria (usados no lugar da foto do certificado, que contém dados pessoais)
const categoryIcons = {
  security: (
    <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3zm-3 9l2 2 4-4" />
  ),
  dev: <path d="M8 8l-4 4 4 4m8-8l4 4-4 4m-6 2l4-12" />,
  support: (
    <path d="M14.7 6.3a4 4 0 00-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 005.4-5.4l-2.5 2.5-2.5-.5-.5-2.5 2.5-2.5z" />
  ),
  network: (
    <path d="M9 3h6v5H9V3zM3 16h6v5H3v-5zm12 0h6v5h-6v-5zM12 8v4m-6 4v-4h12v4" />
  ),
  law: <path d="M12 4v16m-7 0h14M6 8h12M6 8l-3 6a3 3 0 006 0L6 8zm12 0l-3 6a3 3 0 006 0l-3-6z" />,
  admin: (
    <path d="M4 8h16v11H4V8zm5 0V6a1 1 0 011-1h4a1 1 0 011 1v2M4 13h16" />
  ),
};

const categoryLabels = {
  security: 'Segurança da Informação',
  dev: 'Desenvolvimento',
  support: 'Suporte Técnico',
  network: 'Redes e Segurança',
  law: 'Direito Digital',
  admin: 'Administração',
};

const CertificateCover = ({ cert, size = 'sm' }) => {
  const iconSize = size === 'lg' ? 'w-20 h-20' : 'w-14 h-14';

  return (
    <div className="h-full w-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 relative overflow-hidden flex flex-col items-center justify-center gap-3 p-6">
      {cert.badge ? (
        <img
          src={cert.badge}
          alt={`Badge ${cert.title}`}
          className={`object-contain ${size === 'lg' ? 'h-48' : 'h-32'} ${
            cert.badgeOnLight ? 'bg-white rounded-2xl p-3 shadow-lg' : ''
          }`}
        />
      ) : (
        <>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`${iconSize} opacity-80`}
          >
            {categoryIcons[cert.category]}
          </svg>
          <span className="text-xs uppercase tracking-widest opacity-60 text-center">
            {cert.issuerShort}
          </span>
        </>
      )}
    </div>
  );
};

const Certificates = ({ isDark }) => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const backgroundOpacity = 0.3; // Ajustar este valor entre 0 (invisível) e 1 (totalmente visível)

  // Bloquear scroll quando modal estiver aberto
  useEffect(() => {
    if (selectedCertificate) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedCertificate]);

  const certificates = [
    {
      id: 10,
      title: 'Cisco Certified Support Technician (CCST) Cybersecurity',
      issuer: 'Cisco',
      issuerShort: 'Cisco',
      category: 'security',
      badge: ciscoCcstBadge,
      badgeOnLight: true, // PNG com letras pretas em fundo transparente
      date: '',
      credentialUrl:
        'https://www.certiport.com/portal/Pages/PrintTranscriptInfo.aspx?action=Cert&id=515&cvid=uSGGuqIfec1X4Hz156bHXg==',
    },
    {
      id: 1,
      title: 'ISO/IEC 27001:2022 Information Security Associate™',
      issuer: 'SkillFront',
      issuerShort: 'SkillFront',
      badge: skillfrontLogo,
      category: 'security',
      date: '31/07/2026',
      credentialUrl: 'https://www.skillfront.com/certifications/SkillFront-SFE016ff95bc3adc-87498252100935.pdf',
    },
    {
      id: 2,
      title: 'Google Cybersecurity Certificate',
      issuer: 'Google',
      issuerShort: 'Google',
      category: 'security',
      badge: googleCyberBadge,
      date: '',
      credentialUrl: 'https://www.credly.com/badges/500b659e-9d0d-4973-824f-fbc44021540c/public_url',
    },
    {
      id: 11,
      title: 'Cyber Security 101',
      issuer: 'TryHackMe',
      issuerShort: 'TryHackMe',
      category: 'security',
      badge: tryhackmeLogo,
      date: '',
      credentialUrl: 'https://tryhackme.com/certificate/THM-NOFDJFPPN6',
    },
    {
      id: 12,
      title: 'SQLite',
      issuer: 'Coddy',
      issuerShort: 'Coddy',
      category: 'dev',
      badge: coddyLogo,
      date: '',
      credentialUrl: 'https://coddy.tech/certifications/bDMfsQ-sqlite-oRigJZ',
    },
    {
      id: 9,
      title: 'Cisco Networking Academy',
      issuer: 'Cisco',
      issuerShort: 'Cisco',
      category: 'network',
      badge: ciscoLogo,
      date: '',
      credentialUrl: '#',
      courses: [
        { name: 'Networking Basics', url: 'https://www.credly.com/badges/983043a1-5f1b-4dc4-99d5-091626cdc3b9/public_url' },
        { name: 'Computer Hardware Basics', url: 'https://www.credly.com/badges/67546192-7d0c-4195-85c2-20d7f3d06a23/public_url' },
        { name: 'Operating Systems Basics', url: 'https://www.credly.com/badges/ad39c7bf-7dd3-4722-9a19-8417afd54e3d/public_url' },
        { name: 'Networking Devices and Initial Configuration', url: 'https://www.credly.com/badges/bcb93788-52f8-45f9-ae77-e80b84b7cb22/public_url' },
        { name: 'Network Addressing and Basic Troubleshooting', url: 'https://www.credly.com/badges/56cfda14-cc98-44c9-aca8-119c2eb68fac/public_url' },
        { name: 'Introduction to Cybersecurity', url: 'https://www.credly.com/badges/1968ff09-55a0-4387-b9d2-8d948c3b6957/public_url' },
        { name: 'Network Support and Security', url: 'https://www.credly.com/badges/bf50989c-b137-43f8-bcea-3181e212e2bd/public_url' },
        { name: 'Endpoint Security' },
      ],
    },
    {
      id: 3,
      title: 'Programador Web',
      issuer: 'Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Sul',
      issuerShort: 'IFRS',
      badge: ifrsLogo,
      category: 'dev',
      date: '10/07/2025',
      credentialUrl: '#',
    },
    {
      id: 4,
      title: 'Estrutura de Dados',
      issuer: 'Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Sul',
      issuerShort: 'IFRS',
      badge: ifrsLogo,
      category: 'dev',
      date: '05/03/2025',
      credentialUrl: '#',
    },
    {
      id: 5,
      title: 'Crimes Cibernéticos, Direito Autoral',
      issuer: 'Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Sul',
      issuerShort: 'IFRS',
      badge: ifrsLogo,
      category: 'law',
      date: '07/01/2025',
      credentialUrl: '#',
    },
    {
      id: 6,
      title: 'Assistente Administrativo',
      issuer: 'Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Sul',
      issuerShort: 'IFRS',
      badge: ifrsLogo,
      category: 'admin',
      date: '22/05/2025',
      credentialUrl: '#',
    },
    {
      id: 7,
      title: 'Analista de Suporte Técnico',
      issuer: 'Fênix Cursos',
      issuerShort: 'Fênix Cursos',
      badge: fenixLogo,
      category: 'support',
      date: '13/10/2012',
      credentialUrl: '#',
    },
    {
      id: 8,
      title: 'Manutenção em Notebooks',
      issuer: 'Fênix Cursos',
      issuerShort: 'Fênix Cursos',
      badge: fenixLogo,
      category: 'support',
      date: '02/05/2014',
      credentialUrl: '#',
    },
  ];

  return (
    <>
      <section id="certificados" className="min-h-screen py-20 px-8 relative overflow-hidden">
        {/* Background com opacidade controlável */}
        <div
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage: `url(${bgLion})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            opacity: backgroundOpacity,
          }}
        />
        <div className="max-w-6xl mx-auto">
          {/* Título da seção */}
          <div className="mb-16 text-left">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Cursos e certificados</h2>
            <div className="h-1 w-32 bg-gradient-to-r from-blue-500 to-purple-500"></div>
          </div>

          {/* Grid de certificados */}
          <div className="grid md:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setSelectedCertificate(cert)}
              className={`group rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 ${
                isDark
                  ? 'bg-white/5 hover:bg-white/10 border border-white/10'
                  : 'bg-black/5 hover:bg-black/10 border border-black/10'
              }`}
            >
              {/* Capa do certificado */}
              <div className="aspect-[4/3]">
                <CertificateCover cert={cert} />
              </div>

              {/* Informações do certificado */}
              <div className="p-4 space-y-2">
                <p className="text-xs uppercase tracking-wider opacity-50">{categoryLabels[cert.category]}</p>
                <h3 className="font-bold text-lg line-clamp-2">{cert.title}</h3>
                <p className="text-sm opacity-70">{cert.issuer}</p>
                {cert.courses && (
                  <p className="text-xs opacity-50">{cert.courses.length} cursos · clique para ver</p>
                )}
                {cert.date && <p className="text-xs opacity-50">{cert.date}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Modal de certificado */}
    {selectedCertificate && (
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-8"
        style={{ zIndex: 10000, cursor: 'none' }}
        onClick={() => setSelectedCertificate(null)}
      >
        <div
          className={`max-w-xl w-full max-h-full overflow-y-auto rounded-2xl ${
            isDark ? 'bg-zinc-900 border border-white/10' : 'bg-white border border-black/10'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Capa do certificado */}
          <div className="h-64">
            <CertificateCover cert={selectedCertificate} size="lg" />
          </div>

          {/* Detalhes */}
          <div className="p-6 space-y-3">
            <p className="text-xs uppercase tracking-wider opacity-50">{categoryLabels[selectedCertificate.category]}</p>
            <h3 className="text-2xl font-bold">{selectedCertificate.title}</h3>
            <p className="text-lg opacity-70">{selectedCertificate.issuer}</p>
            {selectedCertificate.date && (
              <p className="text-sm opacity-50">Emitido em {selectedCertificate.date}</p>
            )}

            {selectedCertificate.courses && (
              <ul className="grid sm:grid-cols-2 gap-2 pt-2">
                {selectedCertificate.courses.map((course) => {
                  const base = `text-sm px-3 py-2 rounded-lg flex items-center justify-between gap-2 ${
                    isDark ? 'bg-white/5 border border-white/10' : 'bg-black/5 border border-black/10'
                  }`;
                  return (
                    <li key={course.name}>
                      {course.url ? (
                        <a
                          href={course.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${base} h-full transition-all hover:border-blue-500/60 hover:bg-blue-500/10`}
                        >
                          <span>{course.name}</span>
                          <svg className="w-4 h-4 shrink-0 opacity-60" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14 4h6v6m0-6L10 14M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" />
                          </svg>
                        </a>
                      ) : (
                        <div className={`${base} h-full`}>{course.name}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="flex gap-3 pt-3">
              {selectedCertificate.credentialUrl && selectedCertificate.credentialUrl !== '#' && (
                <a
                  href={selectedCertificate.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 rounded-full text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-purple-500 hover:opacity-90 transition-all"
                >
                  Verificar credencial
                </a>
              )}
              <button
                onClick={() => setSelectedCertificate(null)}
                className={`px-5 py-2 rounded-full border text-sm transition-all ${
                  isDark
                    ? 'border-white/30 hover:bg-white/10'
                    : 'border-black/30 hover:bg-black/10'
                }`}
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      </div>
    )}
  </>
  );
};

export default Certificates;
