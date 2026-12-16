import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";
import type { Dict } from "@/lib/i18n";

export function MapBlock({ t, heading = true }: { t: Dict; heading?: boolean }) {
  const l = t.location;
  const rows = [
    { icon: MapPin, label: l.addressLabel, value: `${site.address.street}, ${site.address.locality} ${site.address.postalCode}`, href: site.mapLink },
    { icon: Phone, label: l.phoneLabel, value: site.phone, href: site.phoneHref },
    { icon: Mail, label: l.emailLabel, value: site.email, href: `mailto:${site.email}` },
    { icon: Clock, label: l.hoursLabel, value: l.hours },
  ];
  return (
    <div className="grid overflow-hidden rounded-[2rem] border border-navy-800/10 bg-white shadow-soft lg:grid-cols-[minmax(0,420px)_1fr]">
      <Reveal className="p-8 sm:p-10">
        {heading && (
          <>
            <span className="eyebrow"><span className="h-px w-6 bg-navy-600" />{l.eyebrow}</span>
            <h2 className="h-section mt-4 !text-3xl">{l.title}</h2>
            <p className="mt-3 text-muted">{l.sub}</p>
          </>
        )}
        <ul className={`${heading ? "mt-8" : ""} space-y-5`}>
          {rows.map(({ icon: I, label, value, href }) => (
            <li key={label} className="flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sky-100 text-navy-800">
                <I className="size-5" aria-hidden />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">{label}</p>
                {href ? (
                  <a href={href} className="font-medium text-navy-900 hover:text-navy-600" {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {value}
                  </a>
                ) : (
                  <p className="font-medium text-navy-900">{value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
        <a href={site.mapLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8">
          <Navigation className="size-4" aria-hidden /> {l.directions}
        </a>
      </Reveal>
      <div className="relative min-h-[360px] bg-sky-100">
        <iframe
          title="Fertiva IVF location map"
          src={site.mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0 grayscale-[30%]"
        />
      </div>
    </div>
  );
}
