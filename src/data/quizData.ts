import {
  QuizExperience,
  QuizBlocker,
  QuizRevenueGoal,
  QuizCapacity,
  QuizSalesChannel,
  ProfileRecommendation,
  MathematicalScenario
} from '../types';

export interface QuizQuestionData {
  id: number;
  key: string;
  title: string;
  subtitle?: string;
  multiSelect?: boolean;
  isTransition?: boolean;
  options: {
    value: string;
    label: string;
    iconName?: string;
  }[];
}

export const QUIZ_QUESTIONS: QuizQuestionData[] = [
  {
    id: 1,
    key: 'experience',
    title: 'Hoje, qual dessas situações mais combina com você?',
    options: [
      { value: 'seller', label: 'Já vendo doces e quero aproveitar o Dia dos Pais.', iconName: 'ShoppingBag' },
      { value: 'occasional', label: 'Vendo de vez em quando, mas sem muita organização.', iconName: 'Clock' },
      { value: 'baker_family', label: 'Faço doces para família e amigos, mas nunca vendi.', iconName: 'Heart' },
      { value: 'beginner', label: 'Quero começar agora com algo simples.', iconName: 'Sparkles' },
    ],
  },
  {
    id: 2,
    key: 'blocker',
    title: 'O que mais está impedindo você de abrir suas encomendas?',
    options: [
      { value: 'recipes', label: 'Não sei quais doces vender.', iconName: 'ChefHat' },
      { value: 'pricing', label: 'Não sei quanto cobrar.', iconName: 'Calculator' },
      { value: 'assets', label: 'Não tenho fotos, cardápio ou artes.', iconName: 'Image' },
      { value: 'sales', label: 'Não sei como conseguir pedidos.', iconName: 'MessageCircle' },
      { value: 'time', label: 'Acho que está muito em cima da hora.', iconName: 'AlertCircle' },
    ],
  },
  {
    id: 3,
    key: 'revenueGoal',
    title: 'Quanto em novos pedidos faria diferença para você neste Dia dos Pais?',
    options: [
      { value: 'r500', label: 'R$500 já faria diferença.', iconName: 'Coins' },
      { value: 'r1000', label: 'Quero buscar cerca de R$1.000.', iconName: 'TrendingUp' },
      { value: 'r2000', label: 'Minha meta é chegar perto de R$2.000.', iconName: 'Zap' },
      { value: 'validation', label: 'Quero começar com poucos pedidos e validar.', iconName: 'CheckCircle2' },
    ],
  },
  {
    id: 4,
    key: 'capacity',
    title: 'Quantos pedidos você acredita que consegue produzir sem se sobrecarregar?',
    subtitle: 'Mais pedidos nem sempre significam mais lucro. O melhor plano começa respeitando sua capacidade real.',
    options: [
      { value: 'cap5', label: 'Até 5 pedidos.', iconName: 'Box' },
      { value: 'cap10', label: 'De 6 a 10 pedidos.', iconName: 'Boxes' },
      { value: 'cap20', label: 'De 11 a 20 pedidos.', iconName: 'PackageCheck' },
      { value: 'cap20plus', label: 'Mais de 20 pedidos.', iconName: 'Rocket' },
      { value: 'unknown', label: 'Ainda não sei calcular minha capacidade.', iconName: 'HelpCircle' },
    ],
  },
  {
    id: 5,
    key: 'socialProof',
    title: 'Analisamos Suas Respostas! Seu Plano Personalizado Está Pronto.',
    subtitle: 'Com base nas suas respostas, calculamos a meta ideal para você lucrar no Dia dos Pais. Veja os resultados reais de quem aplicou essa exata estratégia:',
    isTransition: true,
    options: [],
  },
];

