"use client";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Eye } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";

interface DocsTableProps {
  docs: {
    id: string;
    identificationNumber: string;
    releaseDate: string;
    agency: string;
    summary: string;
  }[];
}

export default function DocsTable({ docs }: DocsTableProps) {
  return (
    <Table className="h-full">
      <TableCaption className="hidden">Danh sách văn bản mới.</TableCaption>
      <TableHeader>
        <TableRow className="bg-[#F7F7F7]">
          <TableHead className="p-4 w-[150px]">Số ký hiệu</TableHead>
          <TableHead className="p-4 w-[127px]">Ngày ban hành</TableHead>
          <TableHead className="p-4 w-[147px]">Cơ quan ban hành</TableHead>
          <TableHead className="p-4">Trích yếu</TableHead>
          <TableHead className="text-center p-4 w-[78px]">Tài liệu</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {docs.map((doc) => (
          <TableRow key={doc.id} className="min-h-[76px]">
            <TableCell className="py-2 px-4 min-h-[76px]">
              {doc.identificationNumber}
            </TableCell>
            <TableCell className="py-2 px-4 min-h-[76px]">
              {doc.releaseDate}
            </TableCell>
            <TableCell className="whitespace-normal py-2 px-4 min-h-[76px]">
              {doc.agency}
            </TableCell>
            <TableCell className="whitespace-normal py-2 px-4 min-h-[76px] text-justify">
              {doc.summary}
            </TableCell>
            <TableCell className="text-center flex items-center justify-center py-2 px-4 min-h-[76px] h-full">
              <Button
                asChild
                size="icon"
                className="bg-transparent hover:bg-[#CC5F33]/25 cursor-pointer"
              >
                <Link href={`/van-ban/${doc.id}`}>
                  <Eye color="#CC5F33" className="size-6!" />
                </Link>
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
