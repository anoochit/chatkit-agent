import Image from "next/image";
import { MyChat } from "./components/chatbox";

export default function Home() {
  return (
    <div>
      <main>
        <MyChat />
      </main>
    </div>
  );
}
