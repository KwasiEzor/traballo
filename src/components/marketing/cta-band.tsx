import { Button } from "@/components/ui/button";
import { Mascot } from "@/components/shared/mascot";
import { Reveal } from "@/components/motion/reveal";
import { APP_URL } from "@/lib/marketing/nav";

export function CtaBand({
  title = "Demain matin, tout est prêt",
  subtitle,
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="overflow-hidden bg-[#1c46b8] text-white dark:bg-deep">
      <div className="container-page flex flex-col items-center justify-between gap-6 pt-16 sm:pt-20 lg:flex-row lg:pt-8">
        <Reveal className="w-full lg:pb-8">
          <h2 className="title-lg max-w-[13em]">{title}</h2>
          {subtitle && (
            <p className="mt-4 max-w-[34em] text-lg text-[#dce5ff]">{subtitle}</p>
          )}
          <Button asChild size="xl" variant="helmet" className="mt-7">
            <a href={`${APP_URL}/auth/signup`}>Créer mon compte gratuit</a>
          </Button>
        </Reveal>
        <Mascot pose="success" size={300} className="-mb-3" />
      </div>
    </section>
  );
}
