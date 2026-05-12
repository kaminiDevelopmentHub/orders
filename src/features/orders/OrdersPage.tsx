import React, { useMemo, useState } from "react";
import { FixedSizeList as List } from "react-window";
import { useGetOrdersQuery } from "../../services/apiSlice";

const ROW_HEIGHT = 40;

const Row = React.memo(({ index, style, data }: any) => {
  const item = data[index];
  return (
    <div style={{ ...style, padding: "8px 12px", borderBottom: "1px solid #eee" }}>
      <b>#{item.id}</b> — {item.name}
    </div>
  );
});

export default function OrdersPage() {
  const [page, setPage] = useState(1);
  const limit = 200; // 👈 try 200–1000 for demo

  const { data = [], isFetching, isError } = useGetOrdersQuery({
    page,
    limit,
  });
console.log("DATA:", data);
  const itemData = useMemo(() => data, [data]);

  if (isError) return <p>Something went wrong</p>;

  return (
    <div style={{ padding: 16 }}>
      <h2>Orders</h2>

      {/* Controls */}
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button onClick={() => setPage((p) => Math.max(1, p - 1))}>
          Prev
        </button>
        <span>Page: {page}</span>
        <button onClick={() => setPage((p) => p + 1)}>
          Next
        </button>
      </div>

      {/* Loading */}
      {isFetching && <div style={{ marginBottom: 8 }}>Loading…</div>}

      {/* Virtualized List */}
      <List
        height={500}
        itemCount={itemData.length}
        itemSize={ROW_HEIGHT}
        width={"100%"}
        itemData={itemData}
      >
        {Row}
      </List>
    </div>
  );
}