
import { RuleCategory, Coupon } from './types';

export const SERVER_IP = '45.146.81.23'; 

export const RULES: RuleCategory[] = [
  {
    title: '✧ Discord',
    icon: 'fa-brands fa-discord',
    rules: [
      'Se sair do Discord, será automaticamente banido da cidade.',
      'Nome no Discord deve ser idêntico ao da Whitelist.',
      'Proibido jogar em call privada com pessoas online no servidor (Metagaming).',
      'Proibido divulgar outros servidores (Ban permanente sem revogação).',
      'Proibido linguagem ofensiva, racista, material abusivo ou tentativa de motim.',
      'Discurso de ódio, assédio, nudez, bullying e pornografia são proibidos.',
      'Proibido comportamento tóxico e levar problemas OOC para o IC.',
      'Evite chamar STAFF no privado por motivos fúteis; use os canais dedicados.',
      'Proibido usar canais de reporte/dúvidas para fins indevidos.',
      'Evite menções (@everyone) desnecessárias.',
      'Vídeos da call Clipes podem ser usados para denúncia.',
      'Faltar com respeito no PV ou canais do Discord resultará em punição.'
    ]
  },
  {
    title: '✧ Gerais & Personagem',
    icon: 'fa-solid fa-user-gear',
    rules: [
      'Proibido RDM, VDM, Power Gaming, Metagaming, CL, Anti-RP e Anti-amor à vida.',
      'Farpas apenas saudáveis e dentro do Roleplay.',
      'Obrigatório manter respeito mútuo e nunca sair do personagem.',
      'Proibido comércio de itens, contas ou moedas por dinheiro real.',
      'Proibido comércio de veículos VIP por dinheiro do jogo ou real.',
      'Proibido usar /190, /192 ou chat global para provocações.',
      'Proibido se comunicar enquanto estiver desacordado/morto.',
      'Proibido FAKE POLÍCIA ou usar vestimentas de qualquer corporação policial.',
      'Proibido assumir direção de veículos da Polícia ou SAMU se não for setado.',
      'Policiais não podem desviar armas ou itens da corporação.',
      'Obrigatório gravar kills em ações de troca de tiro.',
      'Proibido compartilhamento de contas e abuso de bugs/dups.',
      'Nomes devem ser realistas, sem marca, duplo sentido ou conotação sexual.',
      'Proibido criar personagens baseados em figuras negativas históricas (ex: Hitler).',
      'Obrigatório trocar a roupa inicial imediatamente ao entrar na cidade.',
      'Proibido skins com membros transparentes ou flutuando.',
      'Proibido RP que fuja da realidade (Alienígena, Hambúrguer, Homem Invisível).'
    ]
  },
  {
    title: '✧ Conceitos de RP',
    icon: 'fa-solid fa-brain',
    rules: [
      'AMOR À VIDA: Atitudes que não dão valor à vida (ex: se jogar de pontes) geram punição.',
      'RDM: Matar sem motivo ou Roleplay que motive tal ato.',
      'VDM: Utilizar veículo como arma para atropelar ou matar.',
      'POWER GAMING: Prática de abusar de mecânicas ou fazer manobras impossíveis na vida real.',
      'METAGAMING: Uso de informações externas (Lives, Discord) para benefício in-game.',
      'COMBAT LOGGING: Desconectar durante uma ação (CL após morte = banimento automático).',
      'DARK RP: Atos de abusos, estupro, racismo, tortura ou preconceito com voz (Ban Permanente).',
      'REVENGE KILL: Voltar ao local da morte para se vingar ou dar continuidade à ação.',
      'COP BAITING: Atitudes para enganar, trapacear ou emboscar a polícia desonestamente.',
      'BOM SENSO: Antes de agir, pense se faria isso na vida real. Toda ação tem reação.'
    ]
  },
  {
    title: '✧ Zonas & Veículos',
    icon: 'fa-solid fa-car-side',
    rules: [
      'SAFE ZONES: Praça, Bancos, Farmácia, Hospital, Garagens, Mecânicas, Concessionária, Lojas.',
      'Proibido agressão, baderna, roubo ou furto de itens em Safe Zones.',
      'Proibido correr para Safe Zone durante perseguição para se falar.',
      'Proibido abandonar veículos de empregos legais pela cidade.',
      'Proibido usar veículos legais para atividades ilegais ou como barricadas.',
      'Furto de veículos só permitido com +2 policiais em patrulha.',
      'Proibido alterar tuning de veículos sem autorização do dono.',
      'SISTEMA DE CASA: O dono pode abater invasores (Propriedade Privada).',
      'IPTU: Cobrado a cada 15 dias. Se não pago, a casa será vendida sem reembolso.'
    ]
  },
  {
    title: '✧ Empregos & Serviços',
    icon: 'fa-solid fa-briefcase',
    rules: [
      'Proibido qualquer crime em locais de empregos legais.',
      'Uber pode ser assaltado normalmente (não usa veículo exclusivo).',
      'SAMU/Mecânicos são neutros: Proibido sequestrar ou matar em serviço.',
      'Médicos podem agir no ilegal apenas com Toogle DESLIGADO.',
      'Proibido atrapalhar atendimento médico ou pedir "remedinho".',
      'JORNALISTAS: Livre acesso a matérias, mas requer autorização de CMD/Líder.',
      'Proibido assaltar ou atrapalhar equipe de jornalismo em serviço.',
      'CHAMADOS: Devem ser diretos e objetivos. Chamados fúteis para Staff geram punição.',
      'BLACKLIST: Sair de profissão setada gera 3 dias de impedimento para novos sets.'
    ]
  },
  {
    title: '✧ Ilegal: Org & Operações',
    icon: 'fa-solid fa-skull-crossbones',
    rules: [
      'QG DE ORG/FAVELA: Área vermelha. Polícia só invade com mandado ou RO autorizada.',
      'PACIFICAÇÃO: Limite de 1 por mês por favela. Requer 7 provas e aviso de 24h.',
      'INVASÃO FAC x FAC: Máximo 3 invasores a mais que defensores. Mínimo 10 invasores.',
      'RO (Ronda Ostensiva): Mínimo 10 policiais. Limite de 1 por semana.',
      'INCURSÃO: Ato de adentrar favela para neutralizar grupo. Máximo 1h de duração.',
      'Proibido dar fuga para o interior de favelas ou QGs.',
      'ADVERTÊNCIAS: 3 ADVs resultam em perda da facção/organização.',
      'QRU de disparo não é motivo de invasão imediata (exceto se policial for alvejado).'
    ]
  },
  {
    title: '✧ Ações Criminosas',
    icon: 'fa-solid fa-gun',
    rules: [
      'HORÁRIO ASSALTO: 22:00h às 08:00h.',
      'HORÁRIO SEQUESTRO: 22:00h às 08:00h.',
      'VALOR REFÉM: Até R$ 200k (Cidadão), R$ 2M (Sub-CMD), R$ 3M (CMD), R$ 5M (Prefeito).',
      'CAIXA ELETRÔNICO: 1-2 bandidos, +2 policiais. Fuga limpa de 5 min.',
      'CAIXA REGISTRADORA: Apenas 2 bandidos. Sirene policial deve estar ligada.',
      'SEQUESTRO: Mínimo 2 sequestradores para 1 refém. Proibido levar refém para QG.',
      'NEGOCIAÇÃO: Itens negociáveis devem ser cumpridos por ambos os lados.',
      'COOLDOWN: Lojinha (2h), Ammunation (2h), Joalheria (24h), Banco (24h).',
      'Proibido lootear policiais fardados em ações de rua.',
      'Obrigatório negociação em qualquer ação premeditada.'
    ]
  },
  {
    title: '✧ Abordagem & Perseguição',
    icon: 'fa-solid fa-handcuffs',
    rules: [
      'POLÍCIA: Pode abrir código 04 (tiro no pneu) após 5 minutos de fuga limpa.',
      'ABORDAGEM: Rotina, Suspeita/Risco ou Denúncia. Cidadão deve aceitar revista.',
      'FUGA: Bandidos só atiram após 1 minuto de perseguição.',
      'PIT: Perseguição 100% limpa e sem PIT.',
      'PERSEGUIÇÃO: VTR que capota deve dar QTA (encerrar participação).',
      'EXÉRCITO: Perímetro privado (Fort Zancudo). Invasores podem ser abatidos sem aviso.',
      'Proibido arrancar portas do veículo para entrar/sair mais rápido.',
      'Permitido Power Gaming leve em fugas (pequenas rampas, escadas).'
    ]
  }
];

export const COUPONS: Coupon[] = [
  { 
    code: 'PAZ50', 
    discount: '50% OFF', 
    description: 'CUPOM DE LANÇAMENTO! Válido em toda a nossa loja VIP por tempo limitado.', 
    expiry: 'VÁLIDO HOJE' 
  }
];

export const HIGHLIGHTS = [
  { label: 'ROLEPLAY', value: 'SÉRIO' },
  { label: 'COMUNIDADE', value: 'UNIDA' },
  { label: 'ESTRUTURA', value: 'PREMIUM' },
  { label: 'VALORES', value: 'REAIS' }
];
