import { RxButton } from "react-icons/rx";

export default function ProductItem({ item }) {
  // const handleClick = (text) => {
  //   alert(text);
  // };
  const handleClick = (text) => {
    alert(text);
  };
  return (
    //   {/* <TbHandClick
    //     onClick={() => handleClick(item.Price)}
    //     className="p-px mt-4 bg-white" */}
    //   {/* /> */}

    // <div className="border border-gray-200 p-5 rounded-lg shadow-sm">
    //   <img
    //     src={item.image}
    //     alt={item.title}
    //     className="w-full h-48 object-cover rounded-md"
    //   />

    //   <h3 className="text-20px mt-4 font-semibold text-center">{item.title}</h3>
    //   <p className="mt-2 text-center">Price: {item.price} </p>
    //   <p className="mt-2 text-center">Ratting: {item.rat} </p>

    // </div>

    <div className="border border-gray-200 p-5 rounded-lg rounded-md">
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-48 object-cover shadow-md"
      />

      <h3 className="text-center text-7 mt-5 font-semibold"> {item.title} </h3>
      <p className="text-center mt-2">Price: {item.price} Tk </p>
      <p className="text-center mt-2">Ratting: {item.ratting}</p>

      <RxButton onClick={() => handleCkick(item.title)} />
    </div>
  );
}
