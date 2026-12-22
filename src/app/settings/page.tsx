import Link from "next/link";
import { ArrowLeft, GitCommitHorizontal } from "lucide-react";
import { config } from "@/lib/config";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = { title: "Settings" };

export default function SettingsPage() {
  const { environment, commit } = config;
  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-6 py-16 text-slate-950">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium hover:underline"
      >
        <ArrowLeft size={16} /> WorkBot
      </Link>
      <h1 className="mt-12 mb-7 text-4xl font-semibold tracking-tight">
        Settings
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>Deployment</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="divide-y text-sm">
            <div className="flex items-center justify-between py-4">
              <dt>Environment</dt>
              <dd>
                <Badge className="bg-teal-100 text-teal-900">
                  {environment}
                </Badge>
              </dd>
            </div>
            <div className="flex items-center justify-between pt-4">
              <dt>Commit</dt>
              <dd className="flex items-center gap-2 font-mono">
                <GitCommitHorizontal size={16} />
                {commit}
              </dd>
            </div>
          </dl>
        </CardContent>
      </Card>
    </main>
  );
}
