"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { roles } from "./roles";
import PaginationControl from "@/components/pagination-control";
import { useState } from "react";
import { permissions } from "./permissions";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";

export default function RoleManagerPage() {
  const PAGE_SIZE = 20;
  const [currentPage, setCurrentPage] = useState(1);
  const [isCreateAgencyOpen, setIsCreateAgencyOpen] = useState(false);
  const [agencyName, setAgencyName] = useState("");

  const [isCreateDepartmentOpen, setIsCreateDepartmentOpen] = useState(false);
  const [departmentName, setDepartmentName] = useState("");

  const [isCreateRoleOpen, setIsCreateRoleOpen] = useState(false);
  const [roleName, setRoleName] = useState("");
  const [roleDesc, setRoleDesc] = useState("");

  const totalItems = roles.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const endIndex = Math.min(startIndex + PAGE_SIZE, totalItems);
  const pagedData = roles.slice(startIndex, endIndex);
  return (
    <>
      <SitebarHeader>
        <div className="flex w-full items-center justify-between">
          <h1 className="text-xl font-medium">Danh sách tác nhân đã tạo</h1>
          <Button
            onClick={() => setIsCreateRoleOpen(true)}
            className="rounded-full"
          >
            <Plus />
            Tạo tác nhân
          </Button>
        </div>
      </SitebarHeader>

      {/* Create Role Dialog */}
      <Dialog open={isCreateRoleOpen} onOpenChange={setIsCreateRoleOpen}>
        <DialogContent className="sm:max-w-[700px]">
          <DialogHeader>
            <DialogTitle className="text-primary text-2xl">
              Tạo tác nhân
            </DialogTitle>
            <DialogDescription className="hidden">
              Nhập tên tác nhân để tạo mới trong hệ thống.
            </DialogDescription>
          </DialogHeader>

          <Input
            placeholder="Tên tác nhân"
            className="h-14 rounded border-[#0000003B]"
            value={roleName}
            onChange={(e) => setRoleName(e.target.value)}
          />
          <Input
            placeholder="Mô tả"
            className="h-14 rounded border-[#0000003B]"
            value={roleDesc}
            onChange={(e) => setRoleDesc(e.target.value)}
          />

          <div className="h-[300px] w-full overflow-auto">
            {permissions.map((permission) => (
              <div key={permission.id} className="pr-1">
                <div className="flex items-center justify-between py-4">
                  <div className="text-sm">
                    <p className="font-medium">{permission.ten}</p>
                    <span className="text-muted-foreground">
                      {permission.mo_ta}
                    </span>
                  </div>

                  <Checkbox className="size-6 rounded border-[#0000003B]" />
                </div>
                <Separator />
              </div>
            ))}
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button
                className="bg-primary text-white hover:bg-primary/90 rounded-full"
                onClick={() => {
                  setIsCreateRoleOpen(false);
                  setRoleName("");
                }}
              >
                Tạo tác nhân
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Table>
        <TableHeader className="bg-[#f5f5f5]">
          <TableRow>
            <TableHead className="w-[80px] text-center">STT</TableHead>
            <TableHead>Tên tác nhân</TableHead>
            <TableHead>Mô tả tác nhân</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pagedData.map((role, idx) => (
            <TableRow key={role.id}>
              <TableCell className="text-center font-medium">
                {startIndex + idx + 1}
              </TableCell>
              <TableCell>{role.ten}</TableCell>
              <TableCell className="max-w-[800px] whitespace-pre-wrap">
                {role.mo_ta}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* pagination */}
      <div className="mt-4 flex justify-center p-6">
        <PaginationControl
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </>
  );
}
