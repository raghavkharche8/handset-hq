import { useState } from "react";
import { useStore } from "@/store/mock-store";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Plus, Filter, MoreHorizontal } from "lucide-react";

export function Inventory() {
  const { devices, currentUser } = useStore();
  const [search, setSearch] = useState("");
  const isOwner = currentUser?.role === 'owner';

  const filteredDevices = devices.filter(d => 
    d.model.toLowerCase().includes(search.toLowerCase()) || 
    d.brand.toLowerCase().includes(search.toLowerCase()) ||
    d.imei.includes(search)
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Stock': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'Under Repair': return 'text-orange-400 bg-orange-400/10 border-orange-400/20';
      case 'Sold': return 'text-[#6B7280] bg-[#262626] border-[#333333]';
      default: return 'text-white bg-[#262626] border-[#333333]';
    }
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A': return 'text-green-400';
      case 'B': return 'text-blue-400';
      case 'C': return 'text-orange-400';
      case 'D': return 'text-red-400';
      default: return 'text-white';
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 h-full flex flex-col">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Inventory</h1>
          <p className="text-sm text-[#6B7280]">Manage devices, pricing, and status.</p>
        </div>
        <Link href={isOwner ? "/owner/intake" : "/employee/intake"}>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            <Plus className="w-4 h-4 mr-2" /> Add Device
          </Button>
        </Link>
      </div>

      <div className="flex gap-4 items-center bg-[#141414] p-4 rounded-xl border border-[#262626]">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
          <Input 
            placeholder="Search by brand, model, or IMEI..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-[#0A0A0A] border-[#262626] text-white focus-visible:ring-blue-600"
          />
        </div>
        <Button variant="outline" className="bg-[#0A0A0A] border-[#262626] text-white hover:bg-[#262626] hover:text-white">
          <Filter className="w-4 h-4 mr-2" /> Filter
        </Button>
      </div>

      <div className="bg-[#141414] border border-[#262626] rounded-xl flex-1 overflow-hidden flex flex-col">
        <div className="overflow-auto flex-1">
          <Table>
            <TableHeader className="bg-[#0A0A0A] sticky top-0 z-10">
              <TableRow className="border-[#262626] hover:bg-transparent">
                <TableHead className="text-[#6B7280] font-medium">Device</TableHead>
                <TableHead className="text-[#6B7280] font-medium">IMEI</TableHead>
                <TableHead className="text-[#6B7280] font-medium">Grade</TableHead>
                <TableHead className="text-[#6B7280] font-medium">Status</TableHead>
                {isOwner && <TableHead className="text-[#6B7280] font-medium text-right">Buy Price</TableHead>}
                <TableHead className="text-[#6B7280] font-medium text-right">Est. Sell</TableHead>
                <TableHead className="text-[#6B7280] font-medium text-right">Days</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDevices.map((device, i) => (
                <motion.tr 
                  key={device.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.2 }}
                  className="border-[#262626] hover:bg-[#0A0A0A] transition-colors group cursor-pointer"
                >
                  <TableCell className="font-medium text-white">
                    <div className="flex flex-col">
                      <span>{device.brand} {device.model}</span>
                      <span className="text-xs text-[#6B7280]">{device.storage} • {device.color}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-[#6B7280] font-mono text-xs">{device.imei}</TableCell>
                  <TableCell>
                    <span className={`font-bold ${getGradeColor(device.grade)}`}>{device.grade}</span>
                  </TableCell>
                  <TableCell>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(device.status)}`}>
                      {device.status}
                    </span>
                  </TableCell>
                  {isOwner && (
                    <TableCell className="text-right text-[#6B7280]">${device.buyPrice}</TableCell>
                  )}
                  <TableCell className="text-right text-white font-medium">
                    {device.sellPrice ? `$${device.sellPrice}` : 'TBD'}
                  </TableCell>
                  <TableCell className="text-right">
                    <span className={device.daysInStock > 30 ? 'text-orange-400' : 'text-[#6B7280]'}>
                      {device.daysInStock}d
                    </span>
                  </TableCell>
                  <TableCell>
                    <Link href={`/${isOwner ? 'owner' : 'employee'}/inventory/${device.id}`}>
                      <Button variant="ghost" size="icon" className="text-[#6B7280] hover:text-white hover:bg-[#262626] opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </Link>
                  </TableCell>
                </motion.tr>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </motion.div>
  );
}
