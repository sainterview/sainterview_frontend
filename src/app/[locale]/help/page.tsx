import Image from "next/image";
import email from "@/assets/icons/email.png";
import general_query from "@/assets/icons/general_query.png";

export default function Home() {
  return (
    <main className="m-0 h-screen p-10">
      <div className="text-6xl capitalize font-bold">get in touch with us</div>
      <div className="w-full px-5 py-10 flex items-start justify-start">
        <p className="w-1/3 pl-10 text-2xl leading-tight">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quisquam
          impedit, laborum quidem dicta, officia vero, nesciunt optio ab nam
          doloribus numquam. Incidunt cumque dignissimos odit sapiente voluptas
          corrupti, quas rem.
        </p>
        <div className="w-2/3 h-full center flex-wrap gap-5">
          <div className="center gap-3">
            <div className="col-span-1 row-span-2 center">
              <Image src={email} width={100} height={100} alt="Email" />
            </div>
            <div className="w-full flex flex-col justify-start align-start">
              <div className="text-lg font-semibold capitalize">email</div>
              <a
                href="mailto:"
                className="text-xl font-normal text-left underline"
              >
                levantate@io.com
              </a>
            </div>
            <div className="col-span-1 row-span-2 center">
              <Image
                src={general_query}
                width={100}
                height={100}
                alt="General Enquiry"
              />
            </div>
            <div className="w-full flex flex-col justify-start align-start">
              <div className="text-lg font-semibold capitalize">
                General Enquiry
              </div>
              <a
                href="mailto:"
                className="text-xl font-normal text-left underline"
              >
                levantate@io.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
