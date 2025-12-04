"use client";

import { Button } from "@/components/ui/button";
import {
  ArrowDownAz,
  ArrowDownZA,
  CalendarArrowDown,
  CalendarArrowUp,
  ChevronDown,
  ImportIcon,
  MoveLeft,
  MoveRightIcon,
  PencilLineIcon,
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
  ButtonGroup,
  ButtonGroupSeparator,
} from "@/components/ui/button-group";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { zaloCustomers } from "@/lib/mock_data/mock-zalo-customer";
import { products } from "@/lib/mock_data/mock-product";
import {
  CreateZaloCustomerDialog,
  EditZaloCustomerDialog,
  DeleteZaloCustomerDialog,
} from "./zalo-customer-dialogs";
import {
  CreateProductDialog,
  EditProductDialog,
  DeleteProductDialog,
} from "./product-dialogs";
import Link from "next/link";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import React from "react";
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
import type { ZaloGroup } from "@/lib/data/zalo-group";
import { useRouter } from "next/navigation";

interface ZaloGrDetailProps {
  id: string;
  page: number;
  tabName: "ship-to" | "product";
  zaloGroup: ZaloGroup;
}

export default function ZaloGrDetail({ id, page, tabName, zaloGroup }: ZaloGrDetailProps) {
  const router = useRouter();
  const [tab, setTab] = React.useState<"ship-to" | "product">(tabName);
  
  const handleTabChange = (value: string) => {
    if (value === "ship-to" || value === "product") {
      setTab(value);
      router.replace(`/quan-ly-nhom-khach-hang/nhom-zalo/${id}?tab=${value}`);
    }
  };
  
  // Ship-to pagination state
  const [currentPage, setCurrentPage] = React.useState(page);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const totalPages = Math.ceil(zaloCustomers.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentData = zaloCustomers.slice(startIndex, endIndex);

  // Product pagination state
  const [productCurrentPage, setProductCurrentPage] = React.useState(1);
  const [productRowsPerPage, setProductRowsPerPage] = React.useState(10);
  const productTotalPages = Math.ceil(products.length / productRowsPerPage);
  const productStartIndex = (productCurrentPage - 1) * productRowsPerPage;
  const productEndIndex = productStartIndex + productRowsPerPage;
  const currentProductData = products.slice(productStartIndex, productEndIndex);

  // Handle rows per page change for Ship-to
  const handleRowsPerPageChange = (value: string) => {
    setRowsPerPage(Number(value));
    setCurrentPage(1);
  };

  // Handle rows per page change for Product
  const handleProductRowsPerPageChange = (value: string) => {
    setProductRowsPerPage(Number(value));
    setProductCurrentPage(1);
  };

  return (
    <>
      <div className="ml-4 flex items-center gap-2">
        <Button asChild variant="ghost" className="" size="icon">
          <Link href="/quan-ly-nhom-khach-hang/">
            <MoveLeft className="size-6!" />
          </Link>
        </Button>
        <h1 className="text-[22px]">Nhóm Zalo: {zaloGroup.zalo_group_name}</h1>
      </div>

      <div className="mt-4 py-4 md:ml-4 mb-4 md:rounded-xl bg-background flex-1">
        <Tabs value={tab} onValueChange={handleTabChange} className="w-full">
          <div className="flex flex-col md:flex-row justify-between md:items-center px-4 gap-4">
            <TabsList className="bg-transparent justify-start gap-4 py-0">
              <TabsTrigger
                value="ship-to"
                className="bg-transparent h-12 text-muted-foreground font-medium data-[state=active]:text-primary data-[state=active]:shadow-[inset_0_-3px_0_0_var(--color-primary)] rounded-none px-0 py-2 text-base focus-visible:ring-0 focus-visible:outline-none"
              >
                Danh sách Ship-to
              </TabsTrigger>
              <TabsTrigger
                value="product"
                className="bg-transparent h-12 text-muted-foreground font-medium data-[state=active]:text-primary data-[state=active]:shadow-[inset_0_-3px_0_0_var(--color-primary)] rounded-none px-0 py-2 text-base focus-visible:ring-0 focus-visible:outline-none"
              >
                Danh sách sản phẩm
              </TabsTrigger>
            </TabsList>

            <InputGroup className="w-full  md:w-auto lg:w-[360px] shadow">
              <InputGroupInput placeholder="Tìm kiếm..." />
              <InputGroupAddon align="inline-end">
                <InputGroupButton variant="ghost" size="icon-sm">
                  <SearchIcon />
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </div>

          <TabsContent value="ship-to">
            <div className="p-4 flex items-center flex-col md:flex-row  gap-4 justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <ButtonGroup>
                      <Button variant="outline" size="sm">
                        Địa chỉ Ship-to
                      </Button>
                      <Button size="icon-sm" variant="outline">
                        <ChevronDown />
                      </Button>
                    </ButtonGroup>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="min-w-[120px]">
                    <DropdownMenuItem>
                      <ArrowDownAz />
                      Từ A-Z
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <ArrowDownZA />
                      Từ Z-A
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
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

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  className="text-primary border-[#0000003B]"
                  variant="outline"
                  size="sm"
                >
                  <ImportIcon />
                  Nhập tệp tin Ship-to
                </Button>
                <CreateZaloCustomerDialog
                  trigger={
                    <Button className="bg-[#B54F2C]" size="sm">
                      <Plus />
                      Tạo Khách hàng
                    </Button>
                  }
                />
              </div>
            </div>

            {/* Ship-to Table */}
            <Table>
              <TableHeader className="bg-sidebar">
                <TableRow>
                  <TableHead className="text-center w-14">STT</TableHead>
                  <TableHead>Tên Zalo khách hàng</TableHead>
                  <TableHead>Địa chỉ Ship-to</TableHead>
                  <TableHead>Ship-to SAP ID</TableHead>
                  <TableHead>Ngày tạo</TableHead>
                  <TableHead>Ngày cập nhật</TableHead>
                  <TableHead className="w-[160px] text-center">
                    Hành động
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentData.map((customer, index) => (
                  <TableRow key={customer.id}>
                    <TableCell className="text-center">
                      {startIndex + index + 1}
                    </TableCell>
                    <TableCell>{customer.name}</TableCell>
                    <TableCell>{customer.shipTo}</TableCell>
                    <TableCell>{customer.shipToSapId}</TableCell>
                    <TableCell>{customer.createdAt}</TableCell>
                    <TableCell>{customer.updatedAt}</TableCell>
                    <TableCell className="flex items-center justify-center">
                      <ButtonGroup>
                        <EditZaloCustomerDialog
                          customer={{
                            id: customer.id,
                            zaloName: customer.name,
                            shipToAddress: customer.shipTo,
                            shipToSapId: customer.shipToSapId,
                          }}
                          trigger={
                            <Button size="icon-sm" variant="ghost">
                              <PencilLineIcon />
                            </Button>
                          }
                        />
                        <DeleteZaloCustomerDialog
                          id={customer.id}
                          trigger={
                            <Button size="icon-sm" variant="ghost">
                              <Trash2Icon className="text-destructive" />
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
          </TabsContent>

          <TabsContent value="product">
            <div className="p-4 flex items-center flex-col md:flex-row  gap-4 justify-between">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <ButtonGroup>
                    <Button variant="outline" size="sm">
                      Tên sản phẩm
                    </Button>
                    <Button size="icon-sm" variant="outline">
                      <ChevronDown />
                    </Button>
                  </ButtonGroup>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-[120px]">
                  <DropdownMenuItem>
                    <ArrowDownAz />
                    Từ A-Z
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <ArrowDownZA />
                    Từ Z-A
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  className="text-primary border-[#0000003B]"
                  variant="outline"
                  size="sm"
                >
                  <ImportIcon />
                  Nhập danh sách sản phẩm
                </Button>
                <CreateProductDialog
                  trigger={
                    <Button className="bg-[#B54F2C]" size="sm">
                      <Plus />
                      Tạo sản phẩm
                    </Button>
                  }
                />
              </div>
            </div>
            {/* Product Table */}
            <Table>
              <TableHeader className="bg-sidebar">
                <TableRow>
                  <TableHead className="text-center w-14">STT</TableHead>
                  <TableHead>Tên Sản phẩm</TableHead>
                  <TableHead>Sản phẩm SAP ID</TableHead>
                  <TableHead>Đơn vị</TableHead>
                  <TableHead>Giá tiền (VND)</TableHead>
                  <TableHead className="w-[160px] text-center">
                    Hành động
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentProductData.map((product, index) => (
                  <TableRow key={product.id}>
                    <TableCell className="text-center">
                      {productStartIndex + index + 1}
                    </TableCell>
                    <TableCell>{product.name}</TableCell>
                    <TableCell>{product.sapId}</TableCell>
                    <TableCell>{product.unit}</TableCell>
                    <TableCell>{product.priceVnd}</TableCell>
                    <TableCell className="flex items-center justify-center">
                      <ButtonGroup>
                        <EditProductDialog
                          product={product}
                          trigger={
                            <Button size="icon-sm" variant="ghost">
                              <PencilLineIcon />
                            </Button>
                          }
                        />
                        <DeleteProductDialog
                          id={product.id}
                          trigger={
                            <Button size="icon-sm" variant="ghost">
                              <Trash2Icon className="text-destructive" />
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
                  value={productRowsPerPage.toString()}
                  onValueChange={handleProductRowsPerPageChange}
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
                currentPage={productCurrentPage}
                totalPages={productTotalPages}
                onPageChange={setProductCurrentPage}
              />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