export const PROFILE_RECOMMENDATIONS: Record<'A' | 'B' | 'C', ProfileRecommendation> = {
  A: {
    id: 'A',
    badge: 'Perfil A • Começo Enxuto',
    title: 'Seu melhor caminho é começar com poucos doces e baixo risco',
    text: 'Escolha 1 ou 2 receitas, abra poucas vagas e compre ingredientes conforme os pedidos confirmados. Você não precisa produzir vinte kits no primeiro teste.',
    recommendation: '1 kit principal + pagamento antecipado + divulgação para contatos próximos.',
  },
  B: {
    id: 'B',
    badge: 'Perfil B • Campanha Express',
    title: 'Você já possui o necessário para abrir uma campanha rápida',
    text: 'Seu melhor caminho é trabalhar com 2 ou 3 opções, limitar as encomendas e concentrar a divulgação no WhatsApp e Instagram.',
    recommendation: 'cardápio curto + preço claro + prazo de encomenda.',
  },
  C: {
    id: 'C',
    badge: 'Perfil C • Meta de Escala',
    title: 'Você pode transformar sua capacidade em uma meta próxima de R$2.000',
    text: 'Com oferta clara, produção limitada e divulgação direta, sua estrutura permite trabalhar uma meta maior sem colocar dezenas de produtos no cardápio.',
    recommendation: '3 kits + limite de unidades + campanha para clientes antigos.',
  },
};

export const MATH_SCENARIOS: Record<QuizRevenueGoal, MathematicalScenario> = {
  r500: {
    title: 'Cenário Meta R$ 500',
    kitsCount: 7,
    unitPrice: 79,
    totalGross: 553,
    description: '7 kits presenteáveis de R$79 = R$553 em faturamento bruto.',
  },
  r1000: {
    title: 'Cenário Meta R$ 1.000',
    kitsCount: 13,
    unitPrice: 79,
    totalGross: 1027,
    description: '13 kits presenteáveis de R$79 = R$1.027 em faturamento bruto.',
  },
  r2000: {
    title: 'Cenário Meta R$ 2.000',
    kitsCount: 20,
    unitPrice: 99,
    totalGross: 1980,
    description: '20 kits presenteáveis de R$99 = R$1.980 em faturamento bruto.',
  },
  validation: {
    title: 'Cenário de Validação Inicial',
    kitsCount: 5,
    unitPrice: 59,
    totalGross: 295,
    description: '5 kits presenteáveis de R$59 = R$295 em faturamento bruto.',
  },
};

export const OBJECTION_CARDS = [
  {
    question: '“Não tenho seguidores.”',
    answer: 'Comece por clientes antigos, contatos, grupos locais, família e amigos. O material inclui mensagens prontas para esses canais.',
  },
  {
    question: '“Nunca vendi doces.”',
    answer: 'Comece com poucas vagas e confirme os pedidos antes de comprar toda a produção.',
  },
  {
    question: '“Não sei quanto cobrar.”',
    answer: 'Você recebe custos e referências de preço, mas deve ajustar os valores aos ingredientes da sua cidade.',
  },
  {
    question: '“Está em cima da hora.”',
    answer: 'A proposta foi criada para execução rápida, com poucas receitas e divulgação direta.',
  },
];

export const RECIPES_LIST = [
  {
    title: '1. Caixinha de Brigadeiros Gourmet Elegantes',
    desc: 'Receita rápida de brigadeiro ponto firme que não derrete e rende caixas com alto valor percebido.',
    cost: 'R$ 6,50',
    suggestedPrice: 'R$ 28,00',
    imageKey: 'brigadeiros',
  },
  {
    title: '2. Brownie Crocante Recheado no Pote',
    desc: 'Massa úmida e casquinha crocante montada em embalagem transparente com laço azul.',
    cost: 'R$ 8,00',
    suggestedPrice: 'R$ 35,00',
    imageKey: 'brownies',
  },
  {
    title: '3. Palha Italiana Tradicional com Toque Espacial',
    desc: 'Docinho nostálgico que dura dias com textura perfeita e preparação sem segredos.',
    cost: 'R$ 5,50',
    suggestedPrice: 'R$ 24,00',
    imageKey: 'palhaItaliana',
  },
  {
    title: '4. Mini Bolo Caseirinho "Melhor Pai"',
    desc: 'Bolo fofinho de cenoura com brigadeiro ou ninho com nutella em tamanho de presente individual.',
    cost: 'R$ 12,00',
    suggestedPrice: 'R$ 49,00',
    imageKey: 'miniBolo',
  },
  {
    title: '5. Kit Degustação Especial Dia dos Pais',
    desc: 'Combinação perfeita de 1 mini bolo + 2 brigadeiros + 1 brownie em embalagem kraft festiva.',
    cost: 'R$ 22,00',
    suggestedPrice: 'R$ 89,00',
    imageKey: 'giftPack',
  },
];
