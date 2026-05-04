import { Clock, Heart, Star, Link2, Smartphone } from "lucide-react"

const results = [
  {
    icon: Clock,
    title: "Redução do tempo de atendimento",
    metric: "70%",
    description: "menos tempo de espera"
  },
  {
    icon: Heart,
    title: "Maior acesso à saúde",
    metric: "3x",
    description: "mais pessoas atendidas"
  },
  {
    icon: Star,
    title: "Qualidade dos serviços",
    metric: "98%",
    description: "satisfação dos pacientes"
  },
  {
    icon: Link2,
    title: "Integração de informações",
    metric: "100%",
    description: "histórico centralizado"
  },
  {
    icon: Smartphone,
    title: "Inclusão digital",
    metric: "+50k",
    description: "usuários em regiões remotas"
  }
]

export function Results() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Resultados Esperados
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            O impacto que queremos gerar
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Nossa missão é transformar o acesso à saúde no Brasil através da tecnologia.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {results.map((result, index) => (
            <div 
              key={index}
              className="text-center p-6 rounded-2xl bg-card border border-border"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <result.icon className="w-6 h-6 text-primary" />
              </div>
              <p className="text-3xl font-bold text-primary mb-1">{result.metric}</p>
              <p className="text-sm text-muted-foreground">{result.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
