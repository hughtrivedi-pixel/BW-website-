import { motion } from "framer-motion";
import { Heart, Award, Users, BookOpen, Handshake, Clock, CheckCircle, Star, HandHeart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CTABlock from "@/components/CTABlock";
import SectionHeader from "@/components/SectionHeader";
import leadershipImg from "@/assets/leadership-trivedi.webp";
import staffImg from "@/assets/ccp-certification.webp";
import familiesImg from "@/assets/about-mission-basketball.webp";
import heroImg from "@/assets/difference-hero.webp";
import Seo from "@/components/Seo";
import { imageSize } from "@/lib/image-sizes";
import { useI18n } from "@/lib/i18n";

const valueIcons = [Heart, Award, Users, BookOpen, Handshake, Clock, HandHeart];

// English text; the Spanish copy below must keep the same shape.
const en = {
  seoDescription: "Meet the family behind Brentwood Children's Academy in Houston, TX: our mission, experienced leadership, certified teachers and our commitment to children.",
  heroBadge: "🏫 About Us",
  heroTitle: "Our Story &",
  heroHighlight: "Mission",
  heroSubtitle: "Nurturing young minds with love, laughter, and learning — and the privilege of being part of your family's story.",
  missionLabel: "Our Mission",
  missionTitle: "Why We Do What We Do",
  missionP1: "At Brentwood Children's Academy, our mission is to provide a safe, nurturing, and stimulating environment where every child can grow, learn, and thrive. We believe that the early years are the most formative of a child's life — and we are deeply honored to be trusted with that time.",
  missionP2: "Founded on the belief that every child deserves an exceptional start, we combine expert knowledge in early childhood education with a genuine, heartfelt love for children.",
  missionP3: "We don't just watch children — we invest in them. We celebrate their milestones, encourage their curiosity, and partner with parents to ensure every child reaches their fullest potential.",
  missionImgAlt: "Indoor basketball arcade game in Brentwood Children's Academy activity room",
  leadershipLabel: "Our leadership",
  leadershipTitle: "Meet the Owners",
  leadershipSubtitle: "Brentwood Children's Academy is proudly family-owned and operated by Hugh and Nidhi Trivedi — hands-on leaders who are invested in every child's journey.",
  ownersImgAlt: "Hugh and Nidhi Trivedi, Owners of Brentwood Children's Academy",
  ownersName: "Hugh & Nidhi Trivedi",
  ownersRole: "Owners, Brentwood Children's Academy",
  ownersP1: "Hugh (Himanshu) and Nidhi Trivedi bring a rare combination of educational passion and business excellence to Brentwood Children's Academy. With backgrounds spanning education, management, and operations, they built this academy with a singular vision: to create a place where children genuinely love to come every day.",
  ownersP2: "As hands-on owners, Hugh and Nidhi are regularly present at the Houston location, ensuring the values they built this academy on — safety, love, and excellence — are felt in every classroom, every day.                ",
  ownersTags: ["Education Degrees", "Hands-on Leadership", "Se Habla Español"],
  staffImgAlt: "NECPA Certified Childcare Professional (CCP) credential",
  teamTitle: "Our Management Team",
  teamRole: "Director & Teaching Staff",
  teamP1: "Our center director brings over 20 years of childcare leadership experience to Brentwood — overseeing curriculum implementation, staff development, family relations, and daily operations at our center.",
  teamP2: "Supported by a team of dedicated, background-checked educators — many of whom hold degrees in Early Childhood Education — our staff receives ongoing professional development and training to ensure Brentwood remains a leader in quality childcare.",
  teamPoints: [
    "20+ years childcare leadership experience",
    "Staff holds ECE degrees and certifications",
    "Low turnover — familiar faces your child loves",
    "All staff CPR & First Aid certified",
  ],
  valuesLabel: "What we stand for",
  valuesTitle: "Our Core Values",
  valuesSubtitle: "The principles that guide every decision, every interaction, and every moment at Brentwood Children's Academy.",
  values: [
    { title: "Love & Nurturing", description: "Every child is treated with patience, warmth, and genuine love as a cherished member of our extended family — because they are." },
    { title: "Excellence", description: "We hold ourselves to the highest standards in early childhood education, curriculum quality, and staff development. TRS Highest Rank is our floor, not our ceiling." },
    { title: "Community", description: "We build strong, lasting partnerships with families and actively support the Houston community we call home." },
    { title: "Growth", description: "We foster continuous learning — for children, for families, and for every member of our dedicated teaching team." },
    { title: "Integrity", description: "Transparency, honesty, and trust guide every interaction we have with families, staff, and partners. We say what we mean and mean what we say." },
    { title: "Consistency", description: "Reliable routines, familiar caregivers, and dependable schedules give children the stability they need — and parents the peace of mind they deserve." },
    { title: "Faith & Character", description: "We're guided by Christian values like kindness, gratitude, honesty and respect, gently woven into our day. Families of every background are warmly welcome." },
  ],
  trsTitle: "Texas Rising Star Highest Rank Rated",
  trsText: "Brentwood Children's Academy consistently holds a Texas Rising Star Highest Rank rating — the highest level achievable — and is a proud member of the invitation-only Center of Excellence (CoE). These distinctions reflect our unwavering commitment to curriculum quality, staff excellence, family engagement, and safe, supportive environments.",
  trsItems: [
    { label: "Staff Qualifications", desc: "All teachers meet or exceed TRS educational requirements" },
    { label: "Curriculum Quality", desc: "Frog Street research-based program aligned with TRS standards" },
    { label: "Family Engagement", desc: "Regular communication, events, and open-door policies" },
  ],
  communityLabel: "Community involvement",
  communityTitle: "Part of Your Community",
  communityP1: "We collaborate with local organizations, participate in community events, and welcome families from every background. Our Se Habla Español commitment ensures every bilingual family feels genuinely welcome, heard, and at home.",
  communityP2: "We also accept CCMS and Workforce Solutions subsidies because we believe financial constraints should never stand between a child and exceptional early education. Every child deserves Brentwood.",
  ctaTitle: "Join the Brentwood Family",
  ctaSubtitle: "Schedule a visit and see firsthand what makes our academy — and our community — so special.",
};

const es: typeof en = {
  seoDescription: "Conozca a la familia de Brentwood Children's Academy en Houston: nuestra misión, nuestra dirección, maestros certificados y compromiso con los niños.",
  heroBadge: "🏫 Nosotros",
  heroTitle: "Nuestra historia y",
  heroHighlight: "misión",
  heroSubtitle: "Cuidamos a los pequeños con cariño, alegría y aprendizaje, y para nosotros es un privilegio ser parte de la historia de su familia.",
  missionLabel: "Nuestra misión",
  missionTitle: "Por qué hacemos lo que hacemos",
  missionP1: "En Brentwood Children's Academy, nuestra misión es ofrecer un ambiente seguro, cariñoso y estimulante donde cada niño pueda crecer, aprender y desarrollarse plenamente. Creemos que los primeros años son los más importantes en la formación de un niño, y para nosotros es un gran honor que nos confíen ese tiempo.",
  missionP2: "Nacimos con la convicción de que todo niño merece un comienzo excepcional, y por eso unimos un amplio conocimiento en educación temprana con un amor sincero por los niños.",
  missionP3: "No solo cuidamos a los niños: invertimos en ellos. Celebramos sus logros, animamos su curiosidad y trabajamos junto con los padres para que cada niño alcance todo su potencial.",
  missionImgAlt: "Juego de básquetbol de arcade en el salón de actividades de Brentwood Children's Academy",
  leadershipLabel: "Quiénes nos dirigen",
  leadershipTitle: "Conozca a los dueños",
  leadershipSubtitle: "Brentwood Children's Academy es un negocio familiar del que nos sentimos muy orgullosos. Lo dirigen personalmente sus dueños, Hugh y Nidhi Trivedi, comprometidos con el desarrollo de cada niño.",
  ownersImgAlt: "Hugh y Nidhi Trivedi, dueños de Brentwood Children's Academy",
  ownersName: "Hugh y Nidhi Trivedi",
  ownersRole: "Dueños, Brentwood Children's Academy",
  ownersP1: "Hugh (Himanshu) y Nidhi Trivedi aportan a Brentwood Children's Academy una combinación poco común: pasión por la educación y excelencia en los negocios. Con experiencia en educación, administración y operaciones, fundaron esta academia con una sola meta: crear un lugar al que los niños de verdad quieran venir todos los días.",
  ownersP2: "Hugh y Nidhi participan en el día a día y están presentes con frecuencia en nuestra guardería de Houston, para que los valores con los que fundaron esta academia (seguridad, amor y excelencia) se vivan en cada salón, todos los días.",
  ownersTags: ["Títulos en educación", "Liderazgo cercano", "Hablamos español"],
  staffImgAlt: "Credencial de Profesional Certificado en Cuidado Infantil (CCP) de NECPA",
  teamTitle: "Nuestro equipo directivo",
  teamRole: "Directora y maestros",
  teamP1: "Nuestra directora tiene más de 20 años de experiencia al frente de programas de cuidado infantil y supervisa la aplicación del currículo, la capacitación del personal, la relación con las familias y las operaciones diarias de la guardería.",
  teamP2: "Cuenta con el apoyo de un equipo de maestros dedicados, con verificación de antecedentes, muchos de ellos con títulos en Educación de la Primera Infancia. Nuestro personal recibe capacitación continua para que Brentwood siga siendo líder en cuidado infantil de calidad.",
  teamPoints: [
    "Más de 20 años de experiencia dirigiendo centros de cuidado infantil",
    "Personal con títulos y certificaciones en educación temprana",
    "Poca rotación: caras conocidas que su hijo quiere",
    "Todo el personal certificado en RCP y primeros auxilios",
  ],
  valuesLabel: "Lo que nos define",
  valuesTitle: "Nuestros valores",
  valuesSubtitle: "Los principios que guían cada decisión, cada conversación y cada momento en Brentwood Children's Academy.",
  values: [
    { title: "Amor y cariño", description: "Tratamos a cada niño con paciencia, calidez y amor sincero, como un miembro querido de nuestra gran familia, porque lo es." },
    { title: "Excelencia", description: "Nos exigimos los más altos estándares en educación temprana, calidad del currículo y capacitación del personal. La calificación más alta de TRS es nuestro punto de partida, no nuestro límite." },
    { title: "Comunidad", description: "Creamos relaciones fuertes y duraderas con las familias y apoyamos activamente a la comunidad de Houston, que es nuestro hogar." },
    { title: "Crecimiento", description: "Impulsamos el aprendizaje continuo: para los niños, para las familias y para cada miembro de nuestro dedicado equipo de maestros." },
    { title: "Integridad", description: "La transparencia, la honestidad y la confianza guían nuestra relación con las familias, el personal y nuestros aliados. Cumplimos lo que decimos." },
    { title: "Constancia", description: "Rutinas confiables, maestros que los niños ya conocen y horarios estables les dan a los niños la estabilidad que necesitan, y a los padres la tranquilidad que merecen." },
    { title: "Fe y carácter", description: "Nos guían valores cristianos como la bondad, la gratitud, la honestidad y el respeto, que integramos con cariño en nuestro día. Las familias de todos los orígenes son bienvenidas." },
  ],
  trsTitle: "Con la calificación más alta de Texas Rising Star",
  trsText: "Brentwood Children's Academy mantiene la calificación más alta de Texas Rising Star, el nivel más alto que se puede alcanzar, y es, con orgullo, miembro de Center of Excellence (CoE), un grupo al que solo se entra por invitación. Estos reconocimientos reflejan nuestro firme compromiso con la calidad del currículo, la excelencia del personal, la participación de las familias y un ambiente seguro y de apoyo.",
  trsItems: [
    { label: "Preparación del personal", desc: "Todos los maestros cumplen o superan los requisitos educativos de TRS" },
    { label: "Calidad del currículo", desc: "Programa Frog Street basado en investigación y alineado con los estándares de TRS" },
    { label: "Participación de las familias", desc: "Comunicación constante, eventos y puertas abiertas para los padres" },
  ],
  communityLabel: "Participación en la comunidad",
  communityTitle: "Parte de su comunidad",
  communityP1: "Colaboramos con organizaciones locales, participamos en eventos de la comunidad y recibimos a familias de todos los orígenes. Aquí se habla español, y queremos que cada familia bilingüe se sienta bienvenida, escuchada y como en casa.",
  communityP2: "También aceptamos los subsidios de CCMS y Workforce Solutions, porque creemos que la situación económica nunca debe impedir que un niño reciba una educación temprana excepcional. Todo niño merece un lugar en Brentwood.",
  ctaTitle: "Únase a la familia Brentwood",
  ctaSubtitle: "Programe una visita y conozca en persona lo que hace tan especial a nuestra academia y a nuestra comunidad.",
};

const About = () => {
  const { isEs, pagePath } = useI18n();
  const t = isEs ? es : en;
  const values = t.values.map((v, i) => ({ ...v, icon: valueIcons[i] }));
  return (
    <div className="min-h-screen bg-background">
      <Seo title={"About Our Houston Childcare Center | Brentwood Children's Academy"} description={t.seoDescription} path={pagePath("/about")} />
      <Navbar />
      <main>
        <PageHero
          badge={t.heroBadge}
          title={t.heroTitle}
          highlight={t.heroHighlight}
          subtitle={t.heroSubtitle}
          image={heroImg}
        />

        {/* Mission */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <span className="text-primary font-body font-bold text-sm uppercase tracking-widest">{t.missionLabel}</span>
                  <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mt-3 mb-6">
                    {t.missionTitle}
                  </h2>
                  <p className="text-muted-foreground font-body text-lg leading-relaxed mb-5">
                    {t.missionP1}
                  </p>
                  <p className="text-muted-foreground font-body leading-relaxed mb-5">
                    {t.missionP2}
                  </p>
                  <p className="text-muted-foreground font-body leading-relaxed">
                    {t.missionP3}
                  </p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="rounded-2xl overflow-hidden h-80 md:h-96"
                >
                  <img src={familiesImg} {...imageSize(familiesImg)} alt={t.missionImgAlt} className="w-full h-full object-cover object-center" />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership - Real people */}
        <section className="py-20 md:py-28 bg-green-light">
          <div className="container mx-auto px-4">
            <SectionHeader
              label={t.leadershipLabel}
              title={t.leadershipTitle}
              subtitle={t.leadershipSubtitle}
            />

            <div className="max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid lg:grid-cols-2 gap-8 mb-8"
              >
                {/* Owners */}
                <div className="bg-card rounded-2xl overflow-hidden border border-border shadow-md lg:col-span-1">
                  <div className="h-64 overflow-hidden">
                    <img src={leadershipImg} {...imageSize(leadershipImg)} alt={t.ownersImgAlt} className="w-full h-full object-cover object-top" />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                        <Users className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-xl text-foreground">{t.ownersName}</h3>
                        <p className="text-primary font-body text-sm font-semibold">{t.ownersRole}</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground font-body leading-relaxed mb-4">
                      {t.ownersP1}
                    </p>
                    <p className="text-muted-foreground font-body leading-relaxed">
                      {t.ownersP2}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {t.ownersTags.map((tag) => (
                        <span key={tag} className="bg-primary/10 text-primary font-body text-xs font-semibold px-3 py-1 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Director */}
                <div className="bg-card rounded-2xl border border-border shadow-md overflow-hidden">
                  <div className="h-64 overflow-hidden bg-white flex items-center justify-center p-6">
                    <img src={staffImg} {...imageSize(staffImg)} alt={t.staffImgAlt} className="max-h-full max-w-full object-contain" />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full bg-secondary/10 text-secondary flex items-center justify-center">
                        <Award className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-xl text-foreground">{t.teamTitle}</h3>
                        <p className="text-secondary font-body text-sm font-semibold">{t.teamRole}</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground font-body leading-relaxed mb-4">
                      {t.teamP1}
                    </p>
                    <p className="text-muted-foreground font-body leading-relaxed">
                      {t.teamP2}
                    </p>
                    <div className="mt-5 space-y-2">
                      {t.teamPoints.map((item) => (
                        <div key={item} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <p className="text-foreground font-body text-sm">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <SectionHeader label={t.valuesLabel} title={t.valuesTitle} subtitle={t.valuesSubtitle} />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {values.map((value, i) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`bg-card rounded-2xl p-8 border border-border hover:shadow-lg transition-shadow text-center${
                    // Center a lone final card on the 2- and 3-column layouts (7 values)
                    i === values.length - 1
                      ? " sm:col-span-2 sm:justify-self-center sm:w-[calc(50%-0.75rem)] lg:col-span-1 lg:col-start-2 lg:w-full"
                      : ""
                  }`}
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-5">
                    <value.icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-foreground mb-2">{value.title}</h3>
                  <p className="text-muted-foreground font-body leading-relaxed text-sm">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* TRS Highlight */}
        <section className="py-20 md:py-28 bg-green-light">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl p-10 border border-border text-center"
              >
                <div className="w-16 h-16 rounded-full bg-accent/20 text-accent-foreground flex items-center justify-center mx-auto mb-5">
                  <Star className="w-8 h-8" />
                </div>
                <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-4">
                  {t.trsTitle}
                </h2>
                <p className="text-muted-foreground font-body text-lg leading-relaxed max-w-2xl mx-auto mb-6">
                  {t.trsText}
                </p>
                <div className="grid sm:grid-cols-3 gap-4 text-left">
                  {t.trsItems.map((item) => (
                    <div key={item.label} className="bg-muted/50 rounded-xl p-4">
                      <p className="font-body font-bold text-foreground text-sm mb-1">{item.label}</p>
                      <p className="font-body text-muted-foreground text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Community */}
        <section className="py-20 md:py-28 bg-cream-dark">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <SectionHeader label={t.communityLabel} title={t.communityTitle} />
              <p className="text-muted-foreground font-body text-lg leading-relaxed -mt-8 mb-6">
                {t.communityP1}
              </p>
              <p className="text-muted-foreground font-body text-lg leading-relaxed">
                {t.communityP2}
              </p>
            </div>
          </div>
        </section>

        <CTABlock title={t.ctaTitle} subtitle={t.ctaSubtitle} />
      </main>
      <Footer />
    </div>
  );
};

export default About;
