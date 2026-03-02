import { motion } from "framer-motion";

export function Features() {
    const areas = [
        {
            title: "Defensa Criminal",
            desc: "Representación técnica en juicios orales y procesos penales complejos."
        },
        {
            title: "Libertad Inmediata",
            desc: "Gestión urgente de fianzas y amparos contra detenciones arbitrarias."
        },
        {
            title: "Delitos Patrimoniales",
            desc: "Estrategia legal blindada contra acusaciones de robo y fraude."
        }
    ];

    return (
        <section id="features" className="py-32 bg-[#0F1216] border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="mb-20">
                    <p className="text-[#D4AF37] font-sans text-xs tracking-[0.3em] uppercase mb-4 font-bold">
                        Especialización
                    </p>
                    <h2 className="text-5xl md:text-6xl font-display text-white">
                        Áreas de <span className="text-[#D4AF37] italic">Práctica</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {areas.map((area, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="group p-10 bg-[#15181C] border border-white/5 hover:border-[#D4AF37]/30 transition-all duration-500"
                        >
                            <h3 className="text-2xl font-display text-white mb-6 group-hover:text-[#D4AF37] transition-colors">
                                {area.title}
                            </h3>
                            <p className="text-zinc-400 font-sans font-light leading-relaxed">
                                {area.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}