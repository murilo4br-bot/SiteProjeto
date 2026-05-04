import { UserPlus, MousePointerClick, Video, FileText } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Cadastro",
    description: "O usuário realiza cadastro na plataforma com seus dados básicos e informações médicas."
  },
  {
    number: "02",
    icon: MousePointerClick,
    title: "Escolha o atendimento",
    description: "Selecione entre atendimento online (vídeo ou chat) ou presencial na clínica mais próxima."
  },
  {
    number: "03",
    icon: Video,
    title: "Realize a consulta",
    description: "Agende e realize sua consulta com profissionais qualificados no horário que preferir."
  },
  {
    number: "04",
    icon: FileText,
    title: "Histórico salvo",
    description: "Todas as informações ficam salvas no sistema para acompanhamento contínuo."
  }
]

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Como Funciona
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Simples, rápido e eficiente
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Em poucos passos você está conectado aos melhores profissionais de saúde.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-1/2 w-full h-px bg-border" />
              )}
              <div className="relative bg-background rounded-2xl p-6 border border-border">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                    <step.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <span className="text-4xl font-bold text-muted-foreground/30">{step.number}</span>
                </div>
                <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
