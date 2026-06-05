import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";
import GridBackground from "@/components/decorative/GridBackground";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      <div className="absolute inset-0 bg-navy" />
      <GridBackground className="opacity-40" />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(30,207,196,0.08) 0%, transparent 70%)" }}
        aria-hidden
      />

      <div className="relative z-10 text-center max-w-lg">
        <div className="mb-8 flex justify-center">
          <Image
            src="/images/ScaleSphere_logo_T.png"
            alt="ScaleSphere Digital"
            width={80}
            height={80}
            className="opacity-40"
          />
        </div>

        <div className="text-teal font-black text-[8rem] leading-none opacity-10 select-none" aria-hidden>
          404
        </div>

        <h1 className="text-white font-black text-3xl md:text-4xl -mt-8 mb-4 uppercase">
          Page Not Found
        </h1>
        <p className="text-blue-grey mb-8 leading-relaxed">
          The page you're looking for doesn't exist or has been moved.
          Let's get you back on track.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/">
            <Button variant="primary" size="lg">Back to Home</Button>
          </Link>
          <Link href="/contact">
            <Button variant="secondary" size="lg">Contact Us</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
