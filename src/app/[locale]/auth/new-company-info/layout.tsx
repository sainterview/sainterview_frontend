import Logo from "@/assets/logos/logo.png";
import Image from "next/image";
export default function RootLayout(props: any) {
  return (
    <section>
      <div className="h-screen w-screen bg-black/10 flex justify-center items-center flex-col">
        <div className="">
          <Image src={Logo} alt="logo" width={200} height={150} />
        </div>
        <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-xl p-4 transition-all sm:my-8 w-[80%] xl:w-[65%] h-[85vh] xl:h-[75vh]">
          {props.children}
        </div>
      </div>
    </section>
  );
}
