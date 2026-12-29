import Image from "next/image";
import { Button } from "@/components/ui/button";
import { APP_URL } from "@/lib/marketing/nav";

export function CtaBand({
  title = "Demain, 7 h 30, tout est prêt",
  subtitle,
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="dark relative overflow-hidden bg-background text-foreground">
      <div className="absolute inset-x-0 top-0 h-[26rem] md:h-full">
        <Image
          src="/photos/macon-sourire.webp"
          alt="Un maçon souriant, casque jaune, son outil sur l'épaule"
          fill
          sizes="100vw"
          className="object-cover object-[62%_20%] md:object-[60%_30%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(transparent_45%,#1c0f08)] md:bg-[linear-gradient(90deg,#1c0f08eb,#1c0f0899_40%,transparent_75%)]"
        />
      </div>
      <div className="container-page relative pt-[22rem] pb-16 md:py-36">
        <h2 className="title-xl max-w-[8em]">{title}</h2>
        {subtitle && <p className="mt-5 max-w-[30em] text-lg sm:text-xl">{subtitle}</p>}
        <Button asChild size="xl" className="mt-8">
          <a href={`${APP_URL}/auth/signup`}>Créer mon compte gratuit</a>
        </Button>
      </div>
    </section>
  );
}
