"use client"

// import Image from "next/image"
import { useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react"

export function TestimonialsSection() {
  const [unmutedIndex, setUnmutedIndex] = useState<number | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])

  const stopOtherVideos = (activeIndex: number) => {
    videoRefs.current.forEach((video, idx) => {
      if (idx !== activeIndex && video) {
        if (!video.paused) {
          video.pause()
        }
        video.currentTime = 0
        video.muted = true
      }
    })
  }

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return
    const offset = direction === "left" ? -320 : 320
    scrollRef.current.scrollBy({ left: offset, behavior: "smooth" })
  }
  
  const logos = [
    { name: "Empresa 1", url: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=200&q=80" },
    { name: "Empresa 2", url: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=200&q=80" },
    { name: "Empresa 3", url: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=200&q=80" },
    { name: "Empresa 4", url: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=200&q=80" },
    // { name: "Empresa 5", url: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=200&q=80" },
  ]

  const videoTestimonials: {
    name: string
    src: string
    featured?: boolean
    caption?: {
      role: string
      program: string
      mentors: string
    }
  }[] = [
    {
      name: "Gretel Schmittendorf",
      src: "/videos/capsula-gretel-schmittendorf-austral.mp4",
      featured: true,
      caption: {
        role: "CEO @Austral (Esperanza, Santa Fe, Arg)",
        program: "MVP Academy 25, CEO PRO 26",
        mentors: "Facundo",
      },
    },
    {
      name: "Victoria Lehn",
      src: "/videos/capsula-victoria-lehn-lacruda.mp4",
      caption: {
        role: "F. y CEO @Lacruda (Santa Fe, Arg)",
        program: "Academy 26, CEO & Business Control PRO",
        mentors: "Federico & Patricio",
      },
    },
    {
      name: "Lucia Udry",
      src: "/videos/capsula-lucia-udry-kairos.mp4",
      caption: {
        role: "F y CEO @Kairos Events (Buenos Aires, Arg)",
        program: "Academy 26 & All In PRO",
        mentors: "Charly, Facundo y Agustín",
      },
    },
    {
      name: "Juan Graib",
      src: "/videos/capsula-juan-graib-se-cuecen-habas.mp4",
      caption: {
        role: "F y CEO @Se Cuecen Habas (Buenos Aires, Arg)",
        program: "Academy 26 & All in PRO",
        mentors: "Charly, Facundo y Patricio",
      },
    },
    {
      name: "Martín Parejo",
      src: "/videos/capsula-martin-parejo-parejoagro.mp4",
      caption: {
        role: "F y CEO @Parejo Agro (La Carlota, Córdoba, Arg)",
        program: "Academy 26 PRO Dir & Business Control",
        mentors: "Facundo y Patricio",
      },
    },
    {
      name: "Mariela Ottaviani",
      src: "/videos/capsula-mariela-ottaviani-camara-comercio.mp4",
      caption: {
        role: "CEO @Cámara Comercio Carlos Casares (Buenos Aires)",
        program: "Academy 26 y 22, CEO PRO",
        mentors: "Facundo",
      },
    },
    { name: "Manuel Bersi", src: "/videos/testimonio-2-manuel-bersi.mp4" },
    { name: "Viviana Coustarot", src: "/videos/testimonio-3-viviana-coustarot.mp4" },
    { name: "Marcelo Dandolo", src: "/videos/testimonio-5-marcelo-dandolo.mp4" },
  ]

  const testimonials = [
    { text: "El cambio en la toma de decisiones fue inmediato. Ahora tenemos claridad.", author: "Dueño de PyME Industrial" },
    { text: "Management PyME nos ayudó a profesionalizar el equipo sin perder la agilidad que nos trajo hasta acá.", author: "Fundadora de Startup" },
    { text: "No es solo teoría, es acompañamiento real en la trinchera.", author: "Director Comercial" },
    { text: "El Club es mi espacio seguro para pensar la estrategia una vez al mes.", author: "CEO de Empresa de Servicios" }
  ]

  const handleVideoClick = (index: number, videoElement: HTMLVideoElement) => {
    if (unmutedIndex === index) {
      setUnmutedIndex(null)
      videoElement.muted = true
      videoElement.pause()
    } else {
      stopOtherVideos(index)
      setUnmutedIndex(index)
      videoElement.muted = false
      videoElement.currentTime = 0
      videoElement.play()
    }
  }

  return (
    <section id="testimonios" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h3 className="text-xs font-bold tracking-[0.4em] uppercase text-accent mb-6">A quienes acompañamos</h3>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground tracking-tighter leading-[0.95]">
            Ayer y <span className="font-bold">Hoy.</span>
          </h2>
        </div>

        {/* Logos Group */}
        {/* <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 mb-32 ">
          {logos.map((logo, i) => (
            <div key={i} className="relative w-32 h-12">
              <Image
                src={logo.url}
                alt={logo.name}
                fill
                className="object-contain opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700"
              />
            </div>
          ))}
        </div> */}

        {/* Video Testimonials Reels - Compact Row */}
        <div className="relative">
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Ver videos anteriores"
            className="hidden md:flex items-center justify-center absolute -left-2 lg:-left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-background/80 backdrop-blur-md border border-foreground/10 text-foreground hover:border-accent/50 hover:text-accent transition-all shadow-md cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            ref={scrollRef}
            className="flex gap-6 md:gap-8 overflow-x-auto pt-3 pb-8 snap-x snap-mandatory scrollbar-hide px-4"
          >
            {videoTestimonials.map((v, i) => (
              <div 
                key={i} 
                onClick={(e) => {
                  const video = e.currentTarget.querySelector('video')
                  if (video) handleVideoClick(i, video)
                }}
                className={`group relative w-65 md:w-55 lg:w-50 aspect-9/16 rounded-xl overflow-hidden bg-secondary/10 shrink-0 transition-all cursor-pointer snap-center ${
                  v.featured
                    ? "border-2 border-accent ring-4 ring-accent/25 ring-offset-2 ring-offset-background shadow-xl shadow-accent/15"
                    : "border border-foreground/5 hover:border-accent/40 shadow-lg"
                }`}
              >
                 <video 
                   ref={(el) => {
                     videoRefs.current[i] = el
                   }}
                   src={v.src} 
                   preload="metadata"
                   className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                     unmutedIndex === i ? "grayscale-0" : "grayscale group-hover:grayscale-0"
                   }`}
                   muted={unmutedIndex !== i}
                   loop
                   playsInline
                   onPlay={() => {
                     stopOtherVideos(i)
                     setUnmutedIndex((prev) => (prev !== null && prev !== i ? null : prev))
                   }}
                   onMouseEnter={(e) => {
                     stopOtherVideos(i)
                     setUnmutedIndex((prev) => (prev !== null && prev !== i ? null : prev))
                     ;(e.target as HTMLVideoElement).play()
                   }}
                   onMouseLeave={(e) => {
                     const video = (e.target as HTMLVideoElement)
                     if (unmutedIndex !== i) {
                       video.pause()
                       video.currentTime = 0
                     }
                   }}
                 />
                 <div
                   className={`absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent pointer-events-none transition-opacity duration-500 ${
                     v.caption ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                   }`}
                 />
                 
                 {/* Audio Indicator */}
                 <div
                   className={`absolute top-3.5 right-3.5 z-10 bg-black/40 backdrop-blur-md p-2 rounded-full text-white transition-opacity ${
                     unmutedIndex === i ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                   }`}
                 >
                   {unmutedIndex === i ? <Volume2 className="w-4 h-4 text-accent" /> : <VolumeX className="w-4 h-4 opacity-50" />}
                 </div>

                 {v.caption && (
                   <>
                     <div className="absolute top-0 inset-x-0 p-3.5 pr-12 pb-10 bg-linear-to-b from-black/85 via-black/45 to-transparent pointer-events-none">
                       <p className="text-xs font-bold tracking-wide text-white leading-tight drop-shadow-sm">
                         {v.name}
                       </p>
                       <div className="w-6 h-px bg-accent mt-1.5" />
                     </div>

                     <div className="absolute bottom-0 inset-x-0 p-3.5 pt-10 bg-linear-to-t from-black/90 via-black/70 to-transparent pointer-events-none">
                       <p className="text-[10px] leading-snug text-white/90 font-medium">
                         {v.caption.role}
                       </p>
                       <p className="text-[10px] leading-snug text-accent font-semibold mt-1">
                         {v.caption.program}
                       </p>
                       <p className="text-[9.5px] leading-snug text-white/70 mt-0.5">
                         {v.caption.mentors}
                       </p>
                     </div>
                   </>
                 )}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Ver más videos"
            className="hidden md:flex items-center justify-center absolute -right-2 lg:-right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-background/80 backdrop-blur-md border border-foreground/10 text-foreground hover:border-accent/50 hover:text-accent transition-all shadow-md cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Text Testimonials Grid */}
        {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           {testimonials.map((t, i) => (
             <div key={i} className="p-8 border border-foreground/5 bg-secondary/5 rounded-sm hover:border-accent/20 transition-colors">
               <div className="text-accent text-3xl mb-4 font-serif leading-none">"</div>
               <p className="text-foreground/70 mb-6 text-sm leading-relaxed">"{t.text}"</p>
               <div className="flex items-center gap-4">
                 <div className="w-8 h-8 rounded-full bg-accent/20"></div>
                 <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/40">{t.author}</span>
               </div>
             </div>
           ))}
        </div> */}

        {/* <div className="mt-20 text-center">
           <p className="text-foreground/40 text-sm max-w-2xl mx-auto font-bold text-center">
             Cientos de dueños y líderes ya transformaron su capacidad de gestión con nuestro método.
           </p>
        </div> */}
      </div>
    </section>
  )
}
