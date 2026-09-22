import Image from "next/image";
import { FaGithub, FaLinkedin, FaTelegram, FaInstagram } from "react-icons/fa";
import { HiMail, HiOutlineExternalLink } from "react-icons/hi";
import { ThemeSwitcher } from "./ThemeSwitcher";

const skills = [
  { name: "React", image: "/images/skills/react.webp" },
  { name: "Vue", image: "/images/skills/vue.webp" },
  { name: "Nuxtjs", image: "/images/skills/nuxtjs.webp" },
  { name: "Tailwind", image: "/images/skills/tailwind.webp" },
  { name: "Laravel", image: "/images/skills/laravel.webp" },
  { name: "Livewire", image: "/images/skills/livewire.webp" },
  { name: "MySQL", image: "/images/skills/mysql.webp" },
  { name: "Next", image: "/images/skills/Next.js.webp" },
];

const projects = [
  {
    id: 1,
    title: "وب سایت سفارش پکیج ژنتیکی",
    description: "سیستم مدیریت و سفارش پکیج های مختلف ژنتیکی.",
    image: "/images/projects/mirrogene.webp",
    link: "https://panel.mirrogene.com",
  },
  {
    id: 2,
    title: "فیفا کارت",
    description: "سیستم خرید و ترید کارت های بازی فیفا.",
    image: "/images/projects/fifacard.webp",
    link: "https://fifacards.ir/",
  },
  {
    id: 3,
    title: "وب سایت MSI",
    description: "سیستم کوپن امتیاز و خرید و سفارش محصولات MSI.",
    image: "/images/projects/msi-project.webp",
    link: "https://club.msifarsi.com/",
  },
  {
    id: 4,
    title: "ویسینگ مپ",
    description: "سیستم آپلود فایل صوتی برای مکان های گردشگری مختلف.",
    image: "/images/projects/voicingmap.webp",
    link: "https://voicingmap.com/en/app",
  },
  {
    id: 5,
    title: "کراش کوین",
    description: "وب سایت پرداخت با نوع جدید و امن",
    image: "/images/projects/crash-coin.webp",
    link: "https://crash-coin.cash/",
  },
  {
    id: 6,
    title: "جاوید مال",
    description: "وب سایت فروشگاهی خرید لوازم آرایشی",
    image: "/images/projects/javidmal.webp",
    link: "https://javidmal.com/",
  },
  {
    id: 7,
    title: "ملکینو",
    description: "وب سایت املاکی ثبت و معامله ملک",
    image: "/images/projects/melkinoo.webp",
    link: "https://melkinoo.ir/",
  },
  {
    id: 8,
    title: "زر روز",
    description: "وب سایت خرید/فروش طلا و نقره انلاین",
    image: "/images/projects/zarrooz.webp",
    link: "https://zarrooz.ir/",
  },
];

const socialLinks = [
  { icon: FaGithub, text: "گیتهاب", link: "https://github.com/amir13861010", brand: "github" },
  { icon: FaLinkedin, text: "لینکدین", link: "https://www.linkedin.com/in/amir-rezazadeh-934660241", brand: "linkedin" },
  { icon: HiMail, text: "ایمیل", link: "mailto:4amir.amro@gmail.com", brand: "email" },
  { icon: FaTelegram, text: "تلگرام", link: "https://t.me/am101012", brand: "telegram" },
  { icon: FaInstagram, text: "اینستاگرام", link: "https://instagram.com/amir_.webdev", brand: "instagram" },
];

