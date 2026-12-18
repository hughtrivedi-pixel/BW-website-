import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Bot,
  Cpu,
  Sparkles,
  MonitorOff,
  Baby,
  Wrench,
  Palette,
  Code2,
  PlayCircle,
  Brain,
  Calculator,
  Users,
  Cog,
  Microscope,
  Heart,
  Star,
  Phone,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import kiboBlocksImg from "@/assets/robotics-kibo-blocks.webp";
import handsBuildingImg from "@/assets/robotics-gearbot-table.webp";
import steamRoomImg from "@/assets/robotics-steam-room.webp";
import microscopeImg from "@/assets/robotics-microscope.webp";
import digitalLearningImg from "@/assets/robotics-welcome-steam.webp";
import creativeBuildImg from "@/assets/robotics-anatomy-station.webp";
import Seo from "@/components/Seo";
import { imageSize } from "@/lib/image-sizes";
import { useI18n } from "@/lib/i18n";

// Photos, icons and colors are the same in both languages; the text comes from `en` / `es` by position.
const galleryMeta = [kiboBlocksImg, handsBuildingImg, steamRoomImg, microscopeImg, digitalLearningImg, creativeBuildImg];

const heroBadgeMeta = [
  { icon: Bot, bg: "bg-primary", fg: "text-primary-foreground" },
  { icon: Cpu, bg: "bg-secondary", fg: "text-secondary-foreground" },
  { icon: Sparkles, bg: "bg-accent", fg: "text-accent-foreground" },
  { icon: MonitorOff, bg: "bg-coral", fg: "text-secondary-foreground" },
  { icon: Baby, bg: "bg-green-dark", fg: "text-primary-foreground" },
];

const kiboStepMeta = [
  { n: 1, icon: Wrench },
  { n: 2, icon: Palette },
  { n: 3, icon: Code2 },
  { n: 4, icon: PlayCircle },
];

const skillEmojis = ["🧠", "🔢", "🎨", "🤝", "⚙️", "🔬"];

const steamRoomMeta = [
  { emoji: "🔬", icon: Microscope },
  { emoji: "🫀", icon: Heart },
  { emoji: "🤖", icon: Bot },
];

