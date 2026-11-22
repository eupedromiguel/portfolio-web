// Ícones das áreas de atuação (traço, 24x24)
const icons = {
  identity: 'M15 7a3 3 0 11-6 0 3 3 0 016 0zM4 20a8 8 0 0116 0',
  shield: 'M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3zm-3 9l2 2 4-4',
  network: 'M12 4v4m0 8v4M5 12h14M7 8h10a2 2 0 012 2v4a2 2 0 01-2 2H7a2 2 0 01-2-2v-4a2 2 0 012-2z',
  cable: 'M9 3v4m6-4v4M7 7h10v5a5 5 0 01-10 0V7zm5 10v4',
  monitor: 'M4 5h16v11H4zM8 20h8m-4-4v4',
  box: 'M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8',
  wrench: 'M14.7 6.3a4 4 0 00-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 005.4-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5z',
  doc: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6m-6 4h6',
  music: 'M9 18V5l12-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zm12-2a3 3 0 11-6 0 3 3 0 016 0z',
};

const Icon = ({ name, className }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d={icons[name]} />
  </svg>
);

const WorkExperience = ({ isDark }) => {
  const jobs = [
    {
      company: 'Assistec Informática',
      role: 'Suporte Técnico',
      type: 'Período integral',
      period: 'Out/2026 – Atual',
      current: true,
      summary:
        'Atuação em 14 unidades de ambientes hospitalares de alta disponibilidade.',
      areas: [
        {
          icon: 'identity',
          title: 'Identidade e acessos',
          text: 'Gerenciamento de usuários, permissões, compartilhamentos e GPOs no Active Directory (Windows Server 2012), além de Terminal Services.',
        },
        {
          icon: 'shield',
          title: 'Proteção e continuidade',
          text: 'Administração do antivírus Bitdefender, rotinas de backup com Acronis e instalação e suporte a certificados digitais.',
        },
        {
          icon: 'network',
          title: 'Redes e acesso remoto',
          text: 'Implementação de VPNs, configuração básica de roteadores MikroTik, APs e antenas pela controladora Ubiquiti UniFi e monitoramento de links via Grafana.',
        },
        {
          icon: 'cable',
          title: 'Infraestrutura física',
          text: 'Crimpagem e passagem de cabos UTP; manutenção e diagnóstico de desktops, notebooks e impressoras (laser, multifuncionais e Zebra).',
        },
        {
          icon: 'monitor',
          title: 'Sistemas e suporte',
          text: 'Administração, monitoramento e troubleshooting em Windows 7/10/11 e Microsoft 365, com suporte especializado às equipes Field.',
        },
      ],
      technologies: [
        'Active Directory',
        'Windows Server',
        'GPO',
        'Bitdefender',
        'Acronis',
        'VPN',
        'MikroTik',
        'Ubiquiti UniFi',
        'Grafana',
        'Microsoft 365',
      ],
    },
    {
      company: 'Maximize Consultoria de TI',
      role: 'Estágio em Suporte Técnico e Infraestrutura',
      type: 'Estágio',
      period: 'Fev/2026 – Out/2026',
      current: false,
      summary: 'Consultoria de TI que atende mais de 40 empresas clientes.',
      areas: [
        {
          icon: 'shield',
          title: 'Segurança de endpoints',
          text: 'Rotinas de análise de malware para identificação de ameaças e apoio na mitigação de incidentes em equipamentos da rede.',
        },
        {
          icon: 'box',
          title: 'Gestão de ativos',
          text: 'Inventário de equipamentos, acessórios e licenças, apoiando o ciclo de vida dos ativos em alinhamento com as boas práticas da ISO/IEC 27001.',
        },
        {
          icon: 'network',
          title: 'Redes e infraestrutura',
          text: 'Suporte na administração e implementação de redes de computadores, além de atendimento técnico direto aos usuários.',
        },
        {
          icon: 'wrench',
          title: 'Manutenção e diagnóstico',
          text: 'Montagem e manutenção preventiva e corretiva de computadores, diagnóstico de falhas, substituição de hardware e otimização de desempenho.',
        },
        {
          icon: 'doc',
          title: 'Software e documentação',
          text: 'Apoio em relatórios de modelagem, execução de testes técnicos e homologação de novas versões de software.',
        },
      ],
      technologies: ['Análise de Malware', 'Resposta a Incidentes', 'ISO/IEC 27001', 'Gestão de Ativos', 'Redes', 'Hardware'],
    },
  ];

  const previousCareer = {
    role: 'Produtor Musical',
    period: '2015 – 2025',
    text: 'Condução de projetos complexos do início à entrega, com prazos apertados e trabalho sob pressão, base da disciplina e da organização que levo para a rotina de TI.',
  };

  const cardBase = isDark
    ? 'bg-white/5 border-white/10'
    : 'bg-black/5 border-black/10';
  const areaBase = isDark
    ? 'bg-white/[0.03] border-white/10 hover:border-blue-400/40'
    : 'bg-white/40 border-black/10 hover:border-blue-500/40';
  const lineColor = isDark ? 'bg-white/15' : 'bg-black/15';

  return (
    <section id="experiencia" className="min-h-screen py-20 px-8">
      <div className="max-w-6xl mx-auto">
        {/* Título da seção */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Experiência</h2>
          <div className="h-1 w-32 bg-gradient-to-r from-blue-500 to-purple-500"></div>
        </div>

        {/* Linha do tempo */}
        <div className="relative">
          <span
            className={`absolute left-[7px] top-2 bottom-2 w-px ${lineColor}`}
            aria-hidden="true"
          />

          <div className="space-y-12">
            {jobs.map((job) => (
              <div key={job.company} className="relative pl-10">
                {/* Marcador */}
                <span
                  className={`absolute left-0 top-2 w-[15px] h-[15px] rounded-full border-2 ${
                    job.current
                      ? 'bg-green-500 border-green-300/60 shadow-[0_0_12px_rgba(34,197,94,0.7)]'
                      : isDark
                      ? 'bg-blue-500 border-blue-300/50'
                      : 'bg-blue-600 border-blue-300/60'
                  }`}
                  aria-hidden="true"
                />

                {/* Cabeçalho */}
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <span className="font-mono text-sm opacity-60">{job.period}</span>
                  {job.current && (
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        isDark
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                          : 'bg-green-500/20 text-green-600 border border-green-500/30'
                      }`}
                    >
                      Atual
                    </span>
                  )}
                  <span
                    className={`px-3 py-1 rounded-full text-sm border ${
                      isDark ? 'border-white/15 text-white/60' : 'border-black/15 text-black/60'
                    }`}
                  >
                    {job.type}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold">{job.company}</h3>
                <p className="text-xl font-light opacity-80 mt-1">{job.role}</p>

                {/* Card */}
                <div className={`mt-6 rounded-2xl border p-6 md:p-8 space-y-6 ${cardBase}`}>
                  <p className="opacity-80 leading-relaxed">{job.summary}</p>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {job.areas.map((area) => (
                      <div
                        key={area.title}
                        className={`rounded-xl border p-4 transition-colors duration-300 ${areaBase}`}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <span
                            className={`flex items-center justify-center w-9 h-9 rounded-lg ${
                              isDark ? 'bg-blue-500/15 text-blue-400' : 'bg-blue-500/15 text-blue-600'
                            }`}
                          >
                            <Icon name={area.icon} className="w-5 h-5" />
                          </span>
                          <h4 className="font-semibold">{area.title}</h4>
                        </div>
                        <p className="text-sm opacity-75 leading-relaxed">{area.text}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {job.technologies.map((tech) => (
                      <span
                        key={tech}
                        className={`px-3 py-1 rounded-full text-sm ${
                          isDark
                            ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                            : 'bg-blue-500/20 text-blue-600 border border-blue-500/30'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Carreira anterior */}
            <div className="relative pl-10">
              <span
                className={`absolute left-[2px] top-2 w-[11px] h-[11px] rounded-full ${
                  isDark ? 'bg-purple-400/70' : 'bg-purple-500/70'
                }`}
                aria-hidden="true"
              />
              <div className={`rounded-2xl border border-dashed p-6 flex flex-col sm:flex-row gap-4 sm:items-center ${
                isDark ? 'border-white/15' : 'border-black/15'
              }`}>
                <span
                  className={`flex items-center justify-center w-12 h-12 rounded-xl flex-shrink-0 ${
                    isDark ? 'bg-purple-500/15 text-purple-400' : 'bg-purple-500/15 text-purple-600'
                  }`}
                >
                  <Icon name="music" className="w-6 h-6" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-1">
                    <h3 className="text-lg font-semibold">{previousCareer.role}</h3>
                    <span className="font-mono text-sm opacity-60">{previousCareer.period}</span>
                    <span className="text-sm opacity-50">· Carreira anterior à TI</span>
                  </div>
                  <p className="opacity-75 leading-relaxed text-sm">{previousCareer.text}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
