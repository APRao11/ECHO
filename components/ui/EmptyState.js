import Button from "./Button";

export default function EmptyState({ title, message, buttonText, buttonHref }) {
  return (
    <div className="rounded-lg border border-sand px-6 py-16 text-center">
      <h2 className="text-xl font-semibold text-navy">{title}</h2>

      <p className="mx-auto mt-3 max-w-md text-teal">{message}</p>

      {buttonText && buttonHref && (
        <Button href={buttonHref} variant="secondary" className="mt-6">
          {buttonText}
        </Button>
      )}
    </div>
  );
}