// English text; the Spanish copy below must keep the same shape.
const en = {
  seoDescription: "Hands-on robotics and STEAM learning in Houston, TX. Children build, code and explore with KIBO robots, science stations and creative discovery projects.",
  heroBadge: "Weekly Robotics Classes · Ages 2 & Up",
  h1Before: "Robotics & ",
  h1After: " at Brentwood",
  heroText: "We believe every child — even our youngest learners — deserves the chance to think like an engineer, explore like a scientist, and create like an artist. Welcome to our Robotics & STEAM program.",
  heroBadges: ["KIBO Robotics", "Dedicated STEAM Room", "HATCH Digital Learning", "Screen-Free Coding", "Ages 2 & Up"],
  ageBanner: "🤖 Weekly Robotics & Coding Classes for Every Child, Ages 2 & Up — because it's never too early to start building, thinking, and creating.",
  galleryLabel: "See It For Yourself",
  galleryTitle: "Inside Our Robotics & STEAM Program",
  gallerySubtitle: "A peek at the tools, materials, and spaces that make STEAM come alive at Brentwood every day.",
  gallery: [
    { alt: "KIBO wooden robot and coding blocks", caption: "KIBO in action" },
    { alt: "STEAM exploration table with Gear-Bot kit, animal track specimens, magnifying glass, and wildlife cards", caption: "Discovery table" },
    { alt: "Brentwood dedicated STEAM room", caption: "Our STEAM room" },
    { alt: "Child exploring with a biological microscope", caption: "Real science tools" },
    { alt: "Colorful 'Welcome to STEAM' chalkboard mural with gears, robot, butterfly, and science doodles", caption: "Welcome to STEAM" },
    { alt: "Hands-on anatomy learning station with human torso model, science books, and dental kit", caption: "Hands-on science" },
  ],
  kiboLabel: "Our Star Program",
  kiboTitle: "KIBO Robotics — The Heart of Our STEAM Curriculum",
  kiboSubtitle: "KIBO is a hands-on, screen-free robotics kit for children ages 2 and up. Children code using physical wooden blocks — no tablets, no screens. Backed by 20+ years of early childhood research and used in 70+ countries. At Brentwood, it's a weekly part of every child's experience.",
  kiboSteps: [
    { title: "Build", desc: "Assemble and customize the robot from real, tactile pieces." },
    { title: "Decorate & Imagine", desc: "Turn KIBO into a character, animal, or anything they dream up." },
    { title: "Code with Wooden Blocks", desc: "Sequence wooden programming blocks — no screens or typing." },
    { title: "Test, Play & Improve", desc: "Run the program, debug, and try again — engineering in action." },
  ],
  skillsLabel: "What Children Gain",
  skillsTitle: "Skills That Last a Lifetime",
  skillsSubtitle: "Every KIBO session builds skills that reach far beyond robotics.",
  skills: [
    { title: "Critical Thinking", desc: "Make decisions, test ideas, and adjust when something doesn't work." },
    { title: "Computational Thinking", desc: "Sequencing, cause & effect, loops, and conditionals." },
    { title: "Creative Expression", desc: "KIBO becomes whatever a child can imagine." },
    { title: "Collaboration & Communication", desc: "Plan, build, and solve problems together." },
    { title: "Engineering Mindset", desc: "The build-test-improve cycle builds grit and perseverance." },
    { title: "Scientific Curiosity", desc: "Sparks questions about how things work in the world." },
  ],
  weeklyLabel: "Weekly Curriculum",
  weeklyTitle: "Weekly Robotics Classes for Ages 2 & Up",
  weeklyText: "At Brentwood, robotics is a core part of our weekly curriculum — every child gets dedicated robotics time each week.",
  ageGroups: [
    { age: "Ages 2–3", title: "Little Builders", desc: "Sensory play, simple sequences, and early logical thinking." },
    { age: "Ages 3–5", title: "Junior Coders", desc: "First programs, decorating robots, and exploring imagination through coding." },
    { age: "Ages 5–8", title: "Young Engineers", desc: "More complex programs, teamwork, and connections to literacy, math, and science." },
    { age: "Ages 8 & Up", title: "Advanced Innovators", desc: "Loops, conditionals, sensors, and independent design challenges." },
  ],
  weeklyButton: "Schedule a Tour to See It in Action",
  roomLabel: "Our Facility",
  roomTitle: "A Dedicated STEAM Room Built for Discovery",
  roomSubtitle: "Brentwood has a dedicated STEAM room designed to make science, technology, engineering, art, and math tangible for young learners every day.",
  steamRoom: [
    { title: "Biological Microscope", desc: "Children observe the microscopic world up close — science becomes real and visible." },
    { title: "Human Body Anatomy Diagrams", desc: "Detailed, age-appropriate diagrams of human body systems line the walls." },
    { title: "KIBO Robotics Station", desc: "A dedicated space for our weekly KIBO coding sessions." },
  ],
  hatchLabel: "Digital Learning",
  hatchTitle: "HATCH Early Learning — The Digital Complement",
  hatchSubtitle: "Alongside KIBO's screen-free approach, Brentwood uses HATCH Early Learning — a research-backed digital curriculum platform with personalized, game-based learning across math, literacy, and whole-child development. Together, KIBO and HATCH give every child a complete STEAM experience.",
  hatchProducts: [
    { title: "Ignite by Hatch™", desc: "A personalized, game-based learning app tuned to each child." },
    { title: "Hatch Insights™", desc: "Real-time progress data for teachers and families." },
    { title: "IgnitePanel™", desc: "Whole-class instruction with 1,600+ interactive activities." },
    { title: "IgniteTable™", desc: "A collaborative learning table designed for 2–4 children." },
  ],
  subjectsLabel: "Whole-Child Learning",
  subjectsTitle: "STEAM Connects to Everything We Teach",
  subjects: [
    "📖 Literacy & Storytelling",
    "🔢 Math & Geometry",
    "🔬 Life Science & Biology",
    "🌎 Geography & Social Studies",
    "🎨 Art & Creative Expression",
    "🎵 Music & Movement",
    "⚙️ Engineering Design",
    "💻 Computer Science Foundations",
    "🫀 Human Body & Health",
  ],
  ctaTitle: "Come See Our STEAM Room in Action",
  ctaText: "Schedule a tour and watch your child's eyes light up when they see KIBO, our STEAM room, and everything Brentwood has to offer.",
  tour: "Schedule a Tour",
  contact: "Contact Us",
};

