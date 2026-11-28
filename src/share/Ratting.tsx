import { IoIosStar } from "react-icons/io";

type IProps = { count: number };

export default function Ratting({ count }: IProps) {
  return (
    <div className="flex justify-center items-center gap-3">
      {Array.from({ length: count }, (_, index) => (
        <IoIosStar key={index} className="text-yellow-400 text-lg" />
      ))}
    </div>
  );
}
