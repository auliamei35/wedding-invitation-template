import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, CheckCircle2, MessageSquare, AlertCircle, Users, Send } from "lucide-react";
import confetti from "canvas-confetti";
import { Wish } from "../types";

export default function RsvpSection() {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState<"hadir" | "tidak_hadir" | "ragu">("hadir");
  const [guestsCount, setGuestsCount] = useState(1);
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [success, setSuccess] = useState(false);

  // Load wishes on mount
  useEffect(() => {
    const stored = localStorage.getItem("wedding_wishes");
    if (stored) {
      try {
        setWishes(JSON.parse(stored));
      } catch (e) {
        setWishes(getDefaultWishes());
      }
    } else {
      const defaults = getDefaultWishes();
      setWishes(defaults);
      localStorage.setItem("wedding_wishes", JSON.stringify(defaults));
    }
  }, []);

  const getDefaultWishes = (): Wish[] => {
    return [
      {
        id: "1",
        name: "Laras Adiwardana",
        attendance: "hadir",
        guestsCount: 2,
        message: "Ndherek mangayubagyo Mas Raden & Mbak Ayu! Mugi Gusti paring berkah lan kalancaran, dados pasangan ingkang sakinah, mawaddah, nggih.",
        timestamp: "2 jam yang lalu",
      },
      {
        id: "2",
        name: "Bambang & Keluarga",
        attendance: "tidak_hadir",
        guestsCount: 0,
        message: "Selamat menempuh hidup baru Raden & Ayu! Mohon maaf sekali kami tidak bisa hadir langsung karena dinas luar kota. Doa kami dari jauh selalu menyertai.",
        timestamp: "5 jam yang lalu",
      },
      {
        id: "3",
        name: "Siti Rahmawati",
        attendance: "hadir",
        guestsCount: 1,
        message: "Baarakallahu laka wa baaraka 'alaika wa jama'a bainakuma fii khair. Cantik sekali Mbak Ayu hari ini. Selamat menempuh ibadah terlama ya kalian berdua!",
        timestamp: "1 hari yang lalu",
      },
    ];
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg("Mohon masukkan nama Anda.");
      return;
    }
    if (!message.trim()) {
      setErrorMsg("Mohon berikan ucapan atau doa restu.");
      return;
    }

    setErrorMsg("");

    const newWish: Wish = {
      id: Date.now().toString(),
      name: name.trim(),
      attendance,
      guestsCount: attendance === "hadir" ? guestsCount : 0,
      message: message.trim(),
      timestamp: "Baru saja",
    };

    const updatedWishes = [newWish, ...wishes];
    setWishes(updatedWishes);
    localStorage.setItem("wedding_wishes", JSON.stringify(updatedWishes));

    // Blow celebratory confetti!
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#401515", "#C9A24B", "#8B6F2E", "#FFFDF9"],
    });

    // Reset Form
    setName("");
    setAttendance("hadir");
    setGuestsCount(1);
    setMessage("");
    setSuccess(true);

    // Hide success message after 5 seconds
    setTimeout(() => {
      setSuccess(false);
    }, 5000);
  };

  return (
    <section id="rsvp" className="py-20 md:py-28 bg-surface relative overflow-hidden">
      {/* Top border tiling */}
      <div className="absolute top-0 inset-x-0 h-6 pattern-tile-divider pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="text-center mb-14">
          <p className="text-xs text-muted uppercase tracking-[0.3em]">
            KONFIRMASI KEHADIRAN
          </p>
          <h3 className="font-display text-3xl md:text-4xl text-maroon mt-2 font-medium">
            RSVP & <span className="italic">Guest Book</span>
          </h3>
          <div className="w-12 h-[1px] bg-gold mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mt-8">
          
          {/* Card left: RSVP Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-bg border border-stroke rounded-2xl p-6 md:p-8 shadow-md"
          >
            <div className="flex items-center gap-2 mb-6 text-maroon">
              <Heart className="w-5 h-5 text-gold fill-gold/20" />
              <h4 className="font-display font-bold text-lg">Konfirmasi Hadir</h4>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 font-body text-sm text-text-primary">
              
              {/* Name Field */}
              <div>
                <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-1">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Misal: Bapak Gunawan"
                  className="w-full rounded-xl bg-surface/50 border border-stroke px-4 py-3 focus:outline-none focus:border-gold focus:bg-white text-text-primary transition-all duration-300"
                />
              </div>

              {/* Attendance Status */}
              <div>
                <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-1">
                  Status Kehadiran
                </label>
                <select
                  value={attendance}
                  onChange={(e) => setAttendance(e.target.value as any)}
                  className="w-full rounded-xl bg-surface/50 border border-stroke px-4 py-3 focus:outline-none focus:border-gold focus:bg-white text-text-primary transition-all duration-300 cursor-pointer"
                >
                  <option value="hadir">Yaa, Saya Akan Hadir</option>
                  <option value="tidak_hadir">Maaf, Saya Berhalangan Hadir</option>
                  <option value="ragu">Masih Ragu-Ragu</option>
                </select>
              </div>

              {/* Number of Guests (Only if Kehadiran = Hadir) */}
              <AnimatePresence>
                {attendance === "hadir" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-1 mt-1">
                      Jumlah Tamu (Maksimal 2)
                    </label>
                    <div className="relative">
                      <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
                      <input
                        type="number"
                        min="1"
                        max="2"
                        value={guestsCount}
                        onChange={(e) => setGuestsCount(parseInt(e.target.value) || 1)}
                        className="w-full rounded-xl bg-surface/50 border border-stroke pl-11 pr-4 py-3 focus:outline-none focus:border-gold focus:bg-white text-text-primary transition-all duration-300"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Message Block */}
              <div>
                <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-1">
                  Ucapan & Doa Restu
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Kirimkan doa dan ucapan selamat istimewa untuk kedua mempelai..."
                  className="w-full rounded-xl bg-surface/50 border border-stroke px-4 py-3 focus:outline-none focus:border-gold focus:bg-white text-text-primary transition-all duration-300 resize-none"
                />
              </div>

              {/* Message Alerts */}
              {errorMsg && (
                <div className="flex items-center gap-2 text-xs text-red-700 bg-red-50 p-3 rounded-lg border border-red-100 mt-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {success && (
                <div className="flex items-center gap-2 text-xs text-emerald-800 bg-emerald-50 p-3 rounded-lg border border-emerald-100 mt-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Ucapan serta doa restu Anda berhasil dikirim dan tersimpan! Terima kasih.</span>
                </div>
              )}

              {/* Submit Wrapper with clean gold accent-gradient */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 px-6 accent-gradient hover:opacity-90 active:scale-[0.98] text-white rounded-full text-xs font-bold tracking-wider cursor-pointer shadow-lg border border-gold/40 transition-all duration-300"
              >
                <Send className="w-3.5 h-3.5 text-white" />
                <span>KIRIM UCAPAN & DOA</span>
              </button>

            </form>
          </motion.div>

          {/* Card right: Wishes Feed / Guestbook scroll feed */}
          <div className="flex flex-col h-full max-h-[500px]">
            <div className="flex items-center gap-2 mb-4 text-maroon font-display font-bold">
              <MessageSquare className="w-5 h-5 text-gold" />
              <span>Daftar Ucapan & Doa ({wishes.length})</span>
            </div>

            {/* Scrollable List container */}
            <div className="flex-1 overflow-y-auto pr-2 space-y-4 max-h-[440px] custom-scrollbar">
              {wishes.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-bg/70 border border-stroke/70 p-4 rounded-xl shadow-xs text-sm text-text-primary flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between border-b border-stroke pb-1.5 mb-2">
                    <span className="font-bold text-maroon text-xs">{item.name}</span>
                    <span className="bg-gold/10 text-gold text-[9px] font-bold px-2 py-0.5 rounded-full border border-gold/20 flex items-center gap-1">
                      {item.attendance === "hadir" ? (
                        <>Hadir ({item.guestsCount} orang)</>
                      ) : item.attendance === "tidak_hadir" ? (
                        <>Absen</>
                      ) : (
                        <>Ragu-ragu</>
                      )}
                    </span>
                  </div>
                  
                  <p className="text-xs text-text-primary leading-relaxed font-body italic">
                    &ldquo;{item.message}&rdquo;
                  </p>

                  <div className="text-[10px] text-muted text-right mt-2 font-mono">
                    {item.timestamp}
                  </div>
                </motion.div>
              ))}

              {wishes.length === 0 && (
                <div className="text-center py-10 text-xs text-muted font-body">
                  Belum ada ucapan tertulis. Jadilah yang pertama memberikan doa restu!
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

      {/* Bottom border tiling */}
      <div className="absolute bottom-0 inset-x-0 h-6 pattern-tile-divider pointer-events-none"></div>
    </section>
  );
}
