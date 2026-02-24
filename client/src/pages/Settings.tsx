import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Store, Bell, Shield, Wallet } from "lucide-react";

export function Settings() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.15 }}
      className="space-y-8 max-w-4xl"
    >
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">Store Settings</h1>
        <p className="text-sm text-[#6B7280] mt-1">Configure your HandsetHQ workspace</p>
      </div>

      <div className="grid gap-8">
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-white font-medium">
            <Store className="w-4 h-4 text-blue-500" />
            Shop Information
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#141414] border border-[#262626] p-6 rounded-xl">
            <div className="space-y-2">
              <Label className="text-[#6B7280]">Shop Name</Label>
              <Input defaultValue="Sharma Mobile Store" className="bg-[#0A0A0A] border-[#262626] text-white" />
            </div>
            <div className="space-y-2">
              <Label className="text-[#6B7280]">Owner Name</Label>
              <Input defaultValue="Rajesh Sharma" className="bg-[#0A0A0A] border-[#262626] text-white" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label className="text-[#6B7280]">Address</Label>
              <Input defaultValue="123 Mobile Market, New Delhi, India" className="bg-[#0A0A0A] border-[#262626] text-white" />
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 text-white font-medium">
            <Bell className="w-4 h-4 text-blue-500" />
            Inventory Alerts
          </div>
          <div className="bg-[#141414] border border-[#262626] p-6 rounded-xl space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-white">Stale Inventory Alerts</p>
                <p className="text-xs text-[#6B7280]">Notify when a device remains in stock longer than the threshold.</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="space-y-2 w-full md:w-1/3">
              <Label className="text-[#6B7280]">Threshold (Days)</Label>
              <Input type="number" defaultValue="15" className="bg-[#0A0A0A] border-[#262626] text-white" />
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 text-white font-medium">
            <Wallet className="w-4 h-4 text-blue-500" />
            Financial Configuration
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#141414] border border-[#262626] p-6 rounded-xl">
            <div className="space-y-2">
              <Label className="text-[#6B7280]">Default Max Discount (%)</Label>
              <Input type="number" defaultValue="5" className="bg-[#0A0A0A] border-[#262626] text-white" />
            </div>
            <div className="space-y-2">
              <Label className="text-[#6B7280]">Employee Discount Limit (Fixed)</Label>
              <Input type="number" defaultValue="500" className="bg-[#0A0A0A] border-[#262626] text-white" />
            </div>
          </div>
        </section>

        <div className="flex justify-end pt-4">
          <Button className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white px-8">
            Save Changes
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
