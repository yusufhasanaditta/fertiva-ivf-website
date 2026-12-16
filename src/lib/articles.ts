const images: Record<string, string> = {
  "understanding-infertility": "couple-consultation",
  "ivf-vs-iui": "embryology",
  "male-infertility-is-common": "andrology",
  "egg-freezing-explained": "cryostorage",
  "preparing-first-visit": "consultation",
};

export const articleImage = (slug: string) => `/images/facility/${images[slug] ?? "reception"}.webp`;