const es: typeof en = {
  seoDescription: "Robótica y STEAM prácticos en Houston, TX. Los niños arman, programan y exploran con robots KIBO, estaciones de ciencia y proyectos creativos.",
  heroBadge: "Clases de robótica cada semana · Desde los 2 años",
  h1Before: "Robótica y ",
  h1After: " en Brentwood",
  heroText: "Creemos que todo niño, incluso los más pequeños, merece la oportunidad de pensar como ingeniero, explorar como científico y crear como artista. Bienvenidos a nuestro programa de Robótica y STEAM.",
  heroBadges: ["Robótica KIBO", "Salón exclusivo para STEAM", "Aprendizaje digital HATCH", "Programación sin pantallas", "Desde los 2 años"],
  ageBanner: "🤖 Clases de robótica y programación cada semana para todos los niños desde los 2 años, porque nunca es demasiado temprano para empezar a construir, pensar y crear.",
  galleryLabel: "Véalo en fotos",
  galleryTitle: "Así es nuestro programa de Robótica y STEAM",
  gallerySubtitle: "Un vistazo a las herramientas, los materiales y los espacios que dan vida al STEAM en Brentwood todos los días.",
  gallery: [
    { alt: "Robot de madera KIBO y bloques de programación", caption: "KIBO en acción" },
    { alt: "Mesa de exploración STEAM con un kit Gear-Bot, muestras de huellas de animales, una lupa y tarjetas de fauna", caption: "Mesa de descubrimiento" },
    { alt: "Salón exclusivo para STEAM en Brentwood", caption: "Nuestro salón de STEAM" },
    { alt: "Niño explorando con un microscopio biológico", caption: "Instrumentos científicos de verdad" },
    { alt: "Mural colorido en un pizarrón que dice 'Welcome to STEAM', con engranes, un robot, una mariposa y dibujos de ciencia", caption: "Bienvenidos a STEAM" },
    { alt: "Estación práctica de anatomía con un modelo del torso humano, libros de ciencia y un kit dental", caption: "Ciencia práctica" },
  ],
  kiboLabel: "Nuestro programa estrella",
  kiboTitle: "Robótica KIBO: el corazón de nuestro currículo STEAM",
  kiboSubtitle: "KIBO es un kit de robótica práctico y sin pantallas para niños desde los 2 años. Los niños programan con bloques de madera de verdad, sin tabletas ni pantallas. Está respaldado por más de 20 años de investigación en la primera infancia y se usa en más de 70 países. En Brentwood, forma parte de la rutina semanal de cada niño.",
  kiboSteps: [
    { title: "Construir", desc: "Arman y personalizan el robot con piezas reales que pueden tocar." },
    { title: "Decorar e imaginar", desc: "Convierten a KIBO en un personaje, un animal o lo que se les ocurra." },
    { title: "Programar con bloques de madera", desc: "Ordenan bloques de programación de madera, sin pantallas ni teclados." },
    { title: "Probar, jugar y mejorar", desc: "Echan a andar el programa, corrigen errores y lo vuelven a intentar: ingeniería en acción." },
  ],
  skillsLabel: "Lo que aprenden los niños",
  skillsTitle: "Habilidades para toda la vida",
  skillsSubtitle: "Cada sesión de KIBO desarrolla habilidades que van mucho más allá de la robótica.",
  skills: [
    { title: "Pensamiento crítico", desc: "Toman decisiones, prueban ideas y hacen cambios cuando algo no funciona." },
    { title: "Pensamiento computacional", desc: "Secuencias, causa y efecto, ciclos y condicionales." },
    { title: "Expresión creativa", desc: "KIBO se convierte en lo que el niño pueda imaginar." },
    { title: "Trabajo en equipo y comunicación", desc: "Planean, construyen y resuelven problemas juntos." },
    { title: "Mentalidad de ingeniero", desc: "El ciclo de construir, probar y mejorar desarrolla la constancia y la perseverancia." },
    { title: "Curiosidad científica", desc: "Despierta preguntas sobre cómo funcionan las cosas en el mundo." },
  ],
  weeklyLabel: "Currículo semanal",
  weeklyTitle: "Clases de robótica cada semana desde los 2 años",
  weeklyText: "En Brentwood, la robótica es una parte central de nuestro currículo: cada niño tiene un tiempo dedicado a la robótica cada semana.",
  ageGroups: [
    { age: "2 a 3 años", title: "Pequeños constructores", desc: "Juego sensorial, secuencias sencillas y primeros pasos del pensamiento lógico." },
    { age: "3 a 5 años", title: "Programadores principiantes", desc: "Primeros programas, decorar robots y usar la imaginación al programar." },
    { age: "5 a 8 años", title: "Jóvenes ingenieros", desc: "Programas más complejos, trabajo en equipo y conexiones con la lectura, las matemáticas y la ciencia." },
    { age: "8 años en adelante", title: "Innovadores avanzados", desc: "Ciclos, condicionales, sensores y retos de diseño que resuelven por su cuenta." },
  ],
  weeklyButton: "Programe una visita para verlo en acción",
  roomLabel: "Nuestras instalaciones",
  roomTitle: "Un salón de STEAM hecho para descubrir",
  roomSubtitle: "Brentwood tiene un salón exclusivo para STEAM, diseñado para que la ciencia, la tecnología, la ingeniería, el arte y las matemáticas sean algo que los pequeños puedan tocar y vivir todos los días.",
  steamRoom: [
    { title: "Microscopio biológico", desc: "Los niños observan de cerca el mundo microscópico: la ciencia se vuelve real y visible." },
    { title: "Láminas de anatomía del cuerpo humano", desc: "En las paredes hay láminas detalladas de los sistemas del cuerpo humano, adecuadas para su edad." },
    { title: "Estación de robótica KIBO", desc: "Un espacio especial para nuestras sesiones semanales de programación con KIBO." },
  ],
  hatchLabel: "Aprendizaje digital",
  hatchTitle: "HATCH Early Learning: el complemento digital",
  hatchSubtitle: "Además del enfoque sin pantallas de KIBO, Brentwood usa HATCH Early Learning, una plataforma digital de currículo basada en investigación, con aprendizaje personalizado a través de juegos en matemáticas, lectoescritura y el desarrollo integral del niño. Juntos, KIBO y HATCH le dan a cada niño una experiencia STEAM completa.",
  hatchProducts: [
    { title: "Ignite by Hatch™", desc: "Una aplicación de aprendizaje con juegos, que se adapta a cada niño." },
    { title: "Hatch Insights™", desc: "Datos del progreso en tiempo real para maestros y familias." },
    { title: "IgnitePanel™", desc: "Enseñanza para todo el grupo con más de 1,600 actividades interactivas." },
    { title: "IgniteTable™", desc: "Una mesa de aprendizaje en equipo para 2 a 4 niños." },
  ],
  subjectsLabel: "Aprendizaje integral",
  subjectsTitle: "El STEAM se conecta con todo lo que enseñamos",
  subjects: [
    "📖 Lectoescritura y cuentos",
    "🔢 Matemáticas y geometría",
    "🔬 Ciencias de la vida y biología",
    "🌎 Geografía y estudios sociales",
    "🎨 Arte y expresión creativa",
    "🎵 Música y movimiento",
    "⚙️ Diseño de ingeniería",
    "💻 Bases de la computación",
    "🫀 Cuerpo humano y salud",
  ],
  ctaTitle: "Venga a ver nuestro salón de STEAM en acción",
  ctaText: "Programe una visita y vea cómo se le iluminan los ojos a su hijo cuando conozca a KIBO, nuestro salón de STEAM y todo lo que Brentwood tiene para ofrecerle.",
  tour: "Programe una visita",
  contact: "Contáctenos",
};

