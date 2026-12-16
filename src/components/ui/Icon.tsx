import {
  Baby, Calendar, Database, Dna, Fingerprint, FlaskConical, Heart, Lock, MessageCircleHeart,
  Microscope, Route, ScanLine, ShieldCheck, Snowflake, Stethoscope, Syringe, Thermometer,
  Users, Wind, Zap, type LucideProps,
} from "lucide-react";

const icons = {
  baby: Baby, calendar: Calendar, database: Database, dna: Dna, fingerprint: Fingerprint,
  flask: FlaskConical, heart: Heart, lock: Lock, message: MessageCircleHeart, microscope: Microscope,
  route: Route, scan: ScanLine, shield: ShieldCheck, snowflake: Snowflake, stethoscope: Stethoscope,
  syringe: Syringe, thermometer: Thermometer, users: Users, wind: Wind, zap: Zap,
};

export type IconName = keyof typeof icons;

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = icons[name as IconName] ?? Heart;
  return <Cmp aria-hidden="true" strokeWidth={1.75} {...props} />;
}
