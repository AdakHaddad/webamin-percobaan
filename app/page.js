import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (

      <div className="text-lg m-5 font-bold">
    <Link className="text-blue-500 underline" href="/anggota">
      <h1 className="text-2xl font-bold m-5">Halaman anggota</h1>
    </Link>
      Selamat Datang di WEB AMIN
      <Image
        src="/muqtada.jpg"
        alt="Muqtada"
        width={500}
        height={500}
        className="rounded-lg mt-4"
      />
    </div>
  );
}
