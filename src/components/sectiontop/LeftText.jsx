import { ArrowUpRight } from "lucide-react";
const LeftText = () => {
  return (
    <div className="h-full w-1/3 flex flex-col justify-between ">
      <div className="p-6">
        <h3 className=" mb-7 leading-[1.1] text-7xl font-bold">
          Prospective <br /> <span className="inline-flex items-center justify-center bg-gray-200 rounded-full px-3 pb-2">
  Customer
</span>
 <br /> Segmentation
        </h3>
        <p className="text-xl font-medium text=gray-600">Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium suscipit repudiandae eligendi? Reiciendis quae numquam vel dignissimos dicta placeat ipsum?</p>
      </div>
      <div className="">
        <ArrowUpRight className="w-25 h-25" />
      </div>

    </div>
  );
};

export default LeftText;
