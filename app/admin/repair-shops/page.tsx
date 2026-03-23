"use client";

import { useEffect, useState, useCallback } from "react";
import { Wrench, CheckCircle2, XCircle, MapPin } from "lucide-react";
import {
  getAdminRepairShops,
  verifyRepairShop,
  rejectRepairShop,
  type AdminRepairShop,
} from "@/lib/admin-api";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const statusBadge: Record<string, string> = {
  PENDING: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  VERIFIED: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  REJECTED: "bg-red-500/10 text-red-500 border-red-500/20",
  SUSPENDED: "bg-gray-500/10 text-gray-500 border-gray-500/20",
};

export default function AdminRepairShopsPage() {
  const [shops, setShops] = useState<AdminRepairShop[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("ALL");
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchShops = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getAdminRepairShops();
      setShops(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load shops");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchShops();
  }, [fetchShops]);

  const handleVerify = async (shopId: string) => {
    setActionLoading(shopId);
    try {
      await verifyRepairShop(shopId);
      setShops((prev) =>
        prev.map((s) =>
          s.id === shopId
            ? { ...s, verificationStatus: "VERIFIED", isActive: true }
            : s
        )
      );
    } catch {
      // handle error
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (shopId: string) => {
    setActionLoading(shopId);
    try {
      await rejectRepairShop(shopId);
      setShops((prev) =>
        prev.map((s) =>
          s.id === shopId
            ? { ...s, verificationStatus: "REJECTED", isActive: false }
            : s
        )
      );
    } catch {
      // handle error
    } finally {
      setActionLoading(null);
    }
  };

  const filtered =
    activeTab === "ALL"
      ? shops
      : shops.filter((s) => s.verificationStatus === activeTab);

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Wrench size={20} className="text-primary" />
          <h1 className="text-2xl font-bold tracking-tight font-display">
            Repair Shops
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Review, verify, and manage repair shop listings
        </p>
      </div>

      {/* Tabs */}
      <Tabs
        defaultValue="ALL"
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <TabsList className="bg-muted/40">
          <TabsTrigger value="ALL" className="text-xs">
            All ({shops.length})
          </TabsTrigger>
          <TabsTrigger value="PENDING" className="text-xs">
            Pending (
            {shops.filter((s) => s.verificationStatus === "PENDING").length})
          </TabsTrigger>
          <TabsTrigger value="VERIFIED" className="text-xs">
            Verified (
            {shops.filter((s) => s.verificationStatus === "VERIFIED").length})
          </TabsTrigger>
          <TabsTrigger value="REJECTED" className="text-xs">
            Rejected (
            {shops.filter((s) => s.verificationStatus === "REJECTED").length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-0">
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-14 w-full rounded-lg" />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-center">
              <p className="text-sm text-destructive">{error}</p>
            </div>
          ) : (
            <div className="rounded-xl border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/30 hover:bg-muted/30">
                    <TableHead className="text-xs font-semibold uppercase tracking-wider">
                      Shop
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wider">
                      Location
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wider">
                      Owner
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wider">
                      Status
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wider">
                      Date
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wider w-40">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={6}
                        className="text-center py-10 text-muted-foreground"
                      >
                        No repair shops found
                      </TableCell>
                    </TableRow>
                  ) : (
                    filtered.map((shop) => (
                      <TableRow
                        key={shop.id}
                        className="hover:bg-muted/20 transition-colors"
                      >
                        <TableCell>
                          <div>
                            <p className="text-sm font-medium">{shop.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {shop.phone}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <MapPin size={12} />
                            <span>
                              {shop.area}, {shop.district}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="text-sm">{shop.ownerName ?? "—"}</p>
                            <p className="text-xs text-muted-foreground">
                              {shop.ownerEmail}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={
                              statusBadge[shop.verificationStatus] ?? ""
                            }
                          >
                            {shop.verificationStatus}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {formatDate(shop.createdAt)}
                        </TableCell>
                        <TableCell>
                          {shop.verificationStatus === "PENDING" ? (
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleVerify(shop.id)}
                                disabled={actionLoading === shop.id}
                                className="flex items-center gap-1 px-3 py-1.5 rounded-md bg-emerald-500/10 text-emerald-600 text-xs font-medium hover:bg-emerald-500/20 transition-colors disabled:opacity-50"
                              >
                                <CheckCircle2 size={14} />
                                Verify
                              </button>
                              <button
                                onClick={() => handleReject(shop.id)}
                                disabled={actionLoading === shop.id}
                                className="flex items-center gap-1 px-3 py-1.5 rounded-md bg-red-500/10 text-red-500 text-xs font-medium hover:bg-red-500/20 transition-colors disabled:opacity-50"
                              >
                                <XCircle size={14} />
                                Reject
                              </button>
                            </div>
                          ) : (
                            <span className="text-xs text-muted-foreground">
                              —
                            </span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
