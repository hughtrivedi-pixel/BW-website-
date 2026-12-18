// Program Detail Page
import { motion } from "framer-motion";
import { useParams, Navigate, Link } from "react-router-dom";
import { BookOpen, Shield, Star, Music, Palette, Leaf } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CTABlock from "@/components/CTABlock";
import PageFaqSection, { type PageFaq } from "@/components/PageFaqSection";
import SectionHeader from "@/components/SectionHeader";
import toddlerImg from "@/assets/programs-toddler.webp";
import preschoolImg from "@/assets/programs-preschool.webp";
import prekImg from "@/assets/programs-prek.webp";
import schoolAgeImg from "@/assets/school-age-program.webp";
import schoolAgePlayground from "@/assets/school-age-playground.webp";
import schoolAgeScience from "@/assets/school-age-science.webp";
import infantClassroom from "@/assets/infant-classroom.webp";
import preschoolClassroom from "@/assets/preschool-classroom.webp";
import prekClassroom from "@/assets/prek-classroom.webp";
import preschoolStudentImg from "@/assets/preschool-student.webp";
import preschoolLettersImg from "@/assets/preschool-letters.webp";
import prekSmallHandsImg from "@/assets/prek-small-hands.webp";
import musicImg from "@/assets/music-activities.webp";
import infantRoomImg from "@/assets/infant-room.webp";
import toddlerPlayImg from "@/assets/toddler-play.webp";
import Seo from "@/components/Seo";
import JsonLd from "@/components/JsonLd";
import { imageSize } from "@/lib/image-sizes";
import { useI18n } from "@/lib/i18n";

const serviceSchemaBySlug: Record<string, object> = {
  "infant-toddler": {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Infant & Toddler Care",
    description: "Nurturing infant and toddler care in Houston, TX for children 6 weeks to 2 years, with low ratios, sensory exploration, and daily parent reports.",
    provider: { "@type": "ChildCare", name: "Brentwood Children's Academy", telephone: "+1-713-466-9407", address: { "@type": "PostalAddress", streetAddress: "7210 N. Eldridge Pkwy", addressLocality: "Houston", addressRegion: "TX", postalCode: "77041", addressCountry: "US" } },
    areaServed: ["Houston", "Copperfield", "Jersey Village", "Energy Corridor", "Bear Creek", "Cypress"],
    serviceType: "Childcare",
    audience: { "@type": "PeopleAudience", suggestedMinAge: 0, suggestedMaxAge: 2 },
  },
  "preschool": {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Preschool Program",
    description: "Play-based Frog Street preschool curriculum in Houston, TX for ages 3–4, building early literacy, math, and social-emotional skills.",
    provider: { "@type": "ChildCare", name: "Brentwood Children's Academy", telephone: "+1-713-466-9407", address: { "@type": "PostalAddress", streetAddress: "7210 N. Eldridge Pkwy", addressLocality: "Houston", addressRegion: "TX", postalCode: "77041", addressCountry: "US" } },
    areaServed: ["Houston", "Copperfield", "Jersey Village", "Energy Corridor", "Bear Creek", "Cypress"],
    serviceType: "Preschool",
    audience: { "@type": "PeopleAudience", suggestedMinAge: 3, suggestedMaxAge: 4 },
  },
  "pre-kindergarten": {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Pre-Kindergarten Program",
    description: "Kindergarten-readiness pre-K program in Houston, TX for ages 4–5, building reading, writing, math, and critical thinking foundations.",
    provider: { "@type": "ChildCare", name: "Brentwood Children's Academy", telephone: "+1-713-466-9407", address: { "@type": "PostalAddress", streetAddress: "7210 N. Eldridge Pkwy", addressLocality: "Houston", addressRegion: "TX", postalCode: "77041", addressCountry: "US" } },
    areaServed: ["Houston", "Copperfield", "Jersey Village", "Energy Corridor", "Bear Creek", "Cypress"],
    serviceType: "Pre-Kindergarten",
    audience: { "@type": "PeopleAudience", suggestedMinAge: 4, suggestedMaxAge: 5 },
  },
  "school-age": {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "School Age / Varsity Club",
    description: "Before and after-school care in Houston, TX for ages 5–12 with homework help, STEAM enrichment, sports, and leadership development.",
    provider: { "@type": "ChildCare", name: "Brentwood Children's Academy", telephone: "+1-713-466-9407", address: { "@type": "PostalAddress", streetAddress: "7210 N. Eldridge Pkwy", addressLocality: "Houston", addressRegion: "TX", postalCode: "77041", addressCountry: "US" } },
    areaServed: ["Houston", "Copperfield", "Jersey Village", "Energy Corridor", "Bear Creek", "Cypress"],
    serviceType: "Before and After School Care",
    audience: { "@type": "PeopleAudience", suggestedMinAge: 5, suggestedMaxAge: 12 },
  },
};
// Summer camp has its own page: src/pages/SummerCamp.tsx

