export function Footer() {
    return (
        <footer className="bg-[#0F1216] text-white pt-24 pb-12 border-t border-white/5 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col items-center justify-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-white tracking-wider text-center">
                        DE LA FUENTE
                    </h2>
                    <p className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mt-4">
                        JURÍDICA & ASOCIADOS
                    </p>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-end border-t border-white/10 pt-8">
                    <div className="mb-8 md:mb-0">
                        <p className="text-zinc-500 text-sm font-mono">
                            © {new Date().getFullYear()} Firma de Abogados De la Fuente Jurídica.
                            <br />
                            Todos los derechos reservados.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}