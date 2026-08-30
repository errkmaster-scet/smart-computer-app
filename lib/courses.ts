export const courses = [
  {
    slug: "dca",
    name: "DCA",
    price: 2500,
    duration: "6 months",
    description: "Diploma in Computer Applications. Basic computer, MS Office, Internet aur typing.",
  },
  {
    slug: "pgdca",
    name: "PGDCA",
    price: 8000,
    duration: "12 months",
    description: "Post Graduate Diploma in Computer Applications. Advanced computer course.",
  },
  {
    slug: "digital-skills",
    name: "Digital Skills",
    price: 1500,
    duration: "3 months",
    description: "Internet, email, online form, digital payment aur basic computer skills.",
  },
];

export function getCourse(slug: string) {
  return courses.find((course) => course.slug === slug);
}