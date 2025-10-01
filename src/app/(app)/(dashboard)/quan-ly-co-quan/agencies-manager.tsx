"use client";

import { SitebarHeader } from "@/components/sidebar/sitebar-header";
import { Button } from "@/components/ui/button";
import { Loader2, Plus } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { createAgency, getAgencies } from "@/lib/data/co-quan";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/error-message";
import { useAgencies } from "@/hooks/use-agencies";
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
import { useRouter } from "next/navigation";
import useSWR from "swr";

interface AgenciesManagerProps {
  page: number;
}

export default function AgenciesManager({ page }: AgenciesManagerProps) {
  const PAGE_SIZE = 10;
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(page);
  const [isCreateAgencyOpen, setIsCreateAgencyOpen] = useState(false);

  const { data, error, isLoading, mutate } = useSWR(
    ["qly-co-quan", currentPage, PAGE_SIZE],
    ([, page, size]) => getAgencies(page, size),
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
    }
  );

  const totalItems = data?.total ?? 0;
  const size = data?.size ?? PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(totalItems / size));
  const startIndex = (currentPage - 1) * size;

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    router.push(`/quan-ly-nguoi-dung?trang=${newPage}`);
  };

  // Validation schema for create agency
  const createAgencySchema = z.object({
    ten_co_quan: z
      .string()
      .min(1, "Vui lòng nhập tên cơ quan")
      .max(100, "Tên cơ quan tối đa 100 ký tự")
      .transform((s) => s.trim()),
  });

  type CreateAgencyValues = z.infer<typeof createAgencySchema>;

  const agencyForm = useForm<CreateAgencyValues>({
    resolver: zodResolver(createAgencySchema),
    defaultValues: { ten_co_quan: "" },
  });
  const [creatingAgency, setCreatingAgency] = useState(false);

  const handleCreateAgency = async (values: CreateAgencyValues) => {
    setCreatingAgency(true);
    try {
      const payload = {
        ten_co_quan: values.ten_co_quan.trim(),
      };
      await createAgency(payload);
      toast.success("Tạo cơ quan thành công");

      await mutate();
      setIsCreateAgencyOpen(false);
      agencyForm.reset();
    } catch (err: any) {
      console.log(err);
      const message = getErrorMessage(
        err.response.data.detail || "Có lỗi xảy ra, vui lòng thử lại sau."
      );
      toast.error(message);
    } finally {
      setCreatingAgency(false);
    }
  };

  return (
    <>
      <SitebarHeader>
        <div className="flex w-full items-center justify-between">
          <h1 className="text-xl font-medium">Quản lý người dùng</h1>
          <div className="flex flex-wrap items-center gap-2 justify-end">
            <Button
              onClick={() => setIsCreateAgencyOpen(true)}
              className="rounded-full"
            >
              <Plus />
              Tạo cơ quan
            </Button>
          </div>
        </div>
      </SitebarHeader>

      {/* Create Agency Dialog */}
      <Dialog
        open={isCreateAgencyOpen}
        onOpenChange={(open) => {
          setIsCreateAgencyOpen(open);
          if (!open) agencyForm.reset();
        }}
      >
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle className="text-primary text-2xl">
              Tạo cơ quan
            </DialogTitle>
            <DialogDescription className="hidden">
              Nhập thông tin để tạo mới cơ quan trong hệ thống.
            </DialogDescription>
          </DialogHeader>

          <Form {...agencyForm}>
            <form
              onSubmit={agencyForm.handleSubmit(handleCreateAgency)}
              className="space-y-6"
            >
              <FormField
                control={agencyForm.control}
                name="ten_co_quan"
                render={({ field }) => (
                  <FormItem className="gap-1">
                    <FormControl>
                      <Input
                        placeholder="Tên cơ quan"
                        className="h-14 rounded"
                        disabled={creatingAgency}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter className="pt-2">
                <Button
                  type="submit"
                  disabled={creatingAgency}
                  className="bg-primary text-white hover:bg-primary/90 rounded-full"
                >
                  {creatingAgency && <Loader2 className="animate-spin" />}
                  {creatingAgency ? "Đang tạo..." : "Tạo cơ quan"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </>
  );
}
