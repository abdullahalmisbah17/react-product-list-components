import products from "../data/Products";
import Ratting from "../share/Ratting";
export default function ProductSection() {
  return (
    //     <section>
    //       <h2 className="text-center text-4xl font-semibold py-6">
    //         Explore Our Products
    //       </h2>
    //       <div className="container mx-auto my-8">
    //         <div className="grid grid-cols-4 gap-[30px]">
    //           {products.map((item) => (
    //             <div
    //               className="border border-gray-300 p-2 rounded-sm"
    //               key={item.id}
    //             >
    //               <img className="w-full" src={item.image} />
    //               <h4 className="py-2 text-center text-lg font-semibold">
    //                 {item.title}
    //               </h4>
    //               <p className="text-center">{item.price}TK</p>
    //               <Ratting count={Math.round(Number(item.ratting))} />
    //             </div>
    //           ))}
    //         </div>
    //       </div>
    //     </section>

    <section>
      <h2 className="text-center text-5xl font-bold py-7">
        Explore Our Products
      </h2>

      <div className="container mx-auto my-8">
        <div className="grid grid-cols-4 gap-8">
          {products.map((item) => (
            <div
              className="border border-gray-300 p-2 rounded-sm"
              key={item.id}
            >
              <img className="w-full" src={item.image} alt={item.title} />
              <h3 className="text-center py-2 font-semibold text-lg">
                {item.title}
              </h3>
              <p className="text-center"> ${item.price} </p>
              <Ratting count={Math.round(Number(item.ratting))} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
