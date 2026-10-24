import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="pb-28 pt-44 sm:pt-52">
      <Container>
        <p className="label">Error 404</p>
        <h1 className="mt-6 max-w-3xl text-5xl leading-[1.02] sm:text-7xl">This page doesn&rsquo;t exist.</h1>
        <p className="body-muted mt-6 max-w-md">It may have moved, or the address may be mistyped.</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">Back to home</ButtonLink>
          <ButtonLink href="/projects" size="lg" variant="outline" arrow={false}>View projects</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
