"use client";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

interface PaginationControlProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

export default function PaginationControl({
  currentPage,
  totalPages,
  onPageChange,
  disabled = false,
}: PaginationControlProps) {
  const handlePageChange = (newPage: number) => {
    if (disabled) return;
    if (newPage < 1 || newPage > totalPages) return;
    onPageChange(newPage);
  };

  // Generate array of page numbers to show
  const getPageNumbers = () => {
    const pageNumbers: number[] = [];
    const siblingCount = 1; // Number of pages to show on either side of current page

    // If total pages is 7 or less, show all pages
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    // Always include first page
    pageNumbers.push(1);

    // Calculate start and end of page window
    const leftSiblingIndex = Math.max(currentPage - siblingCount, 2);
    const rightSiblingIndex = Math.min(
      currentPage + siblingCount,
      totalPages - 1
    );

    // Should show ellipsis
    const shouldShowLeftDots = leftSiblingIndex > 2;
    const shouldShowRightDots = rightSiblingIndex < totalPages - 1;

    // Add pages in the window
    if (shouldShowLeftDots && !shouldShowRightDots) {
      // Show more pages on the left
      const rightItemCount = 3 + 2 * siblingCount;
      const rightRange = Array.from(
        { length: rightItemCount },
        (_, i) => totalPages - rightItemCount + i + 1
      );
      return [1, -1, ...rightRange];
    }

    if (!shouldShowLeftDots && shouldShowRightDots) {
      // Show more pages on the right
      const leftItemCount = 3 + 2 * siblingCount;
      const leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1);
      return [...leftRange, -1, totalPages];
    }

    if (shouldShowLeftDots && shouldShowRightDots) {
      // Show pages around current page
      const middleRange = Array.from(
        { length: rightSiblingIndex - leftSiblingIndex + 1 },
        (_, i) => leftSiblingIndex + i
      );
      return [1, -1, ...middleRange, -1, totalPages];
    }

    // Default case: add all pages
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  };

  const pageNumbers = getPageNumbers();

  return (
    <Pagination className="w-fit justify-end mx-0">
      <PaginationContent>
        <PaginationPrevious
          onClick={() => handlePageChange(currentPage - 1)}
          aria-disabled={disabled || currentPage === 1}
          className={
            disabled || currentPage === 1 ? "pointer-events-none opacity-50" : ""
          }
        >
          Previous
        </PaginationPrevious>

        {pageNumbers.map((pageNumber, i) => {
          if (pageNumber === -1) {
            return <PaginationEllipsis key={`ellipsis-${i}`} />;
          }

          return (
            <PaginationItem key={pageNumber}>
              <PaginationLink
                className="cursor-pointer"
                onClick={() => handlePageChange(pageNumber)}
                isActive={pageNumber === currentPage}
                aria-disabled={disabled}
              >
                {pageNumber}
              </PaginationLink>
            </PaginationItem>
          );
        })}

        <PaginationNext
          onClick={() => handlePageChange(currentPage + 1)}
          aria-disabled={disabled || currentPage === totalPages}
          className={
            disabled || currentPage === totalPages
              ? "pointer-events-none opacity-50"
              : ""
          }
        >
          Next
        </PaginationNext>
      </PaginationContent>
    </Pagination>
  );
}
