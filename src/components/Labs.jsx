const GithubIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const CheckIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
);

// Cores por categoria (classes completas para o Tailwind detectar)
const accents = {
  emerald: {
    badgeDark: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    badgeLight: 'bg-emerald-500/15 text-emerald-700 border-emerald-500/30',
    glow: 'from-emerald-500/20',
    prompt: 'text-emerald-400',
    check: 'text-emerald-500',
  },
  rose: {
    badgeDark: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
    badgeLight: 'bg-rose-500/15 text-rose-700 border-rose-500/30',
    glow: 'from-rose-500/20',
    prompt: 'text-rose-400',
    check: 'text-rose-500',
  },
  sky: {
    badgeDark: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
    badgeLight: 'bg-sky-500/15 text-sky-700 border-sky-500/30',
    glow: 'from-sky-500/20',
    prompt: 'text-sky-400',
    check: 'text-sky-500',
  },
  amber: {
    badgeDark: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    badgeLight: 'bg-amber-500/15 text-amber-700 border-amber-500/30',
    glow: 'from-amber-500/20',
    prompt: 'text-amber-400',
    check: 'text-amber-500',
  },
};

const Labs = ({ isDark }) => {
  const labs = [
    {
      number: '01',
      category: 'Forense Digital',
      accent: 'emerald',
      title: 'Setup de Estação Forense',
      description:
        'Script em Bash que transforma uma VM Linux recém-instalada em uma estação de forense digital: instala mais de 30 ferramentas, protege evidências contra alterações acidentais e gera um inventário auditável com versão e hash SHA-256 de cada ferramenta.',
      terminal: {
        host: 'pedro@forense',
        lines: [
          { cmd: 'sudo ./setup-forense.sh --dry-run' },
          { out: '[OK] Kali Linux · VirtualBox · disco livre' },
          { cmd: 'pf-novo-caso CASO-001' },
          { out: 'cadeia de custódia criada (ISO/IEC 27037)' },
          { cmd: 'pf-adquirir /dev/sdb && pf-hash evidencia.dd' },
          { out: 'SHA-256 verificado: imagem == origem ✓' },
        ],
      },
      highlights: [
        'Bloqueio de escrita e automontagem desativada',
        'Aquisição com dc3dd e verificação de integridade',
        'Logs em UTC e cadeia de custódia documentada',
      ],
      technologies: ['Bash', 'Sleuth Kit', 'Volatility 3', 'YARA', 'dc3dd', 'Autopsy'],
      githubUrl: 'https://github.com/eupedromiguel/pedro-setup-forense',
    },
    {
      number: '02',
      category: 'Análise de Malware',
      accent: 'rose',
      title: 'Análise Estática de Ransomware',
      description:
        'Investigação de um executável suspeito coletado de uma estação infectada, sem executá-lo. Identifiquei o tipo real do arquivo, calculei hashes, extraí indicadores de comprometimento (IoCs) das strings e mapeei as capacidades do binário pelo cabeçalho PE e pelas importações.',
      terminal: {
        host: 'pedro@kali',
        lines: [
          { cmd: 'file svc_update.exe' },
          { out: 'PE32+ executable (console) x86-64, for MS Windows' },
          { cmd: 'strings -n 6 svc_update.exe | grep -i vlock' },
          { out: '.vlock · COMO_RECUPERAR.txt · 127.0.0.1:4444' },
          { cmd: 'objdump -p svc_update.exe | grep DLL' },
          { out: 'KERNEL32 · ADVAPI32 · WS2_32 · msvcrt' },
        ],
      },
      highlights: [
        'IoCs: hashes, extensão, nota de resgate e C2',
        'Importações de arquivo, cripto e rede analisadas',
        'Hipóteses para a análise dinâmica e persistência',
      ],
      technologies: ['Kali Linux', 'objdump', 'strings', 'sha256sum', 'PE32+', 'IoCs'],
      githubUrl: 'https://github.com/eupedromiguel/teste-ransomware-estatico',
    },
    {
      number: '03',
      category: 'Cloud & Redes',
      accent: 'sky',
      title: 'Packet Mirroring no GCP',
      description:
        'Monitoramento passivo de tráfego em nuvem, sem agentes na VM monitorada. Configurei o Packet Mirroring do Google Cloud para copiar o tráfego de uma VM de origem para uma VM coletora através de um balanceador interno, e capturei e analisei os pacotes com tcpdump e Wireshark.',
      terminal: {
        host: 'pedro@targetvm',
        lines: [
          { cmd: 'sudo tcpdump -i any icmp -w captura-gcp.pcap' },
          { out: 'listening on any, link-type LINUX_SLL2' },
          { out: 'IP 10.128.0.2 > 8.8.8.8: ICMP echo request' },
          { out: 'IP 8.8.8.8 > 10.128.0.2: ICMP echo reply' },
          { out: '10 packets captured' },
        ],
      },
      highlights: [
        'Política de espelhamento + Load Balancer interno UDP',
        'Pacotes recebidos sem encapsulamento, IPs preservados',
        'Base para IDS, forense de rede e diagnóstico',
      ],
      technologies: ['Google Cloud', 'Compute Engine', 'VPC', 'Load Balancer', 'tcpdump', 'Wireshark'],
      githubUrl: 'https://github.com/eupedromiguel/lab-gcp-packet-mirroring',
    },
    {
      number: '04',
      category: 'Redes & Hardening',
      accent: 'amber',
      title: 'Empresa Insegura vs Empresa Blindada',
      description:
        'Laboratório de ataque e defesa em uma rede corporativa segmentada no Cisco Packet Tracer. Montei a rede propositalmente insegura, explorei quatro falhas (Telnet, visitante acessando o Financeiro, rogue DHCP e dispositivo intruso), apliquei hardening nas camadas 2 e 3 e repeti os ataques para provar que todos foram mitigados.',
      terminal: {
        host: 'admin@R1',
        lines: [
          { cmd: 'telnet 192.168.10.1' },
          { out: '% Connection closed by foreign host' },
          { cmd: 'ssh -l admin 192.168.10.1' },
          { out: 'ACESSO RESTRITO - atividades monitoradas' },
          { cmd: 'show logging | include PSECURE' },
          { out: '%PORT_SECURITY-2-PSECURE_VIOLATION on Fa0/2' },
        ],
      },
      highlights: [
        'SSH v2, enable secret e bloqueio de força bruta',
        'ACL isolando visitantes, DHCP Snooping e Port Security',
        'Eventos centralizados no Syslog com horário via NTP',
      ],
      technologies: ['Cisco Packet Tracer', 'VLANs', 'ACLs', 'DHCP Snooping', 'Port Security', 'Syslog'],
      githubUrl: 'https://github.com/eupedromiguel/empresa-insegura-vs-empresa-blindada',
    },
  ];

  return (
    <section id="laboratorios" className="min-h-screen py-20 px-8">
      <div className="max-w-6xl mx-auto">
        {/* Título da seção */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Laboratórios</h2>
          <div className="h-1 w-32 bg-gradient-to-r from-blue-500 to-purple-500"></div>
          <p className="mt-6 opacity-70 max-w-2xl leading-relaxed">
            Laboratórios práticos de cibersegurança, documentados passo a passo no GitHub.
          </p>
        </div>

        {/* Lista de laboratórios */}
        <div className="space-y-10">
          {labs.map((lab, index) => {
            const accent = accents[lab.accent];
            const reversed = index % 2 === 1;

            return (
              <article
                key={lab.number}
                className={`group relative rounded-2xl overflow-hidden border transition-all duration-300 ${
                  isDark
                    ? 'bg-white/5 hover:bg-white/[0.07] border-white/10'
                    : 'bg-black/5 hover:bg-black/[0.07] border-black/10'
                }`}
              >
                {/* Brilho de fundo da categoria */}
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent.glow} to-transparent opacity-60`}
                  aria-hidden="true"
                />

                <div
                  className={`relative grid lg:grid-cols-2 gap-8 p-6 md:p-8 ${
                    reversed ? 'lg:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  {/* Terminal */}
                  <div className="rounded-xl overflow-hidden border border-white/10 bg-[#0d1117] shadow-2xl self-start">
                    <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/10">
                      <span className="w-3 h-3 rounded-full bg-red-500/80" />
                      <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                      <span className="w-3 h-3 rounded-full bg-green-500/80" />
                      <span className="ml-3 text-xs text-white/40 font-mono truncate">
                        {lab.terminal.host}: ~
                      </span>
                    </div>
                    <div className="p-4 md:p-5 font-mono text-xs md:text-sm space-y-1.5 overflow-x-auto">
                      {lab.terminal.lines.map((line, idx) =>
                        line.cmd ? (
                          <p key={idx} className="text-white/90 whitespace-pre">
                            <span className={accent.prompt}>$ </span>
                            {line.cmd}
                          </p>
                        ) : (
                          <p key={idx} className="text-white/50 whitespace-pre">
                            {line.out}
                          </p>
                        )
                      )}
                      <p className="text-white/90">
                        <span className={accent.prompt}>$ </span>
                        <span className="inline-block w-2 h-4 align-middle bg-white/70 animate-pulse" />
                      </p>
                    </div>
                  </div>

                  {/* Conteúdo */}
                  <div className="space-y-5">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm opacity-40">LAB {lab.number}</span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium border ${
                          isDark ? accent.badgeDark : accent.badgeLight
                        }`}
                      >
                        {lab.category}
                      </span>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-bold">{lab.title}</h3>

                    <p className="opacity-80 leading-relaxed">{lab.description}</p>

                    <ul className="space-y-2">
                      {lab.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 opacity-90">
                          <CheckIcon className={`w-4 h-4 mt-1 flex-shrink-0 ${accent.check}`} />
                          <span className="text-sm leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {lab.technologies.map((tech, idx) => (
                        <span
                          key={idx}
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

                    <div className="pt-2">
                      <a
                        href={lab.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${
                          isDark
                            ? 'border-white/30 hover:bg-white/10'
                            : 'border-black/30 hover:bg-black/10'
                        }`}
                      >
                        <GithubIcon />
                        Ver laboratório
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Labs;
