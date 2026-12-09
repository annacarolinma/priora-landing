const QA = [
  ['O Priora diz quem é o culpado?', 'Não. Ele organiza as evidências e mostra quais suspeitos concentram mais probabilidade, para o investigador decidir onde agir primeiro. Quem decide é sempre a pessoa.'],
  ['Como a probabilidade é calculada?', 'Por inferência bayesiana: cada suspeito é uma hipótese e cada evidência, com sua confiabilidade, direção (incrimina ou inocenta) e peso, atualiza as probabilidades, normalizadas entre todos os suspeitos. Todos começam iguais, pela presunção de inocência.'],
  ['Dá para conferir de onde veio cada número?', 'Sim. O grafo liga cada suspeito às evidências que o sustentam, cada valor tem explicação e todas as alterações ficam registradas no histórico de auditoria.'],
  ['Que tipos de evidência entram?', 'Depoimentos, laudos, registros digitais e outras, de qualquer natureza.'],
  ['O resultado de 88% vale como validação?', 'Ainda não. Foi medido em 25 casos reais já resolvidos, com pesos atribuídos por avaliadores cegos ao resultado. A amostra é pequena e indica viabilidade, não validação definitiva.'],
  ['Mais de uma pessoa pode trabalhar no mesmo caso?', 'Sim. Há papéis de responsável, editor e leitor, com acesso por papel e dados protegidos.'],
]

export default function Faq() {
  return (
    <section id="duvidas">
      <div className="wrap faq-grid">
        <div>
          <span className="eyebrow">Dúvidas frequentes</span>
          <h2>O que mais perguntam.</h2>
        </div>
        <div className="faq">
          {QA.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
