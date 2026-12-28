import { cn } from "@/lib/utils";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

const CONVERSATION = [
  { visitor: true, text: "Bonjour, mon chauffe-eau fuit. Vous passez à Gosselies ?" },
  {
    visitor: false,
    text: "Bonjour ! Oui, Gosselies fait partie de nos secteurs. Coupez d'abord l'arrivée d'eau du ballon. Je transmets à Jean : votre nom et votre numéro ?",
  },
  { visitor: true, text: "Paolo Rossi, 0470 55 50 12" },
  { visitor: false, text: "Merci. Jean vous rappelle demain matin." },
];

/** Deep-blue band: the site assistant taking a request at night. */
export function AssistantBand() {
  return (
    <section className="bg-deep text-deep-foreground">
      <div className="container-page grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
        <RevealGroup as="ul" className="order-2 flex flex-col gap-3 lg:order-1">
          {CONVERSATION.map((m) => (
            <RevealItem
              as="li"
              key={m.text}
              className={cn(
                "max-w-[84%] rounded-[1.25rem] px-4 py-3 leading-snug",
                m.visitor
                  ? "self-end rounded-br-md bg-helmet text-helmet-foreground"
                  : "self-start rounded-bl-md bg-white text-[#1d1b18]"
              )}
            >
              <span className="sr-only">{m.visitor ? "Visiteur : " : "Assistant : "}</span>
              {m.text}
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="order-1 lg:order-2">
          <h2 className="title-lg">Vous dormez, il prend les messages</h2>
          <p className="mt-5 max-w-[32em] text-lg leading-normal text-deep-muted">
            L&apos;assistant répond sur votre site avec vos informations, dans
            votre ton. Il ne promet jamais un prix ferme et vous transmet le nom
            et le numéro du client.
          </p>
          <p className="mt-5 font-medium text-deep-muted">Inclus dans le plan Business.</p>
        </Reveal>
      </div>
    </section>
  );
}
