import ProductItem from "./ProductItem";

export default function ProductContainer({ Data }) {
  return (
    <div className="py-20">
      <h2 className="text-3xl text-center mb-10">Product List</h2>

      <div className="container mx-auto">
        <div className="grid grid-cols-4 gap-6">
          {Data.map((item) => (
            <ProductItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
