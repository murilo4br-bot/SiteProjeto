import { Heart, TrendingDown, Globe, Accessibility, Smartphone, Database } from "lucide-react"

const benefits = [
  {
    icon: Heart,
    title: "Resolve um problema real",
    description: "Abordamos diretamente a questão do acesso à saúde que afeta milhões de brasileiros."
  },
  {
    icon: TrendingDown,
    title: "Reduz filas",
    description: "A tecnologia permite diminuir significativamente o tempo de espera por atendimento."
  },
  {
    icon: Globe,
    title: "Amplia o acesso",
    description: "Conectamos pessoas de qualquer lugar aos melhores profissionais de saúde."
  },
  {
    icon: Accessibility,
    title: "Auxilia pessoas com limitações",
    description: "Ideal para quem tem dificuldade de locomoção ou mobilidade reduzida."
  },
  {
    icon: Smartphone,
    title: "Inclusão digital na saúde",
    description: "Democratizamos o acesso através de tecnologia simples e intuitiva."
  },
  {
    icon: Database,
    title: "Integração de informações",
    description: "Todo o histórico médico centralizado para melhor acompanhamento."
  }
]

export function Benefits() {
  return (
    <section id="beneficios" className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-accent text-sm font-medium mb-6">
            Por que o MedConnect?
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Benefícios que transformam a saúde
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Nosso projeto nasceu para resolver problemas reais e impactar positivamente a vida das pessoas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center mb-4 transition-colors">
                <benefit.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2 text-lg">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