const programData: Record<string, {
  title: string;
  ages: string;
  badge: string;
  image: string;
  galleryImages: { src: string; alt: string; position?: string }[];
  overview: string;
  overviewExtra: string;
  curriculum: string[];
  enrichment: { icon: React.ElementType; title: string; description: string }[];
  safety: string[];
  schools?: string[];
  faqs?: PageFaq[];
  overviewHeading?: string;
}> = {
  "infant-toddler": {
    title: "Infant & Toddler Program",
    overviewHeading: "Infant & Toddler Care in NW Houston",
    ages: "6 weeks – 2 years",
    badge: "Ages 6 weeks – 2 years",
    image: toddlerImg,
    galleryImages: [
      { src: infantClassroom, alt: "Infants playing with colorful toys in the classroom", position: "object-bottom" },
      { src: infantRoomImg, alt: "Safe, clean infant sleep room with cozy cribs", position: "object-center" },
      { src: toddlerPlayImg, alt: "Toddlers playing with blocks and stacking rings", position: "object-center" },
    ],
    overview: "Our Infant & Toddler program provides a warm, secure foundation for your child's earliest and most formative years. With teacher-to-child ratios that exceed Texas state requirements, gentle daily routines, and sensory-rich learning environments, we ensure every baby and toddler feels safe, deeply loved, and naturally curious.",
    overviewExtra: "Our experienced, CPR-certified caregivers focus on building trust through consistency — the same warm faces every day. We communicate with parents daily through reports on feeding, sleeping, diapering, and developmental milestones so you're always connected to your child's day.",
    curriculum: [
      "Sensory exploration stations with age-appropriate, safe materials",
      "Language development through songs, stories, narration, and conversation",
      "Fine and gross motor skill activities tailored to developmental stage",
      "Social-emotional development through guided peer interactions",
      "Early cognitive development with cause-and-effect toys",
      "Tummy time and movement activities for physical growth",
      "Introduction to colors, shapes, and early concepts through play",
      "Music and rhythm activities to support auditory development",
    ],
    enrichment: [
      { icon: Music, title: "Music & Movement", description: "Daily singing, rhythm instruments, and dance to support auditory and motor development." },
      { icon: Palette, title: "Sensory Art", description: "Safe, age-appropriate art experiences with soft textures, bright colors, and shapes." },
      { icon: Leaf, title: "Nature Discovery", description: "Outdoor sensory gardens and supervised nature walks to connect with the world around them." },
    ],
    safety: [
      "Teacher-to-child ratios that exceed Texas state requirements for infants",
      "Dedicated infant rooms with cribs meeting CPSC safety standards",
      "24/7 4K security camera monitoring throughout all areas",
      "Secure keypad entry — only authorized family members may enter",
      "All caregivers CPR, First Aid, and infant-safe sleep certified",
      "Rigorous sanitization protocols followed throughout every day",
      "Daily written reports on feeding, sleeping, and diapering shared with parents",
      "On-site director available at all times during operating hours",
    ],
  },
  "preschool": {
    title: "Preschool Program",
    ages: "3 – 4 years",
    badge: "Ages 3 – 4 years",
    image: preschoolImg,
    galleryImages: [
      { src: preschoolClassroom, alt: "Preschoolers building with colorful letter blocks at their table" },
      { src: preschoolStudentImg, alt: "Smiling preschool student in classroom" },
      { src: preschoolLettersImg, alt: "Preschool children playing with colorful alphabet letter blocks" },
    ],
    overview: "Our Preschool program ignites a lifelong love of learning through a creative, play-based curriculum built on the research-backed Frog Street framework. Children develop critical literacy, math, and social-emotional skills through hands-on activities, collaborative projects, and imaginative play.",
    overviewExtra: "Our teachers create an encouraging, language-rich environment where curiosity is celebrated and every child is supported in their unique learning journey. We believe the best learning happens when children feel safe, valued, and genuinely excited about what they're exploring.",
    curriculum: [
      "Pre-reading skills: letter recognition, phonics, and vocabulary building (Frog Street curriculum)",
      "Early math concepts: counting, sorting, patterns, and basic shapes",
      "Science exploration through experiments, gardening, and nature observation",
      "Social studies and developing community awareness",
      "Creative expression through art, music, movement, and dramatic play",
      "Physical development through structured and imaginative free play",
      "STEAM exposure through building challenges and simple experiments",
      "Social-emotional learning: sharing, turn-taking, and conflict resolution",
    ],
    enrichment: [
      { icon: Music, title: "Music & Performing Arts", description: "Weekly music classes with singing, instruments, and movement tied to learning themes." },
      { icon: Palette, title: "Creative Arts", description: "Daily art projects exploring painting, sculpture, collage, and mixed media expression." },
      { icon: Star, title: "STEAM Discovery", description: "Hands-on experiments and building challenges that introduce early STEAM concepts through play." },
    ],
    safety: [
      "State-compliant classrooms with experienced, background-checked teachers",
      "4K security cameras throughout all indoor and outdoor facility areas",
      "Secure check-in/check-out procedures with photo ID verification",
      "Regular fire drills and comprehensive emergency preparedness planning",
      "Allergy-aware environment with individualized health care plans",
      "Daily health screenings with temperature checks at arrival",
      "All staff CPR and First Aid certified",
      "Anti-bullying curriculum and positive behavior support system",
    ],
  },
  "pre-kindergarten": {
    title: "Pre-Kindergarten Program",
    ages: "4 – 5 years",
    badge: "Ages 4 – 5 years",
    image: prekImg,
    galleryImages: [
      { src: prekClassroom, alt: "Pre-K children at desks working on writing activities", position: "object-bottom" },
      { src: prekSmallHandsImg, alt: "Pre-K children in front of a 'Small Hands Change the World' classroom wall", position: "object-bottom" },
      { src: musicImg, alt: "Pre-K student smiling while holding a colorful 1-9 numbers puzzle" },
    ],
    overview: "Our Pre-K program is designed to give children the confidence, skills, and enthusiasm they need to thrive in kindergarten and beyond. Through a comprehensive, research-based curriculum, children develop strong academic foundations in reading, writing, and math alongside the social-emotional skills needed in a school setting.",
    overviewExtra: "We focus on fostering independence, critical thinking, and a genuine love of learning. Parents regularly tell us that their children enter kindergarten not just prepared — but excited and confident. Our teachers build warm relationships with every family and provide regular progress updates so you're always informed of your child's growth.",
    curriculum: [
      "Reading readiness: sight words, phonemic awareness, and early reading (Frog Street Pre-K)",
      "Writing practice: letter formation, name writing, and beginning journaling",
      "Math foundations: number sense, addition concepts, patterns, and measurement",
      "Science investigations and introduction to the scientific method",
      "Social-emotional learning and constructive conflict resolution",
      "Technology integration with age-appropriate tools and programs",
      "Social studies: community helpers, maps, and cultural awareness",
      "Performing arts: drama, presentations, and speaking confidence",
    ],
    enrichment: [
      { icon: BookOpen, title: "Reading Club", description: "Small-group guided reading sessions to build vocabulary, comprehension, and reading confidence." },
      { icon: Star, title: "STEAM Lab", description: "Weekly STEAM challenges including engineering, basic coding concepts, and hands-on science." },
      { icon: Music, title: "Performing Arts", description: "Drama, music, and public speaking activities to build confidence, creativity, and communication skills." },
    ],
    safety: [
      "Experienced, certified Pre-K teachers with ongoing professional development",
      "Comprehensive emergency action plans and regular lockdown drills",
      "Secured facility with visitor management and sign-in system",
      "Daily health screenings and temperature checks at arrival",
      "Anti-bullying curriculum and consistent positive behavior framework",
      "Daily parent communication via notes, apps, or direct conversation",
      "All staff CPR and First Aid certified",
      "Secure entry — no child released without authorized guardian verification",
    ],
  },
  "school-age": {
    title: "School Age / Varsity Club",
    ages: "5 – 12 years",
    badge: "Ages 5 – 12 years",
    image: schoolAgeImg,
    galleryImages: [
      { src: schoolAgeImg, alt: "School age children doing STEAM activities" },
      { src: schoolAgePlayground, alt: "Large outdoor playground with slides and climbing wall", position: "object-bottom" },
      { src: schoolAgeScience, alt: "School age children exploring with science viewers in the classroom", position: "object-center" },
    ],
    overview: "Our School Age program — known as the Varsity Club — provides a safe, engaging, and enriching environment for children before and after school. We bridge the school day with meaningful homework help, exciting enrichment, and plenty of time for socialization, play, and physical activity.",
    overviewExtra: "We work collaboratively with local schools to ensure smooth transitions for children. Our caring staff create a supportive environment where kids feel at home while developing leadership skills, creativity, and teamwork. Parents love knowing their school-age children are safe, productive, and thriving while in our care.",
    curriculum: [
      "Dedicated homework help time with teacher support and quiet environment",
      "Reading and literacy enrichment to reinforce school-day learning",
      "STEAM projects and hands-on engineering and science challenges",
      "Leadership development and teamwork activities",
      "Community service and social responsibility projects",
      "Financial literacy basics and life skills introduction",
      "Creative writing, storytelling, and public speaking",
      "Health and nutrition awareness programs",
    ],
    enrichment: [
      { icon: Star, title: "STEAM Challenges", description: "Weekly engineering and science challenges that promote critical thinking and problem-solving." },
      { icon: Palette, title: "Creative Arts", description: "Art projects, crafts, photography, and creative expression for all interests and skill levels." },
      { icon: Leaf, title: "Outdoor Adventures", description: "Organized sports, nature exploration, fitness activities, and team-building games." },
    ],
    safety: [
      "Coordinated pick-up and drop-off scheduling with partner local schools",
      "Background-checked staff with youth development training",
      "Secure facility with monitored entry points and visitor logs",
      "Age-appropriate supervision ratios at all times",
      "Emergency contact protocols and real-time parent communication",
      "Anti-bullying policies and positive behavior support framework",
      "All staff CPR and First Aid certified",
      "No child released without verified authorized guardian pick-up",
    ],
    schools: [
      "Hairgrove Elementary",
      "Lee Elementary",
      "Owens Elementary",
      "Copeland Elementary",
      "Metcalf Elementary",
      "Horne Elementary",
      "Harmony School of Achievement (Keith Harrow)",
    ],
    faqs: [
      { question: "Which schools do you pick up from?", answer: "We pick up from Hairgrove, Lee, Owens, Copeland, Metcalf and Horne Elementary (Cy-Fair ISD) and Harmony School of Achievement (Keith Harrow). Don't see your school? Call us at 713-466-9407. We may still be able to help." },
      { question: "Do you help with homework?", answer: "Yes. Children have time set aside for homework, with help from our staff." },
      { question: "What ages is the after-school program for?", answer: "Our Varsity Club before- and after-school program is for ages 5 to 12. Summer camp is open to children of all ages up to 12." },
      { question: "What are your hours?", answer: "We're open Monday to Friday, 6:30 AM to 6:00 PM, so we cover both before and after school." },
      { question: "Do you accept Workforce Solutions?", answer: "Yes. We're a proud Workforce Solutions childcare provider, and we also accept CCMS. Our team will help you with the application." },
      { question: "When should I sign up for summer camp?", answer: "As early as you can, because spots fill quickly. Call 713-466-9407 to reserve your child's place." },
    ],
  },
};


