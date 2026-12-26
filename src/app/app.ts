import { ChangeDetectionStrategy, Component, computed, effect, signal } from '@angular/core';
import { RevealDirective } from './reveal.directive';
import { Idioma, TRADUCOES } from './translations';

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

  // Estado do idioma (PT ou EN) com deteção inicial
  readonly idioma = signal<Idioma>(this.detetarIdiomaInicial());

  // Dicionário reativo do idioma ativo
  readonly t = computed(() => TRADUCOES[this.idioma()]);

  // Controlo do menu hambúrguer em dispositivos móveis
  readonly menuAberto = signal(false);

  // Links de navegação reativos ao idioma
  readonly linksNavegacao = computed(() => [
    { label: this.t().nav.desafios, href: '#desafios' },
    { label: this.t().nav.comoFunciona, href: '#como-funciona' },
    { label: this.t().nav.adesao, href: '#adesao' },
    { label: this.t().nav.preparacao, href: '#preparacao' },
    { label: this.t().nav.contacto, href: '#contacto' },
  ]);

  // Estado do formulário com Angular Signals
  readonly formulario = signal<FormularioContacto>({
    nome: '',
    empresa: '',
    whatsapp: '',
    email: '',
    necessidade: TRADUCOES[this.detetarIdiomaInicial()].contacto.opcoesNecessidade[0],
    descricao: '',
  });

  readonly erroFormulario = signal<string | null>(null);
  readonly linkWhatsappGerado = signal<string | null>(null);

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

  readonly linkWhatsappDireto = computed(() => {
    const texto = encodeURIComponent(this.t().contacto.waDireto);
    return `https://wa.me/${this.whatsappNumero}?text=${texto}`;
  });

  constructor() {
    // Atualiza o atributo lang do HTML, o título da aba e guarda no localStorage
    effect(() => {
      const lang = this.idioma();
      const trad = this.t();
      if (typeof document !== 'undefined') {
        document.documentElement.lang = trad.langAttr;
        document.title = trad.metaTitle;
      }
      try {
        localStorage.setItem('dadosclaros_lang', lang);
      } catch {
        // Ignora se o navegador bloquear localStorage
      }
    });
  }

  private detetarIdiomaInicial(): Idioma {
    try {
      const guardado = localStorage.getItem('dadosclaros_lang');
      if (guardado === 'pt' || guardado === 'en') {
        return guardado;
      }
    } catch {
      // Ignora erro de acesso ao localStorage
    }
    if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('en')) {
      return 'en';
    }
    return 'pt';
  }

  mudarIdioma(novoIdioma: Idioma): void {
    if (this.idioma() === novoIdioma) return;
    this.idioma.set(novoIdioma);
    this.erroFormulario.set(null);
    // Atualiza a opção selecionada no select para o idioma novo
    this.formulario.update((atual) => ({
      ...atual,
      necessidade: TRADUCOES[novoIdioma].contacto.opcoesNecessidade[0],
    }));
  }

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
      this.erroFormulario.set(this.t().contacto.erroObrigatorio);
      return;
    }

    const f = this.formulario();
    const c = this.t().contacto;
    const mensagem = [
      c.waCabecalho,
      `• *${c.nome}:* ${f.nome.trim()}`,
      `• *${c.empresa}:* ${f.empresa.trim()}`,
      `• *${c.whatsapp}:* ${f.whatsapp.trim()}`,
      `• *${c.email}:* ${f.email.trim()}`,
      `• *${c.necessidade}:* ${f.necessidade}`,
      `• *${c.descricao}:* ${f.descricao.trim()}`,
    ].join('\n');

    const url = `https://wa.me/${this.whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
    this.linkWhatsappGerado.set(url);

    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
