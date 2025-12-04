"use client";
import { DateRangePicker } from "@/components/selectors/date-range-selector";
import { Button } from "@/components/ui/button";
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "@/components/ui/button-group";
import {
  ArrowDownAz,
  ArrowDownZA,
  CalendarArrowDown,
  CalendarArrowUp,
  ChevronDown,
  EyeIcon,
  PencilIcon,
  PencilLineIcon,
  PenIcon,
  Plus,
  SearchIcon,
  Trash2Icon,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import PaginationControl from "@/components/pagination-control";
import { zaloGroups } from "@/lib/mock_data/mock_zalo_gr";
import { useState } from "react";
import Link from "next/link";
import {
  CreateZaloGrDialog,
  DeleteZaloGrDialog,
  EditZaloGrDialog,
} from "./zalo-gr-dialog";
import { useRouter } from "@bprogress/next";
// import { useRouter } from "next/navigation";

interface ZaloGrManagerProps {
  page: number;
}

export default function ZaloGrManager({ page }: ZaloGrManagerProps) {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(page);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const totalPages = Math.ceil(zaloGroups.length / rowsPerPage);

  // Calculate the data to display on current page
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentData = zaloGroups.slice(startIndex, endIndex);

  // Handle rows per page change
  const handleRowsPerPageChange = (value: string) => {
    setRowsPerPage(Number(value));
    setCurrentPage(1); // Reset to first page when changing rows per page
  };
  return (
    <div className="py-4 md:ml-4 mb-4 md:rounded-xl bg-background flex-1">
      <div className="px-4 flex items-center justify-between gap-2">
        <h1 className="text-[22px]">Quản lý nhóm khách hàng Zalo</h1>
        <CreateZaloGrDialog />
      </div>

      <div className="px-4 mt-4 flex items-center gap-2 w-full">
        <div className="flex flex-wrap gap-2 flex-1">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <ButtonGroup>
                <Button variant="outline" size="sm">
                  Ngày tạo
                </Button>
                <Button size="icon-sm" variant="outline">
                  <ChevronDown />
                </Button>
              </ButtonGroup>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-0">
              <DropdownMenuItem>
                <CalendarArrowDown />
                Mới nhất
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CalendarArrowUp />
                Cũ nhất
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <ButtonGroup>
                <Button variant="outline" size="sm">
                  Ngày cập nhật
                </Button>
                <Button size="icon-sm" variant="outline">
                  <ChevronDown />
                </Button>
              </ButtonGroup>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-0">
              <DropdownMenuItem>
                <CalendarArrowDown />
                Mới nhất
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CalendarArrowUp />
                Cũ nhất
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <InputGroup className="w-auto lg:w-[360px] shadow">
          <InputGroupInput placeholder="Tìm kiếm nhóm Zalo" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton variant="ghost" size="icon-sm">
              <SearchIcon />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </div>

      <Table className="mt-4">
        <TableHeader className="bg-sidebar">
          <TableRow>
            <TableHead className="text-center w-14">STT</TableHead>
            <TableHead>Nhóm khách hàng Zalo</TableHead>
            <TableHead>Ngày tạo</TableHead>
            <TableHead>Ngày cập nhật</TableHead>
            <TableHead className="w-[160px] text-center">Hành động</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {currentData.map((group, idx) => (
            <TableRow
              key={group.id}
              className="hover:cursor-pointer"
              onClick={() => {
                router.push(`/quan-ly-nhom-khach-hang/nhom-zalo/${group.id}`);
              }}
            >
              <TableCell className="text-center">
                {startIndex + idx + 1}
              </TableCell>
              <TableCell>{group.name}</TableCell>
              <TableCell>{group.createdAt}</TableCell>
              <TableCell>{group.updatedAt}</TableCell>
              <TableCell
                className="flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <ButtonGroup>
                  <EditZaloGrDialog
                    zaloGr={group}
                    trigger={
                      <Button size="icon-sm" variant="ghost">
                        <PencilLineIcon className="size-4.5!" />
                      </Button>
                    }
                  />
                  <DeleteZaloGrDialog
                    id={group.id}
                    trigger={
                      <Button size="icon-sm" variant="ghost">
                        <Trash2Icon className="text-destructive size-5!" />
                      </Button>
                    }
                  />
                </ButtonGroup>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="mt-4 flex flex-wrap gap-4 items-center justify-between px-4">
        <ButtonGroup>
          <Button variant="ghost" className="border-y border-l">
            Hiển thị:
          </Button>
          <Select
            value={rowsPerPage.toString()}
            onValueChange={handleRowsPerPageChange}
          >
            <SelectTrigger className="px-2">
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end">
              <SelectItem value="10">10 dòng dữ liệu</SelectItem>
              <SelectItem value="20">20 dòng dữ liệu</SelectItem>
              <SelectItem value="50">50 dòng dữ liệu</SelectItem>
              <SelectItem value="100">100 dòng dữ liệu</SelectItem>
            </SelectContent>
          </Select>
        </ButtonGroup>

        <PaginationControl
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}