const seoBySlug: Record<string, { title: string; description: string }> = {
  "infant-toddler": {
    title: "Infant & Toddler Care in Houston, TX | Brentwood Children's Academy",
    description: "Loving infant and toddler care in Houston, TX for ages 6 weeks to 2 years, with low ratios, daily reports and nurturing teachers who know your baby well.",
  },
  "preschool": {
    title: "Preschool in Houston, TX | Brentwood Children's Academy",
    description: "Preschool in Houston, TX for ages 3 to 4, built on the Frog Street curriculum with early literacy, math, art and social skills through playful learning.",
  },
  "pre-kindergarten": {
    title: "Pre-Kindergarten in Houston, TX | Brentwood Children's Academy",
    description: "Pre-K in Houston, TX for ages 4 to 5, preparing children for kindergarten with reading, writing, math, STEAM projects and confident classroom routines.",
  },
  "school-age": {
    title: "School Age & After School Care in Houston, TX | Brentwood Children's Academy",
    description: "After-school care in Houston, TX for ages 5–12 with pickup from Hairgrove, Lee, Owens, Copeland, Metcalf, Horne & Harmony. Homework help & enrichment.",
  },
};

// Spanish twins of the objects above (same shape; only the words change).
const serviceSchemaBySlugEs: Record<string, object> = {
  "infant-toddler": {
    ...serviceSchemaBySlug["infant-toddler"],
    name: "Cuidado de bebés y niños pequeños",
    description: "Cuidado cariñoso para bebés y niños pequeños de 6 semanas a 2 años en Houston, TX, con pocos niños por maestro, exploración sensorial y reportes diarios para los padres.",
    serviceType: "Cuidado infantil",
  },
  "preschool": {
    ...serviceSchemaBySlug["preschool"],
    name: "Programa de preescolar",
    description: "Preescolar en Houston, TX para niños de 3 a 4 años con el currículo Frog Street, que enseña a través del juego lectoescritura inicial, matemáticas y habilidades sociales y emocionales.",
    serviceType: "Preescolar",
  },
  "pre-kindergarten": {
    ...serviceSchemaBySlug["pre-kindergarten"],
    name: "Programa de pre-kínder",
    description: "Pre-kínder en Houston, TX para niños de 4 a 5 años que los prepara para el kínder con bases de lectura, escritura, matemáticas y pensamiento crítico.",
    serviceType: "Pre-kínder",
  },
  "school-age": {
    ...serviceSchemaBySlug["school-age"],
    name: "Edad escolar / Varsity Club",
    description: "Cuidado antes y después de la escuela en Houston, TX para niños de 5 a 12 años con ayuda con la tarea, actividades de STEAM, deportes y desarrollo de liderazgo.",
    serviceType: "Cuidado antes y después de la escuela",
  },
};

