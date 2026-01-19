import { authClient } from "@/lib/auth-client";
import Image from "next/image";

export default async function Home() {
  const session = await authClient.getSession();
  console.log("Session:", session);

  return (
    <div >
      <h1 className="text-3xl font-bold underline">
        Hello world!
      </h1>
    </div>
  );
}
