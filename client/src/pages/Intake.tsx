import { useState } from "react";
import { useLocation } from "wouter";
import { useStore } from "@/store/mock-store";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle2, ChevronRight, Smartphone, Settings2, User } from "lucide-react";

export function Intake() {
  const [, setLocation] = useLocation();
  const { addDevice, currentUser } = useStore();
  const isOwner = currentUser?.role === 'owner';
  const [step, setStep] = useState(1);
  
  const [formData, setFormData] = useState({
    imei: '', brand: '', model: '', storage: '', color: '',
    grade: 'A', screen: 'Perfect', battery: '100%',
    buyPrice: '', sellPrice: '', sellerName: ''
  });

  const updateForm = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleComplete = () => {
    addDevice({
      imei: formData.imei || `IMEI${Math.floor(Math.random()*10000)}`,
      brand: formData.brand,
      model: formData.model,
      storage: formData.storage,
      color: formData.color,
      grade: formData.grade,
      status: 'In Stock',
      buyPrice: Number(formData.buyPrice) || 0,
      repairCost: 0,
      sellPrice: Number(formData.sellPrice) || null,
      daysInStock: 0,
      condition: { screen: formData.screen, battery: formData.battery },
      sellerInfo: { name: formData.sellerName }
    });
    setLocation(`/${isOwner ? 'owner' : 'employee'}/inventory`);
  };

  const steps = [
    { id: 1, title: 'Device Info', icon: Smartphone },
    { id: 2, title: 'Condition', icon: Settings2 },
    { id: 3, title: 'Financials', icon: User }
  ];

  return (
    <div className="max-w-3xl mx-auto h-full flex flex-col pt-4">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-white mb-2">New Intake</h1>
        <div className="flex items-center gap-4 relative">
          <div className="absolute left-0 top-1/2 w-full h-[2px] bg-[#262626] -z-10" />
          {steps.map((s, i) => {
            const isActive = step === s.id;
            const isPast = step > s.id;
            return (
              <div key={s.id} className="flex-1 flex flex-col items-center relative">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors border-4 border-[#0A0A0A] ${isActive ? 'bg-blue-600 text-white' : isPast ? 'bg-green-500 text-white' : 'bg-[#141414] text-[#6B7280]'}`}>
                  {isPast ? <CheckCircle2 className="w-5 h-5" /> : <s.icon className="w-5 h-5" />}
                </div>
                <span className={`text-xs mt-2 font-medium ${isActive || isPast ? 'text-white' : 'text-[#6B7280]'}`}>{s.title}</span>
              </div>
            );
          })}
        </div>
      </div>

      <Card className="surface-flat flex-1 relative overflow-hidden flex flex-col">
        <CardContent className="p-0 flex-1 flex flex-col relative">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="p-8 space-y-6 flex-1">
                <div className="grid grid-cols-2 gap-6">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-[#6B7280] mb-2">IMEI / Serial</label>
                    <Input className="bg-[#0A0A0A] border-[#262626] text-white" value={formData.imei} onChange={e => updateForm('imei', e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#6B7280] mb-2">Brand</label>
                    <Input className="bg-[#0A0A0A] border-[#262626] text-white" placeholder="Apple" value={formData.brand} onChange={e => updateForm('brand', e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#6B7280] mb-2">Model</label>
                    <Input className="bg-[#0A0A0A] border-[#262626] text-white" placeholder="iPhone 13 Pro" value={formData.model} onChange={e => updateForm('model', e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#6B7280] mb-2">Storage</label>
                    <Input className="bg-[#0A0A0A] border-[#262626] text-white" placeholder="256GB" value={formData.storage} onChange={e => updateForm('storage', e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#6B7280] mb-2">Color</label>
                    <Input className="bg-[#0A0A0A] border-[#262626] text-white" placeholder="Graphite" value={formData.color} onChange={e => updateForm('color', e.target.value)} />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="p-8 space-y-6 flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                    <label className="block text-sm font-medium text-[#6B7280] mb-2">Overall Grade</label>
                    <div className="grid grid-cols-4 gap-2">
                      {['A','B','C','D'].map(grade => (
                        <div 
                          key={grade} 
                          onClick={() => updateForm('grade', grade)}
                          className={`border rounded-md text-center py-3 cursor-pointer transition-all ${formData.grade === grade ? 'border-blue-600 bg-blue-600/10 text-white' : 'border-[#262626] bg-[#0A0A0A] text-[#6B7280] hover:text-white'}`}
                        >
                          <span className="font-bold text-lg">{grade}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-[#6B7280] mb-2">Screen Condition</label>
                      <Input className="bg-[#0A0A0A] border-[#262626] text-white" value={formData.screen} onChange={e => updateForm('screen', e.target.value)} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#6B7280] mb-2">Battery Health</label>
                      <Input className="bg-[#0A0A0A] border-[#262626] text-white" value={formData.battery} onChange={e => updateForm('battery', e.target.value)} />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="p-8 space-y-6 flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {isOwner && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-[#6B7280] mb-2">Buy Price ($)</label>
                        <Input type="number" className="bg-[#0A0A0A] border-[#262626] text-white text-lg h-12" placeholder="0.00" value={formData.buyPrice} onChange={e => updateForm('buyPrice', e.target.value)} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#6B7280] mb-2">Target Sell Price ($)</label>
                        <Input type="number" className="bg-[#0A0A0A] border-[#262626] text-white text-lg h-12" placeholder="0.00" value={formData.sellPrice} onChange={e => updateForm('sellPrice', e.target.value)} />
                      </div>
                    </>
                  )}
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-sm font-medium text-[#6B7280] mb-2">Seller/Source Name</label>
                    <Input className="bg-[#0A0A0A] border-[#262626] text-white" placeholder="Walk-in Customer" value={formData.sellerName} onChange={e => updateForm('sellerName', e.target.value)} />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="p-6 border-t border-[#262626] flex justify-between bg-[#141414] mt-auto">
            <Button variant="ghost" className="text-[#6B7280] hover:text-white hover:bg-[#262626]" onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1}>
              Back
            </Button>
            {step < 3 ? (
              <Button className="bg-blue-600 hover:bg-blue-700 text-white" onClick={() => setStep(step + 1)}>
                Next Step <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            ) : (
              <Button className="bg-green-600 hover:bg-green-700 text-white" onClick={handleComplete}>
                <CheckCircle2 className="w-4 h-4 mr-2" /> Complete Intake
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