const programDataEs: typeof programData = {
  "infant-toddler": {
    title: "Programa de bebés y niños pequeños",
    overviewHeading: "Cuidado de bebés y niños pequeños en el noroeste de Houston",
    ages: "6 semanas – 2 años",
    badge: "De 6 semanas a 2 años",
    image: toddlerImg,
    galleryImages: [
      { src: infantClassroom, alt: "Bebés jugando con juguetes de colores en el salón", position: "object-bottom" },
      { src: infantRoomImg, alt: "Cuarto de siesta para bebés, limpio y seguro, con cunas acogedoras", position: "object-center" },
      { src: toddlerPlayImg, alt: "Niños pequeños jugando con bloques y aros para apilar", position: "object-center" },
    ],
    overview: "Nuestro programa de bebés y niños pequeños le da a su hijo una base cálida y segura en sus primeros años, los más importantes. Con menos niños por maestro de lo que exige el estado de Texas, rutinas tranquilas y salones llenos de cosas para ver, tocar y escuchar, cada bebé y niño pequeño se siente seguro, muy querido y con ganas de descubrir.",
    overviewExtra: "Nuestro personal tiene experiencia y certificación en RCP, y se gana la confianza de los niños con constancia: las mismas caras conocidas todos los días. Cada día les enviamos a los padres un reporte sobre las comidas, la siesta, los cambios de pañal y los avances de su hijo, para que usted siempre esté al tanto de su día.",
    curriculum: [
      "Rincones para explorar con los sentidos, con materiales seguros y adecuados para su edad",
      "Desarrollo del lenguaje con canciones, cuentos y mucha conversación",
      "Actividades de motricidad fina y gruesa según la etapa de desarrollo de cada niño",
      "Desarrollo social y emocional jugando con otros niños, con la guía de sus maestros",
      "Desarrollo cognitivo temprano con juguetes de causa y efecto",
      "Tiempo boca abajo y actividades de movimiento para su desarrollo físico",
      "Primeros colores, formas y conceptos a través del juego",
      "Actividades de música y ritmo que apoyan el desarrollo auditivo",
    ],
    enrichment: [
      { icon: Music, title: "Música y movimiento", description: "Canciones, instrumentos de ritmo y baile todos los días para apoyar el desarrollo auditivo y motor." },
      { icon: Palette, title: "Arte sensorial", description: "Experiencias de arte seguras y adecuadas para su edad, con texturas suaves, colores brillantes y formas." },
      { icon: Leaf, title: "Descubrir la naturaleza", description: "Jardines sensoriales al aire libre y paseos supervisados por la naturaleza para conocer el mundo que los rodea." },
    ],
    safety: [
      "Menos bebés por maestro de lo que exige el estado de Texas",
      "Salones exclusivos para bebés con cunas que cumplen las normas de seguridad de la CPSC",
      "Cámaras de seguridad 4K en todas las áreas, las 24 horas",
      "Entrada con código: solo entran los familiares autorizados",
      "Todo el personal certificado en RCP, primeros auxilios y sueño seguro para bebés",
      "Limpieza y desinfección estrictas durante todo el día",
      "Reportes diarios por escrito para los padres sobre comidas, siestas y cambios de pañal",
      "La directora está disponible en el centro durante todo el horario",
    ],
  },
  "preschool": {
    title: "Programa de preescolar",
    ages: "3 – 4 años",
    badge: "De 3 a 4 años",
    image: preschoolImg,
    galleryImages: [
      { src: preschoolClassroom, alt: "Niños de preescolar armando bloques de letras de colores en su mesa" },
      { src: preschoolStudentImg, alt: "Alumno de preescolar sonriendo en el salón" },
      { src: preschoolLettersImg, alt: "Niños de preescolar jugando con bloques de letras de colores" },
    ],
    overview: "Nuestro programa de preescolar despierta el gusto por aprender con un currículo creativo basado en el juego y en Frog Street, un método respaldado por la investigación. Los niños desarrollan habilidades de lectoescritura, matemáticas y sociales y emocionales con actividades prácticas, proyectos en grupo y juego imaginativo.",
    overviewExtra: "Nuestros maestros crean un ambiente cálido y rico en lenguaje, donde se celebra la curiosidad y cada niño recibe apoyo a su propio ritmo. Creemos que se aprende mejor cuando los niños se sienten seguros, valorados y entusiasmados con lo que descubren.",
    curriculum: [
      "Prelectura: reconocimiento de letras, fonética y vocabulario (currículo Frog Street)",
      "Primeras matemáticas: contar, clasificar, encontrar patrones y conocer formas",
      "Ciencias con experimentos, jardinería y observación de la naturaleza",
      "Estudios sociales y conocimiento de su comunidad",
      "Expresión creativa con arte, música, movimiento y juego de roles",
      "Desarrollo físico con juego organizado y juego libre",
      "Primeros pasos en STEAM con retos de construcción y experimentos sencillos",
      "Aprendizaje social y emocional: compartir, esperar su turno y resolver conflictos",
    ],
    enrichment: [
      { icon: Music, title: "Música y artes escénicas", description: "Clases de música cada semana con canciones, instrumentos y movimiento ligados a los temas de aprendizaje." },
      { icon: Palette, title: "Artes creativas", description: "Proyectos de arte todos los días: pintura, modelado, collage y técnicas mixtas." },
      { icon: Star, title: "Descubrir STEAM", description: "Experimentos prácticos y retos de construcción que presentan las primeras ideas de STEAM a través del juego." },
    ],
    safety: [
      "Salones que cumplen las normas del estado, con maestros con experiencia y antecedentes revisados",
      "Cámaras de seguridad 4K en todas las áreas, dentro y fuera del edificio",
      "Entrada y salida seguras con verificación de identificación con foto",
      "Simulacros de incendio frecuentes y un plan completo para emergencias",
      "Atención a las alergias con planes de salud individuales",
      "Revisión de salud diaria con toma de temperatura al llegar",
      "Todo el personal certificado en RCP y primeros auxilios",
      "Programa contra el acoso escolar y sistema de apoyo a la conducta positiva",
    ],
  },
  "pre-kindergarten": {
    title: "Programa de pre-kínder",
    ages: "4 – 5 años",
    badge: "De 4 a 5 años",
    image: prekImg,
    galleryImages: [
      { src: prekClassroom, alt: "Niños de pre-kínder en sus mesas haciendo actividades de escritura", position: "object-bottom" },
      { src: prekSmallHandsImg, alt: "Niños de pre-kínder frente a un mural del salón que dice 'Small Hands Change the World'", position: "object-bottom" },
      { src: musicImg, alt: "Alumno de pre-kínder sonriendo con un rompecabezas de números del 1 al 9" },
    ],
    overview: "Nuestro programa de pre-kínder les da a los niños la confianza, las habilidades y el entusiasmo que necesitan para tener éxito en el kínder y más adelante. Con un currículo completo y basado en la investigación, desarrollan buenas bases en lectura, escritura y matemáticas, junto con las habilidades sociales y emocionales que necesitan en la escuela.",
    overviewExtra: "Nos enfocamos en la independencia, el pensamiento crítico y el gusto por aprender. Los padres nos dicen a menudo que sus hijos llegan al kínder no solo preparados, sino emocionados y seguros de sí mismos. Nuestros maestros tienen una relación cercana con cada familia y les informan con frecuencia sobre el progreso de su hijo, para que usted siempre esté al tanto.",
    curriculum: [
      "Preparación para leer: palabras de uso frecuente, sonidos de las letras y primeras lecturas (Frog Street Pre-K)",
      "Práctica de escritura: trazar letras, escribir su nombre y comenzar su propio diario",
      "Bases de matemáticas: sentido numérico, primeras sumas, patrones y medidas",
      "Investigaciones de ciencias y primeros pasos del método científico",
      "Aprendizaje social y emocional, y resolución positiva de conflictos",
      "Uso de tecnología con herramientas y programas adecuados para su edad",
      "Estudios sociales: personas que ayudan en la comunidad, mapas y otras culturas",
      "Artes escénicas: teatro, presentaciones y confianza para hablar en público",
    ],
    enrichment: [
      { icon: BookOpen, title: "Club de lectura", description: "Lectura guiada en grupos pequeños para aprender palabras nuevas, entender lo que leen y leer con confianza." },
      { icon: Star, title: "Laboratorio STEAM", description: "Retos de STEAM cada semana: ingeniería, primeras ideas de programación y ciencia práctica." },
      { icon: Music, title: "Artes escénicas", description: "Teatro, música y hablar en público para ganar confianza, creatividad y facilidad para comunicarse." },
    ],
    safety: [
      "Maestros de pre-kínder certificados y con experiencia, que siguen capacitándose",
      "Planes completos de emergencia y simulacros de cierre de emergencia frecuentes",
      "Edificio seguro con control y registro de visitantes",
      "Revisión de salud diaria con toma de temperatura al llegar",
      "Programa contra el acoso escolar y reglas claras de buena conducta",
      "Comunicación diaria con los padres por notas, aplicación o en persona",
      "Todo el personal certificado en RCP y primeros auxilios",
      "Entrada segura: ningún niño sale sin verificar que lo recoge una persona autorizada",
    ],
  },
  "school-age": {
    title: "Edad escolar / Varsity Club",
    ages: "5 – 12 años",
    badge: "De 5 a 12 años",
    image: schoolAgeImg,
    galleryImages: [
      { src: schoolAgeImg, alt: "Niños en edad escolar haciendo actividades de STEAM" },
      { src: schoolAgePlayground, alt: "Patio de juegos grande con resbaladillas y muro para escalar", position: "object-bottom" },
      { src: schoolAgeScience, alt: "Niños en edad escolar explorando con visores de ciencias en el salón", position: "object-center" },
    ],
    overview: "Nuestro programa de edad escolar, el Varsity Club, ofrece un lugar seguro, entretenido y enriquecedor para los niños antes y después de la escuela. Completamos el día escolar con ayuda con la tarea, actividades interesantes y mucho tiempo para convivir, jugar y hacer ejercicio.",
    overviewExtra: "Trabajamos de la mano con las escuelas de la zona para que el cambio de la escuela a nuestro centro sea fácil para los niños. Nuestro personal crea un ambiente donde los niños se sienten como en casa mientras desarrollan liderazgo, creatividad y trabajo en equipo. A los padres les da tranquilidad saber que sus hijos están seguros, aprovechando el tiempo y contentos.",
    curriculum: [
      "Tiempo para la tarea en un lugar tranquilo, con apoyo de maestros",
      "Actividades de lectura que refuerzan lo que aprenden en la escuela",
      "Proyectos de STEAM y retos prácticos de ingeniería y ciencias",
      "Actividades de liderazgo y trabajo en equipo",
      "Proyectos de servicio a la comunidad y responsabilidad social",
      "Primeras nociones de manejo del dinero y habilidades para la vida",
      "Escritura creativa, narración de cuentos y hablar en público",
      "Actividades sobre salud y buena alimentación",
    ],
    enrichment: [
      { icon: Star, title: "Retos de STEAM", description: "Retos de ingeniería y ciencias cada semana que fomentan el pensamiento crítico y la resolución de problemas." },
      { icon: Palette, title: "Artes creativas", description: "Arte, manualidades, fotografía y expresión creativa para todos los gustos y niveles." },
      { icon: Leaf, title: "Aventuras al aire libre", description: "Deportes organizados, exploración de la naturaleza, ejercicio y juegos de trabajo en equipo." },
    ],
    safety: [
      "Horarios coordinados de recogida y entrega con las escuelas de la zona",
      "Personal con antecedentes revisados y capacitación en desarrollo infantil y juvenil",
      "Edificio seguro con entradas vigiladas y registro de visitantes",
      "Supervisión adecuada para cada edad en todo momento",
      "Protocolos de contacto de emergencia y comunicación inmediata con los padres",
      "Reglas contra el acoso escolar y apoyo a la buena conducta",
      "Todo el personal certificado en RCP y primeros auxilios",
      "Ningún niño sale sin verificar que lo recoge una persona autorizada",
    ],
    schools: [
      "Hairgrove Elementary",
      "Lee Elementary",
      "Owens Elementary",
      "Copeland Elementary",
      "Metcalf Elementary",
      "Horne Elementary",
      "Harmony School of Achievement (Keith Harrow)",
    ],
    faqs: [
      { question: "¿De qué escuelas recogen a los niños?", answer: "Recogemos a los niños en las primarias Hairgrove, Lee, Owens, Copeland, Metcalf y Horne (Cy-Fair ISD) y en Harmony School of Achievement (Keith Harrow). ¿No ve su escuela? Llámenos al 713-466-9407; es posible que podamos ayudarle." },
      { question: "¿Ayudan con la tarea?", answer: "Sí. Los niños tienen un tiempo dedicado a la tarea, con el apoyo de nuestro personal." },
      { question: "¿Para qué edades es el programa después de clases?", answer: "Nuestro Varsity Club, antes y después de la escuela, es para niños de 5 a 12 años. El campamento de verano recibe a niños de todas las edades, hasta los 12 años." },
      { question: "¿Cuál es el horario?", answer: "Abrimos de lunes a viernes, de 6:30 a. m. a 6:00 p. m., así que cubrimos el horario antes y después de clases." },
      { question: "¿Aceptan Workforce Solutions?", answer: "Sí. Somos proveedores de cuidado infantil de Workforce Solutions y también aceptamos CCMS. Nuestro equipo le orienta durante la solicitud." },
      { question: "¿Cuándo debo inscribir a mi hijo en el campamento de verano?", answer: "Lo antes posible, porque los lugares se llenan rápido. Llámenos al 713-466-9407 para apartar el lugar de su hijo." },
    ],
  },
};

