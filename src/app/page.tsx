import Image from "next/image";
import Feed from "@/components/Feed";

export default function Home() {
  return (
    <div className="w-full max-w-[630px]">
        <Feed />
    </div>
  );
}
