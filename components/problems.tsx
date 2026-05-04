import { AlertCircle, Clock, MapPin, Users } from "lucide-react"

const problems = [
  {
    icon: AlertCircle,
    title: "Falta de integração",
    description: "Sistemas de saúde desconectados dificultam o acesso às informações médicas completas do paciente."
  },
  {
    icon: Clock,
    title: "Longas filas",
    description: "Tempo excessivo de espera para conseguir atendimento médico básico e especializado."
  },
  {
    icon: MapPin,
    title: "Acesso difícil",
    description: "Pessoas em regiões remotas enfrentam barreiras para acessar serviços de saúde de qualidade."
  },
  {
    icon: Users,
    title: "Falta de profissionais",
    description: "Escassez de médicos e especialistas em diversas regiões do país."
  }
]

export function Problems() {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Os desafios que enfrentamos na saúde
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Milhões de brasileiros encontram barreiras diárias para acessar 
            serviços de saúde de forma rápida e eficiente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="p-6 rounded-2xl bg-background border border-border hover:border-primary/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mb-4">
                <problem.icon className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{problem.title}</h3>
              <p className="text-sm text-muted-foreground">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