const seoBySlugEs: typeof seoBySlug = {
  "infant-toddler": {
    title: seoBySlug["infant-toddler"].title,
    description: "Guardería para bebés y niños pequeños en Houston, de 6 semanas a 2 años, con pocos niños por maestro, reportes diarios y maestros que conocen a su bebé.",
  },
  "preschool": {
    title: seoBySlug["preschool"].title,
    description: "Preescolar en Houston, TX para niños de 3 a 4 años con currículo Frog Street: lectoescritura, matemáticas, arte y habilidades sociales a través del juego.",
  },
  "pre-kindergarten": {
    title: seoBySlug["pre-kindergarten"].title,
    description: "Pre-kínder en Houston, TX para niños de 4 a 5 años: lectura, escritura, matemáticas y STEAM para que lleguen al kínder listos y seguros.",
  },
  "school-age": {
    title: seoBySlug["school-age"].title,
    description: "Cuidado después de la escuela en Houston para niños de 5 a 12 años, con recogida en Hairgrove, Lee, Owens, Copeland, Metcalf, Horne y Harmony.",
  },
};

const ui = {
  fallbackTitle: "Childcare Programs in Houston, TX | Brentwood Children's Academy",
  fallbackDescription: "Explore Brentwood Children's Academy programs in Houston, TX for infants, toddlers, preschool, pre-kindergarten, school age children and summer camp.",
  overviewLabel: "Program Overview",
  tour: "Schedule a Tour",
  call: "Call Us: 713-466-9407",
  faqLabel: "Common questions",
  faqTitle: "After-School FAQs",
  schoolsLabel: "Before & after school",
  schoolsTitle: "Schools We Pick Up From",
  schoolsSubtitle: "Our Varsity Club provides before- and after-school care with pickup from these Cy-Fair ISD and charter schools.",
  schoolsMissingBefore: "Don't see your school? Call us at",
  schoolsMissingAfter: "— we may still be able to help.",
  curriculumLabel: "Curriculum",
  curriculumTitle: "Learning Approach",
  curriculumSubtitle: "Our research-based curriculum — built on the Frog Street framework — is designed to engage, challenge, and inspire children at every developmental stage.",
  enrichmentLabel: "Beyond the classroom",
  enrichmentTitle: "Enrichment Activities",
  enrichmentSubtitle: "Unique experiences that spark curiosity, creativity, and joy — woven into every single day.",
  safetyLabel: "Your child's safety",
  safetyTitle: "Safety & Supervision",
  safetySubtitle: "Your child's safety is our most fundamental promise. Here's exactly how we protect every child in our care.",
  ctaTitle: ((title: string) => `Ready to Enroll in ${title}?`) as (title: string, slug: string) => string,
  ctaSubtitle: "Schedule a tour today and see firsthand why Brentwood families trust us with their most precious ones.",
};

