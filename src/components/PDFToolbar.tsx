import React, { useCallback, useRef, useState } from "react";
import { Conditional } from "@/components/ConditionalRenderer";
import { Button } from "@/components/ui/button";

interface ToolbarProps {
  pageNumber: number;
  totalPages: number;
  onPageChange: (pageNumber: number) => void;
}

export default function PDFToolbar(props: ToolbarProps) {
  const { pageNumber, totalPages, onPageChange } = props;
  const [showPageInput, setShowPageInput] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const onEnterClick = useCallback(
    (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key == "Enter" && inputRef.current) {
        const value = parseInt(inputRef.current.value);
        if (value && Number.isInteger(value)) {
          onPageChange(value - 1);
        }
      }
    },
    [onPageChange],
  );

  const showPageNumberInput = () => setShowPageInput(true);
  const hidePageNumberInput = () => setShowPageInput(false);

  return (
    <div
      className={
        "text-black border-y shadow-lg flex justify-center items-center h-12"
      }
    >
      <div
        className="flex items-center group gap-1.5"
        onMouseLeave={hidePageNumberInput}
      >
        <p>Page</p>
        <Conditional
          check={showPageInput}
          ifShow={
            <input
              ref={inputRef}
              autoFocus={showPageInput}
              type="number"
              data-testid={"page-number"}
              placeholder={pageNumber.toString()}
              onKeyDown={onEnterClick}
            />
          }
          elseShow={
            <Button
              variant={"outline"}
              size={"sm"}
              onClick={showPageNumberInput}
              title={"Click to change page number"}
              data-testid={"page-number-button"}
            >
              {pageNumber}
            </Button>
          }
        />
        <p>of {totalPages}</p>
      </div>
    </div>
  );
}