const Robotics = () => {
  const { isEs, lp, pagePath } = useI18n();
  const t = isEs ? es : en;
  const galleryImages = t.gallery.map((g, i) => ({ ...g, src: galleryMeta[i] }));
  const heroBadges = t.heroBadges.map((label, i) => ({ ...heroBadgeMeta[i], label }));
  const kiboSteps = t.kiboSteps.map((step, i) => ({ ...step, ...kiboStepMeta[i] }));
  const skills = t.skills.map((skill, i) => ({ ...skill, emoji: skillEmojis[i] }));
  const ageGroups = t.ageGroups;
  const steamRoom = t.steamRoom.map((f, i) => ({ ...f, ...steamRoomMeta[i] }));
  const hatchProducts = t.hatchProducts;
  const subjects = t.subjects;
  return (
    <div className="min-h-screen bg-background">
      <Seo title={"Robotics & STEAM Classes in Houston, TX | Brentwood Children's Academy"} description={t.seoDescription} path={pagePath("/robotics-steam")} />
      <Navbar />
      <main>
        {/* 1. HERO */}
        <section className="relative overflow-hidden bg-gradient-to-br from-cream via-background to-sky pt-12 pb-24 md:pt-16 md:pb-32">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-accent/30 blur-3xl" />
            <div className="absolute top-1/4 -right-24 h-96 w-96 rounded-full bg-secondary/25 blur-3xl" />
            <div className="absolute bottom-10 left-1/4 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage: "radial-gradient(hsl(var(--foreground)) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex justify-center mb-8"
            >
              <span className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-body font-bold text-sm px-4 py-1.5 rounded-full shadow-md">
                <Star className="h-4 w-4 fill-current" />{` ${t.heroBadge}`}
              </span>
            </motion.div>

            <div className="max-w-4xl mx-auto text-center">
              <motion.h1
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight tracking-tight text-foreground"
              >
                {t.h1Before}<span className="text-secondary">STEAM</span>{t.h1After}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-6 text-base md:text-lg text-muted-foreground font-body max-w-2xl mx-auto"
              >
                {t.heroText}
              </motion.p>

              <div className="mt-10 flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
                {heroBadges.map((b, i) => (
                  <motion.div
                    key={b.label}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 + i * 0.08 }}
                    className={`flex items-center gap-2 ${b.bg} ${b.fg} rounded-2xl pl-2 pr-4 py-2 shadow-lg border-2 border-card/40`}
                  >
                    <span className="flex items-center justify-center h-9 w-9 rounded-xl bg-card/90 text-foreground shrink-0 shadow-inner">
                      <b.icon className="h-5 w-5" />
                    </span>
                    <span className="font-body font-bold text-xs sm:text-sm leading-tight">
                      {b.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. AGE BANNER */}
        <section className="bg-[image:var(--gradient-hero)] py-6">
          <div className="container mx-auto px-4 text-center">
            <p className="font-body font-bold text-primary-foreground text-base md:text-lg">
              {t.ageBanner}
            </p>
          </div>
        </section>

        {/* 3. GALLERY */}
        <section className="py-20 md:py-24 bg-cream">
          <div className="container mx-auto px-4">
            <SectionHeader
              label={t.galleryLabel}
              title={t.galleryTitle}
              subtitle={t.gallerySubtitle}
              labelColor="text-secondary"
            />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto auto-rows-[180px] md:auto-rows-[220px]">
              {galleryImages.map((img, i) => {
                const spans = [
                  "col-span-2 row-span-2",
                  "col-span-2 row-span-1",
                  "col-span-1 row-span-1",
                  "col-span-1 row-span-1",
                  "col-span-2 row-span-1",
                  "col-span-2 row-span-1",
                ];
                return (
                  <motion.figure
                    key={img.src}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className={`${spans[i]} relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all group border border-border`}
                  >
                    <img
                      src={img.src}
                      {...imageSize(img.src)}
                      alt={img.alt}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent text-card font-body font-semibold text-sm px-4 py-3">
                      {img.caption}
                    </figcaption>
                  </motion.figure>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. KIBO MAIN FEATURE */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <SectionHeader
              label={t.kiboLabel}
              title={t.kiboTitle}
              subtitle={t.kiboSubtitle}
              labelColor="text-secondary"
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {kiboSteps.map((s, i) => (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-card rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border border-border relative"
                >
                  <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-secondary text-secondary-foreground font-display font-bold text-xl flex items-center justify-center shadow-lg">
                    {s.n}
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4 mt-2">
                    <s.icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-foreground mb-2">{s.title}</h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. SKILLS GRID */}
        <section className="py-20 md:py-24 bg-muted/40">
          <div className="container mx-auto px-4">
            <SectionHeader
              label={t.skillsLabel}
              title={t.skillsTitle}
              subtitle={t.skillsSubtitle}
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {skills.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="bg-card rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border border-border"
                >
                  <div className="text-4xl mb-3">{s.emoji}</div>
                  <h3 className="font-display font-bold text-lg text-foreground mb-2">{s.title}</h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. WEEKLY CLASSES BY AGE */}
        <section className="py-20 md:py-28 bg-[image:var(--gradient-hero)] relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-accent animate-float" />
            <div className="absolute bottom-10 right-20 w-24 h-24 rounded-full bg-secondary animate-float" style={{ animationDelay: "1s" }} />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-14 max-w-3xl mx-auto">
              <span className="text-accent font-body font-bold text-sm uppercase tracking-widest">
                {t.weeklyLabel}
              </span>
              <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-primary-foreground mt-3">
                {t.weeklyTitle}
              </h2>
              <p className="text-primary-foreground/80 font-body text-lg mt-4">
                {t.weeklyText}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {ageGroups.map((g, i) => (
                <motion.div
                  key={g.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-card rounded-2xl p-6 shadow-lg hover:-translate-y-1 transition-all border border-border"
                >
                  <span className="inline-block bg-secondary text-secondary-foreground text-xs font-bold font-body px-3 py-1 rounded-full mb-3">
                    {g.age}
                  </span>
                  <h3 className="font-display font-bold text-xl text-foreground mb-2">{g.title}</h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">{g.desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="flex justify-center mt-12">
              <Link
                to={lp("/schedule-tour/")}
                className="bg-secondary text-secondary-foreground px-8 py-4 rounded-full text-base font-bold font-body hover:opacity-90 transition-all shadow-lg flex items-center gap-2"
              >
                <Phone className="w-5 h-5" />
                {t.weeklyButton}
              </Link>
            </div>
          </div>
        </section>

        {/* 6. STEAM ROOM */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <SectionHeader
              label={t.roomLabel}
              title={t.roomTitle}
              subtitle={t.roomSubtitle}
              labelColor="text-secondary"
            />

            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {steamRoom.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-card rounded-2xl p-8 shadow-md hover:shadow-xl transition-all border border-border text-center"
                >
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-accent/20 text-accent-foreground flex items-center justify-center mb-4 text-3xl">
                    {f.emoji}
                  </div>
                  <h3 className="font-display font-bold text-xl text-foreground mb-2">{f.title}</h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. HATCH */}
        <section className="py-20 md:py-28 bg-muted/40">
          <div className="container mx-auto px-4">
            <SectionHeader
              label={t.hatchLabel}
              title={t.hatchTitle}
              subtitle={t.hatchSubtitle}
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {hatchProducts.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-card rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border border-border"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-foreground mb-2">{p.title}</h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. CROSS-CURRICULAR */}
        <section className="py-20 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <SectionHeader
              label={t.subjectsLabel}
              title={t.subjectsTitle}
            />

            <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
              {subjects.map((s, i) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  className="bg-card border-2 border-border text-foreground font-body font-semibold text-sm px-5 py-2.5 rounded-full shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  {s}
                </motion.span>
              ))}
            </div>
          </div>
        </section>

        {/* 9. CTA (orange) */}
        <section className="py-20 md:py-28 relative overflow-hidden bg-secondary">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-card animate-float" />
            <div className="absolute bottom-10 right-20 w-24 h-24 rounded-full bg-accent animate-float" style={{ animationDelay: "1s" }} />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto"
            >
              <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-secondary-foreground mb-6">
                {t.ctaTitle}
              </h2>
              <p className="text-secondary-foreground/90 font-body text-lg mb-10 max-w-xl mx-auto">
                {t.ctaText}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to={lp("/schedule-tour/")}
                  className="bg-card text-foreground px-8 py-4 rounded-full text-base font-bold font-body hover:opacity-90 transition-all shadow-lg flex items-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  {t.tour}
                </Link>
                <Link
                  to={lp("/contact/")}
                  className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-base font-bold font-body hover:opacity-90 transition-all shadow-md"
                >
                  {t.contact}
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Robotics;
