import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="grid min-h-svh-safe place-items-center px-5 text-center">
      <div>
        <p className="label">Error 404</p>
        <h1 className="h1 mt-6">Page not <span className="text-grad">found.</span></h1>
        <p className="lead mx-auto mt-6 max-w-md">The page you&apos;re looking for has moved or doesn&apos;t exist.</p>
        <div className="mt-10 flex justify-center"><Button href="/">Back to home</Button></div>
      </div>
    </section>
  );
}
