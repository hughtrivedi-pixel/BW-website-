import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CTABlock from "@/components/CTABlock";
import SectionHeader from "@/components/SectionHeader";
import heroImg from "@/assets/difference-hero.webp";
import classroomImg from "@/assets/prek-classroom.webp";
import Seo from "@/components/Seo";
import { imageSize } from "@/lib/image-sizes";
import { useI18n } from "@/lib/i18n";

// English text; the Spanish copy below must keep the same shape.
const en = {
  seoDescription: "Read reviews from Houston families about our infant, preschool, pre-K, school age and summer camp programs and the teachers who care for their children.",
  heroBadge: "⭐ Testimonials",
  heroTitle: "What Families",
  heroHighlight: "Are Saying",
  heroSubtitle: "Don't take our word for it — hear from the parents and families who trust Brentwood Children's Academy every single day.",
  ratingTitle: "5-Star Rated by Our Families",
  ratingText: "Hundreds of Houston families have trusted Brentwood Children's Academy with their most precious ones. Here are some of their stories.",
  gridLabel: "Parent reviews",
  gridTitle: "Real Stories From Real Families",
  gridSubtitle: "Every word below comes directly from families enrolled at Brentwood Children's Academy.",
  translatedNote: "",
  testimonials: [
    { name: "Maria G.", program: "Preschool Parent", stars: 5, text: "Brentwood has been an absolute blessing for our family. Our daughter has thrived in the Preschool program and comes home every day excited to tell us what she learned. The teachers genuinely love these kids, and it shows." },
    { name: "James & Lisa T.", program: "Infant Program Parents", stars: 5, text: "Leaving our newborn was terrifying — until we found Brentwood. The infant room teachers are so warm and attentive. The daily reports, the smiles at drop-off, the communication — everything gives us total peace of mind. We feel so lucky." },
    { name: "Sarah M.", program: "Pre-K Parent", stars: 5, text: "We've tried other daycares before, but nothing compares to Brentwood. The curriculum is excellent, the communication is outstanding, and the staff truly cares about every child. We are Brentwood for life!" },
    { name: "Carlos & Ana R.", program: "Toddler & Pre-K Parents", stars: 5, text: "As a bilingual family, it meant the world to us that Brentwood truly Se Habla Español. Our children feel at home, our teachers communicate with us easily, and both of our kids are flourishing. We couldn't be more grateful." },
    { name: "Jennifer K.", program: "School Age / Varsity Club", stars: 5, text: "The Varsity Club is incredible. My son actually looks forward to going after school — that says everything. The homework help is structured, the activities are engaging, and I never worry about where he is. Best decision we made." },
    { name: "David & Priya M.", program: "Summer Camp Parents", stars: 5, text: "Summer camp at Brentwood was the highlight of our daughter's summer. The themed weeks, field trips, and water play kept her so engaged. She made new friends and came home talking about her day every single night. Already signed up for next year!" },
    { name: "Tamara B.", program: "Preschool Parent", stars: 5, text: "I was hesitant about childcare in general, but Brentwood changed everything. The safety measures, the loving teachers, and the curriculum — all of it exceeded my expectations. My daughter is blossoming and I truly credit Brentwood for so much of that." },
    { name: "Marcus & Keisha W.", program: "Infant & Pre-K Parents", stars: 5, text: "We've had two children at Brentwood and both experiences have been exceptional. The consistency of the staff, the strong leadership from the owners, and the genuinely loving environment make this place unlike any other childcare center we've seen." },
    { name: "Elena V.", program: "Pre-Kindergarten Parent", stars: 5, text: "My son started Pre-K at Brentwood barely knowing his letters. By the end of the year he was reading simple books, writing his name, and counting confidently. His kindergarten teacher was amazed at how prepared he was. Thank you, Brentwood!" },
  ],
  photoAlt: "Children moving and playing together in a Brentwood classroom",
  storyTitle: "Your Family's Story Starts Here",
  storyText: "Join the Brentwood family and discover for yourself why parents across Houston trust us with their children's earliest, most important years.",
  tour: "Schedule a Tour",
  contact: "Contact Us",
};

