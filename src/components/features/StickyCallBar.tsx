import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

// --- CONFIGURATION ---
const PHONE_NUMBER = "+529931487505";

export function StickyCallBar() {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#0F1216]/90 backdrop-blur-xl border-t border-white/10 p-4 pb-safe flex gap-4 md:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
            <Button
                className="flex-1 bg-transparent border border-[#C5A059] text-[#C5A059] hover:bg-[#C5A059] hover:text-black uppercase tracking-widest font-bold text-xs"
                onClick={() => window.location.href = `tel:${PHONE_NUMBER}`}
            >
                <Phone className="w-4 h-4 mr-2" />
                LLAMAR AHORA
            </Button>
        </div>
    );
}