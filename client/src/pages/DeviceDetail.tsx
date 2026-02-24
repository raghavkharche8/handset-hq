import { useParams, Link } from "wouter";
import { useStore } from "@/store/mock-store";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Edit, Smartphone, ShieldCheck, Banknote, Calendar, CheckCircle2 } from "lucide-react";

export function DeviceDetail() {
  const { id } = useParams();
  const { devices, currentUser } = useStore();
  const isOwner = currentUser?.role === 'owner';
  
  const device = devices.find(d => d.id === Number(id));

  if (!device) return <div className="text-white">Device not found</div>;

  const profit = device.sellPrice ? device.sellPrice - device.buyPrice - device.repairCost : 0;
  const margin = device.sellPrice ? Math.round((profit / device.sellPrice) * 100) : 0;

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href={`/${isOwner ? 'owner' : 'employee'}/inventory`}>
            <Button variant="ghost" size="icon" className="text-[#6B7280] hover:text-white hover:bg-[#141414]">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-3">
              {device.brand} {device.model}
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                device.status === 'In Stock' ? 'text-green-400 bg-green-400/10 border-green-400/20' : 
                device.status === 'Sold' ? 'text-[#6B7280] bg-[#262626] border-[#333333]' : 
                'text-orange-400 bg-orange-400/10 border-orange-400/20'
              }`}>
                {device.status}
              </span>
            </h1>
            <p className="text-sm text-[#6B7280] font-mono mt-1">IMEI: {device.imei}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="bg-transparent border-[#262626] text-white hover:bg-[#141414]">
            <Edit className="w-4 h-4 mr-2" /> Edit
          </Button>
          {device.status === 'In Stock' && (
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Banknote className="w-4 h-4 mr-2" /> Start Sale
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Specs & Condition */}
        <div className="md:col-span-2 space-y-6">
          <Card className="surface-flat">
            <CardHeader>
              <CardTitle className="text-lg text-white flex items-center">
                <Smartphone className="w-5 h-5 mr-2 text-[#6B7280]" /> Specifications
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs text-[#6B7280] uppercase tracking-wider mb-1">Storage</p>
                <p className="text-sm font-medium text-white">{device.storage}</p>
              </div>
              <div>
                <p className="text-xs text-[#6B7280] uppercase tracking-wider mb-1">Color</p>
                <p className="text-sm font-medium text-white">{device.color}</p>
              </div>
              <div>
                <p className="text-xs text-[#6B7280] uppercase tracking-wider mb-1">Grade</p>
                <p className="text-sm font-bold text-white text-lg leading-none">{device.grade}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="surface-flat">
            <CardHeader>
              <CardTitle className="text-lg text-white flex items-center">
                <ShieldCheck className="w-5 h-5 mr-2 text-[#6B7280]" /> Condition Report
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(device.condition).map(([key, val]) => (
                  <div key={key} className="flex justify-between items-center border-b border-[#262626] pb-3 last:border-0 last:pb-0">
                    <span className="text-sm text-[#6B7280] capitalize">{key}</span>
                    <span className="text-sm font-medium text-white flex items-center">
                      {val} {val === 'Perfect' && <CheckCircle2 className="w-4 h-4 text-green-500 ml-2" />}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Financials & History */}
        <div className="space-y-6">
          {isOwner && (
            <Card className="surface-flat border-blue-900/30">
              <CardHeader className="bg-blue-950/10 border-b border-blue-900/30 pb-4">
                <CardTitle className="text-lg text-blue-400 flex items-center">
                  <Banknote className="w-5 h-5 mr-2" /> Financials
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#6B7280]">Buy Price</span>
                  <span className="text-sm font-medium text-white">${device.buyPrice}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#6B7280]">Repair Cost</span>
                  <span className="text-sm font-medium text-white">${device.repairCost}</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-[#262626]">
                  <span className="text-sm text-[#6B7280]">Target Sell Price</span>
                  <span className="text-lg font-bold text-white">${device.sellPrice || '---'}</span>
                </div>
                {device.sellPrice && (
                  <div className="bg-green-950/20 border border-green-900/30 p-3 rounded-lg flex justify-between items-center mt-4">
                    <span className="text-sm text-green-400 font-medium">Est. Profit</span>
                    <div className="text-right">
                      <span className="text-lg font-bold text-green-400">${profit}</span>
                      <span className="text-xs text-green-500/70 block">{margin}% margin</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          <Card className="surface-flat">
            <CardHeader>
              <CardTitle className="text-lg text-white flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-[#6B7280]" /> History
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs text-[#6B7280] mb-1">Added On</p>
                <p className="text-sm font-medium text-white">{device.addedAt?.toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-xs text-[#6B7280] mb-1">Days in Stock</p>
                <p className={`text-sm font-medium ${device.daysInStock > 30 ? 'text-orange-400' : 'text-white'}`}>
                  {device.daysInStock} days
                </p>
              </div>
              <div>
                <p className="text-xs text-[#6B7280] mb-1">Source</p>
                <p className="text-sm font-medium text-white">{(device.sellerInfo as any).name}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
