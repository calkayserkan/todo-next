import Form from "./components/todo/Form";
import "./globals.css";
export default function Home() {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center bg-pattern">
      <main className="">
        <Form></Form>
      </main>
    </div>
  );
}
