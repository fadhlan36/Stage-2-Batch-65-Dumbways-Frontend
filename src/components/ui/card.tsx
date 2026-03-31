import * as React from "react";

function Card(props: React.ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col gap-4 overflow-hidden rounded-xl bg-card text-sm text-card-foreground ring-1 ring-foreground/10"
      {...props}
    />
  );
}

function CardHeader(props: React.ComponentProps<"div">) {
  return <div className="flex flex-col gap-1 px-4 pt-4" {...props} />; 
}

function CardTitle(props: React.ComponentProps<"div">) {
  return <div className="text-base font-medium leading-snug" {...props} />;
}

function CardDescription(props: React.ComponentProps<"div">) {
  return <div className="text-sm text-muted-foreground" {...props} />;
}

function CardAction(props: React.ComponentProps<"div">) {
  return <div className="ml-auto" {...props} />;
}

function CardContent(props: React.ComponentProps<"div">) {
  return <div className="px-4" {...props} />;
}

function CardFooter(props: React.ComponentProps<"div">) {
  return (
    <div
      className="flex items-center border-t bg-muted/50 px-4 py-3"
      {...props}
    />
  );
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
};
