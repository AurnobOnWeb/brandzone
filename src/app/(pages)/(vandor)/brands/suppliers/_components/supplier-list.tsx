'use client'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Trash2,Edit, MapPin } from "lucide-react";
import { Supplier } from "@/types/supplier";
import SearchTableData from "@/components/shared/SearchTableData";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { deleteSupplier } from "@/lib/actions/supplier";
import {DeleteConfirmationDialog} from "@/app/(pages)/(vandor)/brands/suppliers/_components/delete";
import Link from "next/link";

interface Props {
  suppliers: Supplier[];
}

const SupplierList: React.FC<Props> = ({ suppliers }) => {
  const router = useRouter();

  const handleDelete = async (id: string) => {
    try {
      const result = await deleteSupplier(id);

      if (result?.status === "success") {
        toast.success("Supplier deleted successfully");
        router.refresh();
      } else {
        toast.error(result?.message || "Failed to delete supplier");
      }
    } catch (error) {
      console.error("Error deleting supplier:", error);
      toast.error("An error occurred while deleting supplier");
    }
  };


  return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Suppliers</CardTitle>
            <div className="flex items-center gap-4">
              <SearchTableData placeholder="Search by Supplier or Company Name" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company Name</TableHead>
                  <TableHead>Contact Person</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {suppliers.length > 0 ? (
                    suppliers.map((supplier) => (
                        <TableRow key={supplier.id}>
                          <TableCell className="font-medium">
                            {supplier.company_name}
                          </TableCell>
                          <TableCell>{supplier.contact_person}</TableCell>
                          <TableCell>{supplier.email}</TableCell>
                          <TableCell>{supplier.phone}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1 text-sm text-slate-600">
                              <MapPin className="h-3 w-3" />
                              {supplier.address}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge
                                variant={
                                  supplier.status === "active" ? "default" : "secondary"
                                }
                                className={
                                  supplier.status === "active"
                                      ? "bg-green-100 text-green-800 hover:bg-green-100"
                                      : "bg-gray-100 text-gray-800 hover:bg-gray-100"
                                }
                            >
                              {supplier.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Link href={`/brands/suppliers/${supplier.id}/edit`}>
                                <Edit className="h-4 w-4" />
                              </Link>

                              <DeleteConfirmationDialog
                                  onConfirm={() => handleDelete(supplier.id, supplier.company_name)}
                                  itemName={supplier.company_name}
                              >
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </DeleteConfirmationDialog>

                            </div>
                          </TableCell>
                        </TableRow>
                    ))
                ) : (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8 text-slate-500">
                        No suppliers found
                      </TableCell>
                    </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
  );
};

export default SupplierList;