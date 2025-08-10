"use client";

import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { generateDentistTips, type GenerateDentistTipsOutput } from "@/ai/flows/generate-dentist-tips";

export function AiTips() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<GenerateDentistTipsOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      setError("Please enter a question.");
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const tips = await generateDentistTips(query);
      setResult(tips);
    } catch (err) {
      setError("Sorry, we couldn't generate tips at this time. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-pro-tips" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground">
            Get AI-Powered Dental Tips
          </h2>
          <p className="mt-2 font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Have a question about oral health? Ask our AI assistant for quick, helpful tips.
          </p>
        </div>
        <Card className="max-w-2xl mx-auto shadow-lg">
          <CardHeader>
            <CardTitle>Ask a Question</CardTitle>
            <CardDescription>
              Enter a topic below to get AI-generated tips.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g., How can I whiten my teeth naturally?"
                disabled={loading}
              />
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Get Tips
                  </>
                )}
              </Button>
            </form>
            {error && (
              <p className="mt-4 text-sm font-medium text-destructive text-center">{error}</p>
            )}
            {result && (
              <div className="mt-6 p-4 bg-gray-50 rounded-lg border dark:bg-gray-800/20">
                <h3 className="font-headline font-bold text-lg mb-2 text-gray-800 dark:text-gray-200">
                  AI Pro-Tips:
                </h3>
                <p className="font-body text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                  {result.tips}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
