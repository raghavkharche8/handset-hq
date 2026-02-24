import { motion } from "framer-motion";
import { useStore } from "@/store/mock-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { IndianRupee } from "lucide-react";

export function Sales() {
  const { sales, devices } = useStore();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.15 }}
      className="space-y-8"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">Sales & POS</h1>
          <p className="text-sm text-[#6B7280] mt-1">Track your store's sales and revenue</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#141414] border border-[#262626] p-6 rounded-xl">
          <p className="text-xs font-medium text-[#6B7280] uppercase tracking-wider mb-2">Total Sales</p>
          <p className="text-3xl font-bold text-white">{sales.length}</p>
        </div>
        <div className="bg-[#141414] border border-[#262626] p-6 rounded-xl">
          <p className="text-xs font-medium text-[#6B7280] uppercase tracking-wider mb-2">Total Revenue</p>
          <div className="flex items-center text-3xl font-bold text-white">
            <IndianRupee className="w-6 h-6 mr-1" />
            {sales.reduce((acc, sale) => acc + sale.finalPrice, 0).toLocaleString()}
          </div>
        </div>
        <div className="bg-[#141414] border border-[#262626] p-6 rounded-xl">
          <p className="text-xs font-medium text-[#6B7280] uppercase tracking-wider mb-2">Average Order Value</p>
          <div className="flex items-center text-3xl font-bold text-white">
            <IndianRupee className="w-6 h-6 mr-1" />
            {sales.length > 0 
              ? Math.round(sales.reduce((acc, sale) => acc + sale.finalPrice, 0) / sales.length).toLocaleString()
              : 0}
          </div>
        </div>
      </div>

      <div className="bg-[#141414] border border-[#262626] rounded-xl overflow-hidden">
        <div className="p-6 border-b border-[#262626]">
          <h3 className="font-semibold text-white text-sm uppercase tracking-wider">Recent Transactions</h3>
        </div>
        <Table>
          <TableHeader className="bg-[#0A0A0A]">
            <TableRow className="border-[#262626] hover:bg-transparent">
              <TableHead className="text-[#6B7280] font-medium text-xs uppercase tracking-wider">Date</TableHead>
              <TableHead className="text-[#6B7280] font-medium text-xs uppercase tracking-wider">Device</TableHead>
              <TableHead className="text-[#6B7280] font-medium text-xs uppercase tracking-wider">Buyer</TableHead>
              <TableHead className="text-[#6B7280] font-medium text-xs uppercase tracking-wider">Payment</TableHead>
              <TableHead className="text-[#6B7280] font-medium text-xs uppercase tracking-wider">Final Price</TableHead>
              <TableHead className="text-[#6B7280] font-medium text-xs uppercase tracking-wider">Warranty</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sales.map((sale, index) => {
              const device = devices.find(d => d.id === sale.deviceId);
              return (
                <motion.tr 
                  key={sale.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-[#262626] hover:bg-[#1A1A1A] transition-colors"
                >
                  <TableCell className="text-sm text-white font-medium">{format(new Date(sale.date || ''), 'MMM dd, yyyy')}</TableCell>
                  <TableCell className="text-sm text-white">{device ? `${device.brand} ${device.model}` : 'Unknown Device'}</TableCell>
                  <TableCell className="text-sm text-white">
                    <div className="flex flex-col">
                      <span>{sale.buyerName}</span>
                      <span className="text-xs text-[#6B7280]">{sale.buyerPhone}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-white">
                    <Badge variant="outline" className="bg-[#0A0A0A] border-[#262626] text-xs font-normal">
                      {sale.paymentMethod}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-white font-semibold">₹{sale.finalPrice.toLocaleString()}</TableCell>
                  <TableCell className="text-sm text-white">{sale.warranty}</TableCell>
                </motion.tr>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </motion.div>
  );
}