const ctaTitleEs: Record<string, string> = {
  "infant-toddler": "¿Quiere inscribir a su bebé?",
  "preschool": "¿Quiere inscribir a su hijo en preescolar?",
  "pre-kindergarten": "¿Quiere inscribir a su hijo en pre-kínder?",
  "school-age": "¿Quiere inscribir a su hijo en el Varsity Club?",
};

const uiEs: typeof ui = {
  fallbackTitle: ui.fallbackTitle,
  fallbackDescription: "Conozca los programas de Brentwood Children's Academy en Houston, TX: bebés, niños pequeños, preescolar, pre-kínder, edad escolar y campamento de verano.",
  overviewLabel: "Sobre el programa",
  tour: "Programe una visita",
  call: "Llámenos: 713-466-9407",
  faqLabel: "Preguntas comunes",
  faqTitle: "Preguntas frecuentes sobre el programa después de clases",
  schoolsLabel: "Antes y después de la escuela",
  schoolsTitle: "Escuelas donde recogemos a los niños",
  schoolsSubtitle: "Nuestro Varsity Club ofrece cuidado antes y después de la escuela, con recogida en estas escuelas de Cy-Fair ISD y escuelas chárter.",
  schoolsMissingBefore: "¿No ve su escuela? Llámenos al",
  schoolsMissingAfter: "— quizás podamos ayudarle.",
  curriculumLabel: "Currículo",
  curriculumTitle: "Cómo aprenden",
  curriculumSubtitle: "Nuestro currículo, basado en la investigación y en el método Frog Street, está pensado para motivar, retar e inspirar a los niños en cada etapa de su desarrollo.",
  enrichmentLabel: "Más allá del salón",
  enrichmentTitle: "Actividades enriquecedoras",
  enrichmentSubtitle: "Experiencias especiales que despiertan la curiosidad, la creatividad y la alegría, todos los días.",
  safetyLabel: "La seguridad de su hijo",
  safetyTitle: "Seguridad y supervisión",
  safetySubtitle: "La seguridad de su hijo es nuestra promesa más importante. Así protegemos a cada niño que está con nosotros.",
  ctaTitle: (title: string, slug: string) => ctaTitleEs[slug] ?? `¿Quiere inscribir a su hijo en ${title}?`,
  ctaSubtitle: "Programe una visita hoy y vea con sus propios ojos por qué tantas familias nos confían a sus pequeños.",
};

