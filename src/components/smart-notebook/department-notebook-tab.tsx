"use client";

import { NotebookCard } from "./notebook-card";
import { shared_items } from "./shared-with-me-tab";

export function DepartmentNotebookTab() {
  const groupedByPosition = shared_items.reduce((groups, item) => {
    const position = item.user.position;
    if (!groups[position]) {
      groups[position] = [];
    }
    groups[position].push(item);
    return groups;
  }, {} as Record<string, typeof shared_items>);

  const positions = Object.keys(groupedByPosition);

  return (
    <>
      <h2 className="text-2xl font-medium place-self-start">
        Sổ tay của phòng ban
      </h2>

      <div className="mt-6 flex flex-col gap-6">
        {positions.map((position, posIndex) => (
          <div key={posIndex} className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="bg-[#CC5F33] size-2 rounded-xs" />
              <h3 className="text-[22px] place-self-start">{position}</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 w-full">
              {groupedByPosition[position].map((item, index) => (
                <NotebookCard
                  key={index}
                  user={item.user}
                  title={item.title}
                  description={item.description}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
