import Banner from "./components/Banner";
import UseMemoExample from "./components/UseMemoExample";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Banner />
      <UseMemoExample></UseMemoExample>
    </div>
  );
}
