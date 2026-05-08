import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HelpCard } from '@/components/shared/Badges';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { BookOpen, Lightbulb, HelpCircle, List } from 'lucide-react';

const Ajuda = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="font-display text-2xl font-bold">Ajuda & Guia Rápido</h2>
        <p className="text-sm text-muted-foreground">Tudo que você precisa saber para usar o PRESENTE!</p>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-sm font-semibold">
            <Lightbulb className="h-4 w-4 text-warning" /> Como começar em 5 passos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { step: 1, title: 'Importe seus dados', desc: 'Vá em "Dados & Importação" e faça upload do CSV ou ative o modo demo.' },
              { step: 2, title: 'Configure os thresholds', desc: 'Em "Configurações", ajuste os limiares de risco conforme sua escola.' },
              { step: 3, title: 'Gere os alertas', desc: 'Na tela "Risco & Alertas", clique em "Gerar alertas do mês".' },
              { step: 4, title: 'Analise os alunos', desc: 'Acesse "Alunos" e clique em cada perfil para ver detalhes e ações.' },
              { step: 5, title: 'Intervenha e comunique', desc: 'Use "Intervenções" para planos e "Comunicações" para contato.' },
            ].map(s => (
              <div key={s.step} className="flex items-start gap-3 rounded-md border p-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  {s.step}
                </div>
                <div>
                  <p className="text-sm font-medium">{s.title}</p>
                  <p className="text-xs text-muted-foreground">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <HelpCard title="Como interpretar o risco">
        <div className="space-y-1.5">
          <p><span className="inline-block h-2 w-2 rounded-full bg-risk-low mr-1" /> <strong>Baixo risco (verde):</strong> Aluno com desempenho adequado. Monitorar normalmente.</p>
          <p><span className="inline-block h-2 w-2 rounded-full bg-risk-medium mr-1" /> <strong>Médio risco (amarelo):</strong> Sinais de alerta. Monitorar de perto e considerar intervenção.</p>
          <p><span className="inline-block h-2 w-2 rounded-full bg-risk-high mr-1" /> <strong>Alto risco (vermelho):</strong> Ação urgente. Contato com família e plano de intervenção imediato.</p>
        </div>
      </HelpCard>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-sm font-semibold">
            <HelpCircle className="h-4 w-4 text-primary" /> FAQ
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="multiple">
            {[
              { q: 'Posso usar dados reais?', a: 'Sim! Basta importar um CSV com os dados da escola. O modo demo usa dados fictícios para teste.' },
              { q: 'Como o risco é calculado?', a: 'O risco combina frequência, notas, participação e situação financeira, com pesos configuráveis. No free tier, usamos regras simples baseadas em thresholds.' },
              { q: 'Posso integrar com WhatsApp?', a: 'No free tier, o envio é simulado. Para integração real, seria necessária uma API externa como Twilio.' },
              { q: 'Os dados ficam seguros?', a: 'No modo Anvil free, os dados ficam no servidor do Anvil. Para produção, recomendamos o plano pago com banco de dados dedicado.' },
              { q: 'Posso personalizar as intervenções?', a: 'Sim! A biblioteca de intervenções pode ser editada e ampliada conforme as necessidades da escola.' },
            ].map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-xs font-medium">{item.q}</AccordionTrigger>
                <AccordionContent className="text-xs text-muted-foreground">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-sm font-semibold">
            <List className="h-4 w-4 text-accent" /> Dicionário de Campos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-2 font-medium">Campo</th>
                  <th className="pb-2 font-medium">O que significa</th>
                  <th className="pb-2 font-medium">Valores possíveis</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {[
                  { campo: 'frequencia', desc: 'Percentual de presença nas aulas no período', valores: '0–100%' },
                  { campo: 'nota_media', desc: 'Média aritmética das notas do período', valores: '0.0–10.0' },
                  { campo: 'participacao', desc: 'Engajamento em atividades e aulas (avaliação docente)', valores: '0–100%' },
                  { campo: 'status_financeiro', desc: 'Situação de pagamento de mensalidades', valores: 'Em dia / 1 atraso / 2+ atrasos' },
                  { campo: 'risco', desc: 'Classificação de risco de evasão calculada', valores: 'Baixo / Médio / Alto' },
                ].map((r, i) => (
                  <tr key={i}>
                    <td className="py-2 font-mono font-medium">{r.campo}</td>
                    <td className="py-2 text-muted-foreground">{r.desc}</td>
                    <td className="py-2">{r.valores}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Ajuda;
