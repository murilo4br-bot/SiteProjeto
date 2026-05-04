import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  "Interface simples e acessível para todos",
  "Integração completa do histórico médico",
  "Atendimento rápido e centralizado",
  "Foco em regiões com pouco acesso à saúde",
  "Consultas online e presenciais",
  "Acompanhamento médico contínuo"
]

export function Solution() {
  return (
    <section id="solucao" className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-accent text-sm font-medium mb-6">
              Nossa Solução
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              MedConnect: tecnologia que transforma o acesso à saúde
            </h2>
            <p className="text-lg text-muted-foreground mb-8 text-pretty">
              Desenvolvemos uma plataforma digital completa — aplicativo e site — 
              que permite consultas online, agendamentos e acompanhamento médico, 
              tudo em um só lugar.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span className="text-sm text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <Button size="lg">
              Experimente gratuitamente
            </Button>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 via-accent/10 to-primary/5 p-8 lg:p-12">
              <div className="h-full rounded-2xl bg-card border border-border shadow-xl overflow-hidden">
                <div className="h-12 bg-muted border-b border-border flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-destructive/50" />
                  <div className="w-3 h-3 rounded-full bg-chart-4/50" />
                  <div className="w-3 h-3 rounded-full bg-accent/50" />
                </div>
                <div className="p-6 space-y-4">
                  <div className="h-4 w-3/4 rounded bg-muted" />
                  <div className="h-4 w-1/2 rounded bg-muted" />
                  <div className="space-y-3 mt-6">
                    <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                      <div className="h-3 w-2/3 rounded bg-primary/30 mb-2" />
                      <div className="h-2 w-1/2 rounded bg-muted" />
                    </div>
                    <div className="p-4 rounded-xl bg-muted">
                      <div className="h-3 w-3/4 rounded bg-muted-foreground/20 mb-2" />
                      <div className="h-2 w-1/3 rounded bg-muted-foreground/10" />
                    </div>
                    <div className="p-4 rounded-xl bg-muted">
                      <div className="h-3 w-1/2 rounded bg-muted-foreground/20 mb-2" />
                      <div className="h-2 w-2/3 rounded bg-muted-foreground/10" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