const es: typeof en = {
  seoDescription: "Opiniones de familias de Houston sobre nuestros programas de bebés, preescolar, pre-kínder, edad escolar y campamento de verano, y sobre los maestros.",
  heroBadge: "⭐ Opiniones de padres",
  heroTitle: "Lo que dicen",
  heroHighlight: "las familias",
  heroSubtitle: "No lo decimos nosotros: lo dicen los padres y las familias que confían en Brentwood Children's Academy todos los días.",
  ratingTitle: "Nuestras familias nos dan 5 estrellas",
  ratingText: "Cientos de familias de Houston han confiado a sus pequeños a Brentwood Children's Academy. Aquí le compartimos algunas de sus historias.",
  gridLabel: "Opiniones de padres",
  gridTitle: "Historias reales de familias reales",
  gridSubtitle: "Estas opiniones vienen directamente de familias inscritas en Brentwood Children's Academy.",
  translatedNote: "Traducido del inglés",
  testimonials: [
    { name: "Maria G.", program: "Familia de preescolar", stars: 5, text: "Brentwood ha sido una verdadera bendición para nuestra familia. Nuestra hija ha crecido muchísimo en el programa de preescolar y llega a casa todos los días emocionada por contarnos lo que aprendió. Los maestros de verdad quieren a estos niños, y se nota." },
    { name: "James & Lisa T.", program: "Familia del programa de bebés", stars: 5, text: "Dejar a nuestro recién nacido nos daba muchísimo miedo, hasta que encontramos Brentwood. Los maestros del salón de bebés son muy cariñosos y atentos. Los reportes diarios, las sonrisas en la entrada, la comunicación… todo nos da una tranquilidad total. Nos sentimos muy afortunados." },
    { name: "Sarah M.", program: "Familia de pre-kínder", stars: 5, text: "Ya habíamos probado otras guarderías, pero ninguna se compara con Brentwood. El currículo es excelente, la comunicación es de primera y el personal de verdad se preocupa por cada niño. ¡Somos Brentwood de por vida!" },
    { name: "Carlos & Ana R.", program: "Familia de niños pequeños y pre-kínder", stars: 5, text: "Como familia bilingüe, significó muchísimo para nosotros que en Brentwood de verdad se hable español. Nuestros hijos se sienten como en casa, nos comunicamos con los maestros sin ningún problema y a nuestros dos hijos les va de maravilla. No podríamos estar más agradecidos." },
    { name: "Jennifer K.", program: "Edad escolar / Varsity Club", stars: 5, text: "El Varsity Club es increíble. Mi hijo de verdad tiene ganas de ir después de la escuela, y eso lo dice todo. La ayuda con la tarea está bien organizada, las actividades son entretenidas y nunca me preocupo por dónde está. La mejor decisión que tomamos." },
    { name: "David & Priya M.", program: "Familia del campamento de verano", stars: 5, text: "El campamento de verano en Brentwood fue lo mejor del verano de nuestra hija. Las semanas temáticas, las excursiones y los juegos con agua la mantuvieron muy entretenida. Hizo nuevos amigos y todas las noches nos platicaba de su día. ¡Ya la inscribimos para el próximo año!" },
    { name: "Tamara B.", program: "Familia de preescolar", stars: 5, text: "Al principio tenía mis dudas sobre el cuidado infantil, pero Brentwood lo cambió todo. Las medidas de seguridad, los maestros tan cariñosos y el currículo superaron mis expectativas. Mi hija está floreciendo y de verdad le debo mucho de eso a Brentwood." },
    { name: "Marcus & Keisha W.", program: "Familia de bebés y pre-kínder", stars: 5, text: "Hemos tenido dos hijos en Brentwood y las dos experiencias han sido excepcionales. La estabilidad del personal, el buen liderazgo de los dueños y el ambiente lleno de cariño hacen que este lugar sea diferente a cualquier otra guardería que hayamos visto." },
    { name: "Elena V.", program: "Familia de pre-kínder", stars: 5, text: "Mi hijo empezó pre-kínder en Brentwood casi sin conocer las letras. Al terminar el año ya leía libros sencillos, escribía su nombre y contaba con seguridad. En el kínder se sorprendieron de lo preparado que llegó. ¡Gracias, Brentwood!" },
  ],
  photoAlt: "Niños moviéndose y jugando juntos en un salón de Brentwood",
  storyTitle: "La historia de su familia empieza aquí",
  storyText: "Únase a la familia Brentwood y compruebe en persona por qué tantos padres de Houston nos confían los primeros y más importantes años de sus hijos.",
  tour: "Programe una visita",
  contact: "Contáctenos",
};

const Testimonials = () => {
  const { isEs, lp, pagePath } = useI18n();
  const t = isEs ? es : en;
  return (
    <div className="min-h-screen bg-background">
      <Seo title={"Parent Reviews of Our Houston Academy | Brentwood Children's Academy"} description={t.seoDescription} path={pagePath("/testimonials")} />
      <Navbar />
      <main>
        <PageHero badge={t.heroBadge} title={t.heroTitle} highlight={t.heroHighlight} subtitle={t.heroSubtitle} image={heroImg} />

        {/* Overall rating */}
        <section className="py-16 bg-green-light">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <div className="text-5xl mb-3">⭐⭐⭐⭐⭐</div>
              <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-3">{t.ratingTitle}</h2>
              <p className="text-muted-foreground font-body text-lg leading-relaxed">
                {t.ratingText}
              </p>
            </div>
          </div>
        </section>

        {/* Testimonial grid */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <SectionHeader label={t.gridLabel} title={t.gridTitle} subtitle={t.gridSubtitle} />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {t.testimonials.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 3) * 0.1 }}
                  className="bg-card rounded-2xl p-8 border border-border hover:shadow-lg transition-shadow"
                >
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: item.stars }).map((_, j) => (
                      <span key={j} className="text-accent text-lg">⭐</span>
                    ))}
                  </div>
                  <p className="text-foreground font-body leading-relaxed mb-5 italic">"{item.text}"</p>
                  <div>
                    <p className="text-primary font-body font-bold text-sm">— {item.name}</p>
                    <p className="text-muted-foreground font-body text-xs mt-0.5">{item.program}</p>
                    {t.translatedNote && (
                      <p className="text-muted-foreground font-body text-xs italic mt-0.5">{t.translatedNote}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Photo + CTA */}
        <section className="py-16 bg-green-light">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="rounded-2xl overflow-hidden h-64 mb-10">
                <img src={classroomImg} {...imageSize(classroomImg)} alt={t.photoAlt} className="w-full h-full object-cover" />
              </div>
              <div className="text-center">
                <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-4">
                  {t.storyTitle}
                </h2>
                <p className="text-muted-foreground font-body text-lg leading-relaxed max-w-2xl mx-auto mb-8">
                  {t.storyText}
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link to={lp("/schedule-tour/")} className="bg-secondary text-secondary-foreground px-8 py-4 rounded-full text-base font-bold font-body hover:opacity-90 transition-all shadow-lg">
                    {t.tour}
                  </Link>
                  <Link to={lp("/contact/")} className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-base font-bold font-body hover:opacity-90 transition-all shadow-md">
                    {t.contact}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CTABlock />
      </main>
      <Footer />
    </div>
  );
};

export default Testimonials;
