import { MapPin, Phone } from "lucide-react";

export function Contact() {
    return (
        <section id="contact" className="relative py-32 bg-[#0F1216]">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div>
                        <h2 className="text-5xl font-display text-white mb-12">
                            Ubicación <span className="text-[#D4AF37]">Estratégica</span>
                        </h2>

                        <div className="space-y-8 mb-16">
                            <div className="flex items-start gap-4">
                                <MapPin className="w-6 h-6 text-[#D4AF37] mt-1" />
                                <div>
                                    <h4 className="text-white font-sans uppercase tracking-widest text-sm mb-2">Dirección</h4>
                                    <p className="text-zinc-400">José Martí 101, Lidia Esther, 86040 Villahermosa, Tab., México</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Phone className="w-6 h-6 text-[#D4AF37] mt-1" />
                                <div>
                                    <h4 className="text-white font-sans uppercase tracking-widest text-sm mb-2">Teléfono 24/7</h4>
                                    <a href="tel:+529931487505" className="text-zinc-400 hover:text-white transition-colors">
                                        +52 993 148 7505
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="h-[400px] w-full bg-[#15181C] relative overflow-hidden border border-white/10">
                         <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3794.8!2d-92.9282665!3d17.9960642!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85edd7f22317e34b%3A0x7124bbaba50ed48a!2sFirma%20de%20Abogados%20De%20la%20Fuente%20Jur%C3%ADdica%20%26%20Asociados!5e0!3m2!1ses!2smx!4v1700000000000!5m2!1ses!2smx" 
                            width="100%" 
                            height="100%" 
                            style={{ border: 0 }} 
                            allowFullScreen 
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade"
                            className="grayscale invert contrast-125"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}