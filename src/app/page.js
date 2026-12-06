import Image from "next/image";
import { FaGithub, FaLinkedin, FaTelegram, FaInstagram } from "react-icons/fa";
import { HiMail, HiOutlineExternalLink } from "react-icons/hi";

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
    id: 9,
    title: "پروژه پازل",
    description: "وب‌سایت کسب‌وکار و رویدادها؛ معرفی خدمات، برنامه‌ها و تجربه‌های ویژه.",
    image: null,
    link: null,
  },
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
    <main id="main-content" className="folio-page" tabIndex={-1}>
      <div className="folio-wrap">
        <header className="folio-nav">
          <a className="folio-mark" href="#main-content" aria-label="ابتدای صفحه">AM<span>.</span></a>
          <nav aria-label="ناوبری اصلی"><a href="#projects">پروژه‌ها</a><a href="#skills">مهارت‌ها</a><a href="#contact">ارتباط</a></nav>
          <span className="folio-location"><i aria-hidden="true" /> ارومیه، ایران</span>
        </header>

        <section className="folio-hero" aria-labelledby="intro-title">
          <div className="folio-intro">
            <p className="folio-overline"><span>توسعه‌دهندهٔ فول‌استک</span><span>پورتفولیو / ۱۴۰۵</span></p>
            <h1 id="intro-title"><span className="folio-name-first">امیر محمد</span><span className="folio-name-last">رضازاده</span></h1>
            <p className="folio-lead">وب‌سایت‌هایی می‌سازم که کارشان را خوب انجام می‌دهند؛ سریع، سنجیده و با توجه به جزئیات.</p>
            <a className="folio-cta" href="#projects">پروژه‌های منتخب <span aria-hidden="true">↙</span></a>
          </div>
          <div className="folio-portrait">
            <div className="folio-portrait-frame"><Image src="/images/84017.webp" alt="امیر محمد رضازاده" width={440} height={520} priority sizes="(max-width: 700px) 76vw, 34vw" /></div>
            <span className="folio-portrait-note">URMIA<br />37° 33′ N</span>
            <span className="folio-portrait-index" aria-hidden="true">01</span>
          </div>
          <p className="folio-side-note">طراحی <span>·</span> توسعه <span>·</span> تجربهٔ کاربری</p>
        </section>

        <section className="folio-projects" id="projects" aria-labelledby="projects-title">
          <div className="folio-section-head"><div><p className="folio-overline">کارهای برگزیده <span>SELECTED WORK</span></p><h2 id="projects-title">پروژه‌ها<span> ({String(projects.length).padStart(2, "0")})</span></h2></div><p>از فروشگاه تا رویداد؛<br />هر پروژه برای یک نیاز واقعی.</p></div>
          <div className="folio-project-list">
            {projects.map((project, index) => (
              <article className={project.image ? "folio-project" : "folio-project folio-project-puzzle"} key={project.id}>
                <span className="folio-project-number">{String(index + 1).padStart(2, "0")}</span>
                <div className="folio-project-thumb">
                  {project.image ? <Image src={project.image} alt={project.title} width={520} height={280} loading="lazy" sizes="(max-width: 700px) 38vw, 230px" /> : <div className="folio-puzzle-art" aria-hidden="true"><span>پازل</span><small>BUSINESS&nbsp; / &nbsp;EVENTS</small><i>✳</i></div>}
                </div>
                <div className="folio-project-copy"><h3>{project.title}</h3><p>{project.description}</p></div>
                {project.link ? <a className="folio-project-link" href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`مشاهده ${project.title}`}><HiOutlineExternalLink aria-hidden="true" /></a> : <span className="folio-soon">به‌زودی</span>}
              </article>
            ))}
          </div>
        </section>

        <section className="folio-skills" id="skills" aria-labelledby="skills-title">
          <div className="folio-section-head"><div><p className="folio-overline">ابزارهایی که با آن‌ها می‌سازم</p><h2 id="skills-title">جعبه‌ابزار</h2></div><p>ترکیب ابزارها را<br />با مسئله انتخاب می‌کنم.</p></div>
          <ul>{skills.map((skill) => <li key={skill.name}><Image src={skill.image} alt="" width={28} height={28} loading="lazy" sizes="28px" /><span>{skill.name}</span></li>)}</ul>
        </section>

        <footer className="folio-footer" id="contact">
          <div><p className="folio-overline">پروژه‌ای در ذهن داری؟</p><h2>بیایید بسازیمش.</h2><a className="folio-email" href="mailto:4amir.amro@gmail.com">4amir.amro@gmail.com <span aria-hidden="true">↗</span></a></div>
          <div className="folio-socials" aria-label="شبکه‌های اجتماعی">{socialLinks.filter((link) => link.brand !== "email").map((link) => { const Icon = link.icon; return <a key={link.brand} href={link.link} target="_blank" rel="noopener noreferrer" aria-label={link.text}><Icon aria-hidden="true" /></a>; })}</div>
          <small>© ۱۴۰۵ · امیر محمد رضازاده</small>
        </footer>
      </div>
    </main>
  );
}
