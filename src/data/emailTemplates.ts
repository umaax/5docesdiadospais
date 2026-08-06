import { EmailTemplate } from '../types';

export const EMAIL_REMARKETING_SEQUENCE: EmailTemplate[] = [
  {
    id: 'email_stage_1',
    triggerDelay: '15 minutos pós-abandono',
    stageName: 'Etapa 1: Resgate Imediato de Intenção',
    subject: '⚡ Seu plano de até R$2.000 no Dia dos Pais está reservado (faltam poucas vagas)',
    previewText: 'Você deixou o quiz em 90%. Não perca as 5 receitas prontas por apenas R$10...',
    bodyHtml: `
      <div style="font-family: sans-serif; color: #2B160F; max-width: 580px; margin: 0 auto; padding: 20px; background-color: #FFF7ED; border-radius: 12px; border: 1px solid #FED7AA;">
        <h2 style="color: #2B160F; font-size: 20px; margin-top: 0;">Olá! Seu plano do Dia dos Pais ficou pela metade.</h2>
        <p style="font-size: 15px; line-height: 1.6; color: #431407;">
          Você respondeu ao quiz e viu que o problema <strong>não é falta de talento</strong> — é apenas não saber o que vender, quanto cobrar e como divulgar sem perder tempo.
        </p>
        <p style="font-size: 15px; line-height: 1.6; color: #431407;">
          O Dia dos Pais está chegando e milhares de filhos deixam para comprar na última hora. Por apenas <strong>R$10 (pagamento único)</strong>, você garante:
        </p>
        <ul style="font-size: 14px; line-height: 1.6; color: #431407;">
          <li>5 receitas simples que não falham;</li>
          <li>Planilha de custo e preço sugerido;</li>
          <li>Mensagens prontas para enviar no WhatsApp;</li>
          <li>Imagens prontas para divulgar hoje mesmo.</li>
        </ul>
        <div style="text-align: center; margin: 24px 0;">
          <a href="{{CHECKOUT_URL}}" style="background-color: #F05A28; color: #ffffff; font-weight: bold; padding: 14px 28px; border-radius: 8px; text-decoration: none; display: inline-block; font-size: 16px;">
            RESGATAR MEU MATERIAL POR R$10 →
          </a>
        </div>
        <p style="font-size: 13px; color: #78350F; text-align: center;">
          ⚡ Atenção: O lote promocional de R$10 e o bônus de divulgação pelo WhatsApp expiram em breve.
        </p>
      </div>
    `,
    ctaText: 'RESGATAR MEU MATERIAL POR R$10',
    ctaUrl: '{{CHECKOUT_URL}}',
  },
  {
    id: 'email_stage_2',
    triggerDelay: '2 horas pós-abandono',
    stageName: 'Etapa 2: Prova Matemática & Custo de Oportunidade',
    subject: '📊 Faça a conta: R$10 investidos vs R$500 a R$2.000 em pedidos',
    previewText: 'Apenas 7 kits vendidos já colocam R$553 no seu bolso. Veja os números reais...',
    bodyHtml: `
      <div style="font-family: sans-serif; color: #2B160F; max-width: 580px; margin: 0 auto; padding: 20px; background-color: #ffffff; border-radius: 12px; border: 1px solid #E5E7EB;">
        <h2 style="color: #2B160F; font-size: 18px; margin-top: 0;">A conta que muda o seu Dia dos Pais</h2>
        <p style="font-size: 15px; line-height: 1.6; color: #374151;">
          Pensar demais custa caro. Ficar horas tentando adivinhar receitas, preços e montagem de artes no Canva consome um tempo que você não tem.
        </p>
        <div style="background-color: #FEF3C7; padding: 16px; border-radius: 8px; margin: 16px 0; border-left: 4px solid #D97706;">
          <strong style="color: #92400E; display: block; margin-bottom: 6px;">Exemplo de faturamento bruto simples:</strong>
          <p style="margin: 0; font-size: 14px; color: #78350F;">
            • 7 Kits de R$79 = <strong>R$ 553,00</strong><br/>
            • 13 Kits de R$79 = <strong>R$ 1.027,00</strong><br/>
            • 20 Kits de R$99 = <strong>R$ 1.980,00</strong>
          </p>
        </div>
        <p style="font-size: 15px; line-height: 1.6; color: #374151;">
          Por que tentar inventar a roda se você pode pegar tudo pronto por um valor simbólico de <strong>R$10</strong>?
        </p>
        <div style="text-align: center; margin: 24px 0;">
          <a href="{{CHECKOUT_URL}}" style="background-color: #173B4D; color: #ffffff; font-weight: bold; padding: 14px 28px; border-radius: 8px; text-decoration: none; display: inline-block; font-size: 16px;">
            BAIXAR O MATERIAL PRONTO POR R$10
          </a>
        </div>
      </div>
    `,
    ctaText: 'BAIXAR O MATERIAL PRONTO POR R$10',
    ctaUrl: '{{CHECKOUT_URL}}',
  },
  {
    id: 'email_stage:3',
    triggerDelay: '6 horas pós-abandono',
    stageName: 'Etapa 3: Quebra Agressiva de Objeções (Sem Seguidores)',
    subject: '💬 "Não tenho seguidores no Instagram": Você não precisa deles',
    previewText: 'Descubra como confeiteiras iniciantes vendem todos os kits usando apenas o WhatsApp...',
    bodyHtml: `
      <div style="font-family: sans-serif; color: #2B160F; max-width: 580px; margin: 0 auto; padding: 20px; background-color: #F8FAFC; border-radius: 12px; border: 1px solid #CBD5E1;">
        <h2 style="color: #0F172A; font-size: 18px; margin-top: 0;">O maior erro ao tentar vender no Dia dos Pais</h2>
        <p style="font-size: 15px; line-height: 1.6; color: #334155;">
          Muitas pessoas acham que precisam de milhares de seguidores ou de anúncios pagos. Isso é um mito.
        </p>
        <p style="font-size: 15px; line-height: 1.6; color: #334155;">
          As vendas mais rápidas e lucrativas no Dia dos Pais acontecem no <strong>WhatsApp</strong>, em grupos do condomínio, família, vizinhos e contatos diretos.
        </p>
        <p style="font-size: 15px; line-height: 1.6; color: #334155;">
          O nosso pacote por R$10 já entrega os <strong>copys exatos</strong> (copie e cole) para você mandar para a sua lista de contatos e fechar os primeiros 5 pedidos ainda hoje.
        </p>
        <div style="text-align: center; margin: 24px 0;">
          <a href="{{CHECKOUT_URL}}" style="background-color: #16865C; color: #ffffff; font-weight: bold; padding: 14px 28px; border-radius: 8px; text-decoration: none; display: inline-block; font-size: 16px;">
            QUERO AS MENSAGENS E RECEITAS POR R$10
          </a>
        </div>
      </div>
    `,
    ctaText: 'QUERO AS MENSAGENS E RECEITAS POR R$10',
    ctaUrl: '{{CHECKOUT_URL}}',
  },
  {
    id: 'email_stage_4',
    triggerDelay: '12-24 horas pós-abandono',
    stageName: 'Etapa 4: Escassez Máxima & Ultima Chamada',
    subject: '🚨 ÚLTIMO AVISO: Acesso de R$10 e bônus expiram hoje',
    previewText: 'Não deixe passar a oportunidade do Dia dos Pais. O link de R$10 será encerrado.',
    bodyHtml: `
      <div style="font-family: sans-serif; color: #2B160F; max-width: 580px; margin: 0 auto; padding: 20px; background-color: #FFF1F2; border-radius: 12px; border: 1px solid #FECDD3;">
        <h2 style="color: #9F1239; font-size: 20px; margin-top: 0;">⚠️ As vagas para o lote promocional estão encerrando</h2>
        <p style="font-size: 15px; line-height: 1.6; color: #881337;">
          Esta é a sua última chamada. Se você quer transformar o próximo final de semana em renda extra garantida no seu bolso, a hora de agir é agora.
        </p>
        <p style="font-size: 15px; line-height: 1.6; color: #881337;">
          Por apenas R$10, o risco é zero. Na primeira venda você já multiplica esse investimento por 5x a 8x.
        </p>
        <div style="text-align: center; margin: 24px 0;">
          <a href="{{CHECKOUT_URL}}" style="background-color: #DC2626; color: #ffffff; font-weight: bold; padding: 16px 32px; border-radius: 8px; text-decoration: none; display: inline-block; font-size: 17px; box-shadow: 0 4px 12px rgba(220, 38, 38, 0.3);">
            GARANTIR MINHA VAGA AGORA (R$10)
          </a>
        </div>
      </div>
    `,
    ctaText: 'GARANTIR MINHA VAGA AGORA (R$10)',
    ctaUrl: '{{CHECKOUT_URL}}',
  },
];
