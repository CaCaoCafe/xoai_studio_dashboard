import { TableCell, TableRow } from "@/components/ui/table";
import { getApiErrorMessage } from "@/lib/error-message";

type ErrorStateProps = {
  error: unknown;
  fallbackMessage?: string;
};

export function PageErrorState({
  error,
  fallbackMessage,
}: ErrorStateProps) {
  return (
    <div className="flex flex-1 items-center justify-center rounded-t-xl bg-background p-6 text-red-500">
      {getApiErrorMessage(error, fallbackMessage)}
    </div>
  );
}

type TableErrorRowProps = {
  error: unknown;
  colSpan: number;
  fallbackMessage?: string;
};

export function TableErrorRow({
  error,
  colSpan,
  fallbackMessage,
}: TableErrorRowProps) {
  return (
    <TableRow className="hover:bg-background">
      <TableCell
        colSpan={colSpan}
        className="text-center py-6 text-red-500 hover:bg-background"
      >
        {getApiErrorMessage(error, fallbackMessage)}
      </TableCell>
    </TableRow>
  );
}
