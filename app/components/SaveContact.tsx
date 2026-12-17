export default function SaveContact({ className = "" }: { className?: string }) {
  return (
    <a href="/Eurby_Fitzhugh_IT_Construct.vcf" download className={className}>
      Save our contact
    </a>
  );
}
