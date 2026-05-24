import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, UploadCloud, CheckCircle2, Clock, Bell } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PaymentModal({ isOpen, onClose }: PaymentModalProps) {
  const [step, setStep] = useState(1);
  const [copied, setCopied] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'success'>('pending');
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const cardNum = "8600 1234 5678 9012";

  // Reset state when opened
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setFile(null);
      setPaymentStatus('pending');
      setIsUploading(false);
    }
  }, [isOpen]);

  // Simulate Real-time Supabase Subscription
  useEffect(() => {
    if (step === 3 && paymentStatus === 'pending') {
      const timer = setTimeout(() => {
        setPaymentStatus('success');
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 }
        });
      }, 5000); // 5 seconds wait mock
      return () => clearTimeout(timer);
    }
  }, [step, paymentStatus]);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(cardNum.replace(/\s/g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      if (selected.size > 5 * 1024 * 1024) {
        alert("Fayl hajmi 5MB dan oshmasligi kerak!");
        return;
      }
      setFile(selected);
    }
  };

  const handleUpload = () => {
    if (!file) return;
    setIsUploading(true);
    // Simulate Supabase storage upload & db insert
    setTimeout(() => {
      setIsUploading(false);
      setStep(3);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose}></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800"
      >
        <button onClick={onClose} className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-full z-10 transition-colors">
          <X size={20} />
        </button>

        <div className="p-8">
          {/* Progress Indicators */}
          <div className="flex justify-center mb-8 gap-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className={`h-1.5 w-12 rounded-full transition-colors duration-300 ${i <= step ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-800'}`} />
            ))}
          </div>

          <AnimatePresence mode="wait">
            
            {/* STEP 1: Payment Details */}
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col">
                <h2 className="text-2xl font-bold font-display mb-1 dark:text-white">To'lov ma'lumotlari</h2>
                <p className="text-slate-500 mb-6">Kursga yozilish uchun to'lovni amalga oshiring</p>
                
                <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl mb-6">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200 dark:border-slate-700">
                    <span className="text-slate-500 font-medium">Kurs:</span>
                    <span className="font-bold dark:text-white">Dasturlash Asoslari</span>
                  </div>
                  <div className="flex justify-between items-center pt-3">
                    <span className="text-slate-500 font-medium">Narxi:</span>
                    <span className="font-bold text-lg text-primary">250,000 so'm</span>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2 block">Karta raqami</label>
                  <div className="flex items-center justify-between bg-slate-100 dark:bg-slate-800 p-4 rounded-xl border-2 border-transparent hover:border-primary/50 transition-colors cursor-pointer" onClick={handleCopy}>
                    <span className="font-mono text-xl tracking-wider font-bold dark:text-white">{cardNum}</span>
                    <button className="text-slate-400 hover:text-primary transition-colors">
                      {copied ? <CheckCircle2 className="text-green-500" /> : <Copy />}
                    </button>
                  </div>
                </div>

                <button onClick={() => setStep(2)} className="w-full py-4 bg-primary hover:bg-blue-600 text-white rounded-xl font-bold transition-transform active:scale-95 shadow-lg shadow-primary/25">
                  Men to'lovni amalga oshirdim →
                </button>
              </motion.div>
            )}

            {/* STEP 2: Upload Receipt */}
            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col">
                <h2 className="text-2xl font-bold font-display mb-1 dark:text-white">Chek yuklash</h2>
                <p className="text-slate-500 mb-6">To'lov muvaffaqiyatli bo'lganini tasdiqlovchi skrinshotni yuklang (Max 5MB)</p>
                
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-3xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors mb-6 
                    ${file ? 'border-primary bg-primary/5' : 'border-slate-300 dark:border-slate-700 hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-slate-800'}
                  `}
                >
                  <input type="file" className="hidden" ref={fileInputRef} onChange={handleFileChange} accept="image/*" />
                  
                  {file ? (
                    <>
                      <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                        <CheckCircle2 className="text-primary" size={32} />
                      </div>
                      <p className="font-medium text-slate-800 dark:text-slate-200">{file.name}</p>
                      <p className="text-sm text-slate-400 mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </>
                  ) : (
                    <>
                      <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
                        <UploadCloud className="text-slate-400" size={32} />
                      </div>
                      <p className="font-medium text-slate-600 dark:text-slate-300">Rasm tanlash uchun doirani bosing</p>
                      <p className="text-sm text-slate-400 mt-1">yoki rasmni shu yerga tashlang</p>
                    </>
                  )}
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="flex-1 py-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl font-bold transition-colors dark:text-white text-slate-700">
                    Orqaga
                  </button>
                  <button 
                    disabled={!file || isUploading} 
                    onClick={handleUpload} 
                    className="flex-[2] py-4 bg-primary hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold transition-transform active:scale-95 shadow-lg shadow-primary/25 flex items-center justify-center gap-2"
                  >
                    {isUploading ? (
                      <><motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, ease: "linear", duration: 1 }} className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" /> Yuklanmoqda...</>
                    ) : (
                      <>Chekni jo'natish →</>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: Wait State */}
            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col items-center text-center py-4">
                
                {paymentStatus === 'pending' ? (
                  <>
                    <div className="relative w-32 h-32 mb-6 flex items-center justify-center">
                       {/* Mock Lottie Wait Animation */}
                       <motion.div 
                          className="absolute inset-0 border-4 border-slate-100 dark:border-slate-800 rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                       >
                          <div className="absolute top-0 left-1/2 -ml-1.5 w-3 h-3 bg-primary rounded-full"></div>
                       </motion.div>
                       <Clock className="text-primary w-12 h-12" />
                    </div>
                    <h2 className="text-2xl font-bold font-display mb-3 dark:text-white">Kutilmoqda...</h2>
                    <p className="text-slate-500 mb-8 max-w-[250px]">
                      Administratoringiz 1-24 soat ichida to'lovni tasdiqlaydi.
                    </p>
                  </>
                ) : (
                  <>
                    <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-32 h-32 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6 text-green-500">
                      <CheckCircle2 size={64} />
                    </motion.div>
                    <h2 className="text-2xl font-bold font-display mb-3 dark:text-white">Tasdiqlandi! 🎉</h2>
                    <p className="text-slate-500 mb-8 max-w-[250px]">
                      To'lov qabul qilindi. Shaxsiy darslaringiz ochildi.
                    </p>
                  </>
                )}

                <button className={`w-full py-4 flex items-center justify-center gap-2 rounded-xl font-bold transition-colors ${paymentStatus === 'pending' ? 'bg-[#2AABEE]/10 text-[#2AABEE] hover:bg-[#2AABEE]/20' : 'bg-primary text-white hover:bg-blue-600 shadow-lg'}`}>
                  {paymentStatus === 'pending' ? (
                    <><Bell size={18} /> Telegram xabarnoma yoqish</>
                  ) : (
                    <>Darslarga o'tish →</>
                  )}
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
