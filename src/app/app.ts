import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RevealDirective } from './reveal.directive';

interface ItemLista {
  titulo: string;
  descricao: string;
}

interface PassoResolucao {
  numero: string;
  titulo: string;
  descricao: string;
}

interface LinhaComparacao {
  criterio: string;
  autosservico: string;
  consultoria: string;
}

interface FormularioContacto {
  nome: string;
  empresa: string;
  whatsapp: string;
  email: string;
  necessidade: string;
  descricao: string;
}

@Component({
  selector: 'app-root',
  imports: [RevealDirective],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  // Contactos oficiais da Phanda Tech Solutions
  readonly whatsappNumero = '258859388333';
  readonly whatsappFormatado = '+258 85 938 8333';
  readonly emailContacto = 'contato@phandatechsolutions.com';
  readonly anoAtual = new Date().getFullYear();

  // Controlo do menu hambúrguer em dispositivos móveis
  readonly menuAberto = signal(false);

  // Links de navegação principal
  readonly linksNavegacao = [
    { label: 'Desafios', href: '#desafios' },
    { label: 'Como funciona', href: '#como-funciona' },
    { label: 'Adesão', href: '#adesao' },
    { label: 'Preparação', href: '#preparacao' },
    { label: 'Contacto', href: '#contacto' },
  ];

  // Secção 3: Por que os projetos de consulta com IA falham
  readonly motivosFalha: ItemLista[] = [
    {
      titulo: 'Dados dispersos',
      descricao:
        'Informação espalhada por folhas de cálculo, sistemas internos e relatórios isolados dificulta uma visão única do negócio.',
    },
    {
      titulo: 'Significado pouco claro',
      descricao:
        'Colunas e códigos internos sem explicação fazem com que diferentes equipas interpretem o mesmo número de formas distintas.',
    },
    {
      titulo: 'Regras não documentadas',
      descricao:
        'Cálculos de margens, descontos ou metas existem apenas na cabeça de alguns colaboradores e nunca ficam registados.',
    },
    {
      titulo: 'Perguntas incompletas',
      descricao:
        'Sem contexto sobre períodos, filiais ou critérios de filtragem, qualquer ferramenta de IA devolve respostas genéricas ou imprecisas.',
    },
  ];

  // Secção 4: Como o DadosClaros resolve (sem expor detalhes técnicos internos)
  readonly passosResolucao: PassoResolucao[] = [
    {
      numero: '01',
      titulo: 'Diagnóstico',
      descricao:
        'Avaliamos onde estão os dados da sua empresa, quais as perguntas mais frequentes da gestão e alinhamos o significado dos dados críticos.',
    },
    {
      numero: '02',
      titulo: 'Organização',
      descricao:
        'Construímos o documento de referência da sua organização, reunindo definições de indicadores, termos de negócio e critérios de leitura num único lugar.',
    },
    {
      numero: '03',
      titulo: 'Ativação',
      descricao:
        'Ligamos o documento de referência ao mecanismo de consulta em linguagem natural, permitindo à equipa fazer perguntas e obter respostas fiáveis em segundos.',
    },
  ];

  // Secção 5: Comparativo das duas formas de adesão (cards no mobile / tabela no desktop)
  readonly comparacaoAdesao: LinhaComparacao[] = [
    {
      criterio: 'Implementação inicial',
      autosservico: '5.000 – 10.000 MZN',
      consultoria: '30.000 – 60.000 MZN',
    },
    {
      criterio: 'Mensalidade',
      autosservico: '3.000 – 8.000 MZN/mês',
      consultoria: '5.000 – 10.000 MZN/mês',
    },
    {
      criterio: 'Perfil indicado',
      autosservico: 'Equipas com dados já organizados e autonomia interna',
      consultoria: 'Empresas que precisam de acompanhamento ponta a ponta',
    },
    {
      criterio: 'Documento de referência',
      autosservico: 'Guias e modelos preenchidos pela sua equipa',
      consultoria: 'Levantamento e elaboração conduzidos pela nossa equipa',
    },
    {
      criterio: 'Suporte na ativação',
      autosservico: 'Sessão de arranque e suporte via chat',
      consultoria: 'Formação dedicada e validação assistida com gestores',
    },
  ];

  // Secção 6: O que precisa de preparar
  readonly itensPreparacao: ItemLista[] = [
    {
      titulo: 'Estrutura dos dados',
      descricao:
        'Listagem das principais fontes de informação da empresa (vendas, stock, finanças, operações) e respetivos ficheiros ou sistemas.',
    },
    {
      titulo: 'Descrição dos campos',
      descricao:
        'Explicação simples do que significa cada coluna ou registo utilizado nos relatórios do dia a dia.',
    },
    {
      titulo: 'Regras de relacionamento',
      descricao:
        'Indicação de como clientes, faturas, produtos, lojas ou centros de custo se ligam entre si.',
    },
    {
      titulo: 'Definições de indicadores',
      descricao:
        'Fórmulas e critérios oficiais usados pela gestão para medir faturação, rentabilidade, atrasos ou desempenho.',
    },
  ];

  // Secção 7: Limites de responsabilidade
  readonly limitesResponsabilidade: ItemLista[] = [
    {
      titulo: 'Verificação humana obrigatória',
      descricao:
        'As respostas geradas pelo mecanismo de consulta servem de apoio analítico e devem ser sempre validadas antes de ações críticas.',
    },
    {
      titulo: 'Responsável de negócio',
      descricao:
        'A empresa cliente mantém um ponto focal interno responsável pela exatidão das fontes e pela atualização das regras de negócio.',
    },
    {
      titulo: 'Sem responsabilidade por decisões',
      descricao:
        'O DadosClaros e a Phanda Tech Solutions não assumem responsabilidade por decisões comerciais, fiscais, financeiras ou operacionais tomadas com base nas consultas.',
    },
  ];

  // Opções do campo "Tipo de necessidade"
  readonly tiposNecessidade = [
    'Diagnóstico gratuito',
    'Adesão Autosserviço',
    'Adesão Consultoria',
    'Demonstração personalizada',
    'Outro assunto',
  ];

  // Estado do formulário com Angular Signals
  readonly formulario = signal<FormularioContacto>({
    nome: '',
    empresa: '',
    whatsapp: '',
    email: '',
    necessidade: 'Diagnóstico gratuito',
    descricao: '',
  });

  // Controlo de feedback visual de submissão e erros
  readonly erroFormulario = signal<string | null>(null);
  readonly linkWhatsappGerado = signal<string | null>(null);

  // Validação reativa dos campos obrigatórios
  readonly formularioValido = computed(() => {
    const f = this.formulario();
    return (
      f.nome.trim().length >= 2 &&
      f.empresa.trim().length >= 2 &&
      f.whatsapp.trim().length >= 8 &&
      f.email.includes('@') &&
      f.descricao.trim().length >= 10
    );
  });

  // Link direto para o botão flutuante de WhatsApp
  readonly linkWhatsappDireto = computed(() => {
    const texto = encodeURIComponent(
      'Olá! Gostaria de saber mais sobre o DadosClaros para a minha empresa.',
    );
    return `https://wa.me/${this.whatsappNumero}?text=${texto}`;
  });

  alternarMenu(): void {
    this.menuAberto.update((aberto) => !aberto);
  }

  fecharMenu(): void {
    this.menuAberto.set(false);
  }

  atualizarCampo(campo: keyof FormularioContacto, evento: Event): void {
    const alvo = evento.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
    this.formulario.update((atual) => ({
      ...atual,
      [campo]: alvo.value,
    }));
    this.erroFormulario.set(null);
  }

  submeterFormulario(evento: Event): void {
    evento.preventDefault();

    if (!this.formularioValido()) {
      this.erroFormulario.set(
        'Por favor, preencha todos os campos obrigatórios (nome, empresa, WhatsApp, e-mail válido e uma breve descrição).',
      );
      return;
    }

    const f = this.formulario();
    const mensagem = [
      '*Novo pedido via DadosClaros*',
      `• *Nome:* ${f.nome.trim()}`,
      `• *Empresa:* ${f.empresa.trim()}`,
      `• *WhatsApp:* ${f.whatsapp.trim()}`,
      `• *E-mail:* ${f.email.trim()}`,
      `• *Necessidade:* ${f.necessidade}`,
      `• *Descrição:* ${f.descricao.trim()}`,
    ].join('\n');

    const url = `https://wa.me/${this.whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
    this.linkWhatsappGerado.set(url);

    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
