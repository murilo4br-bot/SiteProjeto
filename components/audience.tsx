import { User, MapPinned, Stethoscope, Building2 } from "lucide-react"

const audiences = [
  {
    icon: User,
    title: "Pacientes",
    description: "Pessoas que necessitam de atendimento médico rápido e eficiente, sem longas filas de espera.",
    color: "bg-primary"
  },
  {
    icon: MapPinned,
    title: "Regiões remotas",
    description: "Pessoas em locais com difícil acesso a serviços de saúde de qualidade.",
    color: "bg-accent"
  },
  {
    icon: Stethoscope,
    title: "Profissionais da saúde",
    description: "Médicos e especialistas que desejam ampliar seu atendimento e alcançar mais pacientes.",
    color: "bg-primary"
  },
  {
    icon: Building2,
    title: "Clínicas e hospitais",
    description: "Instituições que buscam modernizar e integrar seus serviços de atendimento.",
    color: "bg-accent"
  }
]

export function Audience() {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Para quem é o MedConnect?
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Nossa plataforma foi pensada para atender diferentes públicos 
            que compartilham a necessidade de um sistema de saúde mais eficiente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {audiences.map((audience, index) => (
            <div 
              key={index}
              className="flex items-start gap-5 p-6 rounded-2xl bg-background border border-border"
            >
              <div className={`w-14 h-14 rounded-2xl ${audience.color} flex items-center justify-center shrink-0`}>
                <audience.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2 text-lg">{audience.title}</h3>
                <p className="text-muted-foreground">{audience.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
