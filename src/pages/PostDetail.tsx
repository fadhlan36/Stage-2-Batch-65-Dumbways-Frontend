import { useParams } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function PostDetail() {
  const { postId } = useParams();

  return (
    <div className="mt-8 flex justify-center">
      <Card className="w-full max-w-md overflow-hidden rounded-2xl shadow-xl border bg-white">
        <div className="relative">
          <img
            src={`https://picsum.photos/600/300?random=${postId}`}
            alt="Post cover"
            className="h-56 w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />

          <div className="absolute top-4 right-4">
            <Badge variant="secondary">Featured</Badge>
          </div>
        </div>

        <CardHeader className="space-y-3">
          <CardAction>
            <span className="text-sm text-muted-foreground font-mono">
              Post ID: {postId}
            </span>
          </CardAction>

          <CardTitle className="text-2xl font-bold">Post #{postId}</CardTitle>

          <CardDescription className="text-base leading-relaxed">
            This is a detailed view for post number {postId}. You can customize
            this section later with dynamic content from API or database.
          </CardDescription>
        </CardHeader>

        <CardFooter>
          <Button className="w-full rounded-xl">Read More</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