export default function ResumePage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-[100dvh] page-bg flex flex-col items-center px-3 py-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-6 md:p-10 relative overflow-x-clip"
    >
      <ThemeSwitcher />

      <div className="page-decor" aria-hidden="true">
        <div className="orb orb-1 orb-mobile" />
        <div className="orb orb-2 orb-mobile" />
        <div className="orb orb-3 orb-mobile orb-mobile-center" />
        <div className="stars-bg absolute inset-0" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="w-full max-w-6xl liquid-glass-strong rounded-2xl sm:rounded-3xl md:rounded-[2rem] p-4 sm:p-8 md:p-10 mt-12 sm:mt-0 relative z-10 page-enter">
        <header className="flex flex-col sm:flex-row items-center gap-5 sm:gap-8">
          <div className="avatar-ring shrink-0 reveal-scale">
            <Image
              src="/images/84017.webp"
              alt="امیر محمد رضازاده — توسعه‌دهنده فول‌استک"
              width={144}
              height={144}
              priority
              sizes="(max-width: 640px) 112px, (max-width: 768px) 128px, 144px"
              className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full object-cover border-2 border-white/20 shadow-2xl relative z-10"
            />
          </div>

          <div className="text-center sm:text-right w-full">
            <h1 className="text-[1.65rem] leading-tight xs:text-3xl sm:text-4xl md:text-5xl font-extrabold gradient-text text-balance reveal-up px-1 sm:px-0">
              امیر محمد رضازاده
            </h1>

            <span
              className="role-rotate theme-text-muted text-base sm:text-xl md:text-2xl mt-3 block font-light tracking-wide leading-relaxed"
              aria-live="polite"
            >
              <span>توسعه‌دهنده فول‌استک</span>
              <span>متخصص React و Laravel</span>
            </span>

            <div className="flex flex-col xs:flex-row flex-wrap justify-center sm:justify-start items-center xs:items-start gap-2 xs:gap-x-4 theme-text-subtle text-sm sm:text-base mt-3 reveal-up reveal-delay-2">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full status-dot animate-pulse" aria-hidden="true" />
                ارومیه، ایران
              </span>
              <span className="hidden xs:inline theme-text-faint" aria-hidden="true">
                |
              </span>
              <span>متولد: ۱۳۸۶/۰۸/۰۹</span>
            </div>
          </div>
        </header>

        <nav
          className="mt-6 sm:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-end gap-2.5 sm:gap-3"
          aria-label="شبکه‌های اجتماعی"
        >
          {socialLinks.map((link, index) => {
            const Icon = link.icon;
            return (
              <a
                key={link.brand}
                href={link.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`social-glass social-${link.brand} active:scale-[0.98] justify-center sm:justify-start ${
                  index === socialLinks.length - 1 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span>{link.text}</span>
              </a>
            );
          })}
        </nav>

        <section aria-labelledby="skills-heading">
          <h2 id="skills-heading" className="section-title mt-12">
            مهارت‌ها
          </h2>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 sm:gap-4 mt-6 sm:mt-8 list-none p-0 m-0">
            {skills.map((skill) => (
              <li key={skill.name} className="liquid-glass-card text-center p-3.5 sm:p-5 group">
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-3">
                  <div
                    className="absolute inset-0 rounded-xl skill-glow blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    aria-hidden="true"
                  />
                  <Image
                    src={skill.image}
                    alt={skill.name}
                    width={64}
                    height={64}
                    loading="lazy"
                    sizes="(max-width: 640px) 56px, 64px"
                    className="w-full h-full object-contain relative z-10 drop-shadow-lg"
                  />
                </div>
                <h3 className="text-sm sm:text-lg font-semibold theme-text-muted group-hover:text-[color:var(--foreground)] transition-colors">
                  {skill.name}
                </h3>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="projects-heading">
          <h2 id="projects-heading" className="section-title mt-12">
            نمونه کارها
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-6 sm:mt-8">
            {projects.map((project) => (
              <article key={project.id} className="liquid-glass-card overflow-hidden group">
                <div className="relative aspect-[2/1] w-full overflow-hidden bg-black/20">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={800}
                    height={400}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 project-image-overlay" aria-hidden="true" />
                  <div className="absolute bottom-3 right-4 left-4">
                    <h3 className="text-base sm:text-xl font-bold text-white drop-shadow-lg leading-snug line-clamp-2">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  <p className="theme-text-muted text-sm sm:text-base text-right leading-relaxed">
                    {project.description}
                  </p>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-btn flex items-center justify-center gap-2 min-h-[44px]"
                  >
                    <span>مشاهده پروژه</span>
                    <HiOutlineExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <footer
          className="mt-12 pt-6 border-t theme-text-faint text-center text-sm"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          ساخته شده با ❤️ توسط امیر محمد رضازاده
        </footer>
      </div>
    </main>
  );
}
