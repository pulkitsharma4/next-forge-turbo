import Image from "next/image";
import Button from "@/components/Button";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="min-h-screen flex items-center justify-center p-6">
      <div className="space-y-4 text-center">
        <h1 className="text-2xl font-semibold select-none">Welcome</h1>
        <Button text="Go to Events" link="/events" />
      </div>
    </main>
    </div>
  );
}