/** On English pages the slug comes from the URL; Spanish routes pass it in (their URLs use Spanish words). */
const ProgramDetail = ({ slug: slugProp }: { slug?: string }) => {
  const params = useParams();
  const slug = slugProp ?? params.slug;
  const { isEs, lp, pagePath } = useI18n();
  const t = isEs ? uiEs : ui;
  const data = isEs ? programDataEs : programData;
  const seo = isEs ? seoBySlugEs : seoBySlug;
  const schemas = isEs ? serviceSchemaBySlugEs : serviceSchemaBySlug;
  const program = slug ? data[slug] : null;

  if (!program) return <Navigate to={lp("/programs/")} replace />;

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={seo[slug!]?.title ?? t.fallbackTitle}
        description={seo[slug!]?.description ?? t.fallbackDescription}
        path={pagePath(`/programs/${slug}`)}
      />
      {schemas[slug!] && <JsonLd data={schemas[slug!]} />}
      <Navbar />
      <main>
        <PageHero
          badge={program.badge}
          title={program.title}
          subtitle={program.overview.slice(0, 130) + "..."}
          image={program.image}
        />

        {/* Overview */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <span className="text-primary font-body font-bold text-sm uppercase tracking-widest">{t.overviewLabel}</span>
                  <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mt-3 mb-5">
                    {program.overviewHeading ?? program.title}
                  </h2>
                  <p className="text-muted-foreground font-body text-lg leading-relaxed mb-5">
                    {program.overview}
                  </p>
                  <p className="text-muted-foreground font-body leading-relaxed">
                    {program.overviewExtra}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      to={lp("/schedule-tour/")}
                      className="bg-secondary text-secondary-foreground px-6 py-3 rounded-full font-bold font-body text-sm hover:opacity-90 transition-all shadow-md"
                    >
                      {t.tour}
                    </Link>
                    <a
                      href="tel:713-466-9407"
                      className="bg-primary/10 text-primary px-6 py-3 rounded-full font-bold font-body text-sm hover:bg-primary/20 transition-colors"
                    >
                      {t.call}
                    </a>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="grid grid-cols-2 gap-4"
                >
                  {program.galleryImages.map((img, i) => (
                    <div
                      key={i}
                      className={`rounded-2xl overflow-hidden ${i === 0 ? "col-span-2 h-56" : "h-40"}`}
                    >
                      <img
                        src={img.src} {...imageSize(img.src)}
                        alt={img.alt}
                        className={`w-full h-full object-cover ${img.position ?? "object-top"}`}
                        loading="lazy"
                      />
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Schools We Pick Up From */}
        {program.schools && (
          <section className="py-20 md:py-28 bg-cream-dark">
            <div className="container mx-auto px-4">
              <SectionHeader
                label={t.schoolsLabel}
                title={t.schoolsTitle}
                subtitle={t.schoolsSubtitle}
              />
              <motion.ul
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto"
              >
                {program.schools.map((school) => (
                  <li
                    key={school}
                    className="bg-card border border-border rounded-full px-5 py-2.5 font-body font-semibold text-sm text-foreground shadow-sm"
                  >
                    {school}
                  </li>
                ))}
              </motion.ul>
              <p className="text-center text-muted-foreground font-body mt-8">
                {t.schoolsMissingBefore}{" "}
                <a href="tel:713-466-9407" className="text-primary font-bold hover:underline">
                  713-466-9407
                </a>{" "}
                {t.schoolsMissingAfter}
              </p>
            </div>
          </section>
        )}

        {/* Curriculum */}
        <section className="py-20 md:py-28 bg-green-light">
          <div className="container mx-auto px-4">
            <SectionHeader
              label={t.curriculumLabel}
              title={t.curriculumTitle}
              subtitle={t.curriculumSubtitle}
            />
            <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
              {program.curriculum.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="bg-card rounded-2xl p-6 border border-border flex items-start gap-4"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <p className="text-foreground font-body text-sm leading-relaxed">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>




        {/* Enrichment */}
        <section className="py-20 md:py-28 bg-cream-dark">
          <div className="container mx-auto px-4">
            <SectionHeader
              label={t.enrichmentLabel}
              title={t.enrichmentTitle}
              subtitle={t.enrichmentSubtitle}
              labelColor="text-secondary"
            />
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {program.enrichment.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card rounded-2xl p-8 border border-border text-center hover:shadow-lg transition-shadow"
                >
                  <div className="w-14 h-14 rounded-xl bg-accent/20 text-accent-foreground flex items-center justify-center mx-auto mb-5">
                    <item.icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground font-body leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Safety */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4">
            <SectionHeader
              label={t.safetyLabel}
              title={t.safetyTitle}
              subtitle={t.safetySubtitle}
              labelColor="text-secondary"
            />
            <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
              {program.safety.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="bg-card rounded-2xl p-6 border border-border flex items-start gap-4"
                >
                  <div className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Shield className="w-4 h-4" />
                  </div>
                  <p className="text-foreground font-body text-sm leading-relaxed">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {program.faqs && (
          <PageFaqSection id={`${slug}-faq`} label={t.faqLabel} title={t.faqTitle} faqs={program.faqs} />
        )}

        <CTABlock
          title={t.ctaTitle(program.title, slug!)}
          subtitle={t.ctaSubtitle}
        />
      </main>
      <Footer />
    </div>
  );
};

export default ProgramDetail;
