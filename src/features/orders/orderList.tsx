import { FixedSizeList as List } from "react-window";
import { useGetOrdersQuery } from "../../services/apiSlice";

const Row = ({ index, style, data }: any) => {
  const item = data[index];
  return (
    <div style={style}>
      {item.id} - {item.name}
    </div>
  );
};

export default function OrdersList() {
  const { data = [], isLoading } = useGetOrdersQuery({
    page: 1,
    limit: 1000,
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <List
      height={400}
      itemCount={data.length}
      itemSize={35}
      width="100%"
      itemData={data}
    >
      {Row}
    </List>
  );
}